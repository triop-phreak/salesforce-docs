---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f380b80e8c8fcf71154c02b13f8940ecfd7acb04e1c1313382bb535e1a031db
title: Prepare Your Default Salesforce for Outlook Calendar for Event Sync Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sfo_move_replace_things_event_sync_default_cal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_move_replace_things_event_sync_default_cal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4504e43eee76c163f67d1d7588cb4c36e2987c52173c8845ef4c73b2bc14b57e
description: To avoid sync issues when you migrate from Salesforce for Outlook to Einstein Activity Capture, follow these guidelines to prepare your default calendars.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Prepare Your Default Salesforce for Outlook Calendar for Event Sync Migration

To avoid sync issues when you migrate from Salesforce for Outlook to Einstein Activity Capture, follow these guidelines to prepare your default calendars.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

## Why Do I Have to Prepare My Default Calendar for Migration?

Unlike Salesforce for Outlook, Einstein Activity Capture syncs with your default Outlook calendar only. You can’t manage your syncing events by selecting a certain calendar (or Outlook folder) for sync.

If you have elected to sync events to alternative calendars using Salesforce for Outlook, when your admin enables Einstein Activity Capture, the product can’t locate the alternative calendars and instead syncs any events it finds on your default calendar—which likely aren’t the events you intended to sync.

## Does This Consideration Impact You?

If you don’t know, you can check your Salesforce for Outlook Settings before Salesforce for Outlook is retired in June 2024 to see which calender you’re syncing. For help, see step 6 in [Install and Set Up Salesforce for Outlook](https://help.salesforce.com/articleView?id=outlookcrm_install.htm&language=en_US).

## How Can I Prepare My Calendars Before Rollout?

If you want to continue managing separate calendars, move all events that you want to sync onto your default calendar. Any events that you don’t want to sync can be added to alternative calendars as instructed in [Get Ready to Sync Events Using Einstein Activity Capture](https://help.salesforce.com/articleView?id=aac_user_get_ready_events.htm&language=en_US).

Complete these steps in a timely fashion, when your Salesforce admin asks you to. It’s important that these steps are completed before your admin rolls out Einstein Activity Capture for you.