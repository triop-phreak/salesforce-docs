---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54788dbb0ec602277898bd402653a85d6b5d07359d8f4d1301a924db982d912e
title: Configure Guided Actions Components for RCS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_guided_actions_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63338903c64d8b3c58cd95cd7c7a4a9b2066c11be90c03b6be9bae621d6941f7
description: After creating a Guided Actions component, configure the message body, suggestion buttons, and activation status in the component editor.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Guided Actions Components for RCS

After creating a Guided Actions component, configure the message body, suggestion buttons, and activation status in the component editor.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with the Digital Engagement add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## Configure the Message Body

**Body Section — Message Text**

- **Type:** Choose **Template** (use a formula template with merge fields like `{!$Constants.Title}`) or **Constant** (select a predefined constant value).
- For Template: enter the formula in the **Formula Template** field.
- For Constant: select the value from the **Constant** dropdown.

**Body Section — Media Configuration (Attachment Sub-type Only)**

For the Attachment with Suggested Actions sub-type, the right panel also shows a **Media Configuration** section.

- **Type:** Constant
- **Constant:** Select the constant representing the uploaded file (for example, `$Constants.Image`).

The preview area renders the actual image or file thumbnail alongside the suggestion chips.

## Configure Suggestion Buttons

Add up to 11 suggestion buttons to your Guided Actions component. Each button guides the customer to a specific action.

Below the body, click **\+ Add Content** to add each suggestion. In the **Add Content** modal, choose the type of suggested action:

  
| Suggestion Type | Description | Configuration Fields |
| --- | --- | --- |
| **Reply** | Send a saved reply the customer can tap. | Chip Label (max 25 chars), Postback Data |
| **URL** | Open a URL in the customer's browser. | Chip Label (max 25 chars), URL, Postback Data |
| **Dial Phone** | Dial a phone number from the customer's device. | Chip Label (max 25 chars), Phone Number, Postback Data |
| **View Location** | Show a location on the customer's map. | Chip Label (max 25 chars), Latitude, Longitude, Location Label, Postback Data |
| **Share Location** | Ask the customer to share their location. | Chip Label (max 25 chars), Postback Data |
| **Create Calendar Event** | Add an event to the customer's calendar. | Chip Label (max 25 chars), Event Title, Event Description, Start Time (Date + Time), End Time (Date + Time), Postback Data |

**Chip Label:** The text the customer sees on the suggestion button. Maximum 25 characters.

**Postback Data:** The data sent back to Salesforce when the customer taps the button. Use this value in routing logic or bot dialogues to determine what action the customer selected.

Each suggestion appears as a chip button in the preview canvas. You can add multiple suggestions of different types to the same component. To remove a suggestion, click the delete icon next to it.

## Activate the Component

Components are created in **Draft** status. To make a component available for reps to send, click **Activate**. To take a component out of service, click **Deactivate**.

To translate your component into your customers' languages, use the **Translation Configuration** section at the bottom of the component editor.