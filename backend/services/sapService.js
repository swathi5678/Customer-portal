import { extractSoapBody, soapRequest } from '../utils/soapClient.js';

const toArray = (val) => (Array.isArray(val) ? val : val ? [val] : []);

export const loginWithSap = async ({ customerId, password }) => {
  const payload = `<LoginRequest><IV_KUNNR>${customerId}</IV_KUNNR><IV_PASSWORD>${password}</IV_PASSWORD></LoginRequest>`;
  const response = await soapRequest({ url: process.env.SAP_SOAP_LOGIN_URL, body: payload, soapAction: 'login' });
  const body = extractSoapBody(response);
  const result = body?.LoginResponse || {};
  return {
    isValid: `${result?.EV_VALID || 'false'}`.toLowerCase() === 'true',
    message: result?.EV_MESSAGE || 'Authentication processed'
  };
};

export const getProfileFromSap = async (kunnr) => {
  const payload = `<ProfileRequest><IV_KUNNR>${kunnr}</IV_KUNNR></ProfileRequest>`;
  const response = await soapRequest({ url: process.env.SAP_SOAP_PROFILE_URL, body: payload, soapAction: 'profile' });
  return extractSoapBody(response)?.ProfileResponse || {};
};

const querySapCollection = async ({ url, rootTag, kunnr, soapAction }) => {
  const payload = `<${rootTag}Request><IV_KUNNR>${kunnr}</IV_KUNNR></${rootTag}Request>`;
  const response = await soapRequest({ url, body: payload, soapAction });
  const body = extractSoapBody(response);
  return toArray(body?.[`${rootTag}Response`]?.ITEM || body?.[`${rootTag}Response`]?.ET_DATA);
};

export const getDashboardDataFromSap = async (kunnr) => {
  const [inquiries, salesOrders, deliveries] = await Promise.all([
    querySapCollection({ url: process.env.SAP_SOAP_INQUIRY_URL, rootTag: 'Inquiry', kunnr, soapAction: 'inquiry' }),
    querySapCollection({ url: process.env.SAP_SOAP_SALES_URL, rootTag: 'Sales', kunnr, soapAction: 'sales' }),
    querySapCollection({ url: process.env.SAP_SOAP_DELIVERY_URL, rootTag: 'Delivery', kunnr, soapAction: 'delivery' })
  ]);
  return { inquiries, salesOrders, deliveries };
};

export const getFinanceDataFromSap = async (kunnr) => {
  const [invoices, aging, memos] = await Promise.all([
    querySapCollection({ url: process.env.SAP_SOAP_INVOICE_URL, rootTag: 'Invoice', kunnr, soapAction: 'invoice' }),
    querySapCollection({ url: process.env.SAP_SOAP_AGING_URL, rootTag: 'Aging', kunnr, soapAction: 'aging' }),
    querySapCollection({ url: process.env.SAP_SOAP_MEMO_URL, rootTag: 'Memo', kunnr, soapAction: 'memo' })
  ]);
  return { invoices, aging, memos };
};

export const getInvoicePdfFromSap = async ({ kunnr, vbeln }) => {
  const payload = `<InvoicePdfRequest><IV_KUNNR>${kunnr}</IV_KUNNR><IV_VBELN>${vbeln}</IV_VBELN></InvoicePdfRequest>`;
  const response = await soapRequest({ url: process.env.SAP_SOAP_INVOICE_PDF_URL, body: payload, soapAction: 'invoicePdf' });
  const body = extractSoapBody(response);
  return body?.InvoicePdfResponse?.EV_PDF || '';
};
