---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2378a5e718cd5a0bccfc5000defa3110437c823b0ed9d5500324e4a55c6b214
title: Use an Audience Data Extension in a Journey Entry Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gai_use_ga_audience_for_journey_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gai_use_ga_audience_for_journey_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 314bbf71d7199c012a3bb6c2a477365ed57d303f6e8d9d6b3269d69ceddb3227
description: When you import a Google Analytics audience, Marketing Cloud Engagement creates a data extension based on the data associated with the audience. You can use the data extension to add an audience into a journey.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use an Audience Data Extension in a Journey Entry Step

When you import a Google Analytics audience, Marketing Cloud Engagement creates a data extension based on the data associated with the audience. You can use the data extension to add an audience into a journey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud Engagement and the Google Analytics Integration</td></tr></tbody></table>

1. In Journey Builder, drag a Data Extension entry source onto the canvas.
2. Click the Data Extension step, and then select **Select Data Extension** | **Shared Data Extensions** | **GA4 Audiences**.
3. Select the ID of the Google Analytics property that contains the audience that you want to use.
4. Choose the audience that you want to add to the journey, and then click **Summary**.
5. Review your selection, and then click **Done**.

#### See Also

- [Configure the Data Extension Entry Source](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_the_data_extension_entry_source.htm&language=en_US)