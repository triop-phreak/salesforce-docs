---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 719e44e29e112f68614368784883805d507c125ad24fb7f0b967d860ba1eecf6
title: Create Engagement Channel Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_engagement_channels_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_engagement_channels_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148500f127633428ba450335eff8b6f2cedffc431922b47edfd84229cb13c1e3
description: To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Engagement Channel Types

To define engagement channels for service appointments and to add the channels to shifts, create engagement channel types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Engagement channel types are available only in English.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important To view and modify the contact point type field, always set the field-level security to Visible for the Contact Point Type field on the Engagement Channel Type object. And set the FLS permission for the required profiles.

1. From the App Launcher, click **Engagement Channel Types** | **New**.
2. Enter a name for the engagement channel type.
3. Select a contact point type from the dropdown list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Salesforce Scheduler supports the values Phone, Video, In Person, and None.
4. Under the Usage Type list, move the Salesforce Scheduler value to the Chosen list.
5. Select **Active**.
6. Save your changes.