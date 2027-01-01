---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76b8046dc27371946bd02918d9ba5edf213d4c7e9b0b1f9ebb5c0c3ff5c5749a
title: Text Template Flow Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_resources_texttemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_texttemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a35273180040d2a5679d26ba598f3d72a74a087a8145fab359772d254ab4301d
description: Store text that can be changed and used throughout the flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Text Template Flow Resource

Store text that can be changed and used throughout the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

See the Text Template resource in action in [Onboard a New Account with a Screen Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_onboard_account_screen_flow.htm&release=264.0.0&type=5 "This example creates a screen flow that sales reps launch from an account to update onboarding fields, attach paperwork, and create tasks.").

 
| Field | Description |
| --- | --- |
| **API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | Helps you differentiate this text template from other resources. |
| **Text Template** | The text for the template. To reference information from other resources, use merge fields. |
| **Rich Text** | Control the font, size, color, and alignment of text. Add merge fields, HTML links, bullet points, or numbered lists. Rich text is on by default. You can change to rich text from the drop down menu. |
| **Plain Text** | Send email core actions use plain text. Some custom actions from AppExchange or built by Salesforce developers also expect plain text. You can change to plain text from the drop down menu. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

You’re designing a flow that registers people for an event. You create a text template that includes a registrant's name, address, and other information. Then you use the template in an email confirmation that the flow sends when it finishes.

#### See Also

- [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow.")