---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9b419a7848d29e3831cea430c27c4439162e2a53f0095f50f1513a7b77527b0
title: Let Users Attach Files to Report Subscriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reports_subscribe_attachment_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reports_subscribe_attachment_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a86d474f93c0553d38195d93e0d503d944db08d159786c8bb4c8f09c1711468b
description: Let users who subscribe to reports choose to receive report results as a formatted spreadsheet (.XLSX) or a comma-separated (.CSV) file attached to the subscription email. The email itself includes the report name in the subject line, but there is no email body. Row-level record details are included in the attached file instead.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Let Users Attach Files to Report Subscriptions

Let users who subscribe to reports choose to receive report results as a formatted spreadsheet (.XLSX) or a comma-separated (.CSV) file attached to the subscription email. The email itself includes the report name in the subject line, but there is no email body. Row-level record details are included in the attached file instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144292e88">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144292e88 ">To modify report and dashboard settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144292e88 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

As a beta feature, Report Subscription Attachments is a preview and isn’t part of the “Services” under your Main Services Agreement with Salesforce. Use this feature at your sole discretion, and make your purchase decisions only on the basis of generally available products and features. Salesforce doesn’t guarantee general availability of this feature within any particular time frame or at all, and we can discontinue it at any time. This feature is for evaluation purposes only, not for production use. It’s offered as is and isn’t supported, and Salesforce has no liability for any harm or damage arising out of or in connection with it. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related Non-Salesforce Applications and Content apply equally to your use of this feature. You can provide feedback and suggestions for Report Subscription Attachments in the [IdeaExchange](https://success.salesforce.com/ideaview?id=08730000000Brb6AAC) or in the [Trailblazer Community](https://success.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F9300000001rDK). For information on enabling this feature in your org, contact Salesforce.

1. From Setup, enter Reports in the Quick Find box, then select **Reports and Dashboards Settings**.
2. Select Let users attach reports as files to report subscription emails in Lightning Experience.
3. Click **Save**.

While subscribing to a report, users with the requisite user permissions can now choose to attach a file containing report results to subscription emails.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Even if your org participated in the Spring ’20 closed beta, to attach files to report subscription emails, an admin must enable this feature from setup.