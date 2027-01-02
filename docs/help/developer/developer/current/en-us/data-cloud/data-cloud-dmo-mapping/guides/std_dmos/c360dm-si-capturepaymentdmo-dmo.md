---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b630123830e224c18cd3d04ed0d56df0b2a453981f3eb53f168d54f6b8a5620
title: Capture Payment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-capturepaymentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-capturepaymentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1079fca4328c9d386c5a45d2c7ad9dc9eb1cf595051091204db6579faaf434e8
products:
  - Data 360
---
# Capture Payment DMO

## Object Properties

**Object API Name:** `ssot__CapturePayment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** CapturePaymentId  

## Fields

- [AccountId](#accountid)
- [AuthorizationProcessingMode](#authorizationprocessingmode)
- [BalanceAmount](#balanceamount)
- [CancellationDate](#cancellationdate)
- [CancellationEffectiveDate](#cancellationeffectivedate)
- [CancellationGatewayDate](#cancellationgatewaydate)
- [CancellationGatewayRefNumber](#cancellationgatewayrefnumber)
- [CancellationGatewayResultCode](#cancellationgatewayresultcode)
- [CancellationInternalResultCode](#cancellationinternalresultcode)
- [CapturePaymentId](#capturepaymentid)
- [CapturePaymentType](#capturepaymenttype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClientContextText](#clientcontexttext)
- [CommentText](#commenttext)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [CustomerEmailAddress](#customeremailaddress)
- [CustomerPhoneNumber](#customerphonenumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GatewayReferenceDetailsText](#gatewayreferencedetailstext)
- [ImpactAmount](#impactamount)
- [InternalOrganizationId](#internalorganizationid)
- [IPAddress](#ipaddress)
- [KQ_CapturePaymentId](#kq_capturepaymentid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastReferencedDateTime](#lastreferenceddatetime)
- [LastViewedDateTime](#lastvieweddatetime)
- [LatestGatewayDate](#latestgatewaydate)
- [LatestGatewayInternalReferenceNumber](#latestgatewayinternalreferencenumber)
- [LatestGatewayInternalResult](#latestgatewayinternalresult)
- [LatestGatewayReferenceNumber](#latestgatewayreferencenumber)
- [LatestGatewayResultCode](#latestgatewayresultcode)
- [LatestGatewayResultCodeDescText](#latestgatewayresultcodedesctext)
- [LatestPaymentGatewayMessageText](#latestpaymentgatewaymessagetext)
- [LegalEntityAccountingPeriodId](#legalentityaccountingperiodid)
- [LegalEntityId](#legalentityid)
- [MacAddress](#macaddress)
- [Name](#name)
- [NetAppliedAmount](#netappliedamount)
- [NetRefundAppliedAmount](#netrefundappliedamount)
- [PaymentAmount](#paymentamount)
- [PaymentEffectiveDate](#paymenteffectivedate)
- [PaymentMethodObject](#paymentmethodobject)
- [PaymentMethodObjectId](#paymentmethodobjectid)
- [PaymentNumber](#paymentnumber)
- [PaymentStatus](#paymentstatus)
- [TotalAppliedAmount](#totalappliedamount)
- [TotalRefundAppliedAmount](#totalrefundappliedamount)
- [TotalRefundUnappliedAmount](#totalrefundunappliedamount)
- [TotalUnappliedAmount](#totalunappliedamount)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### AuthorizationProcessingMode

- **Field API Name:** `ssot__AuthorizationProcessingMode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the authorization processing mode.

### BalanceAmount

- **Field API Name:** `ssot__BalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary balance amount associated with the record.

### CancellationDate

- **Field API Name:** `ssot__CancellationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the cellation date.

### CancellationEffectiveDate

- **Field API Name:** `ssot__CancellationEffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the cellation effective date.

### CancellationGatewayDate

- **Field API Name:** `ssot__CancellationGatewayDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the cellation gateway date.

### CancellationGatewayRefNumber

- **Field API Name:** `ssot__CancellationGatewayRefNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cancellation gateway ref number.

### CancellationGatewayResultCode

- **Field API Name:** `ssot__CancellationGatewayResultCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cancellation gateway result code.

### CancellationInternalResultCode

- **Field API Name:** `ssot__CancellationInternalResultCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cancellation internal result code.

### CapturePaymentId

- **Field API Name:** `ssot__CapturePaymentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CapturePaymentType

- **Field API Name:** `ssot__CapturePaymentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the capture payment type.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClientContextText

- **Field API Name:** `ssot__ClientContextText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the client context text.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the comment text.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CustomerEmailAddress

- **Field API Name:** `ssot__CustomerEmailAddress__c`
- **Data Type:** TEXT
- **Description:** The email address for customer email address.

### CustomerPhoneNumber

- **Field API Name:** `ssot__CustomerPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The phone number for customer phone number.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GatewayReferenceDetailsText

- **Field API Name:** `ssot__GatewayReferenceDetailsText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the gateway reference details text.

### ImpactAmount

- **Field API Name:** `ssot__ImpactAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the impact amount. Do not include currency symbols or commas.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IPAddress

- **Field API Name:** `ssot__IPAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ipaddress.

### KQ_CapturePaymentId

- **Field API Name:** `KQ_CapturePaymentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CapturePaymentId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LastReferencedDateTime

- **Field API Name:** `ssot__LastReferencedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last referenced date time.

### LastViewedDateTime

- **Field API Name:** `ssot__LastViewedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last viewed date time.

### LatestGatewayDate

- **Field API Name:** `ssot__LatestGatewayDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the latest gateway date.

### LatestGatewayInternalReferenceNumber

- **Field API Name:** `ssot__LatestGatewayInternalReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the latest gateway internal reference number.

### LatestGatewayInternalResult

- **Field API Name:** `ssot__LatestGatewayInternalResult__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the latest gateway internal result.

### LatestGatewayReferenceNumber

- **Field API Name:** `ssot__LatestGatewayReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the latest gateway reference number.

### LatestGatewayResultCode

- **Field API Name:** `ssot__LatestGatewayResultCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the latest gateway result code.

### LatestGatewayResultCodeDescText

- **Field API Name:** `ssot__LatestGatewayResultCodeDescText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the latest gateway result code desc text.

### LatestPaymentGatewayMessageText

- **Field API Name:** `ssot__LatestPaymentGatewayMessageText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the latest payment gateway message text.

### LegalEntityAccountingPeriodId

- **Field API Name:** `ssot__LegalEntityAccountingPeriodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LegalEntityId

- **Field API Name:** `ssot__LegalEntityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MacAddress

- **Field API Name:** `ssot__MacAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the mac address.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NetAppliedAmount

- **Field API Name:** `ssot__NetAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net applied amount. Do not include currency symbols or commas.

### NetRefundAppliedAmount

- **Field API Name:** `ssot__NetRefundAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net refund applied amount. Do not include currency symbols or commas.

### PaymentAmount

- **Field API Name:** `ssot__PaymentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the payment amount. Do not include currency symbols or commas.

### PaymentEffectiveDate

- **Field API Name:** `ssot__PaymentEffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the payment effective date.

### PaymentMethodObject

- **Field API Name:** `ssot__PaymentMethodObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment method object.

### PaymentMethodObjectId

- **Field API Name:** `ssot__PaymentMethodObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PaymentNumber

- **Field API Name:** `ssot__PaymentNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment number.

### PaymentStatus

- **Field API Name:** `ssot__PaymentStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment status.

### TotalAppliedAmount

- **Field API Name:** `ssot__TotalAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total applied amount. Do not include currency symbols or commas.

### TotalRefundAppliedAmount

- **Field API Name:** `ssot__TotalRefundAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total refund applied amount. Do not include currency symbols or commas.

### TotalRefundUnappliedAmount

- **Field API Name:** `ssot__TotalRefundUnappliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total refund unapplied amount. Do not include currency symbols or commas.

### TotalUnappliedAmount

- **Field API Name:** `ssot__TotalUnappliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total unapplied amount. Do not include currency symbols or commas.
