---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b91bbdfe1c5a098693969a098ab3e03795475d4f339e3add279248ed2722a40e
title: Create Engagement Channel Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_create_communication_channel_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_create_communication_channel_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d8262faf1c43a9811b3d084f4dee7dfab98ae442bd3bd268fa21ac342f3518
description: Engagement channel types define the supported output formats for each channel. To ensure offer treatments use the correct output format, create engagement channel types before marketing managers create treatments.
products:
  - Marketing
release: "264"
---
# Create Engagement Channel Types

Engagement channel types define the supported output formats for each channel. To ensure offer treatments use the correct output format, create engagement channel types before marketing managers create treatments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

By default, Salesforce provides engagement channel type records for:

- Web
- Email
- WhatsApp
- SMS
- Push Notifications

Based on your business requirements, you can create engagement channel type records for other channels.

When users select an engagement channel type, Treatment Designer shows only the associated Output Format picklist values at run time.

For example, when users select the Email channel type, the Output Format dropdown shows HTML, Text, Image, and Custom options. When users select the Web channel type, the dropdown shows HTML, Text, JSON, Image, and Custom output formats.

Custom channels show only Text and Custom output formats. The Custom output format shows all the fields that you can use to define the format.

1. From the App Launcher, click **Engagement Channel Types** | **New**.
2. Enter a name for the engagement channel type.
3. Under the Usage Type list, move the **Offer** value to the Chosen list.
4. Save your changes.

To learn more, see [EngagementChannelType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_engagementchanneltype.htm) and [Global Promotion Management Fields on EngagementChannelType](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_engagementchanneltype.htm).