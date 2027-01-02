---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 896d851176515b732699f4b52c49aac3de4ab4f1a9cc270ace71310922c1fc40
title: Competitor Invoice Line DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-competitorinvoicelinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competitorinvoicelinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ec4fd399a269b87777ca3204be7995bd09076c5d92fdaaa77057018b0d0756
products:
  - Data 360
---
# Competitor Invoice Line DMO

Represents each charge, credit, discount, fee, usage, or service line extracted from a competitor invoice.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__CompetitorInvoiceLineDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompetitorInvoiceId** has a FOREIGNKEY relationship with the [Competitor Invoice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competitorinvoicedmo-dmo.md) `Id` field.
- **ParentLineItemId** has a FOREIGNKEY relationship with the [Competitor Invoice Line DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competitorinvoicelinedmo-dmo.md) `Id` field.
- **CompetitiveProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [BilledAmt](#billedamt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompetitiveProductId](#competitiveproductid)
- [CompetitiveProductName](#competitiveproductname)
- [CompetitorInvoiceId](#competitorinvoiceid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsBilled](#isbilled)
- [KQ_CompetitiveProductId](#kq_competitiveproductid)
- [KQ_CompetitorInvoiceId](#kq_competitorinvoiceid)
- [KQ_Id](#kq_id)
- [KQ_ParentLineItemId](#kq_parentlineitemid)
- [LineName](#linename)
- [ParentLineItemId](#parentlineitemid)
- [PeriodEndDate](#periodenddate)
- [PeriodStartDate](#periodstartdate)
- [PromoDurationMonth](#promodurationmonth)
- [PromoExpiryDate](#promoexpirydate)
- [PromoRemainingMonth](#promoremainingmonth)
- [Quantity](#quantity)
- [RateType](#ratetype)
- [RemainingInstallmentCount](#remaininginstallmentcount)
- [ServiceInstanceIdentifier](#serviceinstanceidentifier)
- [ServiceType](#servicetype)
- [TotalInstallmentCount](#totalinstallmentcount)

### BilledAmt

- **Field API Name:** `std__BilledAmt__c`
- **Data Type:** CURRENCY
- **Description:** The signed billed value. It is negative for discounts and credits.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompetitiveProductId

- **Field API Name:** `std__CompetitiveProductId__c`
- **Data Type:** TEXT
- **Description:** The competitive product associated with the competitor invoice line.

### CompetitiveProductName

- **Field API Name:** `std__CompetitiveProductName__c`
- **Data Type:** TEXT
- **Description:** The name of the competitor product or service associated with the item.

### CompetitorInvoiceId

- **Field API Name:** `std__CompetitorInvoiceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the parent competitor bill record.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `std__Description__c`
- **Data Type:** TEXT
- **Description:** A description of the billed charge, credit, or service.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** A system-generated unique identifier for the competitor bill line item.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBilled

- **Field API Name:** `std__IsBilled__c`
- **Data Type:** BOOLEAN
- **Description:** Evaluates to true when this line appears on the competitor bill.

### KQ_CompetitiveProductId

- **Field API Name:** `std__KQ_CompetitiveProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompetitorInvoiceId

- **Field API Name:** `std__KQ_CompetitorInvoiceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ParentLineItemId

- **Field API Name:** `std__KQ_ParentLineItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LineName

- **Field API Name:** `std__LineName__c`
- **Data Type:** TEXT
- **Description:** The line-item name printed on the competitor bill.

### ParentLineItemId

- **Field API Name:** `std__ParentLineItemId__c`
- **Data Type:** TEXT
- **Description:** The optional parent line item ID for a discount, charge, or group linkage.

### PeriodEndDate

- **Field API Name:** `std__PeriodEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the billed line-item period.

### PeriodStartDate

- **Field API Name:** `std__PeriodStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the billed line-item period.

### PromoDurationMonth

- **Field API Name:** `std__PromoDurationMonth__c`
- **Data Type:** DOUBLE
- **Description:** The overall promotional offer duration, in months.

### PromoExpiryDate

- **Field API Name:** `std__PromoExpiryDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this line item's promotion expires.

### PromoRemainingMonth

- **Field API Name:** `std__PromoRemainingMonth__c`
- **Data Type:** DOUBLE
- **Description:** The number of remaining promotional months for the switching window.

### Quantity

- **Field API Name:** `std__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of billed units, devices, or subscriptions.

### RateType

- **Field API Name:** `std__RateType__c`
- **Data Type:** TEXT
- **Description:** The rate classification: recurring, oneTime, usage, discount, credit, adjustment, or fee.

### RemainingInstallmentCount

- **Field API Name:** `std__RemainingInstallmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of outstanding equipment financing installments.

### ServiceInstanceIdentifier

- **Field API Name:** `std__ServiceInstanceIdentifier__c`
- **Data Type:** TEXT
- **Description:** The MSISDN circuit identifier or service grouping key.

### ServiceType

- **Field API Name:** `std__ServiceType__c`
- **Data Type:** TEXT
- **Description:** The service category, such as mobile, broadband, TV, or voice.

### TotalInstallmentCount

- **Field API Name:** `std__TotalInstallmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of financing installments for equipment.
