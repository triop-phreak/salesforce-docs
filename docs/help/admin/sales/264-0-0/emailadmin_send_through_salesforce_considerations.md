---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6b4302312e4cb6a7136e4c25e7683db40a75a8f29345a5b420c90b0ada73927
title: Considerations for Setting Up Send through Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_send_through_salesforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_send_through_salesforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bf07eb3e9190092415f84199fe20df93d16851b7c426f6a247bed599bf98ecb
description: Review a few details before setting up Send through Salesforce, including information about bounce management and spam.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Setting Up Send through Salesforce

Review a few details before setting up Send through Salesforce, including information about bounce management and spam.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

- Send through Salesforce is a good option if:
    - You need bounce management.
    - You don’t want to integrate Salesforce with an external email service.
    - You aren’t using Gmail or Microsoft 365 with Lightning Experience.
- To send mail through Salesforce, you must first verify that you own the sending email address. This requirement applies in production and sandboxes. New users verify their email when verifying their Salesforce account. Salesforce uses a variety of techniques to verify other email addresses, such as the email address for a user account created before account verification was required. If Salesforce is unable to confirm that an email address is verified, the user can’t send email through Salesforce until that email address’s verification is completed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Unverified users sometimes still can send an email depending on when their account was created. If the account was created 4 to 5 years ago and the user logged in recently, sending an email as an unverified user is possible.
- If email authentication isn’t configured properly using these recommendations, emails are flagged as spam by certain email providers.
- If your company doesn’t own the domain or has bounce management enabled, your sent emails sometimes can be identified as sent through Salesforce. The emails can appear as though they’re coming from you.
- If the Deliverability settings, Enable compliance with standard email security mechanisms or Activate bounce management, are enabled, Gmail recipients see [extra information](https://support.google.com/mail/answer/1311182?hl=en)
- If Enable Sender ID compliance is enabled, Outlook and email clients supporting Sender ID don’t see Sent on behalf of \[sender name\].
- If your company owns a domain, we recommend that you set up email authentication methods such as Sender Policy Framework (SPF) or DomainKeys Identified Mail (DKIM) in your DNS to ensure better delivery and acceptance by recipients.

#### See Also

- [Mass Email Limitations](https://help.salesforce.com/s/articleView?id=sales.limitations_email_mass.htm&release=264.0.0&type=5 "Review these limitations that apply to sending mass emails.")
- [Send Email Through Email Relay](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_relay_overview.htm&release=264.0.0&type=5 "Use your company’s email server to send email from Salesforce. Storing email locally helps you meet compliance goals, and your users can see the emails they’ve sent from Salesforce in their company email Sent Items folder. Also, routing all email through your own email servers prevents the appearance of email spoofing by Salesforce. Email spoofing is the forging of email headers to make messages appear as if they came from someone other than the original sender.")
- [Domain-based Message Authentication, Reporting, and Conformance (DMARC)](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_dmarc.htm&type=5&language=en_US)