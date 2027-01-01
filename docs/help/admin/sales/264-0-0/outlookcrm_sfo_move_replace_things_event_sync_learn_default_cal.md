---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6bab93b90f09dfce15e8aac84702b7d4cb75340218de7c9fee77651144941cc
title: Learn About Preparing Default Salesforce for Outlook Calendars for Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sfo_move_replace_things_event_sync_learn_default_cal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_replace_things_event_sync_learn_default_cal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58177838db34c60ccca5f1cecacb4b2dcbf55abc3882c6438650b581085bfc3c
description: To avoid sync issues when you migrate your reps from Salesforce for Outlook, have reps follow these guidelines to prepare their default calendars. These guidelines are the same for users syncing in any direction.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Learn About Preparing Default Salesforce for Outlook Calendars for Migration

To avoid sync issues when you migrate your reps from Salesforce for Outlook, have reps follow these guidelines to prepare their default calendars. These guidelines are the same for users syncing in any direction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important When scheduling your rollout milestones, plan to activate Einstein Activity Capture configurations shortly after reps finish preparing their events for migration. Minimizing sync downtime reduces opportunities for your reps to introduce differences between their Salesforce and Outlook calendars, which can cause confusion in the interim.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

## Why Do Reps Have to Prepare Their Default Calendars for Migration?

Unlike Salesforce for Outlook, Einstein Activity Capture syncs with a reps’ default Outlook calendar only. Reps can’t manage their syncing events by selecting a certain calendar (or Outlook folder) for sync.

If reps have elected to sync events to alternative calendars using Salesforce for Outlook, when you enable Einstein Activity Capture, the product can’t locate the alternative calendars and instead syncs any events it finds on the reps’ default calendar—which likely aren’t the events the rep intended to sync if they had organized their calendars otherwise.

## Does This Consideration Impact Your Users?

If reps have organized their calendars this way, reps are probably aware of it. In that case, it’s probably safe to just share guidelines with them before your rollout and give them time to prepare their calendars. However, in case reps don’t know, they can check their Salesforce for Outlook Settings before Salesforce for Outlook is retired in 2024 to see which calender they’re syncing. For help, see step 6 in [Install and Set Up Salesforce for Outlook](https://help.salesforce.com/articleView?id=outlookcrm_install.htm&language=en_US).

## How Can Reps Navigate This Issue?

Before you begin your rollout, share instructions for completing preparatory steps with your testers or users. See [Prepare Your Default Salesforce for Outlook Calendar for Event Sync Migration](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_replace_things_event_sync_default_cal.htm&release=264.0.0&type=5 "To avoid sync issues when you migrate from Salesforce for Outlook to Einstein Activity Capture, follow these guidelines to prepare your default calendars.").