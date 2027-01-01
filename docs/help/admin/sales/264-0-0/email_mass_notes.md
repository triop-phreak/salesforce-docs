---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a53c7b38594d4f1b9acf8b5f63aa7ff76ca47ddd60a0a0b4aebd0c53d2b9bbdc
title: Guidelines for Sending Mass Email in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_mass_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_mass_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29d9fd56fba55dc89d2e0e17575fef2ba08c6f89a6e17f4881060d61aa45031c
description: If you’re sending mass email—an email to a list of contacts, leads, or person accounts—refer to these guidelines for additional information.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Sending Mass Email in Salesforce Classic

If you’re sending mass email—an email to a list of contacts, leads, or person accounts—refer to these guidelines for additional information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- By default, the My Contacts, My Leads, Active Users, or My Cases views include all records with an email address. To change the list of recipients, create a custom view. If the record contains no email address, or Email Opt Out is selected, a contact, lead, or person account isn’t included in any email list views. Person accounts are included in contact list views.
- In the email template preview window, the template displays any merge fields included in it, such as {!Account.AccountNumber}. When you send your email, data from the recipients’ records, or any applicable substitute text, is inserted into the email in place of those merge fields.
- When Store an activity for each message is selected (default), the Activity History item is associated with the contact, lead, or person account and is displayed as “Mass Email:<Template Description>.” The email subject, body, and attachments aren’t stored in the Activity History item. Logging Activity History items requires access for viewing or editing the records in the recipient list and the “Edit Task” permission.
- If the email deliverability option Notify sender when mass email completes is selected, you receive an auto-generated status email from Salesforce for each mass email that you send. The subject line of the status email contains the value that you entered in the Mass Email Name field when sending the mass email.
- To view and cancel mass emails that you’ve scheduled, from your personal settings, enter Mass Emails in the Quick Find box, then select **Mass Emails** or **My Mass Emails**.
    
    To view and cancel mass emails that anyone in your company scheduled, if you have the “Manage Users” permission, from Setup, enter Mass Emails in the Quick Find box, then select **Mass Emails**.

#### See Also

- [Send Mass Email in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.email_mass.htm&release=264.0.0&type=5 "Send an email to a group of contacts, leads, person accounts, or coworkers.")
- [Guidelines for Configuring Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_deliverability.htm&release=264.0.0&type=5 "Two things affect email deliverability: past bounced emails to the same email domain, and email that doesn’t comply with a recipient's email security framework. Check out some guidelines to help you handle these roadblocks so your users’ emails get where they’re going fast.")