---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c5f011f8030ea14e70697e98da7ba3022b1413c5b386ab43f26b67754e161ff
title: Create Messaging Components for RCS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_guided_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a0baca233c4f3c8d632df910b9730d809b390debca474e379542114e0beeb94
description: Messaging components define the interactive content that your support reps and Agentforce agents send in RCS conversations. RCS uses the Guided Actions component type, which presents tap-to-reply suggestion buttons that guide the customer's next action. Create at least one component before your channel goes live.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Messaging Components for RCS

Messaging components define the interactive content that your support reps and Agentforce agents send in RCS conversations. RCS uses the Guided Actions component type, which presents tap-to-reply suggestion buttons that guide the customer's next action. Create at least one component before your channel goes live.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with the Digital Engagement add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

Select the format for your Guided Actions component:

 
| Sub-type | Description |
| --- | --- |
| **Text with Suggested Actions** | Send a message with tap-to-reply suggestion buttons. |
| **Attachment with Suggested Actions** | Send a file or image with tap-to-reply suggestion buttons. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note Agentforce service agent (ASA) doesn't support sending and parsing of rich media or rich components.

1. From Setup, in the Quick Find box, enter Messaging Components, and then select **Messaging Components**.
2. Click **New Component** (or **Start Now** if no components exist yet). In the component type picker, select **Guided Actions**.
3. The wizard walks you through the following steps.
    1. Select the format for your Guided Actions component: **Text with Suggested Actions** or **Attachment with Suggested Actions**.
    2. Write your message or add your attachment.
        
        - **Text with Suggested Actions:** Enter the message text your customers see along with your suggested actions.
        - **Attachment with Suggested Actions:** Enter a message in the **Message** field and upload a file in the **Attachment** field. Click **Upload File** to select a file from your computer or from Libraries.
    3. Select the Messaging Format. For RCS, the component uses the **Suggested Actions** format, which appears with the RCS channel badge.
    4. Name your component. Enter a **Messaging Component Name** (reps see this name when selecting components) and a **Developer Name** (API reference). Optionally add a **Description**. Click **Done**.

The component editor opens with three areas:

- **Left nav:** Component Details (Details, Constants, Parameters) and Component Formats (Suggested Actions, Text)
- **Center canvas:** A live preview showing the message text and suggestion chip buttons as they appear to the customer
- **Right panel:** Component Properties where you configure the body and suggestions

For details about the builder interface, see [Get to Know the Messaging Component Builder](https://help.salesforce.com/s/articleView?id=service.messaging_components_builder.htm&type=5&language=en_US).

- **[Configure Guided Actions Components for RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions_configure.htm&release=264.0.0&type=5)**  
    After creating a Guided Actions component, configure the message body, suggestion buttons, and activation status in the component editor.

#### See Also

- [Get to Know the Messaging Component Builder](https://help.salesforce.com/s/articleView?id=service.messaging_components_builder.htm&type=5&language=en_US)
- [Messaging Component Types and Formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&type=5&language=en_US)
- [Activate RCS Agent Conversational Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_activate_conversational_messaging.htm&release=264.0.0&type=5 "Enable conversational support and define inbound message routing.")
- [Enable or Disable Translation Workbenc](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&type=5&language=en_US)