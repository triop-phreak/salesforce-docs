---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85e1eca5a71769aaf032023a3270eb53e5b49711886c39931908c9cac6e14fdc
title: Consumer Goods Cloud Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_data_cloud_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_cloud_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb88145db9c17bf9cba2773314202137bcec8c19b5c0d587958a42168ad233d
description: When you set up and Install the Consumer Goods Cloud Data Kit and deploy the data streams, you get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Cloud Data Model Objects

When you set up and Install the Consumer Goods Cloud Data Kit and deploy the data streams, you get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Your data is mapped to these DMO attributes.

   
| DLO Name | DLO Attribute | DMO Name | DMO Attribute |
| --- | --- | --- | --- |
| Account | Account Number | Account | Account Number |
| Account | Annual Revenue | Account | Annual Revenue Amount |
| Account | Website | Account | Website |
| Account | Account ID | Account | Account Id |
| Account | Email | Account | ContactPointEmailId |
| Account | Last Modified By ID | Account | Last Modified By |
| Account | Created Date | Account | Created Date |
| Account | Account Description | Account | Account Description |
| Account | Account Source | Account | Account Source |
| Account | Account Fax | Account | Fax Phone |
| Account | External Id | Account | External Record Id |
| Account | Employees | Account | Employee Count |
| Account | Last Modified Date | Account | Last Modified Date |
| Account | Photo URL | Account | Profile Image URL |
| Account | Account Type | Account | Account Type |
| Account | Last Activity | Account | Last Activity Date |
| Account | Name 2 | Account | Alternate Name |
| Account | Account Phone | Account | Sales Phone |
| Account | Account Name | Account | Account Name |
| Account | Industry | Account | Primary Industry |
| Account | Sales Org | Account | Business Unit |
| Account | Account ID | Account Relationship | Account Relationship Id |
| Account | Account ID | Account Relationship | Related Account |
| Account | Parent Account ID | Account Relationship | Account |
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
| Assortment | Description | Assortment | Description |
| Assortment | Assortment ID | Assortment | Assortment Id |
| Assortment | Name | Assortment | Name |
| Assortment | Sales Org | Assortment | Business Unit |
| Assortment | Valid Thru | Assortment | Effective End Date |
| Assortment | Valid From | Assortment | Effective Start Date |
| Assortment | Is Obligatory | Assortment | Is Obligatory |
| AssortmentProduct | Valid Thru | Assortment Product | Effective End Date |
| AssortmentProduct | Distribution | Assortment Product | Product Distribution Status |
| AssortmentProduct | Facings | Assortment Product | Product Facing Value |
| AssortmentProduct | Valid From | Assortment Product | Effective Start Date |
| AssortmentProduct | Assortment ID | Assortment Product | Assortment |
| AssortmentProduct | Assortment Product ID | Assortment Product | Assortment Product Id |
| AssortmentProduct | Price | Assortment Product | Product Selling Price |
| AssortmentProduct | Product ID | Assortment Product | Product |
| AssortmentProduct | Active | Assortment Product | Active |
| Bill\_To\_Role\_dlo | Effective Start Date | Account Role | Effective Start Date |
| Bill\_To\_Role\_dlo | Account Role Id | Account Role | Account Role Id |
| Bill\_To\_Role\_dlo | Effective End Date | Account Role | Effective End Date |
| Bill\_To\_Role\_dlo | Account Role Type | Account Role | Account Role Type |
| Bill\_To\_Role\_dlo | Account | Account Role | Account |
| Broker\_Role\_dlo | Effective Start Date | Account Role | Effective Start Date |
| Broker\_Role\_dlo | Account | Account Role | Account |
| Broker\_Role\_dlo | Effective End Date | Account Role | Effective End Date |
| Broker\_Role\_dlo | Account Role Type | Account Role | Account Role Type |
| Broker\_Role\_dlo | Account Role Id | Account Role | Account Role Id |
| cgcloud\_\_Account\_Extension\_\_c | Class Of Trade | Account | Trade Classification Type |
| cgcloud\_\_Account\_Extension\_\_c | Customer | Account | Account Id |
| cgcloud\_\_Account\_Extension\_\_c | Sales Org | Account | Business Unit |
| cgcloud\_\_Account\_Extension\_\_c | Payment Mode | Account | Auto Payment Method |
| cgcloud\_\_Account\_Extension\_\_c | RBF Overdraw % | Account | Rate Based Funding Overdraw Percentage |
| cgcloud\_\_Account\_Extension\_\_c | Last Visit Date | Account | Last Visit Date |
| cgcloud\_\_Account\_Extension\_\_c | Last Modified Date | Account | Last Modified Date |
| cgcloud\_\_Account\_Extension\_\_c | Created Date | Account | Created Date |
| cgcloud\_\_Account\_Extension\_\_c | Payer Role Overall Credit Limit | Account | Credit Limit |
| cgcloud\_\_Account\_Extension\_\_c | Fixed Overdraw % | Account | Fixed Funding Overdraw Percentage |
| cgcloud\_\_Account\_Extension\_\_c | Tax Jurisdiction Code | Account | Tax Payment Jurisdiction Code |
| cgcloud\_\_Account\_Extension\_\_c | Company Type | Account | Account Business Type |
| cgcloud\_\_Account\_Extension\_\_c | Payer Role Credit Rating | Account | Credit Rating Type |
| cgcloud\_\_Account\_Extension\_\_c | Credit Blocked | Account | Credit Blocked |
| cgcloud\_\_Account\_Relationship\_\_c | Self Relationship String Value | Account Relationship | Self Relationship |
| cgcloud\_\_Account\_Relationship\_\_c | Record ID | Account Relationship | Account Relationship Id |
| cgcloud\_\_Account\_Relationship\_\_c | Related Customer | Account Relationship | Related Account |
| cgcloud\_\_Account\_Relationship\_\_c | Customer | Account Relationship | Account |
| cgcloud\_\_Account\_Relationship\_\_c | End Date | Account Relationship | Effective End Date |
| cgcloud\_\_Account\_Relationship\_\_c | Start Date | Account Relationship | Effective Start Date |
| cgcloud\_\_Account\_Relationship\_\_c | Relationship Type | Account Relationship | Account Relationship Role |
| cgcloud\_\_Account\_Relationship\_\_c | Primary Relationship String Value | Account Relationship | Primary Relationship |
| cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Child Customer | Account Relationship | Related Account |
| cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Parent Customer | Account Relationship | Account |
| cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Valid From | Account Relationship | Effective Start Date |
| cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Record ID | Account Relationship | Account Relationship Id |
| cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Valid Thru | Account Relationship | Effective End Date |
| cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Parent Relationship Role | Account Relationship | Account Relationship Role |
| cgcloud\_\_Order\_\_c | Pricing Date | Sales Order | Price Date |
| cgcloud\_\_Order\_\_c | Bill Recipient Customer | Sales Order | Bill To Account |
| cgcloud\_\_Order\_\_c | Total Value/Gross | Sales Order | Total Amount |
| cgcloud\_\_Order\_\_c | Payment Reason | Sales Order | Payment Adjustment Reason |
| cgcloud\_\_Order\_\_c | Order Date | Sales Order | Confirmation Date |
| cgcloud\_\_Order\_\_c | Customer Order Id | Sales Order | External Record Id |
| cgcloud\_\_Order\_\_c | Customer | Sales Order | Sold To Customer |
| cgcloud\_\_Order\_\_c | Order Name | Sales Order | Name |
| cgcloud\_\_Order\_\_c | Currency | Sales Order | Currency Code |
| cgcloud\_\_Order\_\_c | Created Date | Sales Order | Create Date |
| cgcloud\_\_Order\_\_c | Record ID | Sales Order | Sales Order Id |
| cgcloud\_\_Order\_\_c | Payer | Sales Order | Payer Account |
| cgcloud\_\_Order\_\_c | Order Id | Sales Order | Order Number |
| cgcloud\_\_Order\_\_c | Paid Amount | Sales Order | Paid Amount |
| cgcloud\_\_Order\_\_c | Delivery Date | Sales Order | Planned Delivery Date |
| cgcloud\_\_Order\_\_c | Owner ID | Sales Order | Owner User Id |
| cgcloud\_\_Order\_\_c | Delivery Recipient | Sales Order | Ship To Account |
| cgcloud\_\_Order\_\_c | Gross Total Value | Sales Order | Grand Total Amount |
| cgcloud\_\_Order\_\_c | Wholesaler | Sales Order | Wholesaler Account |
| cgcloud\_\_Order\_\_c | Cancel Reason | Sales Order | Status Reason |
| cgcloud\_\_Order\_\_c | Last Modified Date | Sales Order | Last Modified Date |
| cgcloud\_\_Order\_Item\_\_c | Suggested Quantity | Sales Order Product | Recommended Quantity |
| cgcloud\_\_Order\_Item\_\_c | Value | Sales Order Product | Total Unit Price Amount |
| cgcloud\_\_Order\_Item\_\_c | Record ID | Sales Order Product | Sales Order Product |
| cgcloud\_\_Order\_Item\_\_c | Order | Sales Order Product | Sales Order |
| cgcloud\_\_Order\_Item\_\_c | Quantity | Sales Order Product | Allocated Quantity |
| cgcloud\_\_Order\_Item\_\_c | Promotion | Sales Order Product | Promotion |
| cgcloud\_\_Order\_Item\_\_c | Order Item Name | Sales Order Product | Name |
| cgcloud\_\_Order\_Item\_\_c | Special Price | Sales Order Product | Special Unit Price Amount |
| cgcloud\_\_Order\_Item\_\_c | Discount | Sales Order Product | Discount Amount |
| cgcloud\_\_Order\_Item\_\_c | Product | Sales Order Product | Product |
| cgcloud\_\_Order\_Item\_\_c | Price | Sales Order Product | Unit Price Amount |
| cgcloud\_\_Order\_Item\_\_c | Created Date | Sales Order Product | Created Date |
| cgcloud\_\_Order\_Item\_\_c | Parent\_Order\_Item | Sales Order Product | Original Order Product |
| cgcloud\_\_Order\_Item\_\_c | Base Price | Sales Order Product | List Price Amount |
| cgcloud\_\_Order\_Item\_\_c | Promoted String Value | Sales Order Product | Promotional Product |
| cgcloud\_\_Order\_Item\_\_c | Listed String Value | Sales Order Product | Listed Product |
| cgcloud\_\_Order\_Item\_\_c | UoM | Sales Order Product | Allocated Quantity Unit of Measure |
| cgcloud\_\_Order\_Item\_\_c | Parent Type | Sales Order Product | Bonus Product Reason Type |
| cgcloud\_\_Order\_Item\_\_c | Consumer Quantity | Sales Order Product | Ordered Quantity |
| cgcloud\_\_Order\_Item\_\_c | Last Modified Date | Sales Order Product | Last Modified Date |
| cgcloud\_\_Product\_Hierarchy\_\_c | Valid Thru | Product Related Product | To Date |
| cgcloud\_\_Product\_Hierarchy\_\_c | Record ID | Product Related Product | Product Related Product Id |
| cgcloud\_\_Product\_Hierarchy\_\_c | Parent Product | Product Related Product | Parent Product Id |
| cgcloud\_\_Product\_Hierarchy\_\_c | Child Product | Product Related Product | Child Product Id |
| cgcloud\_\_Product\_Hierarchy\_\_c | Valid From | Product Related Product | From Date |
| cgcloud\_\_Promotion\_\_c | DateTime Thru | Promotion | End Date |
| cgcloud\_\_Promotion\_\_c | Comment | Promotion | Notes |
| cgcloud\_\_Promotion\_\_c | Parent Promotion | Promotion | Related Promotion |
| cgcloud\_\_Promotion\_\_c | In-Store Date From | Promotion | In Store Display Start Date |
| cgcloud\_\_Promotion\_\_c | Shipment Date From | Promotion | Shipment Start Date |
| cgcloud\_\_Promotion\_\_c | In-Store Date Thru | Promotion | In Store Display End Date |
| cgcloud\_\_Promotion\_\_c | Promotion Name | Promotion | Name |
| cgcloud\_\_Promotion\_\_c | Shipment Date Thru | Promotion | Shipment End Date |
| cgcloud\_\_Promotion\_\_c | Last Modified Date | Promotion | Last Modified Date |
| cgcloud\_\_Promotion\_\_c | Owner ID | Promotion | Owner |
| cgcloud\_\_Promotion\_\_c | Created Date | Promotion | Created Date |
| cgcloud\_\_Promotion\_\_c | External Id | Promotion | External Record Id |
| cgcloud\_\_Promotion\_\_c | Sales Org | Promotion | Business Unit |
| cgcloud\_\_Promotion\_\_c | Last Modified By ID | Promotion | Last Modified By |
| cgcloud\_\_Promotion\_\_c | DateTime From | Promotion | Start Date |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion | Promotion Id |
| cgcloud\_\_Promotion\_\_c | Phase | Promotion | Promotion Status |
| cgcloud\_\_Promotion\_\_c | Slogan | Promotion | Promotional Message |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion Account | Promotion Account Id |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion Account | Promotion |
| cgcloud\_\_Promotion\_\_c | Anchor Customer | Promotion Account | Account |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion Product | Promotion Product Id |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion Product | Promotion |
| cgcloud\_\_Promotion\_\_c | Effective Brands | Promotion Product | Product |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion Product Category | Promotion Product Category Id |
| cgcloud\_\_Promotion\_\_c | Record ID | Promotion Product Category | Promotion |
| cgcloud\_\_Promotion\_\_c | Effective Categories | Promotion Product Category | Product Category |
| cgcloud\_\_Tactic\_\_c | Sales Org | Promotion Offer | Business Unit |
| cgcloud\_\_Tactic\_\_c | Deleted | Promotion Offer | Deleted |
| cgcloud\_\_Tactic\_\_c | Shipment Date From | Promotion Offer | Shipment Start Date |
| cgcloud\_\_Tactic\_\_c | Record ID | Promotion Offer | Promotion Offer Id |
| cgcloud\_\_Tactic\_\_c | Shipment Date Thru | Promotion Offer | Shipment End Date |
| cgcloud\_\_Tactic\_\_c | Promotion | Promotion Offer | Promotion |
| cgcloud\_\_Tactic\_\_c | In-Store Date From | Promotion Offer | In Store Display Start Date |
| cgcloud\_\_Tactic\_\_c | Date Thru | Promotion Offer | Effective End Date |
| cgcloud\_\_Tactic\_\_c | Tactic Name | Promotion Offer | Name |
| cgcloud\_\_Tactic\_\_c | Comment | Promotion Offer | Description |
| cgcloud\_\_Tactic\_\_c | In-Store Date Thru | Promotion Offer | In Store Display End Date |
| cgcloud\_\_Tactic\_\_c | Date From | Promotion Offer | Effective Start Date |
| cgcloud\_\_Tactic\_Product\_\_c | Deleted | Promotion Offer Product | Deleted |
| cgcloud\_\_Tactic\_Product\_\_c | Promoted Price | Promotion Offer Product | Discount |
| cgcloud\_\_Tactic\_Product\_\_c | Quantity | Promotion Offer Product | Product Quantity |
| cgcloud\_\_Tactic\_Product\_\_c | Sales Org | Promotion Offer Product | Business Unit |
| cgcloud\_\_Tactic\_Product\_\_c | Record ID | Promotion Offer Product | Promotion Offer Product Id |
| cgcloud\_\_Tactic\_Product\_\_c | Tactic | Promotion Offer Product | Promotion Offer |
| cgcloud\_\_Tactic\_Product\_\_c | Product Name | Promotion Offer Product | Name |
| cgcloud\_\_Tactic\_Product\_\_c | Product | Promotion Offer Product | Product |
| cgcloud\_\_Tactic\_Product\_\_c | Description 1 | Promotion Offer Product | Description |
| cgcloud\_\_Tactic\_Product\_\_c | Status | Promotion Offer Product | Status |
| Customer\_Role\_dlo | Effective Start Date | Account Role | Effective Start Date |
| Customer\_Role\_dlo | Effective End Date | Account Role | Effective End Date |
| Customer\_Role\_dlo | Account | Account Role | Account |
| Customer\_Role\_dlo | Account Role Id | Account Role | Account Role Id |
| Customer\_Role\_dlo | Account Role Type | Account Role | Account Role Type |
| Delivery\_Role\_dlo | Effective End Date | Account Role | Effective End Date |
| Delivery\_Role\_dlo | Account | Account Role | Account |
| Delivery\_Role\_dlo | Account Role Id | Account Role | Account Role Id |
| Delivery\_Role\_dlo | Account Role Type | Account Role | Account Role Type |
| Delivery\_Role\_dlo | Effective Start Date | Account Role | Effective Start Date |
| Fund\_Role\_dlo | Effective End Date | Account Role | Effective End Date |
| Fund\_Role\_dlo | Account Role Id | Account Role | Account Role Id |
| Fund\_Role\_dlo | Effective Start Date | Account Role | Effective Start Date |
| Fund\_Role\_dlo | Account Role Type | Account Role | Account Role Type |
| Fund\_Role\_dlo | Account | Account Role | Account |
| Product2 | Product Name | Product | Product Name |
| Product2 | Product Description | Product | Product Description |
| Product2 | Container Size Unit | Product | Container Size UOM |
| Product2 | Container Type | Product | Container Type |
| Product2 | Brand | Product | Brand |
| Product2 | Product Form | Product | Form Type |
| Product2 | Pack Size | Product | Package Product Quantity |
| Product2 | Active | Product | Product Status |
| Product2 | Sell Out Code | Product | Sell Out Code |
| Product2 | Sales Org | Product | Business Unit |
| Product2 | Product Short Code | Product | Short Code |
| Product2 | Container Size | Product | Container Size |
| Product2 | Pack Size Unit | Product | Package Type |
| Product2 | Sell In Code | Product | Sell In Code |
| Product2 | Product SKU | Product | Product SKU |
| Product2 | Consumer Goods Product Code | Product | Product Code |
| Product2 | Product ID | Product | Product Id |
| Product2 | Category | Product | Primary Product Category |
| Product2 | Consumer Goods External Product ID | Product | External Source Record Id |
| Product2 | Product Family | Product | Product Family |
| Product2 | Weight | Product | Weight UOM |
| Product2 | Quantity Unit of Measure | Product | Quantity Unit Of Measure |
| Product2 | Tax Classification | Product | Tax Class |
| Product2 | Product Type | Product | Product Type |
| Product2 | Competitor’s Product String Value | Product | Competitive Product |
| Product2 | UPC | Product | Universal Product Code |
| Product2 | BOM Material Id | Product Related Component | Parent Product Code |
| Product2 | Product ID | Product Related Component | Product Related Component Id |
| Product2 | Product ID | Product Related Product | Product Related Product Id |
| Product2 | Product Level | Product Related Product | Product Relationship Type |
| Product2 | Container Size | Product | Container Size |
| Promotion\_Account\_dlo | Id | Promotion Account | Promotion Account Id |
| Promotion\_Account\_dlo | Promotion | Promotion Account | Promotion |
| Promotion\_Account\_dlo | Account | Promotion Account | Account |
| Store\_Role\_dlo | Account Role Id | Account Role | Account Role Id |
| Store\_Role\_dlo | Account | Account Role | Account |
| Store\_Role\_dlo | Account Role Type | Account Role | Account Role Type |
| Store\_Role\_dlo | Effective Start Date | Account Role | Effective Start Date |
| Store\_Role\_dlo | Effective End Date | Account Role | Effective End Date |
| StoreAssortment | Account ID | Assortment Assignment | Account |
| StoreAssortment | Store Assortment ID | Assortment Assignment | Assortment Assignment Id |
| StoreAssortment | Assortment ID | Assortment Assignment | Assortment |
| StoreAssortment | Name | Assortment Assignment | Name |
| StoreAssortment | Effective Start Date | Assortment Assignment | Start Date |
| StoreAssortment | Effective End Date | Assortment Assignment | End Date |