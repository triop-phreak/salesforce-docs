---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81de2f4db777d98580cc17f2c98bb1d32a54f5aa0c12ac2cad1b774d608a12b0
title: Additional Message for App Alerts on Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_enhance_alerts_additional_message_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_enhance_alerts_additional_message_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63dcf19ef470bcfcf36678c35997c8b8ed97ad1dfae9207ce3a6765907f56850
description: Use the Additional Message field on App Alerts and Record Alerts to enhance alerts with structured, actionable content. This field supports formatted text, navigation links, external action buttons, and categorization tags in the alert. By supporting rich messaging and contextual actions, the field enables users to understand the notification and take the next step directly from the alert interface.
products:
  - Life Sciences
release: "264"
---
# Additional Message for App Alerts on Mobile

Use the Additional Message field on App Alerts and Record Alerts to enhance alerts with structured, actionable content. This field supports formatted text, navigation links, external action buttons, and categorization tags in the alert. By supporting rich messaging and contextual actions, the field enables users to understand the notification and take the next step directly from the alert interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## JSON Structure Overview

The Additional Message field uses a structured JSON format consisting of three primary sections: `message`, `notificationActions`, and `tags`. The sections provide contextual guidance, navigation shortcuts, and classification labels for the alert.

General Structure:

```json
{
"message": "<message body>",
"notificationActions": [],
"tags": ["<tag label>"]
        }
```

Example for a complete JSON-formatted Additional Message field:

```json
{
  "message": "Share the latest Immunexis efficacy message with <a href="lsc://deeplink/lightning/r/Account/<AccountRecordID>/view">Dr. Aaron Morita</a>.",
  "notificationActions": [
    {
      "title": "Check New Content",
      "action": "lsc://deeplink/lightning/n/lsc4ce__IntelligentContent"
    },
    {
      "title": "Dismiss",
      "actionable": true,
      "actionName": "Dismissed",
      "dismissOptions": ["Acknowledged"],
      "dismissOptionRequired": true
    }
  ],
  "tags": ["Recommendation","Next Best"]
}
```

 
| Attribute | Description |
| --- | --- |
| message | Defines the message body of the alert. Supports formatted text and hyperlinks for using <a> tags. |
| notificationActions | Defines interactive actions, such as links and buttons. |
| tags | Defines informational labels for alert categorization. |

## Message

The `message` section defines the primary alert content shown to users. The section can include navigation links embedded in text by using HTML anchor (<a>) tags. Only <a> hyperlink tags are supported inside the message content. For supported link types and deep link formats, see [Navigation Links in Additional Message](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_navigation_links.htm&type=5&language=en_US).

Because the message value is stored as a JSON string, make sure any double quotes (") inside the message are escaped by using a backslash (\\). This is required when you define hyperlinks using the href attribute.

Example for a hyperlink format:

```json
<a href="URL">Link Text</a>
```

Example for a deep link to a specific Account record:

```json
"message":"Share the latest efficacy message with <a href="lsc://deeplink/lightning/r/Account/<AccountRecordID>/view">Dr. Aaron Morita</a>. Check the updated content, plan your next visit, and loop in your team."
```

To open the link in the device’s default external browser, such as Safari on iOS, include the `target="_blank"` attribute in the hyperlink.

```json
<a href="URL" target="_blank">Link Text</a>
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note External browsers require users to sign in again because authentication tokens aren't passed automatically. To ensure a seamless experience without additional prompts, we recommend that use the in-app browser. Alternatively, users can navigate to the user profile icon on the mobile app, select View Online, and then select the App Alert URL to bypass manual authentication.

## Notification Actions

The `notificationActions` section defines interactive buttons within the alert interface. You can implement two distinct types of actions: Link actions and Response actions.

**1\. Link Actions**

Link actions allow users to go to internal Life Sciences Cloud destinations, external websites, or external applications. These actions use the navigation link formats and open destinations using a URL-based action.

General Structure:

```json
{
        "title": "Button Label",
        "action": "URL"
        }
```

Example:

```json
{
        "title": "Add to Upcoming Visit",
        "action": "lsc://deeplink/lightning/r/Visit/<VisitRecordID>/edit"
        }
```

 
| field | description |
| --- | --- |
| title | Specifies the label shown on the action button. |
| action | Specifies the navigation link or URL that the action directs to. |

**2\. Response Actions**

Response actions allow users to update the state of the alert directly. Users can dismiss, resolve, or acknowledge a message. Use these actions to mark notifications as handled or trigger automated workflows. These actions can collect a reason when users dismiss the alert.

General Structure:

```json
{
        "title": "Button Label",
        "actionable": true,
        "actionName": "ResponseValue",
        "dismissOptions": ["Reason1", "Reason2"],
        "dismissOptionRequired": true
        }
```

Example:

```json
{
        "title": "Dismiss",
        "actionable": true,
        "actionName": "Dismissed",
        "dismissOptions": ["Acknowledged", "Expired"],
        "dismissOptionRequired": true
        }
```

  
| field | Required? | Description |
| --- | --- | --- |
| title | Yes | Specifies the label shown on the action button. |
| actionable | Yes | Indicates whether the action is interactive. When the actionable property is set to true, the action button becomes active, and the system records the user's response. Skip this field for actions that open a web URL or deep link. |
| actionName | Yes | Specifies the outcome when users interact with the action. Supported values are Dismissed and Resolved. |
| dismissOptions | No | Specifies a list of predefined dismissal reasons that the user can select from when they dismiss the alert. |
| dismissOptionalRequired | No | Indicates whether selecting a dismissal reason is required. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Dismissal reason text in `dismissOptions` isn't validated for length when you configure the alert. However, only the first 40 characters of the reason that a user selects are saved when the user dismisses the alert. Keep each dismissal reason to 40 characters or fewer so that saved records and reporting capture the full text.

## Tags

The `tags` section uses tags to categorize additional messages and visually highlight their context and purpose. Tags appear as labels in the alert and help users quickly recognize the type of message. You can assign one or more tags to a message. Tags can represent campaign names, feature highlights, or categories, such as Territory, Engagement, and Product Update.

In the Additional Message JSON field, define tags by using the tags attribute. The attribute accepts an array of text values and each value represents a label displayed in the alert.

General Structure:

```json
"tags": ["<tag label>", "<tag label>"]
```

Example:

```json
"tags": ["Next Best Message", "Agentforce","Visit Prep"]
```

- **[Navigation Links in Additional Message](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_navigation_links.htm&release=264.0.0&type=5)**  
    The message and notificationActions sections of the Additional Message field support navigation links that allow users to interact with records, tabs, and external platforms directly from an alert. Navigation links use URL-based actions that are categorized into three distinct types: Internal application navigation, External website navigation, and External application navigation.

#### See Also

- [Create an App Alert](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_alert.htm&release=264.0.0&type=5 "App alerts are contextual notifications that appear in the Notifications experience and in specific areas of the application. When you create an alert, select a context type to control where the alert appears: Global, Object, and Tab. You can also include an additional message to provide links, actions, or tags that guide users toward their next steps.")