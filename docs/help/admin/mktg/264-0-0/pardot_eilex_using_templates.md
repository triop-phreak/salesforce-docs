---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e96ab05ba8e610fa578edbee499c8cfb71bbc624211bf3e661a4521085287b31
title: Using Email Templates and Email Content Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_using_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_using_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42750271ab8e3783bbb249718fa76aa79ed0af6d6aaac4dbdb0b97e600114424
description: With the enhanced email experience in Account Engagement, you can select an email template before you start building your email content. An email template is a reusable layout. It can help you boost productivity and encourage consistency among content creators, but it isn’t a required component of an enhanced email send. It’s your choice whether email templates are a good fit for your business processes.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Using Email Templates and Email Content Together

With the enhanced email experience in Account Engagement, you can select an email template before you start building your email content. An email template is a reusable layout. It can help you boost productivity and encourage consistency among content creators, but it isn’t a required component of an enhanced email send. It’s your choice whether email templates are a good fit for your business processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The email templates created in the Email Template Builder are used in Lightning Experience and Account Engagement Lightning App.

In Lightning, a template made in the Email Template Builder is a basic layout that contains default content. You can use it as a starting point for customizing future email messages, or send it as-is. An email content record contains metadata and content that’s used for one or more email sends.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you use a Lightning web component in an email template and that component is updated, you need to save the email template again to reflect the change.

Information about classic email templates is also available: [Classic Email Templates](https://help.salesforce.com/s/articleView?id=mktg.pardot_email_templates.htm&release=264.0.0&type=5 "To save time and standardize your marketing content, create email templates for the types of emails that you send most often in Account Engagement. A template is a starting point for a list email that your team can use repeatedly. Using a template also reduces the chance that you forget something important, like a piece of branding or standard contact information.").

**Email Templates Usage and Reporting**

The Email Template Builder is available for use by Account Engagement, Sales Cloud, and Service Cloud users. In Account Engagement, you can select an email template as the basis for creating an email content record. Sales and Service users can send their templates in a few ways, such as in Sales Engagement or the docked composer.

Standard reports for email templates include engagement metrics and usage. In Account Engagement, engagement metrics appear in the Email Content related list on an email template record.

**Email Content Usage and Reporting**

The drag-and-drop builder for email content is available in Account Engagement only. Email content records created in Account Engagement can’t be shared to Sales or Service users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you update an asset to reference a new Email Content record, reporting is bundled under the original Email Content record. If a given asset contains multiple Email Content record references, reporting for each Email Content record is aggregated rather than reported separately.

Engagement metrics for marketing emails appear in several places including the Email Sends related list, Engagement History, and List Email reports. You can review metrics on a specific send record or look at aggregate metrics on an email content record. Metrics for operational emails aren't included in the Email Sends related list or Engagement History.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example Marketing manager Gina creates an event invitation template that provides space for a banner, logistical information, and RSVP button. For brand consistency, she adds her company’s default header and footer. She names it Template: Event Invitations. Later, the event specialist, Kamal creates an email content record for an upcoming meet-and-greet at a local restaurant. When he starts building the email, he selects Gina’s template to work from. He fills in specific content in each area: an image from their last meet-and-greet, the restaurant name, the event time and date, and the link to where he’s tracking RSVPs.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A few sales reps tell Gina that they also want to invite people to the meet-and-greet. She and Kamal create another email template with the event information. They name this public template Event Invitation: July Meet-and-Greet. Now the finalized template appears to all the sales reps so that they can send it directly to their leads and contacts.

#### See Also

- [_Salesforce Help_: Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_templates_lightning_parent.htm&language=en_US)
- [Considerations for Using Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_considerations.htm&language=en_US)