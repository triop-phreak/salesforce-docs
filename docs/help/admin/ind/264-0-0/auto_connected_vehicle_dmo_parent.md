---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0898324947dfeb20be7669a43eba30b8eba706522a5d4d7a4f57add993f131
title: Automotive Cloud Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_vehicle_dmo_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_dmo_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99af65d4c4f70969f0399e5867170db3f73e583eef294bef60d5c8b7159662b5
description: Get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org when you enable Automotive Cloud and Data Cloud. Whereas some data model objects are available only with Automotive Cloud enabled in the org, other objects in the SSOT package can also be used to model sales, service, and finance information for an automotive business.
products:
  - Automotive
release: "264"
---
# Automotive Cloud Data Model Objects

Get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org when you enable Automotive Cloud and Data Cloud. Whereas some data model objects are available only with Automotive Cloud enabled in the org, other objects in the SSOT package can also be used to model sales, service, and finance information for an automotive business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

After you import your asset and customer data into Data Cloud, map the data to the required DMOs before using the data for segmentation, activation, analytics, or any other operation. Here are some of the key DMOs in the SSOT package that can be used for Automotive Cloud.

- Account
- Account Contact
- Asset
- Asset Milestone
- Asset Participant
- Asset Warranty Term
- Case
- Financial Account
- Financial Account Balance
- Financial Account Fee
- Financial Account Party
- Financial Account Transaction
- Lead
- Lead Preferred Seller
- Loyalty Transaction Journal
- Opportunity
- Opportunity Preferred Seller
- Opportunity Product
- Product
- Rebate Claim
- Sales Order
- Sales Order Product
- Unit of Measure
- Vehicle
- Vehicle Definition
- Warranty Term
- Work Order
- Work Order Item
- Work Order Line Item

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note To see a list of other data model objects that can be used to model information about automotive businesses, see [Standard Data Model Objects (DMOs)](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_DataModelObjects.htm).