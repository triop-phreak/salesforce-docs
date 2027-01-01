---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e789e6bbbccad8494391f2996f99755571ee94d78677fa95857199033c9354e9
title: Guidelines for Protecting Your Email Reputation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_considerations_protect_your_reputation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_considerations_protect_your_reputation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17e613f6ffac3b1876640959d280495d56451dfb048ed9886379bd5f28238bd1
description: One of the main drivers for email deliverability is the reputation of your IP and domain. When an email is sent, it is associated with a particular IP and domain. The IPs used for email delivery gain a reputation over time, as does your domain.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Protecting Your Email Reputation

One of the main drivers for email deliverability is the reputation of your IP and domain. When an email is sent, it is associated with a particular IP and domain. The IPs used for email delivery gain a reputation over time, as does your domain.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Determining Your Email Reputation

Several factors determine the email reputation of a domain or IP. The volume of emails sent and the percentage of invalid email addresses used influence your email reputation. Your recipients’ engagement with your emails and the quality of your email content also affect the reputation of the sending IP and your domain.

If you don’t send enough emails, your IP can’t gain sufficient reputation to have good deliverability. Although it’s less common, sending too many emails can tarnish an IP’s reputation. To protect the email reputation of your IP or domain, avoid sending emails including malformed HTML, malicious content, or “spammy” keywords. We recommend that you regularly review your email logs and remove invalid addresses. Cleaning up invalid addresses helps with deliverability and reduces the potential for harm to your email reputation. Finally, make sure that your email has content your recipients need and value. Your recipients’ engagement with your emails matters. Your email reputation improves when they read your emails and suffers when they mark your email as spam.

## Sender Reputation Monitoring

Reputational damage to the IPs Salesforce uses to send email can hinder the ability of both Salesforce and its customers to deliver email. We protect the reputation of all email sent by Salesforce by closely monitoring more than 50 major international blocklists. If a customer sends an email that causes one of our domains or IP addresses to be added to one of these blocklists, Salesforce is alerted. We then investigate and work with the blocklist owner to resolve the issue. We also educate customers on proper sending practices so that we can maintain our reputation and improve deliverability.

## Get Permission from All Email Recipients

Failing to get explicit permission from your recipients often results in high complaint rates, damaging your email reputation. Have your customers opt in before receiving email from your organization, provide a method for them to opt out, and quickly honor opt-out requests.

## Include Your Organization’s Name in the Subject Line

Whenever possible, we recommend that you include the name of your organization in the subject line of your emails. Make sure that the name is familiar to your recipients for quick recognition. Users who don’t recognize the sender often click the "report spam" button without even opening the email.

## Bounce Management

No matter how careful you are, some of the emails sent from Salesforce bounce due to stale email addresses, typos in those addresses, or other delivery issues. We recommend that you proactively monitor your bounced emails and remove bad email addresses. Doing so protects your email reputation by reducing the percentage of bad email addresses you send to.

You can use the Bounce Management feature to automatically flag invalid addresses through fields that appear on the contact, lead, and person account list views.

Admins can also request an email log to review the last 30 days of your organization’s email activity. Use these logs to identify bad email addresses and remove them from your org.

#### See Also

- [What’s the Difference Between Commercial and Non-Commercial Email?](https://help.salesforce.com/s/articleView?id=sales.emailadmin_opting_out_commercial_and_opposite.htm&release=264.0.0&type=5 "Email privacy regulations have several definitions for the kinds of email that can be sent to users with email privacy preferences. Learn about two kinds of email: commercial and non-commercial.")
- [Data Protection and Privacy](https://help.salesforce.com/s/articleView?id=xcloud.data_protection_and_privacy.htm&type=5&language=en_US)
- [Enable Email Bounce Handling](https://help.salesforce.com/s/articleView?id=sales.emailadmin_bounce_enable.htm&release=264.0.0&type=5 "With bounce handling, reps know when an email doesn’t get delivered to recipients. And they also know which lead, contact, or person account has a bad email address when there’s a permanent delivery failure. Review the considerations for the behavior resulting from a soft bounce (a temporary delivery failure), or from a hard bounce (a permanent delivery failure).")
- [Email Logs](https://help.salesforce.com/s/articleView?id=sales.emailadmin_monitor_emails_sent_from_salesforce.htm&release=264.0.0&type=5 "Request an email log to investigate the delivery of sent through Salesforce within the last 30 days. Email logs contain delivery information for each message, including the sender and recipient, date and time, delivery, and any associated error codes. Email logs serve as a troubleshooting tool, but occasional limits on data availability make them unsuitable for audit, compliance, or legal evidence.")