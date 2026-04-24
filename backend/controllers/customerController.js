import {
  getDashboardDataFromSap,
  getFinanceDataFromSap,
  getInvoicePdfFromSap,
  getProfileFromSap
} from '../services/sapService.js';
import { badRequest } from '../utils/errors.js';

export const getProfile = async (req, res, next) => {
  try {
    const profile = await getProfileFromSap(req.user.customerId);
    res.json(profile);
  } catch (error) {
    next(error);
  }
};

export const getDashboard = async (req, res, next) => {
  try {
    const data = await getDashboardDataFromSap(req.user.customerId);
    const totalOutstanding = data.salesOrders.reduce((sum, row) => sum + Number(row.NETWR || row.AMOUNT || 0), 0);

    res.json({
      ...data,
      summary: {
        totalSalesOrders: data.salesOrders.length,
        totalDeliveries: data.deliveries.length,
        outstandingAmount: Number(totalOutstanding.toFixed(2))
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getFinance = async (req, res, next) => {
  try {
    const data = await getFinanceDataFromSap(req.user.customerId);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const getInvoicePdf = async (req, res, next) => {
  try {
    const { kunnr, vbeln } = req.body;
    if (!kunnr || !vbeln) {
      throw badRequest('kunnr and vbeln are required');
    }

    const pdfBase64 = await getInvoicePdfFromSap({ kunnr, vbeln });
    res.json({ pdfBase64 });
  } catch (error) {
    next(error);
  }
};
