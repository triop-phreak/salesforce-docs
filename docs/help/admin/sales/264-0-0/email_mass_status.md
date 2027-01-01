---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1da7d22f22aa4df2acbb02a3bc885e98135fc444ca8cea046dc06c5296ffbde9
title: View the Status of Your Mass Email in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_mass_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_mass_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b881d73a99232e3b52b466f4a5c611fb636c35a93192482c1ed2f8d641b891b2
description: Stay in-the-know with an auto-generated status email for each mass email that you send.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# View the Status of Your Mass Email in Salesforce Classic

Stay in-the-know with an auto-generated status email for each mass email that you send.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Make sure that your Salesforce org is configured to receive email notifications for mass emails. See your Salesforce admin for help.
2. When creating the mass email, enter a value in the Mass Email Name field.
    
    This value appears in the subject line of the status email. The email template determines the content of the mass email sent to recipients (including the subject line).
3. Send the mass email.
    
    The status message that you receive shows the number of recipients that the mass email was addressed and sent to.

#### See Also

- [Guidelines for Sending Mass Email in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.email_mass_notes.htm&release=264.0.0&type=5 "If you’re sending mass email—an email to a list of contacts, leads, or person accounts—refer to these guidelines for additional information.")
- [Guidelines for Configuring Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_deliverability.htm&release=264.0.0&type=5 "Two things affect email deliverability: past bounced emails to the same email domain, and email that doesn’t comply with a recipient's email security framework. Check out some guidelines to help you handle these roadblocks so your users’ emails get where they’re going fast.")