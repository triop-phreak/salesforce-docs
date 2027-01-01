---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8185f2ec1c187c1fa7eb2e0ee739acc8e3c550e3bf76b1de6ef9dc2c82875aa7
title: Consumer Goods Cloud Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_data_cloud_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_data_cloud_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a1fea5caa99670609376ccece5f7ba4adc08179fc427afc9495aaaa71879ae
description: When you set up and Install the Consumer Goods Cloud Data Kit and deploy the data streams, you get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Cloud Data Model Objects

When you set up and Install the Consumer Goods Cloud Data Kit and deploy the data streams, you get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Your data is mapped to these required DMO attributes.

Data Lake Object Mappings for Retail Execution Enhanced, [See here](https://developer.salesforce.com/docs/industries/retail-api/guide/c360dm-standard-mappings.html).

Data Lake Object Mappings for Retail Execution Base:

   
| DLO Name | DLO Attribute | DMO Name | DMO Attribute |
| --- | --- | --- | --- |
| Account | Employees | Account | Employee Count |
| Account | Account Name | Account | Account Name |
| Account | Industry | Account | Primary Industry |
| Account | Created Date | Account | Created Date |
| Account | Account Number | Account | Account Number |
| Account | Photo URL | Account | Profile Image URL |
| Account | Account Source | Account | Account Source |
| Account | Last Modified Date | Account | Last Modified Date |
| Account | Account Type | Account | Account Type |
| Account | Account Description | Account | Account Description |
| Account | Last Activity | Account | Last Activity Date |
| Account | Annual Revenue | Account | Annual Revenue Amount |
| Account | Website | Account | Website |
| Account | Account Phone | Account | Sales Phone |
| Account | Account Fax | Account | Fax Phone |
| Account | Account ID | Account | Account Id |
| Account | Last Modified By ID | Account | Last Modified By |
| Account | Parent Account ID | Account Relationship | Account |
| Account | Account ID | Account Relationship | Related Account |
| Account | Account ID | Account Relationship | Account Relationship Id |
| Account\_Billing\_Address\_dlo | BillingCity | Contact Point Address | City |
| Account\_Billing\_Address\_dlo | BillingPostalCode | Contact Point Address | Postal Code |
| Account\_Billing\_Address\_dlo | BillingLatitude | Contact Point Address | Geo Latitude |
| Account\_Billing\_Address\_dlo | Address\_Id | Contact Point Address | Contact Point Address Id |
| Account\_Billing\_Address\_dlo | BillingStreet | Contact Point Address | Address Line 1 |
| Account\_Billing\_Address\_dlo | BillingLongitude | Contact Point Address | Geo Longitude |
| Account\_Billing\_Address\_dlo | BillingCountry | Contact Point Address | Country |
| Account\_Billing\_Address\_dlo | BillingState | Contact Point Address | State Province |
| Account\_Shipping\_Address\_dlo | ShippingLatitude | Contact Point Address | Geo Latitude |
| Account\_Shipping\_Address\_dlo | ShippingPostalCode | Contact Point Address | Postal Code |
| Account\_Shipping\_Address\_dlo | ShippingCountry | Contact Point Address | Country |
| Account\_Shipping\_Address\_dlo | ShippingLongitude | Contact Point Address | Geo Longitude |
| Account\_Shipping\_Address\_dlo | ShippingState | Contact Point Address | State Province |
| Account\_Shipping\_Address\_dlo | Address\_Id | Contact Point Address | Contact Point Address Id |
| Account\_Shipping\_Address\_dlo | ShippingStreet | Contact Point Address | Address Line 1 |
| Account\_Shipping\_Address\_dlo | ShippingCity | Contact Point Address | City |
| Address | Longitude | Address | Longitude |
| Address | Country | Address | Country Name |
| Address | Address | Address | Address Line 1 |
| Address | Zip/Postal Code | Address | Postal Code |
| Address | Address Type | Address | Address Type |
| Address | Address ID | Address | Address Id |
| Address | Latitude | Address | Latitude |
| Address | State/Province | Address | State Province Name |
| Address | City | Address | City Name |
| AssessmentIndicatorDefinition | Description | Assessment Indicator Definition | Description |
| AssessmentIndicatorDefinition | Indicator Field Type | Assessment Indicator Definition | Indicator Data Type |
| AssessmentIndicatorDefinition | Assessment Indicator Definition ID | Assessment Indicator Definition | Assessment Indicator Definition Id |
| AssessmentIndicatorDefinition | Name | Assessment Indicator Definition | Name |
| AssessmentTask | End Time | Assessment Task | Completion DateTime |
| AssessmentTask | Status | Assessment Task | Task Status |
| AssessmentTask | Name | Assessment Task | Name |
| AssessmentTask | Assessment Task ID | Assessment Task | Assessment Task Id |
| AssessmentTask | Sequence | Assessment Task | Sequence Number |
| AssessmentTask | Task Type | Assessment Task | Task Type |
| AssessmentTask | Description | Assessment Task | Description |
| AssessmentTask | Assessment Task Definition ID | Assessment Task | Assessment Task Definition |
| AssessmentTask | Visit ID | Assessment Task | Related To Item |
| AssessmentTask | Start Time | Assessment Task | Start Date Time |
| AssessmentTask | Is Required Boolean Value | Assessment Task | Mandatory |
| AssessmentTaskDefinition | Assessment Task Definition Description | Assessment Task Definition | Description |
| AssessmentTaskDefinition | Assessment Task Definition Task Type | Assessment Task Definition | Category |
| AssessmentTaskDefinition | Assessment Task Definition ID | Assessment Task Definition | Assessment Task Definition Id |
| AssessmentTaskIndDefinition | Assessment Task Indicator Definition ID | Assessment Task Indicator Definition | Assessment Task Indicator Definition Id |
| AssessmentTaskIndDefinition | Assessment Task Definition ID | Assessment Task Indicator Definition | Assessment Task Definition |
| AssessmentTaskIndDefinition | Assessment Indicator Definition ID | Assessment Task Indicator Definition | Assessment Indicator Definition |
| AssessmentTaskIndDefinition | Name | Assessment Task Indicator Definition | Name |
| AssessmentTaskOrder | Retail Store ID | Assessment Task Order | Retail Store |
| AssessmentTaskOrder | Order ID | Assessment Task Order | Sales Order |
| AssessmentTaskOrder | Assessment Task Order ID | Assessment Task Order | Assessment Task Purchase Order |
| AssessmentTaskOrder | Name | Assessment Task Order | Name |
| AssessmentTaskOrder | Assessment Task ID | Assessment Task Order | Assessment Task |
| Assortment | Description | Assortment | Description |
| Assortment | Assortment ID | Assortment | Assortment Id |
| Assortment | Name | Assortment | Name |
| AssortmentProduct | Assortment ID | Assortment Product | Assortment |
| AssortmentProduct | Assortment Product ID | Assortment Product | Assortment Product Id |
| AssortmentProduct | Product ID | Assortment Product | Product |
| InStoreLocation | In-store Location Type | In Store Location | Type |
| InStoreLocation | In-store Location ID | In Store Location | In Store Location Id |
| InStoreLocation | Retail Store ID | In Store Location | Retail Store |
| InStoreLocation | Name | In Store Location | Name |
| InStoreLocation | Category | In Store Location | Category |
| InStoreLocation | Description | In Store Location | Description |
| InStoreLocation | Image ID | In Store Location | Planogram |
| InStoreLocation | Location ID | In Store Location | Location |
| Location | Inventory Location | Location | Is Inventory Location |
| Location | Parent Location ID | Location | Parent Location ID |
| Location | Location Name | Location | Name |
| Location | Longitude | Location | Longitude |
| Location | Remodel End Date | Location | Remodel End Date |
| Location | Root Location ID | Location | Root Location |
| Location | Location ID | Location | Location ID |
| Location | Construction End Date | Location | Construction End Date |
| Location | Time Zone | Location | Time Zone |
| Location | Latitude | Location | Latitude |
| Location | System Modstamp | Location | System Modified Stamp |
| Location | Possession Date | Location | Possession Date |
| Location | Construction Start Date | Location | Construction Start Date |
| Location | Open Date | Location | Open Date |
| Location | Close Date | Location | Close Date |
| Location | Created Date | Location | Created Date |
| Location | Remodel Start Date | Location | Remodel Start Date |
| Location | Last Modified By ID | Location | Last Modified By |
| Location | Last Modified Date | Location | Last Modified Date |
| Location | Created By ID | Location | Created By |
| Location | Description | Location | Description |
| Location | Location Type | Location | Location Type |
| Location | Mobile Location | Location | Is Mobile Location |
| Location | Owner ID | Location | Owner |
| Order | Last Modified Date | Sales Order | Last Modified Date |
| Order | Order ID | Sales Order | Sales Order Id |
| Order | Activated By ID | Sales Order | Activated By User |
| Order | Order Type | Sales Order | Sales Order Type |
| Order | Owner ID | Sales Order | Owner User Id |
| Order | Order Number | Sales Order | Order Number |
| Order | Created Date | Sales Order | Created Date |
| Order | Status | Sales Order | Sales Order Status |
| Order | Order End Date | Sales Order | Order End Date |
| Order | Company Authorized By ID | Sales Order | CompanyAuthorizedBy |
| Order | Customer Authorized By ID | Sales Order | CustomerAuthorizedBy |
| Order | Description | Sales Order | Description |
| Order | Account ID | Sales Order | Sold To Customer |
| Order | Order Start Date | Sales Order | Order Start Date |
| Order | Order Name | Sales Order | Name |
| Order | Contract ID | Sales Order | Contract |
| Order | Order Amount | Sales Order | Total Amount |
| Order | Ship To Contact ID | Sales Order | Ship To Contact |
| Order\_Billing\_Address\_dlo | Address\_Id | Contact Point Address | Contact Point Address Id |
| Order\_Billing\_Address\_dlo | BillingCity | Contact Point Address | City |
| Order\_Billing\_Address\_dlo | BillingLatitude | Contact Point Address | Geo Latitude |
| Order\_Billing\_Address\_dlo | BillingLongitude | Contact Point Address | Geo Longitude |
| Order\_Billing\_Address\_dlo | BillingCountry | Contact Point Address | Country |
| Order\_Billing\_Address\_dlo | BillingState | Contact Point Address | State Province |
| Order\_Billing\_Address\_dlo | BillingStreet | Contact Point Address | Address Line 1 |
| Order\_Billing\_Address\_dlo | BillingPostalCode | Contact Point Address | Postal Code |
| Order\_Shipping\_Address\_dlo | ShippingState | Contact Point Address | State Province |
| Order\_Shipping\_Address\_dlo | ShippingCity | Contact Point Address | City |
| Order\_Shipping\_Address\_dlo | ShippingLongitude | Contact Point Address | Geo Longitude |
| Order\_Shipping\_Address\_dlo | ShippingPostalCode | Contact Point Address | Postal Code |
| Order\_Shipping\_Address\_dlo | ShippingStreet | Contact Point Address | Address Line 1 |
| Order\_Shipping\_Address\_dlo | Address\_Id | Contact Point Address | Contact Point Address Id |
| Order\_Shipping\_Address\_dlo | ShippingCountry | Contact Point Address | Country |
| Order\_Shipping\_Address\_dlo | ShippingLatitude | Contact Point Address | Geo Latitude |
| OrderItem | List Price | Sales Order Product | List Price Amount |
| OrderItem | Last Modified Date | Sales Order Product | Last Modified Date |
| OrderItem | Unit Price | Sales Order Product | Unit Price Amount |
| OrderItem | Order Product ID | Sales Order Product | Sales Order Product |
| OrderItem | Total Price | Sales Order Product | Total Price Amount |
| OrderItem | Quantity | Sales Order Product | Ordered Quantity |
| OrderItem | Price Book Entry ID | Sales Order Product | Pricebook Entry |
| OrderItem | Available Quantity | Sales Order Product | Available Quantity |
| OrderItem | Order ID | Sales Order Product | Sales Order |
| OrderItem | Line Description | Sales Order Product | Description |
| OrderItem | End Date | Sales Order Product | Requested End Date |
| OrderItem | Product ID | Sales Order Product | Product |
| OrderItem | Created Date | Sales Order Product | Created Date |
| OrderItem | Order Product Number | Sales Order Product | Order Product Number |
| OrderItem | Original Order Item ID | Sales Order Product | Original Order Product |
| Product2 | Product Name | Product | Product Name |
| Product2 | Product Description | Product | Product Description |
| Product2 | Active | Product | Product Status |
| Product2 | Product SKU | Product | Product SKU |
| Product2 | Product ID | Product | Product Id |
| Product2 | Product Family | Product | Product Family |
| Product2 | Quantity Unit of Measure | Product | Quantity Unit Of Measure |
| Product2 | Product ID | Product Related Component | Product Related Component Id |
| Product2 | Product ID | Product Related Product | Product Related Product Id |
| ProductCategory | Show In Menu | Product Category | Is Navigational |
| ProductCategory | Last Modified Date | Product Category | Last Modified Date |
| ProductCategory | Category ID | Product Category | Product Category Id |
| ProductCategory | Created Date | Product Category | Created Date |
| ProductCategory | Description | Product Category | Description |
| ProductCategory | Catalog ID | Product Category | Product Catalog |
| ProductCategory | Name | Product Category | Category Name |
| Promotion | Created Date | Promotion | Created Date |
| Promotion | Method | Promotion | Promotion Method |
| Promotion | Owner ID | Promotion | Owner |
| Promotion | Objective | Promotion | Objective |
| Promotion | Description | Promotion | Description |
| Promotion | Start Date | Promotion | Start Date |
| Promotion | End Date | Promotion | End Date |
| Promotion | Last Modified Date | Promotion | Last Modified Date |
| Promotion | Name | Promotion | Name |
| Promotion | Active | Promotion | Is Active |
| Promotion | Category | Promotion | Promotion Class |
| Promotion | Promotion ID | Promotion | Promotion Id |
| RetailLocationGroup | Retail Store Group ID | Retail Store Group | Retail Store Group Id |
| RetailLocationGroup | Name | Retail Store Group | Name |
| RetailStore | Recommended Visit Frequency | Retail Store | Recommended Visit Frequency |
| RetailStore | Delivery Frequency | Retail Store | Delivery Frequency |
| RetailStore | Operating Hour ID | Retail Store | Preferred Visit Hours |
| RetailStore | Retail Store ID | Retail Store | Retail Store Id |
| RetailStore | Priority | Retail Store | Priority |
| RetailStore | Contact ID | Retail Store | Primary Contact |
| RetailStore | Payment Method | Retail Store | Payment Method |
| RetailStore | Description | Retail Store | Description |
| RetailStore | Account ID | Retail Store | Account |
| RetailStore | Delivery Method | Retail Store | Delivery Method |
| RetailStore | Retail Store Group ID | Retail Store | Retail Location Group |
| RetailStore | Delivery Frequency Type | Retail Store | Delivery Frequency Type |
| RetailStore | Recommended Visit Frequency Type | Retail Store | Recommended Visit Frequency Type |
| RetailStore | Store Type | Retail Store | Retail Store Type |
| RetailStore | Name | Retail Store | Name |
| RetailVisitKpi | Custom Context Record Name | Retail Visit KPI | Source Context Object Record |
| RetailVisitKpi | Custom Context ID | Retail Visit KPI | Source Context Object |
| RetailVisitKpi | Primary Display Order | Retail Visit KPI | Display Order |
| RetailVisitKpi | Unit of Measure | Retail Visit KPI | Unit Of Measure |
| RetailVisitKpi | Name | Retail Visit KPI | Name |
| RetailVisitKpi | Category ID | Retail Visit KPI | Product Category |
| RetailVisitKpi | In-store Location ID | Retail Visit KPI | In Store Location |
| RetailVisitKpi | Visit ID | Retail Visit KPI | Visit |
| RetailVisitKpi | Image ID | Retail Visit KPI | Planogram |
| RetailVisitKpi | Promotion ID | Retail Visit KPI | Promotion |
| RetailVisitKpi | Assessment Indicator Definition ID | Retail Visit KPI | Assessment Indicator Definition |
| RetailVisitKpi | Retail Visit KPI ID | Retail Visit KPI | Retail Visit KPI Id |
| RetailVisitKpi | Product ID | Retail Visit KPI | Product |
| RetailVisitKpi | Assessment Task ID | Retail Visit KPI | Assessment Task |
| RetailVisitKpi | Target Value Data Type | Retail Visit KPI | Target Value Data Type |
| RetailVisitKpi | Target Value | Retail Visit KPI | Target Value |
| RetailVisitKpi | Actual Value | Retail Visit KPI | Actual Value |
| RetailVisitKpi | Actual Value Data Type | Retail Visit KPI | Actual Value Data Type |
| StoreAssortment | Account ID | Assortment Assignment | Account |
| StoreAssortment | Store Assortment ID | Assortment Assignment | Assortment Assignment Id |
| StoreAssortment | Assortment ID | Assortment Assignment | Assortment |
| StoreAssortment | Name | Assortment Assignment | Name |
| StoreAssortment | Effective Start Date | Assortment Assignment | Start Date |
| StoreAssortment | Effective End Date | Assortment Assignment | End Date |
| StoreAssortment | Retail Store Id | Assortment Assignment | Retail Store |
| StoreAssortment | Retail Store Group Id | Assortment Assignment | Retail Store Group |
| StoreProduct | Retail Store ID | Retail Store Product | Retail Store |
| StoreProduct | Store Product ID | Retail Store Product | Retail Store Product Id |
| StoreProduct | Name | Retail Store Product | Name |
| StoreProduct | Account ID | Retail Store Product | Account |
| StoreProduct | Default Order Quantity | Retail Store Product | Default Product Quantity |
| StoreProduct | Product ID | Retail Store Product | Product |
| StoreProduct | In-store Location ID | Retail Store Product | In Store Location |
| StoreProduct | Start Date Only | Retail Store Product | Start Date |
| StoreProduct | End Date Only | Retail Store Product | End Date |
| StoreProduct | Is Favorite Boolean Value | Retail Store Product | Top Selling Product |
| Visit | Last Modified Date | Location | Last Modified Date |
| Visit | Name | Location | Name |
| Visit | Created Date | Location | Created Date |
| Visit | Location ID | Location | Location Id |
| Visit | Status | Visit | Status |
| Visit | Account ID | Visit | Account |
| Visit | Actual Start Time | Visit | Actual Visit Start Time |
| Visit | Planned Start Time | Visit | Planned Visit Start Time |
| Visit | Visit ID | Visit | Visit Id |
| Visit | Name | Visit | Name |
| Visit | Responsible | Visit | Status Reason |
| Visit | Actual End Time | Visit | Actual Visit End Time |
| Visit | Visit Priority | Visit | Priority |
| Visit | Visitor ID | Visit | Visitor Record |
| Visit | Visitor ID | Visit | Visitor Record Object |
| Visit | Planned End Time | Visit | Planned Visit End Time |
| Visit | Place ID | Visit | Place Record Object |