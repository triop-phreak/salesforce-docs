---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 833ed12062713b16592e0dab6295608569c7b45c64d0a87f1fef446c04b3cca2
title: Rebate Claim DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateclaimdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateclaimdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53de42e7626111e4573a3c81400af2c22145446c679f77b45156f4cda7ca56c6
products:
  - Data 360
---
# Rebate Claim DMO

## Object Properties

**Object API Name:** `ssot__RebateClaim__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApprovedAmount](#approvedamount)
- [CalculatedAmount](#calculatedamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimAmount](#claimamount)
- [ClaimDateTime](#claimdatetime)
- [ClaimedByAccountId](#claimedbyaccountid)
- [ClaimedByAccountReferenceNumber](#claimedbyaccountreferencenumber)
- [ClaimType](#claimtype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OwnerId](#ownerid)
- [ParticipatingAccountId](#participatingaccountid)
- [ParticipatingAccountReferenceNumber](#participatingaccountreferencenumber)
- [ProcessingStatusMessageText](#processingstatusmessagetext)
- [ProductCodeText](#productcodetext)
- [ProductId](#productid)
- [Quantity](#quantity)
- [QuantityUnitofMeasureId](#quantityunitofmeasureid)
- [RebateClaimProcessingStatus](#rebateclaimprocessingstatus)
- [RebateProgramReferenceNumber](#rebateprogramreferencenumber)
- [ReferenceUnitPriceAmount](#referenceunitpriceamount)
- [RetailUnitPriceAmount](#retailunitpriceamount)
- [SalesTransactionIdentifier](#salestransactionidentifier)
- [SaleUnitPriceAmount](#saleunitpriceamount)
- [ShipDateTime](#shipdatetime)
- [ShippingTransactionIdentifier](#shippingtransactionidentifier)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [VehicleId](#vehicleid)

### ApprovedAmount

- **Field API Name:** `ssot__ApprovedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The approved rebate claim amount.

### CalculatedAmount

- **Field API Name:** `ssot__CalculatedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The calculated rebate claim amount.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimAmount

- **Field API Name:** `ssot__ClaimAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount for which rebate is claimed.

### ClaimDateTime

- **Field API Name:** `ssot__ClaimDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the claim is submitted by the claimant.

### ClaimedByAccountId

- **Field API Name:** `ssot__ClaimedByAccountId__c`
- **Data Type:** TEXT
- **Description:** The account of the customer or distributor who is submitting the claim.

### ClaimedByAccountReferenceNumber

- **Field API Name:** `ssot__ClaimedByAccountReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The reference number of the account of the customer or distributor who is submitting the claim.

### ClaimType

- **Field API Name:** `ssot__ClaimType__c`
- **Data Type:** TEXT
- **Description:** The type of the rebate claim. Possible values are: Standard Rebate, Ship and Debit, Vehicle Sales Report.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Rebate Claim.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RebateClaim record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Rebate Claim.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### ParticipatingAccountId

- **Field API Name:** `ssot__ParticipatingAccountId__c`
- **Data Type:** TEXT
- **Description:** The account of a participant in the claim. It can be the ship to/end customer or shipper/ channel partner.

### ParticipatingAccountReferenceNumber

- **Field API Name:** `ssot__ParticipatingAccountReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The reference number of the account of a participant in the claim. It can be the ship to/end customer or shipper/ channel partner.

### ProcessingStatusMessageText

- **Field API Name:** `ssot__ProcessingStatusMessageText__c`
- **Data Type:** TEXT
- **Description:** The message with the details of the rebate claim's processing status when it isn't completed.

### ProductCodeText

- **Field API Name:** `ssot__ProductCodeText__c`
- **Data Type:** TEXT
- **Description:** The reference code of the product for which the rebate claim is submitted.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product for which the rebate claim is submitted.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of the product for which the rebate claim is submitted.

### QuantityUnitofMeasureId

- **Field API Name:** `ssot__QuantityUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the product quantity for which the rebate claim is submitted.

### RebateClaimProcessingStatus

- **Field API Name:** `ssot__RebateClaimProcessingStatus__c`
- **Data Type:** TEXT
- **Description:** The processing status of the rebate claim.

### RebateProgramReferenceNumber

- **Field API Name:** `ssot__RebateProgramReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The reference number of the rebate program.

### ReferenceUnitPriceAmount

- **Field API Name:** `ssot__ReferenceUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The price of a product unit that's agreed upon between the manufacturer and the claimant by the manufacturer and the distributor or the manufacturer and the customer for the rebate claim.

### RetailUnitPriceAmount

- **Field API Name:** `ssot__RetailUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The price at which the claimant bought the product.

### SalesTransactionIdentifier

- **Field API Name:** `ssot__SalesTransactionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the transaction between the manufacturer and distributor.

### SaleUnitPriceAmount

- **Field API Name:** `ssot__SaleUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The original price at which a product unit is sold to the customer by the manufacturer.

### ShipDateTime

- **Field API Name:** `ssot__ShipDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the product was shipped to end customer.

### ShippingTransactionIdentifier

- **Field API Name:** `ssot__ShippingTransactionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the transaction between distributor and end customer or ship to account.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount adjusted on the rebate claim.

### VehicleId

- **Field API Name:** `ssot__VehicleId__c`
- **Data Type:** TEXT
- **Description:** The vehicle that's associated with the rebait claim.
