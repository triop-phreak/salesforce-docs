---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbc8757708b40b37dc51ec0279ca8ce81aa78dbb47066a369874c03b1749a95d
title: Data and Org Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_data_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_data_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f8bc953c209d241108d26af6b09d4f786ea9555a9d2b4a66cee192e02ee5d6
description: Before you create the Analytics for Automotive app, understand the specific data and org requirements.
products:
  - Automotive
release: "264"
---
# Data and Org Requirements

Before you create the Analytics for Automotive app, understand the specific data and org requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Automotive Cloud is enabled</td></tr></tbody></table>

- Analytics for Automotive uses recipes to power dashboards. Recipes require that your org is configured for data sync or direct data.
- Objects used in Analytics for Automotive:
    
    - OrderItem
    - Order
    - Product2
    - ProductCategoryProduct
    - ProductCategory
    - Account
    - User
    - UserRole
    - BusinessProfile
    - Contact
    - VehicleDefinition
    - Vehicle
    - Lead
    - OpportunityLineItem
    - Opportunity
    - SerializedProduct
    - PricebookEntry
    - Pricebook2
    - ProductItem
    - AssociatedLocation
    - Location
    - OpportunityStage
    - LeadLineItem
    - LeadPreferredSeller
    - AssetMilestone
    - Asset
    - WorkOrder
    - RebateClaim
    - TransactionJournal
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note App installation will be successful even if there are no records in any of the objects but the dashboards will not display any information.
- After installing the app, keep the data in your analytics app current by scheduling a recipe to update it regularly. Ensure that the data is synced before you run the recipes, and use the data sync as the trigger for the first recipe to run. Then, schedule each subsequent recipe to trigger from the specified recipe. The recipes used in Analytics for Automotive are:
    - Automotive Analytics
    - Automotive Analytics RDR