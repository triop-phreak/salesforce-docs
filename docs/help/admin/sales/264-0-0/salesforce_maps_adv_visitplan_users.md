---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18fcb502dcbd412884c133deac11995b1be0764ff60e1731a9583b3f2a7de570
title: Assign Users to Your Visit Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_visitplan_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_visitplan_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f0acd24516fffec10c668c39c8d82f09dc39e26d37d415ca25edded630e59ae
description: You can assign users or user profiles to a visit plan to generate routes for those users. After you save the visit plan, assigned users receive an email instructing them on how to generate routes in Salesforce Maps Advanced.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Assign Users to Your Visit Plan

You can assign users or user profiles to a visit plan to generate routes for those users. After you save the visit plan, assigned users receive an email instructing them on how to generate routes in Salesforce Maps Advanced.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

1. Confirm that your rep users are assigned the SF Maps and SF Maps Advanced permission sets.
2. Confirm that your rep users own one or more routable records as defined in the visit plan’s datasets. For example, you've assigned a rep as account manager to at least one account record.
3. On the Maps Advanced Visit Plans tab, in the New Plan wizard, click **Assign Users**.
4. On the Assign Users page, select the user profiles or individual users that you want to generate routes for.
    
    ![Assign Users page in the visit plan showing a selected user.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/assignusers.png)
5. Click **Next**. Visit plan settings appear in the visit plan wizard.
    
    After you save the visit plan, assigned users, or users with a selected profile, receive an email directing them to Salesforce Maps Advanced to update their schedule and generate routes.