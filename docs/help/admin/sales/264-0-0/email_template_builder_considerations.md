---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d8e7bba905809345f03a2069f79faec18403aced3cb16a0731d5cf1a30b78d
title: Considerations for Using Email Template Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_template_builder_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_template_builder_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f585ec4ff87415950d58053f3aecbc2f851190a9661e85e81c99218cb35de45b
description: Before setting up Email Template Builder, review this information.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Email Template Builder

Before setting up Email Template Builder, review this information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience for email templates created in Email Template Builder and Email Content Builder</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Account Engagement Lightning App for all Account Engagement editions</td></tr></tbody></table>

## Template Availability

Templates built with Email Template Builder are available in the Lightning email composer in these places.

- 1:1 Sales emails
- Case emails
- Docked Composer
- Email Global action
- Sales Engagement, when using a cadence
- List Emails

Users need the Access Drag-and-Drop Content Builder permission to access the Email Template Builder.

Templates built with Email Template Builder aren’t available in these places.

- Experience Cloud
- Outlook integration
- Gmail integration

## Template Display Across Email Applications

Each email application on each platform and device combination, for example, Outlook on desktop, or Gmail running on iOS, can render your template design differently. Test any template that you design across multiple email applications, operating systems, and devices,

## Email Template Builder Template Support and Limitations

The following features and areas aren’t supported.

- Email Template Builder isn't supported in Government Cloud.
- API usage for Email Template Builder isn’t supported and you can't create Email Template Builder email templates using the API. For example, if you use the API to update the HTML Value field, the value in Email Template Builder is out of sync.
- Enhanced letterheads aren’t available to templates built with Email Template Builder.

Email Template Builder and Email Content Builder have these limits.

- 250 components per email template or email content record
- 100 components per region (component container)
- 10K characters for each component’s property value
    
    In the HTML Value field of the HTML component, clicking **Format** can push you over the character limit. In that case, you can't save your template. Undo the formatting or shorten the HTML and add another HTML block for the rest of the content.

#### See Also

- [Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_parent.htm&release=264.0.0&type=5 "The email template builder is a visual tool for creating rich, engaging email templates.")
- [Select Who Can Work in Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_users.htm&release=264.0.0&type=5 "To let other users create templates with Email Template Builder, give them the Access Drag-and-Drop Content Builder permission. Any user that can send can insert email templates made with Email Template Builder into an email or list email.")
- [Guidelines for Using Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_guidelines.htm&release=264.0.0&type=5 "Review these guidelines for using Email Template Builder.")
- [Enhanced Email for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.email_content_builder_parent.htm&type=5&language=en_US)