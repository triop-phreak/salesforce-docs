---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02d94d9bbedd5e77752b32a4b010b8de99e7e307eee8511a9976ac07b14dc33b
title: Get Your Org Ready for Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_get_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_get_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43c34fcda1470b1af92f1ceb95e0bbe0f175ad7670b578645cd1455f8b97f17e
description: Before you start setting up Order Management for Life Sciences Cloud, make sure you have the required profiles, licenses, and permission sets and your org meets these requirements.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Order Management

Before you start setting up Order Management for Life Sciences Cloud, make sure you have the required profiles, licenses, and permission sets and your org meets these requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Assign these permission sets to admins managing Store Check. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&language=en_US&type=5).
    - Action Plans
    - Actionable Segmentation
    - Health Cloud Starter
    - Industries Visit
    - Life Sciences Commercial Admin
- Assign these permission sets to admins managing Quotes and Pricing. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&language=en_US&type=5).
    
    Life Sciences Cloud permission sets.
    
    - Health Cloud Starter
    - Life Sciences Core
    - Life Science Field Sales Representative
    - Life Sciences Commercial Admin
    
    Revenue Management Lifecycle permission sets.
    
    - Document Builder User
    - Product Catalog Management Viewer
    - Product Catalog Management Designer
    - Rule Engine Designer
    - Salesforce Pricing Admin
    - Product Discovery Admin
    - Price and Tax Calculation for Quoting
- Turn On Life Sciences Customer Engagement, and complete all tasks required to set up Customer Engagement. See [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&type=5&language=en_US).
- Create and set up Healthcare Organization accounts. See [Set Up Account Management Features](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management.htm&type=5&language=en_US).
- Create physical and sellable products by using the Product2 object. Also, make sure that products you create for Store Check and Order Management have the same record type. To use these sellable products in Life Sciences Cloud features other than Order Management, create a batch job to sync these products as Life Sciences marketable products. See [Configure Products and Product Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&type=5&language=en_US).
- Activate multiple currencies if necessary. See [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&type=5&language=en_US) and [Enable Salesforce Multi-Currency with Multi-Currency Everywhere](https://help.salesforce.com/s/articleView?id=000381840&type=1&language=en_US).
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)
    
    Warning
    
    After you turn on multiple currencies for your Salesforce org, you can't turn it off.
- Equip field teams with a comprehensive content library. See [Set Up Intelligent Content Features](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content.htm&type=5&language=en_US).
- Configure these settings for using quotes and pricing.
    - Create a Compliance Statement Definition record with module type as Quote and statement type as Disclaimer to show a disclaimer text on your quote documents. See [Create a Compliance Statement Definition](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_compliance_management.htm&type=5&language=en_US).
    - Create a PDF template using Document Builder. See [Document Builder](https://help.salesforce.com/s/articleView?id=service.fs_document_builder_about.htm&type=5&language=en_US).
- Configure these settings for using store checks.
    - Configure visit record types. See [Configure Visit Record Types](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_record_types.htm&type=5&language=en_US).
    - Optionally, set up a calendar and briefings. See [Set Up Engagement Planning Features](https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_planning.htm&type=5&language=en_US).