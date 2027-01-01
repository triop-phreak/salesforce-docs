---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4aa78178ad8d1a5125ec635b614109c59f22e63bdb795c16199a37de132bd36
title: Sending Emails from a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_actions_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_actions_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ca6a58710e92447521b33193204c334bf5c25d55a2005e87a9fdc6f6eed61c1
description: Send emails to your customers, partners, and employees automatically in a flow. There are several different ways to send an email from a flow depending on who you want to send your email to and how you want your email content to look. Determine the best way to send your email based on the functionality that you need.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Sending Emails from a Flow

Send emails to your customers, partners, and employees automatically in a flow. There are several different ways to send an email from a flow depending on who you want to send your email to and how you want your email content to look. Determine the best way to send your email based on the functionality that you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important After migrating flows, always review and reconfigure the Send Email action to reference the new record IDs in the target Salesforce org. This step prevents broken references and makes sure that email delivery functions correctly after migration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you have Marketing Cloud Growth, Salesforce Pro Suite, or Salesforce Starter editions, and you want to send a marketing email to an audience segment, see [Get Started with Marketing Campaigns and Flows](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_flows_concepts.htm&language=en_US) and [Learn About Salesforce Starter and Pro Suite](https://trailhead.salesforce.com/content/learn/modules/salesforce-easy-quick-look).

## Choose Your Approach

The right method depends on your email content, your recipients, and whether you need to reuse or log the email. Find your scenario in the table and go to the corresponding topic.

  
| If you want to... | Topic | What you learn |
| --- | --- | --- |
| Write your email content directly in the Send Email action and send to any address, using merge fields from any object | [Send an Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_from_a_flow.htm&language=en_US) | Create a flow, add a Send Email action, compose your subject and body inline, insert merge fields from Salesforce resources, and activate. |
| Reuse a pre-built email template and send to contacts, leads, or person accounts | [Send an Email from a Flow Using an Existing Email Template](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_using_email_template.htm&language=en_US) | Select an existing Lightning email template in the Send Email action to share content across multiple flows. Use the Email Template Name (action version 3.0.1+) to avoid broken references when deploying across orgs. |
| Build reusable, richly formatted email content using a flow resource that draws merge fields from any record | [Send Emails with a Flow Using Text Templates](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_using_text_template.htm&language=en_US) | Create a Text Template resource in the flow Toolbox, populate it with merge fields, then point the Send Email action's Body field at that template. The same template can be referenced by multiple Send Email actions in the same flow. |
| Send personalized marketing emails with content variables mapped to flow data (requires Data 360, Marketing Cloud Growth, or similar marketing edition) | [Send Personalized Marketing Emails from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_personalize_marketing_emails_flow_resources.htm&language=en_US) | Add content variables to a marketing email template in a workspace, then map those variables to flow resources in a Send Email Message element to inject personalized data—such as a recipient name or date—at send time. |
| Reuse an email alert that was previously configured | [Send an Email from a Flow Using an Existing Email Alert](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_email_alert.htm&language=en_US) | Add the existing email alert as an action element in the flow and supply the required Record ID. The alert fires identically whether triggered by a flow, a Workflow Rule, or Process Builder. |
| Send a quick internal notification with static text and no formatting or merge fields | [Send a Plain Text Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_plain_text.htm&language=en_US) | Enter a plain-text subject and body directly in the Send Email action. No template or resource setup is required. Recipients can be any email address, including secondary addresses on a record. |
| Attach a file stored in Salesforce to an outbound email | [Send an Email from a Flow with an Attachment](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_with_attachments.htm&language=en_US) | Upload a file to Salesforce Files (or to a specific record's Files related list), then reference it by ID in the Send Email action's Attachment ID field. Includes a worked example using an autolaunched flow and a collection variable for multiple attachments. |
| Send an email and automatically create an activity record on a contact or related account | [Send and Log an Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_and_log.htm&language=en_US) | Set the Recipient ID field to a contact record or the Related Record ID field to a related account, then enable the Log Email on Send field. Salesforce logs the email as an activity on the specified records. |

## IN THIS SECTION

- **[Send an Email in a Flow by Composing Content in the Send Email Action Element](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_from_a_flow.htm&release=264.0.0&type=5)**  
    Compose your email's subject and body directly in the Send Email action element, without an email template. You can send to any email address and use merge fields from any object in your org.
- **[Send an Email from a Flow Using an Existing Email Template](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_using_email_template.htm&release=264.0.0&type=5)**  
    Use an existing email template with the Send Email action to send consistent, reusable email content from any flow type. Email templates support merge fields from the recipient, their organization, and sender records, and can be reused across multiple flows.
- **[Send Emails with a Flow Using Text Templates](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_using_text_template.htm&release=264.0.0&type=5)**  
    Text templates create reusable email content with dynamic merge fields from any record. Send emails to any address and reuse the same template across multiple flow actions. This approach offers more flexibility than the standard Send Email body field.
- **[Send Personalized Marketing Emails from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_personalize_marketing_emails_flow_resources.htm&release=264.0.0&type=5)**  
    Add content variables to a marketing email template to capture personalized information, such as the recipient name and date. When building a marketing flow, map the variables to flow resources in a Send Email Message element to provide the personalized information.
- **[Send an Email from a Flow Using an Existing Email Alert](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_email_alert.htm&release=264.0.0&type=5)**  
    If you're using an email alert in a Workflow Process or Process Builder process, you can use the existing email alert in a flow. The email alert works the same whether it's triggered by a flow, a Workflow Rule, or a Process Builder process.
- **[Send a Plain Text Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_plain_text.htm&release=264.0.0&type=5)**  
    Send a quick internal plain text email from a flow. If you don't want any formatting or merge fields in your email, you can enter plain text right into a Send Email action in a flow. Your recipient can be any email address, including a secondary email address on a record.
- **[Send an Email from a Flow with an Attachment](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_with_attachments.htm&release=264.0.0&type=5)**  
    Create a flow to send an email from a flow with an attached file. This allows you to include files stored in Salesforce in your emails.
- **[Send and Log an Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_send_email_and_log.htm&release=264.0.0&type=5)**  
    Send and log an email to a contact record or a related account record from a flow using an email template that's created before you create the flow .