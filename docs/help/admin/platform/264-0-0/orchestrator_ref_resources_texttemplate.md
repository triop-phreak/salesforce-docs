---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5dfaf461063401b809fc8d408d84da772baf6b4ee5fa9d3e52a7191dd3b89f8
title: Text Template Flow Orchestration Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_resources_texttemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_resources_texttemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75196a755cd75eac7943144b001291f193a815039a9ca4826c5aac95de37d88
description: Store text that can be changed and used throughout the orchestration. To format the text, use HTML tags.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Text Template Flow Orchestration Resource

Store text that can be changed and used throughout the orchestration. To format the text, use HTML tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| API Name | The requirement for uniqueness applies only to elements and resources within the current orchestration. Two items can have the same API name, provided they're used in different orchestrations. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| Description | Helps you differentiate this text template from other resources. |
| Text Template | The text for the template. To reference information from other resources, use merge fields. |
| Rich Text | Control the text font, size, color, and alignment. Add HTML links, bullet points, or numbered lists. Rich text is on by default. You can change to rich text from the drop down menu. |
| Plain Text | Send email core actions use plain text. Some custom actions from AppExchange or built by Salesforce developers also expect plain text. You can change to plain text from the drop down menu. |