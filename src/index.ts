// Main client
export { TMSClient } from './client';

// Utilities
export { TMSApiError, generateSignature, generateKeyedSignature, generateNonce, getTimestamp, canonicalizeJson, verifyWebhookSignature } from './utils';

// Resources (for advanced usage)
export {
  Waybills,
  Billings,
  Invoices,
  Payments,
  RateCards,
  SenderAccounts,
  CarrierAccounts,
  BillingProfiles,
  DeliveryEvents,
  Reports,
  Regions,
  WaybillRoutes,
  Services,
  Organizations,
  OrganizationUnits,
  ProductCategories,
  SenderAccountTypes,
  BankAccounts,
  Wallets,
  Quotes,
  Address,
  ShippingFee,
} from './resources';

// Types
export type {
  // Configuration
  TMSClientConfig,
  TMSLanguage,
  TMSError,

  // Common
  PaginationParams,
  PaginatedResponse,
  DateRangeParams,

  // Waybills
  Product,
  Parcel,
  CreateWaybillRequest,
  CreateWaybillResponse,
  WaybillPackage,
  WaybillEvents,
  TrackingRoute,
  LabelFormat,
  LabelSize,
  GetLabelParams,
  LabelWithInfo,
  AddPackageRequest,
  AddPackageResponse,
  AllocateWaybillNumberResponse,
  SplitPart,
  SplitPackageRequest,
  SplitPackageResponse,
  UpdatePackageRequest,
  UpdatePackageResponse,
  AdditionalService,
  CreateAdditionalServicesRequest,
  UpdateAdditionalServiceRequest,
  BatchLabelRequest,
  RecipientAddress,
  RecipientInput,
  ConsolidateWaybillsRequest,
  ConsolidateWaybillsResponse,
  WaybillListParams,
  WaybillSummary,
  WaybillServiceCountParams,
  WaybillServiceCount,
  WaybillDetails,
  WaybillAddress,
  WaybillRecipient,
  WaybillPackageSummary,
  WaybillDelegation,

  // Billing
  BillingStatus,
  BillingRecord,
  WaybillBillingRecord,
  CreateBillingRequest,
  UpdateBillingRequest,
  ListBillingsParams,
  BillingEmailRequest,

  // Invoice
  InvoiceStatus,
  Invoice,
  InvoiceLineItem,
  CreateInvoiceRequest,
  UpdateInvoiceRequest,
  ListInvoicesParams,
  IssueInvoiceRequest,
  SendInvoiceEmailRequest,
  SendEmailRequest,

  // Payment
  PaymentStatus,
  PaymentMethod,
  Payment,
  PaymentAllocation,
  CreatePaymentRequest,
  UpdatePaymentRequest,
  ListPaymentsParams,
  ReplaceAllocationsRequest,
  BankSlip,
  CreateBankSlipRequest,
  VerifyBankSlipRequest,
  FlashPayType,
  FlashPayRequest,
  FlashPayResponse,
  FlashPayQRResponse,
  FlashPayAppResponse,
  PaymentMode,
  PaymentMethodUnavailableReason,
  AvailablePaymentMethod,
  PaymentMethodsResponse,
  PaymentMethodsParams,

  // Wallet
  WalletTransactionType,
  WalletBalance,
  WalletTransaction,
  TopUpWalletRequest,
  WalletTopUpResponse,
  WalletTopUpQRResponse,
  WalletTopUpAppResponse,
  PayInvoiceWithWalletRequest,
  PayInvoiceWithWalletResponse,
  ListWalletTransactionsParams,
  WalletTransactionsResponse,

  // Rate Card
  RateCard,
  CreateRateCardRequest,
  UpdateRateCardRequest,
  ListRateCardsParams,

  // Sender Account
  SenderAccount,
  CreateSenderAccountRequest,
  UpdateSenderAccountRequest,
  ListSenderAccountsParams,
  SenderAccountRecipient,
  CreateSenderAccountRecipientAddress,
  CreateSenderAccountRecipientRequest,
  UpdateSenderAccountRecipientRequest,
  ListSenderAccountRecipientsParams,
  AddressType,
  SenderAccountOwnershipRequest,
  SenderAccountOwnershipResponse,
  ImportSenderAccountRow,
  ImportSenderAccountsRequest,
  ImportSenderAccountsResponse,

  // Carriers
  Carrier,

  // Markers (Agent Workbench)
  SenderAccountMarker,
  AddSenderAccountMarkerRequest,
  RemoveSenderAccountMarkerResponse,
  ListAllMarkersParams,

  // Carrier waybills and last mile (Agent Workbench)
  OrderLastMileRequest,
  LastMileOrder,
  LastMileOrderSummary,
  LastMileCancellation,
  CancelLastMileRequest,
  LastMileCancellationFeeRequest,

  // Package Label OCR
  PackageLabelOcrParams,
  PackageLabelOcrResult,
  PackageLabelOcrResponse,

  // Billing Profile
  BillingType,
  BillingCycle,
  PaymentTerms,
  BillingProfile,
  CreateBillingProfileRequest,
  UpdateBillingProfileRequest,
  ListBillingProfilesParams,
  CycleRunStatus,
  BillingCycleRun,
  ListCycleRunsParams,
  TriggerCycleRequest,

  // Services
  Service,
  ServiceSelector,
  ServiceSelectorCondition,
  ListServicesParams,
  SelectableServicesRequest,
  SelectableService,
  SelectableServicesResponse,
  CreateServiceRequest,
  UpdateServiceRequest,

  // Waybill Routes
  WaybillRouteUnitAddress,
  WaybillRouteUnit,
  WaybillRoute,
  WaybillRouteWithLegs,
  WaybillRouteLeg,
  ListWaybillRoutesParams,
  CreateWaybillRouteRequest,

  // Regions
  RegionDistrict,
  RegionCity,
  RegionProvince,
  RegionHierarchy,
  ListRegionsParams,

  // Address Resolution
  GeocodeSource,
  AddressResolveOptions,
  AddressResolveByText,
  AddressResolveByUrl,
  AddressResolveByCoords,
  AddressResolveRequest,
  ResolvedAddress,

  // Organization
  Organization,
  UpdateOrganizationRequest,
  UpdateOrganizationProfileRequest,
  OrganizationProfile,

  // Organization Unit
  OrganizationUnitType,
  OrganizationUnit,
  OrganizationUnitAddress,
  CreateOrganizationUnitRequest,
  UpdateOrganizationUnitRequest,
  ListOrganizationUnitsParams,

  // Product Category
  ProductCategory,
  ProductCategoryTreeNode,
  CreateProductCategoryRequest,
  UpdateProductCategoryRequest,
  ListProductCategoriesParams,
  SenderAccountType,
  CreateSenderAccountTypeRequest,
  UpdateSenderAccountTypeRequest,
  PublicBankAccount,
  BankTransferInstructions,
  BankAccountAvailability,

  // Delivery Events
  DeliveryEventType,
  DeliveryEvent,
  CreateDeliveryEventRequest,
  PodUploadToken,

  // Reports
  ReportDateRangeParams,
  BillingByServiceParams,
  BillingByServiceReport,
  OutstandingInvoicesParams,
  OutstandingInvoicesReport,
  PaymentHistoryParams,
  PaymentHistoryReport,
  ReportPeriod,
  RevenueSummaryParams,
  RevenueSummaryReport,

  // Quotes
  QuoteAddress,
  QuoteItem,
  QuoteServiceType,
  QuoteBreakdownLine,
  CreateQuoteRequest,
  CreateQuoteResponse,
  VoidQuoteResult,
  ReceivedPaymentMethod,
  RecordReceivedPaymentRequest,
  ReceivedPayment,
  AttachSlipRequest,
  SlipUploadToken,
  ReceivablesBalance,
  SenderAccountReceivables,
  ReceivablesSummary,
  ReceivablesAging,
  ReceivablesAgingCurrency,
  ListReceivablesParams,
  ListReceivablesResponse,
  AppliedCredit,
  ReceivingChannel,
  ManagedBankAccount,
  CreateBankAccountRequest,
  UpdateBankAccountRequest,
  SellerBinding,
  UpdateSellerMarkupRequest,
  StoredPaymentMethod,
  RecordPrepaidPaymentRequest,
  PrepaidPayment,

  // Shipping Fee
  ShippingFeeDimensions,
  ShippingFeeBreakdownLine,
  CreateShippingFeeRequest,
  ShippingFeeResponse,
} from './types';
