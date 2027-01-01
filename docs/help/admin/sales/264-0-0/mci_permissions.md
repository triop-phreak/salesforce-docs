---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a295148d14237f241f5c2d5859c11aef8fa542d50ba2041d94f836744ed60090
title: Momentum Editions, Licenses, and Data Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00574a31c95966ac12709dd992350651bd0d47e788ae11a2aff882bcc8668eba
description: Editions and licenses determine whether Momentum is available in your Salesforce org. User permissions control which users’ data is synced and captured. Before you set up Momentum, review the requirements, considerations, security, and storage information. After setup, return to this information when adjusting permissions or addressing compliance requirements.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Momentum Editions, Licenses, and Data Visibility

Editions and licenses determine whether Momentum is available in your Salesforce org. User permissions control which users’ data is synced and captured. Before you set up Momentum, review the requirements, considerations, security, and storage information. After setup, return to this information when adjusting permissions or addressing compliance requirements.

## User Interfaces

Momentum is available in Lightning Experience only.

## Editions

Momentum is available in these editions:

- Enterprise, Performance, and Unlimited Editions with the Agentforce for Sales add-on
- Included in Agentforce 1 Sales Edition

## Momentum Licenses

These Momentum licenses are available to customers:

- Momentum Premium licenses are available by default for Agentforce for Sales customers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Momentum Versions"><caption>Momentum Versions</caption> <colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Premium</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Org Edition</td><td class="slds-cell-wrap" style="vertical-align:top;">Orgs with Agentforce for Sales or Agentforce 1 Sales Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission Set</td><td class="slds-cell-wrap" style="vertical-align:top;">Premium Momentum</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Features</td><td class="slds-cell-wrap" style="vertical-align:top;">Momentum Notetaker, email capture, Call Summaries and Next Steps, Advanced Foundational Insights, Smart Clips, Executive Briefs, Call Coaching (manual scoring for calls isn’t available)</td></tr></tbody></table>

## Data Visibility and Sharing

Assigning Momentum permissions determines whose activity provider accounts can connect to Salesforce and sync, capture, and record data. However, the visibility and access to synced, captured, and recorded data is determined by the org sharing settings.

Data captured and saved via Momentum, including events, emails, and video calls, is controlled by your [org-wide defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US). However, the sharing settings for each object can be set and managed independently from other objects.

Video call data is typically only visible to the meeting or virtual host, which is the user who owns the calendar event, and those above them in role hierarchy. To share with all other users, change the VideoCall settings from Private to either Public Read Only or Public Read/Write in the org-wide default. Alternatively, you could manage more granular access using the [Metadata API SharingRules.](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingrules.htm)

With org-wide defaults set to Read, users with access to video calls can also see Momentum data for those call records including call summaries and insights. This applies to video call records that are available through a user’s role hierarchy and also records that are manually shared with others.

#### See Also

- [_Salesforce Help_: Find your Edition](https://help.salesforce.com/s/articleView?id=xcloud.overview_finding_edition.htm&type=5&language=en_US)