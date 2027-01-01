---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eab523836782d99a334eeebe066d604c0b897c8ffb9778c2d29ffdb5feb13fc
title: Things to Know Before Replacing the Side Panel in Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sfo_move_replace_things_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_replace_things_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 009db4b80a05feb91da5027c60c48fbd27532fcf67393eca5476bf03be1e2ba6
description: If you're replacing the side panel with our next-generation product, you're setting up the Outlook Integration. Review these considerations and follow our recommended rollout guidelines.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Things to Know Before Replacing the Side Panel in Salesforce for Outlook (Retiring)

If you're replacing the side panel with our next-generation product, you're setting up the Outlook Integration. Review these considerations and follow our recommended rollout guidelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outlook integration is available in Salesforce Classic and Lightning Experience in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

## Create Salesforce Records from Outlook

Starting in Summer ’21, the [action menu in the Salesforce for Outlook side panel](https://help.salesforce.com/articleView?id=outlookcrm_create_records.htm&language=en_US) is unavailable. The action menu was the button in the side panel that let reps create Salesforce records directly from Outlook. To let reps create records from Outlook again, give them access to the Outlook integration. As with Salesforce for Outlook, you can create and assign Outlook integration action menus using [email application publisher layouts](https://help.salesforce.com/articleView?id=outlookcrm_side_panel_set_up_publisher.htm&language=en_US). If you already have email application publisher layouts assigned to Salesforce for Outlook users, these same layouts and assignments work for the Outlook Integration. During Outlook integration testing, ask your testers to verify that they can access the same actions as they could with the Salesforce for Outlook action menu. See [Create Salesforce Records from Outlook and Gmail](https://help.salesforce.com/articleView?id=email_int_user_view_work_create_records.htm&language=en_US).

## Using Outlook Integration with Einstein Activity Capture

Outlook Integration and Einstein Activity Capture were designed to work together. But there are a few considerations for using the two products together.

To avoid seeing duplicates on the activity timeline, manual logging for Outlook integration is disabled for users set to these Einstein Activity Capture sync directions: Exchange to Salesforce and Both Directions. If you want to let reps continue to use manual logging with Outlook integration, reps must be set to the sync direction Salesforce to Exchange. Decide which option is best for your company, and tell your testers and users which behavior to expect.

## Consider Enhanced Email

With the Outlook integration, if you turn on Enhanced Email, Outlook emails are logged as Salesforce emails. And reps can relate Outlook emails to multiple Salesforce contacts or leads. If you turn off Enhanced Email, Outlook emails are logged as Salesforce tasks. And when reps log those tasks to Salesforce, reps can’t relate tasks to multiple contacts or leads like they could with Salesforce for Outlook. This behavior occurs even when shared activities is turned on (the Allow Users to Relate Multiple Contacts to Tasks and Events option on the Activity Settings page in Setup).

## Time Your Migration

Salesforce automatically disconnects the Salesforce for Outlook side panel when reps connect using Outlook integration. See [Considerations for Running Outlook Integration and Salesforce for Outlook (Retiring) Simultaneously](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_n_ec_limits.htm&release=264.0.0&type=5 "While you can enable both the Outlook integration and the Salesforce for Outlook Side Panel in the same organization, users can’t run both Microsoft® integration features at the same time."). If you begin your testing or rollout before the 2024 retirement, plan your rollout accordingly. Remember to tell sales reps when they can expect to lose access to Salesforce for Outlook and gain access to Outlook integration.

## Review All Outlook Integration Considerations

Review these [considerations for setting up the Outlook integration](https://help.salesforce.com/articleView?id=app_for_outlook_setup_considerations.htm&language=en_US), which apply to all Outlook Integration users.