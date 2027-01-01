---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65cec1e5f47060f31c52151be75b72afd80db40fc7e9c4071d933fb262da6b91
title: Content Viewer Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_feedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_feedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18143405fbb6931aae879d54f3782aaf4e294a7cbad8eea5b7f437410a7c20c7
description: Collect feedback from readers in Content Viewer so that content owners can find and fix content that is incomplete, outdated, or unclear. Readers know when content doesn't answer their question. Feedback gives your content owners that signal, so they can prioritize updates and spot cases where an Agentforce agent selected the wrong content. Signed-in users (not guests) can submit feedback on a whole article or on selected text in Content Viewer. Salesforce admins can then collect the feedback and route it to content authors.
products:
  - Data 360
release: "264"
---
# Content Viewer Feedback

Collect feedback from readers in Content Viewer so that content owners can find and fix content that is incomplete, outdated, or unclear. Readers know when content doesn't answer their question. Feedback gives your content owners that signal, so they can prioritize updates and spot cases where an Agentforce agent selected the wrong content. Signed-in users (not guests) can submit feedback on a whole article or on selected text in Content Viewer. Salesforce admins can then collect the feedback and route it to content authors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## What You Can Learn from Feedback

With feedback, you can:

- Find out whether the content answered the reader's question.
- Identify missing, incorrect, or unclear information.
- Prioritize content improvements.
- Spot content that an Agentforce agent selected incorrectly.

For example, a service agent reports that an article doesn't include the steps needed to resolve a customer issue. The content owner updates the source content or improves how content is selected for Agentforce responses.

## Considerations

- Submitted feedback can't be edited or deleted.
- Feedback isn't available through SOQL, the sObject APIs, or record pages. To read it, use the REST API or ingest it into Data 360 with the CRM connector.
- Feedback doesn't sync to Data 360 automatically.

- **[Manage Feedback](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_manage_feedback.htm&release=264.0.0&type=5)**  
    Help authors improve documentation accuracy by reporting issues directly in Content Viewer. You can submit feedback on an entire article or highlight a specific section of text. Note that submitted feedback can't be edited or deleted.

#### See Also

- [_Salesforce Help_: Content Viewer User Engagement Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_user_engagement_insights.htm&release=264.0.0&type=5 "When you enable content harmonization, Data 360 automatically starts collecting information about user interaction with the Content Viewer, providing you with insights to improve your content.")