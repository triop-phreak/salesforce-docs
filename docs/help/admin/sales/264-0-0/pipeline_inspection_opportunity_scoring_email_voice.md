---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7283c6d2cfcae656671a970feeac5c4373b02acc16607475194e0d9058e33a71
title: Connect Salesforce to Your Email and Recording Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_email_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_email_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd319d110b0da02e25093f35ccb24b3a6d1bae30e9ccccd7dbfb96a6d8034c36
description: To let Einstein Activity Capture (EAC) and Einstein Conversation Insights (ECI) access your teams’ email data, calendar data, and meeting recordings, connect Salesforce to your company's email and call recording systems.
products:
  - Sales Cloud
release: "264"
---
# Connect Salesforce to Your Email and Recording Providers

To let Einstein Activity Capture (EAC) and Einstein Conversation Insights (ECI) access your teams’ email data, calendar data, and meeting recordings, connect Salesforce to your company's email and call recording systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

The essential activity data from EAC and ECI is fed into the scoring framework to show sellers actionable insights.

The model uses only the data sources available when you create the scoring configuration. If you later turn on another source, such as email or recording engagement or sales methodology, turn off Opportunity Score, turn it on again, and create a new configuration so the model can use all available sources.

#### See Also

- [Admin Setup for Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&type=5&language=en_US)
- [Set Up the Basics for Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.ci_admin_setup.htm&type=5&language=en_US)