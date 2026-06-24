import salesData from "../mock/salesVoucher.json";
import purchaseData from "../mock/purchaseVoucher.json";
import receiptData from "../mock/receiptVoucher.json";
import paymentData from "../mock/paymentVoucher.json";

import trialBalanceData from "../mock/trialBalance.json";
import balanceSheetData from "../mock/balanceSheet.json";
import profitLossData from "../mock/profitLoss.json";

import contraData from "../mock/contraVoucher.json";
import journalData from "../mock/journalVoucher.json";
import creditNoteData from "../mock/creditNote.json";
import debitNoteData from "../mock/debitNote.json";

import salesOrderData from "../mock/salesOrder.json";
import purchaseOrderData from "../mock/purchaseOrder.json";
import stockJournalData from "../mock/stockJournal.json";

import receiptNoteData from "../mock/receiptNote.json";
import deliveryNoteData from "../mock/deliveryNote.json";
import physicalStockData from "../mock/physicalStock.json";

import customerBalanceData from "../mock/customerBalance.json";
import vendorBalanceData from "../mock/vendorBalance.json";

import arAgingData from "../mock/arAging.json";
import apAgingData from "../mock/apAging.json";

export const getReportData = (reportId) => {
  switch (reportId) {
    case "sales-voucher":
      return salesData;

    case "purchase-voucher":
      return purchaseData;

    case "receipt-voucher":
      return receiptData;

    case "payment-voucher":
      return paymentData;

    case "contra-voucher":
      return contraData;

    case "journal-voucher":
      return journalData;

    case "credit-note":
      return creditNoteData;

    case "debit-note":
      return debitNoteData;

    case "sales-order":
      return salesOrderData;

    case "purchase-order":
      return purchaseOrderData;

    case "stock-journal":
      return stockJournalData;

    case "receipt-note":
      return receiptNoteData;

    case "delivery-note":
      return deliveryNoteData;

    case "physical-stock":
      return physicalStockData;

    case "trial-balance":
      return trialBalanceData;

    case "balance-sheet":
      return balanceSheetData;

    case "profit-loss":
      return profitLossData;

    case "customer-balance":
      return customerBalanceData;

    case "vendor-balance":
      return vendorBalanceData;

    case "ar-aging":
      return arAgingData;

    case "ap-aging":
      return apAgingData;

    default:
      return [];
  }
};