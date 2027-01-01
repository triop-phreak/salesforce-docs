---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a41bd1fc72b839c8d73f8f75004d2ece5d5c2bb0712468256edf270eff82d61
title: Manually Create Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_create_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1beb224229bee9975db111c2a158319580d96c4dcc91ad9860f48c353a84eca
description: A visit can be customer-related or non-customer related. Supervisors can create calls for any sales reps in the team, but sales reps can create visits only for themselves.
products:
  - Consumer Goods
release: "264"
---
# Manually Create Visits

A visit can be customer-related or non-customer related. Supervisors can create calls for any sales reps in the team, but sales reps can create visits only for themselves.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and open **Visits**, and then click **New**.
2. Select **Retail Store** from the **Place** list. Then select the store for which you’re creating the visit.
3. Set a visit priority.
4. Select the account to which the store belongs.
5. From the App Launcher, find and open **Calendar**. From the **Other Calendars** list, choose the field rep’s calendar that you want to check for availability before assigning a visit.
6. Enter the start and end date and time. The actual time can vary based on the real-time activity of the field rep.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note This field is mandatory to view the visits as events in Salesforce Calendar. Also, updating visit start and end time updates the event in Salesforce Calendar. But updating Salesforce Calendar doesn’t update the visit start and end time.
7. Provide special instructions to the field rep, if any. You can include instructions to speak to the store manager or to rearrange products.
8. Select **People** from the **Visitor** list. Then select the field rep who you want to assign for this visit.
9. Save your changes.