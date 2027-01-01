---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34c0fa981ea3c5b2228ca4b081e7b88d8e8635fe3b79204a6f5370d8c7abfb40
title: Use Case Feed as a Grounding Source for Case Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/einstein_generative_ai_ground_case_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_ground_case_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e0d3a236fb57f26972affe064181eb7a47796c52e25fc0183ad061c0e4bb68
description: Case Feed ‌includes direct text entry and posts with attached links and files. A higher number of grounding posts will increase token costs ‌and case summary generation times. To mitigate this, we limit grounding posts to a maximum of 100.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Use Case Feed as a Grounding Source for Case Summaries

Case Feed ‌includes direct text entry and posts with attached links and files. A higher number of grounding posts will increase token costs ‌and case summary generation times. To mitigate this, we limit grounding posts to a maximum of 100.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Review these limitations and considerations before using Case Feed as a grounding source for Case Summaries.

- Attachments, including PDFs, Excel files, Word documents, and images, don’t appear in Case Feed posts or comments.
- Images added directly to the Case Feed post appear as a text placeholder, regardless of the file type. For example, \[Image: Screenshot 2025-11-07 at 15.02.37\].
- Links added to Case Feed posts show the title and the full URL. For example, Title: help.salesforce.com and URL: https://help.salesforce.com/s/articleView?id=service.service\_learn.htm&type=5

To include case feed as a grounding source to generate case summaries, select **Include Case Feed**. By default, this checkbox is deselected. Case Feed is only available for Case Summary grounding.

![Additional Object Grounding Options showing Include Case Feed checkbox selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_grounding/service_grounding_case_feed.png)