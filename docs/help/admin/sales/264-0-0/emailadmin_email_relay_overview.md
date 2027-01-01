---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0c1d91c9ea3395665b300325999bbb5be7fd7935dc5e6fabe2b4550b3f8f30
title: Send Email Through Email Relay
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_email_relay_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_relay_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 912e74b0fdbe146a3caabc3f95060ddc02d484c1c29af0ee3e9fe5e7860f0887
description: Use your company’s email server to send email from Salesforce. Storing email locally helps you meet compliance goals, and your users can see the emails they’ve sent from Salesforce in their company email Sent Items folder. Also, routing all email through your own email servers prevents the appearance of email spoofing by Salesforce. Email spoofing is the forging of email headers to make messages appear as if they came from someone other than the original sender.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Send Email Through Email Relay

Use your company’s email server to send email from Salesforce. Storing email locally helps you meet compliance goals, and your users can see the emails they’ve sent from Salesforce in their company email Sent Items folder. Also, routing all email through your own email servers prevents the appearance of email spoofing by Salesforce. Email spoofing is the forging of email headers to make messages appear as if they came from someone other than the original sender.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can configure your company’s email relay service to do these tasks:

- Store copies of all email as required by government regulations in various industries.
- Apply existing content filters that scan messages for data and content that is not approved to be sent out through company email.
- Run outbound email through antivirus software before sending it to customers.
- Append data such as company-wide disclaimers at the bottom of email messages.

- **[Considerations for Setting Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_relay_considerations.htm&release=264.0.0&type=5)**  
    Before setting up Email Relay, review details about bounce management and spam.
- **[Set Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.email_relay.htm&release=264.0.0&type=5)**  
    You can set up an email relay for Salesforce-generated email by configuring Salesforce to automatically route email through your company’s Simple Mail Transfer Protocol (SMTP) server. If your company sends email from more than one email domain, you can configure an email relay for each domain.
- **[Set Up an Email Domain Filter](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_domain_filter.htm&release=264.0.0&type=5)**  
    An email domain filter determines whether an email relay is restricted to specific domains. You can create multiple domain filters and set their priority order using the EmailDomainFilter object in the SOAP API. An email domain filter must be set up for email relay to work.