---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af0d24ac04f1d1a786e67aff87ae5b34bc18fc1d2610a97be017f6f6326ed45c
title: Set Up Executive Briefs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/executive_briefs_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.executive_briefs_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96f6a288dca7551267e1f49e0cec2006dd36718c593faccae36c9c8478f5353a
description: Set up Executive Briefs so you receive a scheduled, consolidated summary of sales insights in Slack. Admins can configure prerequisites, assign permissions, and create briefs from Salesforce Go setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Executive Briefs

Set up Executive Briefs so you receive a scheduled, consolidated summary of sales insights in Slack. Admins can configure prerequisites, assign permissions, and create briefs from Salesforce Go setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Agentforce for Sales</strong> or <strong>Agentforce 1 Edition</strong></td></tr></tbody></table>

## Confirm Prerequisites

Complete these prerequisites in Salesforce Go setup before you create a brief.

1. From Salesforce Go setup, go to Executive Briefs and click **Get Started**.
2. Click **Go to Momentum** to complete premium license setup, and return to the Executive Briefs page.
3. Click **Go to Slack** to complete the Slack connection setup, and return to the Executive Briefs page.
4. To turn on Executive Briefs, click the toggle.
5. Click **Manage** for **Manage User Access**.
6. Select the users who you want to receive Executive Briefs, then click **Assign**.

## Create a Brief

1. On the Executive Briefs page, click **New Brief**.
2. Enter a name for the brief.
3. In Brief Criteria, enter instructions that describe the brief's focus.
4. Select up to three Foundational Insight types to include in the brief.
5. Select a Weekly or Monthly delivery schedule.
6. Add up to 25 subscribers.
7. Click **Save**.

## Activate a Brief

1. From the Executive Briefs page, find the brief in the list.
2. To activate the brief, click the toggle.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Your org supports up to 10 active briefs at a time. If you try to activate an 11th brief, a message tells you that you've reached the limit and suggests deactivating an existing brief.

Once a brief is active, each subscriber gets their brief in Slack as a canvas on the schedule you set. Each scheduled send creates a new canvas for the brief. By default, the canvas is visible to only the subscribed user, but they can use normal sharing in Slack to share with other Slack users and channels.

In the Salesforce app, subscribers receive a direct message when a new brief is available, with a link to the canvas. If a subscriber has no qualifying insights during a scheduled run, they don't receive a brief for that period, and receive a message saying no insights were found.

## Edit or Delete a Brief

1. From the Executive Briefs page, find the brief you want to edit or delete.
2. Update any field from the brief creation flow, then click **Save**.
3. To remove a brief, click **Delete**, then confirm.

Deactivating a brief stops all future deliveries. Reactivating a brief resumes deliveries on its existing schedule.