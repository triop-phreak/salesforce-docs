---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 996e588189d272b2fac940f9d71e0760614d55344a45f61f79297751d13245d6
title: Create Accounts and the Account Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_create_accounts_and_the_account_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_create_accounts_and_the_account_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c606910bd170faf9f6cfb240eca3cf5cfd5c23249efc26782172702a3f053ea0
description: Create an account for each customer organization and store. Link the accounts to IOUs and define the relationships between hierarchy levels.
products:
  - Consumer Goods
release: "264"
---
# Create Accounts and the Account Hierarchy

Create an account for each customer organization and store. Link the accounts to IOUs and define the relationships between hierarchy levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. From the App Launcher, find and select **Accounts**, and then click **New**.
2. Create accounts for your business hierarchy, such as headquarters, divisions, regions, districts, and stores. Include addresses, and enter latitude and longitude if you use maps.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note To use maps, [Set up a Google Maps API key first](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_google_maps_key.htm&release=264.0.0&type=5 "Manage the org-level API key used by Retail Execution mapping and location services.").
3. For each account and IOU association, create an Account Internal Organization Unit record.
    
    To create an Account Internal Organization Unit, add it to the account's related list.
4. In the Account Internal Organization Unit related list, click **New**.
5. Select a priority and trade class, and save your changes.
6. From the App Launcher, find and select **Account Roles**, and then click **New**.
7. Select an account and a start date.
8. For Usage Type, select Retail.
9. For Role, select Retail Store. Visit planning and assortment propagation include only accounts with an active Retail Store role.
10. Assign applicable roles to higher-level accounts.
11. From the App Launcher, find and select **Party Role Relationships**, and then click **New**.
12. Enter a role name, select Trade Org Hierarchy for Role Relationship Type, and select Account Account Relationship for Relationship Object Name. Then save your changes.
13. From the App Launcher, find and select **Account Account Relationships**, and then click **New**.
14. Define the parent and child accounts.
    
    1. For Account, select the parent account.
    2. For Related Account, select the child account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)
    
    Note The accounts you select define the parent-child hierarchy structure in downstream processes, such as Account Flattener and the mobile app. Create only one record for each parent-child pair; inverse records aren't required.
15. For Hierarchy Type, select Parent.
16. For Party Role Relationship, select the party role relationship record where Role Relationship Type is set to Trade Org Hierarchy.
17. Select Active. Inactive records aren't evaluated.
18. Enter both a Start Date and an End Date so that today falls within the range.
19. For the Internal Organization Unit, select the internal organization unit for the hierarchy.
20. Save your changes. Repeat these steps for each parent-child account pair in your hierarchy.
21. If stores are classified by format, create an Account Product Category Classification for each store and relevant product category.
    
    To create an Account Product Category Classification, add it to the account's related list.
22. In the Account Product Category Classification related list, click **New**.
23. Associate the classification with a retail listing module and set its usage type to Retail. Then save your changes.
24. From the App Launcher, find and select **Contacts**, and then click **New**.
25. Associate each contact with the accounts where they work. If you designate a primary contact, select it on the account's IOU record.
26. To use operating hours, create the operating hours, time slots, and time zones before associating them with the store account.