---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d501508749f4f6e0c378bb0c7eeff1f2d23e865a36642abdfd63e4bd78ad45f1
title: Creating Email Templates for Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_email_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_email_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bc6e08224ddccc3646fcc0e8fb4e71c22276c17008f3c753ab8607bec304dc6
description: Email templates help your business use consistent messaging in outgoing emails. Create branded email templates to use in case assignment rules or auto-response rules, or to send to customers in response to their inquiries.
products:
  - Service Cloud
release: "264"
---
# Creating Email Templates for Cases

Email templates help your business use consistent messaging in outgoing emails. Create branded email templates to use in case assignment rules or auto-response rules, or to send to customers in response to their inquiries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Planning for Email Templates

Determine the types of email templates you need. Here are some ideas to get you started.

- General communication: A generic template for service reps to use when communicating with customers.
- Case creation: Notify contacts that a case was created for them.
- Case assignment notification: Notify users that a case was assigned to a service rep.
- Case comment creation or modification: Notify contacts that a case comment was added or modified.
- Capturing cases from your website: When customers fill out forms on your website, notify them that their inquiry was received.
- Capturing cases from customer emails: When customers send email to your customer support email addresses, notify them that their email was received and a case was created.
- Case close notification: Notify customers that their case has closed.

Determine how you want to organize your email templates. You may want to store them in public or private folders to ensure that they are available to the right users.

## Creating Email Templates

Create and manage templates from the Email Templates tab, which you can navigate to from the App Launcher.

![App Launcher menu with Email Templates selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/email_temp_2.png)

When you create an email template, keep these guidelines in mind.

- To include specific data such as the date or the customer’s name, insert merge fields into the email subject or body. Merge fields are placeholders for variable text that you want replaced with data from your Salesforce records.
- If you want, select an object in the Related Entity Type field. The object you choose affects which merge fields are available in the merge picker. If you select Contact or Lead or leave the field blank, the template is a global template, which can use global merge fields only.

![Email template with fields completed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/email_temp_1.png)

#### See Also

- [Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_templates_lightning_parent.htm&language=en_US)