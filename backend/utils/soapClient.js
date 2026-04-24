import axios from 'axios';
import { XMLParser } from 'fast-xml-parser';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  removeNSPrefix: true,
  parseTagValue: false,
  trimValues: true
});

export const buildSoapEnvelope = (body) => `<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
  <soapenv:Header/>
  <soapenv:Body>
    ${body}
  </soapenv:Body>
</soapenv:Envelope>`;

export const soapRequest = async ({ url, body, soapAction = '' }) => {
  const auth = Buffer.from(`${process.env.SAP_SOAP_USERNAME}:${process.env.SAP_SOAP_PASSWORD}`).toString('base64');

  const { data } = await axios.post(url, buildSoapEnvelope(body), {
    headers: {
      'Content-Type': 'text/xml;charset=UTF-8',
      SOAPAction: soapAction,
      Authorization: `Basic ${auth}`
    },
    timeout: 30000
  });

  return parser.parse(data);
};

export const extractSoapBody = (soapObj) => soapObj?.Envelope?.Body || {};
