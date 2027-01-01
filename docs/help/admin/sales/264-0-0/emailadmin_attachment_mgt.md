---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ef34e002667be8b4e8849da64d1604efe295267de118dce1d3e921a9676b727
title: Delete Email Attachments Sent as Links in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_attachment_mgt.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_attachment_mgt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3d82d73fa4331860bc6bfea4cf55eab3318e34fe4bcf08f8921c7218c87f69d
description: When you add an attachment to an email, you can send the attachment as a link instead of sending the entire file. You can stop the person who got the email from opening the linked attachment.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Delete Email Attachments Sent as Links in Salesforce Classic

When you add an attachment to an email, you can send the attachment as a link instead of sending the entire file. You can stop the person who got the email from opening the linked attachment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Essentials</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121790e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121790e66 ">To delete email attachments sent as links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121790e66 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

You can find and delete attachments sent as links. Recipients who then click the attachment link see a message asking them to contact the email sender to view the attachment. You can search only within your organization’s email retention period. This period is typically 30 days, but contact Salesforce Support for your organization’s details.

1. From Setup, enter Attachments in the Quick Find box, then select **Delete Attachments Sent as Links**.
2. Enter either of these options.
    - File name (optional), username, and date range:
    - Optionally, attachment file name, including the file extension (for example, ThisYearResults.pdf). You can use wildcards (for example, ThisYearRes would find ThisYearResults.pdf).
    - Sender's username
    - Attachment URL: Click the attachment link (.html) in the email to open it in a browser, and copy and paste the URL.
    - Date range during which the email was sent
3. Click **Search**
    
    - Search results show up to 100 matching entries.
    - If the attachment was sent using mass email, search results show one entry for every 100 emails sent. Delete one of these entries to delete the attachment.
4. In Search Results, click **Del** next to the attachment you want to delete. Recipients who then click the attachment link see a message asking them to contact the email sender to view the attachment.
    
    You cannot recover deleted attachments from the Recycle Bin.