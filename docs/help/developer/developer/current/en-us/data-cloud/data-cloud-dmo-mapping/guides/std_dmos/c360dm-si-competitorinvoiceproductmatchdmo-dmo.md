---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8700119556b29aecf9d6236e67063c21603d044c5ae8a5210994f6c28644981e
title: Competitor Invoice Product Match DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-competitorinvoiceproductmatchdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competitorinvoiceproductmatchdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0b0beba5355590f408870daa3eb12d0027775b53e8e5d2d7ed4ddcbdb3579e
products:
  - Data 360
---
# Competitor Invoice Product Match DMO

Records each recommended comparable product offer and its evaluation, savings, lifecycle status, and customer decision for a competitor invoice.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__CompetitorInvoiceProductMatchDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompetitorInvoiceId** has a FOREIGNKEY relationship with the [Competitor Invoice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competitorinvoicedmo-dmo.md) `Id` field.
- **RecommendedProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **CompetitiveProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompetitiveProductId](#competitiveproductid)
- [CompetitorInvoiceId](#competitorinvoiceid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionDateTime](#decisiondatetime)
- [EstimatedSavingsAmt](#estimatedsavingsamt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompetitiveProductId](#kq_competitiveproductid)
- [KQ_CompetitorInvoiceId](#kq_competitorinvoiceid)
- [KQ_Id](#kq_id)
- [KQ_RecommendedProductId](#kq_recommendedproductid)
- [MatchConfidencePercent](#matchconfidencepercent)
- [MatchRationaleText](#matchrationaletext)
- [MatchType](#matchtype)
- [RecommendationDateTime](#recommendationdatetime)
- [RecommendedPriceAmt](#recommendedpriceamt)
- [RecommendedProductId](#recommendedproductid)
- [RecommendedProductName](#recommendedproductname)
- [RejectionReasonCategory](#rejectionreasoncategory)
- [RejectionReasonText](#rejectionreasontext)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompetitiveProductId

- **Field API Name:** `std__CompetitiveProductId__c`
- **Data Type:** TEXT
- **Description:** The competitive product associated with the record. Foreign key referencing the Product record that has isCompetitiveProduct set to true.

### CompetitorInvoiceId

- **Field API Name:** `std__CompetitorInvoiceId__c`
- **Data Type:** TEXT
- **Description:** The competitor invoice ID associated with the record.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecisionDateTime

- **Field API Name:** `std__DecisionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the customer accepted or rejected the recommended offer.

### EstimatedSavingsAmt

- **Field API Name:** `std__EstimatedSavingsAmt__c`
- **Data Type:** CURRENCY
- **Description:** The difference between the competitor bill amount and the recommended offer price, representing estimated customer savings over a comparable billing period.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** A unique system-generated ID for each competitor bill offer match record, used to distinguish multiple recommendations associated with the same uploaded bill.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_RecommendedProductId

- **Field API Name:** `std__KQ_RecommendedProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MatchConfidencePercent

- **Field API Name:** `std__MatchConfidencePercent__c`
- **Data Type:** PERCENT
- **Description:** The confidence score produced by the offer matching process.

### MatchRationaleText

- **Field API Name:** `std__MatchRationaleText__c`
- **Data Type:** TEXT
- **Description:** An explanation generated by the matching process that describes why the recommended product is appropriate and how its price or benefits compare with the competitor offering.

### MatchType

- **Field API Name:** `std__MatchType__c`
- **Data Type:** TEXT
- **Description:** The classification of how the recommended offer compares with the competitor offering, such as price for a lower-cost plan or value-add for additional benefits.

### RecommendationDateTime

- **Field API Name:** `std__RecommendationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the offer matching process generated the recommendation.

### RecommendedPriceAmt

- **Field API Name:** `std__RecommendedPriceAmt__c`
- **Data Type:** CURRENCY
- **Description:** The price of the recommended product or service offer in the applicable billing currency, used to compare the recommendation with the amount on the competitor bill.

### RecommendedProductId

- **Field API Name:** `std__RecommendedProductId__c`
- **Data Type:** TEXT
- **Description:** The recommended product associated with the record.

### RecommendedProductName

- **Field API Name:** `std__RecommendedProductName__c`
- **Data Type:** TEXT
- **Description:** The name of the recommended product or plan.

### RejectionReasonCategory

- **Field API Name:** `std__RejectionReasonCategory__c`
- **Data Type:** TEXT
- **Description:** The standardized rejection reason category selected for an offer declined by the customer, such as price, missing features, contract restrictions, timing, or provider preference.

### RejectionReasonText

- **Field API Name:** `std__RejectionReasonText__c`
- **Data Type:** TEXT
- **Description:** A free-form explanation supplied by the customer describing why they rejected the recommended offer, including additional details beyond the predefined rejection category.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** The current lifecycle status of the recommended offer, indicating whether the customer decision is pending or the recommendation has been accepted or rejected.
