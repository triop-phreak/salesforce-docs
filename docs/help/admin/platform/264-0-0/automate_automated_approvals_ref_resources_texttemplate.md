---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dfa80c1dde365c91e5df9ae1292543abbf38c7b464acdd575bd5cb5f2d3fdd1
title: Text Template Flow Approval Processes Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_resources_texttemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_resources_texttemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f204d8280f0f827e08fe4b1836151251712e9662cd9e0a680688784492b434b
description: Store text that can be changed and used throughout the flow approval process. To format the text, use HTML tags.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Text Template Flow Approval Processes Resource

Store text that can be changed and used throughout the flow approval process. To format the text, use HTML tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| **API Name** | Automatically populated if empty when you fill out the **Label** field and press TAB. The requirement for uniqueness applies only to elements and resources within the current flow approval process. Two items can have the same API name, provided they're used in different flow approval processes.An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can't end with an underscore. It also can't have two consecutive underscores. |
| **Description** | Helps you differentiate this text template from other resources. |
| **Text Template** | The text for the template. To reference information from other resources, use merge fields. |
| **Rich Text** | Control the text font, size, color, and alignment. Add HTML links, bullet points, or numbered lists. Rich text is on by default. You can change to rich text from the drop down menu. |
| **Plain Text** | Send email core actions use plain text. Some custom actions from AppExchange or built by Salesforce developers also expect plain text. You can change to plain text from the drop down menu. |