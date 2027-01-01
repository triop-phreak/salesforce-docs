---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc751456a526b9e0aecfc93415525ae4cf73d79869647f99044b8b20c108ead8
title: Choose Which Sales Reps Can Send Non-Commercial Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_non-commercial_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_non-commercial_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08daa67e4b712fc88b8048cc9dcb749adc9122a671e98a807a8a2d76a2a400e6
description: Sometimes you have relevant information to email to customers even when they’ve chosen not to receive any commercial emails from your company. For example, for non-commercial email such as shipping information, updated billing balances, or a warning to let them know their contract is expiring. Manage which sales reps can send non-commercial emails to these customers.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Choose Which Sales Reps Can Send Non-Commercial Email

Sometimes you have relevant information to email to customers even when they’ve chosen not to receive any commercial emails from your company. For example, for non-commercial email such as shipping information, updated billing balances, or a warning to let them know their contract is expiring. Manage which sales reps can send non-commercial emails to these customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience and Salesforce Classic in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82621e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82621e73 ">To change the setting for sending non-commercial email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82621e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You must have the Email Opt Out field or Email Privacy enabled for this setting to take effect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The **Send Non-Commercial Email** permission is on by default for all standard profiles that send email, and for custom profiles created in the Winter ‘19 release and later.

To prevent reps from sending email to customers who have the Email Opt Out or Don’t Market privacy settings, disable Send Non-Commercial Email in their profiles. Also make sure that the setting is disabled in any permission set assigned to the rep.

1. From Setup, enter Permission Sets in the Quick Find box, and select **Permission Sets**.
2. Clone an existing permission set, click the name to edit it, and select **System Permissions**.
3. Deselect **Send Non-Commercial Email**.
4. Assign to this permission set to reps who you don’t want to send non-commercial emails.

For customers that have selected Don’t Market in the Individual record, only reps with the Send Non-Commercial Email permission can send them an email.

The Send Non-Commercial Email user permission applies to regular, 1:1 emails only.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

In the Outlook and Gmail integrations, sales reps see messaging regarding a contact or lead’s email privacy preferences. However, the Send Non-Commercial Email permission isn’t enforced. It’s the sales reps responsibility to respect an email recipient’s privacy when sending emails from Outlook or Gmail.

![Can I send this email?](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_users_email/email_flowchart_Can_I_Send_This_Email.png)

#### See Also

- [Considerations for Email Privacy Preferences in the Outlook and Gmail Integrations](https://help.salesforce.com/s/articleView?id=sales.email_int_email_privacy.htm&release=264.0.0&type=5 "Your prospect’s and customer’s email privacy is important. Help to ensure that their email restrictions and privacy are respected when sales reps send emails from the Outlook and Gmail integrations.")