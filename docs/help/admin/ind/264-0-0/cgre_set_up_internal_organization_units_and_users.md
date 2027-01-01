---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98083e8a88be4b6b29996e0fe5b2550e775ccccd6e0d08981c845d2f21235332
title: Set Up Internal Organization Units and Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_set_up_internal_organization_units_and_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_internal_organization_units_and_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61c796612275900213676ae153de25a238eb796aea81e8b6631fc7bd1c2a8d52
description: An internal organization unit (IOU) represents an organizational unit in your business. Associate users with an IOU to make them available to Retail Execution.
products:
  - Consumer Goods
release: "264"
---
# Set Up Internal Organization Units and Users

An internal organization unit (IOU) represents an organizational unit in your business. Associate users with an IOU to make them available to Retail Execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. From the App Launcher, find and select **Internal Organization Units**, and then click **New**.
2. Enter an organization code and name, and select **Internal Organization** for Type.
3. Save your changes.
4. In the Trade Internal Organization Unit related list, click **New**.
5. Select the Calendar Week Start Day and Calendar Year Start Week for visit planning.
    
    To adjust the date range of account team member periods generated from territory assignments, enter the Account Member Start Offset and Account Member End Offset in days.
6. Save your changes.
7. In the Internal Organization Unit Users related list, click **New**.
8. Select a user and assign the appropriate user role.
    
    - Merchandisers require the Retail User role; assign additional roles, such as Sales Representative, Tour User, Hybrid User, or Supervisor, as needed.
    - An internal organization unit user record is required for each Retail Execution user.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
        
        Note The User Role field doesn't include predefined picklist values. These picklist values are required for the mobile app. When adding them, you must use these exact API names: RetailUser, SalesRep, Supervisor, TourUser, and HybridUser. See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US&type=5).
9. Select **Default Internal Organization Unit** or **Default Mobile Internal Organization** based on the selected user.
10. To use operating hours, create the operating hours and time slots before associating them with the user.
11. Enable sharing for IOUs and IOU users before users first sign in to the mobile app.