---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e330f0ebe89ae93357a0cca78eb6c516cad9e74291f2de13e94817107fe24db
title: Enable Email Bounce Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_bounce_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_bounce_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ef2f900ab53ac7ac38796cf19fe45660117749ec49dad9694216aab2a867719
description: With bounce handling, reps know when an email doesn’t get delivered to recipients. And they also know which lead, contact, or person account has a bad email address when there’s a permanent delivery failure. Review the considerations for the behavior resulting from a soft bounce (a temporary delivery failure), or from a hard bounce (a permanent delivery failure).
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Email Bounce Handling

With bounce handling, reps know when an email doesn’t get delivered to recipients. And they also know which lead, contact, or person account has a bad email address when there’s a permanent delivery failure. Review the considerations for the behavior resulting from a soft bounce (a temporary delivery failure), or from a hard bounce (a permanent delivery failure).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience and all Salesforce apps in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173593e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173593e73 ">To enable email tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173593e73 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Guidelines for Configuring Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_deliverability.htm&release=264.0.0&type=5 "Two things affect email deliverability: past bounced emails to the same email domain, and email that doesn’t comply with a recipient's email security framework. Check out some guidelines to help you handle these roadblocks so your users’ emails get where they’re going fast.")
- [General Shield Platform Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&type=5&language=en_US)
- [_Knowledge Article:_ Bounce Management Explained](https://help.salesforce.com/s/articleView?id=000393553&type=1&language=en_US)

## Learn About Email Bounce Types and Delivery Failures

Emails sent from Salesforce first go to Mail Transfer Agents (MTAs), which then pass the email on to the recipient’s email address. An email can fail for several reasons, resulting in either a soft or hard bounce.

- Soft bounces indicate temporary delivery failures, such as a full mailbox or a temporarily unavailable mail server. These failures are retryable and aren’t caused by issues with the email address.
- Hard bounces indicate permanent delivery failures, such as an invalid or non-existent recipient address.

If delivery fails, the recipient’s system returns a Delivery Status Notification (DSN) that explains the failure. 4xx DSN codes indicate soft bounces, while 5xx DSN codes indicate hard bounces. Salesforce parses and processes this information to show bounce warnings and to flag records with invalid email addresses. There are two types of delivery failures.

- In-band or synchronous bounces: When providers, such as Gmail, send a DSN immediately without accepting the email.
- Out-of-band or asynchronous bounces: When providers, such as Microsoft, first accept an email and later send a DSN.

## Manage Bounced Emails

Enable bounce management to show email bounce information in the activity timeline for all emails except list emails and emails sent from cases.

1. From Setup, click **Email**, then click **Deliverability**.
2. Select **Activate bounce management**.
3. Optionally, select **Return bounced emails to sender**. Bounced emails are returned as attachments to the sender.

When bounce management is on, Salesforce automatically uses the return address path ending with `.bnc.salesforce.com` to receive and process delivery failure notifications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If bounce management isn’t enabled, the return-path address remains the sender’s email address, and bounced messages are delivered directly to the sender.

If an email results in a soft or hard bounce, the email record’s IsBounced field is set to True, and a bounce icon is shown on the activity timeline.

Salesforce marks a contact, lead, or person account as bounced only for a hard bounce, indicating that the email address is invalid. In such cases, the EmailBouncedDate and EmailBouncedReason fields are populated, and a bounce icon is shown on those record detail pages.

Use the EmailBouncedReason field in list views to find contacts, leads, and person accounts with email addresses that generated hard bounces. You can use the field in a similar way in reports and workflows to create workflow rules based on the hard bounce status. EmailBouncedReason is a text field and contains whatever description was provided in the email bounce reply.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Salesforce doesn’t provide the bounce reason value in the bounce report.

In the highlights panel at the top of the contact, lead, or person account detail pages, an alert icon appears next to the email address. The icon indicates that the email address generated a hard bounce. Ensure that the email address field is in the highlights panel of the detail record page so that users can see the alert.

Email providers don’t follow a single standard and Salesforce continuously interprets all possible DSN messages to determine whether an email address is invalid. Not all unreachable or non-existent domains are hard bounces, as these issues may result from temporary DNS or network problems.

## Identify and Clear Bounce Alerts

Edit the contact, lead, or person account record to confirm or update the email address and clear the bounce alert.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Bounce handling doesn’t support encrypted email addresses. If you need email bounce handling, don't encrypt the standard email field.

### Limitations for Email Bounce Handling

- Bounce handling doesn’t support encrypted email addresses. If you need bounce handling, don’t encrypt the standard email field.
- Emails sent through Einstein Activity Capture don’t update the IsBounced field.
- When an enterprise application platform (EAP) is enabled, email bounces are handled by [Sales Engagement](https://help.salesforce.com/s/articleView?id=sales.high_velocity_sales.htm&language=en_US&type=5) and the reason is set to “Details unavailable”. We're unable to specify if the email wasn’t delivered due to a soft or hard bounce.