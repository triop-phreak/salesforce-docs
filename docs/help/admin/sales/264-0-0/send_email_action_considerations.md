---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23ab93454d456e7c27880b76c9f17c23e12c03ff12ed982b8c0b09ef0243e5f8
title: Email Action Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/send_email_action_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.send_email_action_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1d0be2656bcf90719b4886075c74604a60dce4ab65fe1103ae11134fc86d236
description: Before working with the Email action, be aware of these limitations.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Email Action Considerations

Before working with the Email action, be aware of these limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>,<strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## General

- Using the Email action, you can send an unlimited number of emails.
- You can’t add custom fields or rename existing fields in the Email action.
- The From field is required.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If the From field isn't in the Email action layout, it must be predefined.
- HTML Body content is required; Text Body content is only supported on the Case-specific Email action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If the HTML Body field isn't in the Email action layout, it must be predefined.
- The Related To field can't be set to Cases in the global Email action.
- The Reply and Reply-All Email actions can’t be executed when the Email Composer tab isn't active.
- The **Send an Email** mobile action isn't supported on cases.

## Predefined Values

- Emails sent with only email addresses specified aren’t associated with Salesforce records. Send emails to the Salesforce contact, lead, or person account record instead.
- Related To can be predefined only for an entity-specific quick action, not a global quick action.
- Predefined values aren’t supported in Reply/Forward or emails initiated from Assistant or Opportunity Insights.
- Predefined values are supported in an inline Email action on a record and in an Email action on the Global Actions menu.
- If Compliance Bcc is enabled, predefined values for the Bcc field are ignored. If Auto Bcc is enabled, predefined values for the Bcc field are appended to the Auto Bcc address.
- To predefine the From field, specify one of these email addresses:
    - The user’s return email address
    - The email address of the user’s connected account
    - An org-wide email addressThe predefined value is among the addresses available in the email composer From field when it isn’t hidden.

## Reply/Forward and Email in Opportunity Insights

Reply/Forward and email functionality depends on the following criteria:

- The global Email action is on the Global layout, in the Salesforce1 and Lightning Experience Actions section.
- Either the Subject or Body field must be on the layout.
- The user has the Send Email permission.
- The Org-wide Preference "Access to Send Email" is set to All Emails.

## In the Salesforce Mobile App

- In the Salesforce mobile app, click the Email action to choose the email app you want to use to compose and send your email.
    
    Choices include your mobile device’s native email and other email providers, such as Inbox, and Gmail or Outlook. Composing an email isn't done directly in the Salesforce mobile app.

#### See Also

- [_Salesforce Help_: Send Email Action Considerations for Cases](https://help.salesforce.com/s/articleView?id=service.case_interaction_send_email_quick_action_considerations.htm&language=en_US)
- [_Knowledge Article_: Email Quick Action Not Available on Case Feed](https://help.salesforce.com/s/articleView?id=000382424&type=1&language=en_US)