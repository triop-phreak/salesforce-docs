---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 649f6e7e7e230b135549ef1d4567c1a8b0781e849d74058fdea5ff896e0bbb3f
title: Add an Attachment to an Email Template in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/creating_text_email_templates_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.creating_text_email_templates_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2d871ca30bb0cd5395b82fee3ee80bc7d49cf69ced29948ee2594024793526
description: To attach a file to every email that uses an email template in Salesforce Classic, add the attachment to the template. Attachments in mass emails are sent as links rather than as files.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add an Attachment to an Email Template in Salesforce Classic

To attach a file to every email that uses an email template in Salesforce Classic, add the attachment to the template. Attachments in mass emails are sent as links rather than as files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions</p>
              <p id="creating_text_email_templates_attachments__d707e1103"><a name="creating_text_email_templates_attachments__d707e1103"><!-- --></a>Mass email not
                available in: <strong>Personal</strong>, <strong>Contact Manager</strong>, and <strong>Group</strong> Editions
              </p>
              <p style="margin-bottom:0;">HTML and Visualforce email templates not available in: <strong>Personal</strong>
                Edition</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24443e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24443e79 ">To create or change public email template folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24443e79 ">Manage Public Classic Email Templates</td>

          </tr>
        </tbody>
      </table>

1. Do one of the following to access email templates.
    - If you have permission to edit public templates, from Setup, enter Email Templates in the Quick Find box, then select **Classic Email Templates**.
    - If you don’t have permission to edit public templates, go to your personal settings. Enter Templates in the Quick Find box, then select **Email Templates** or **My Templates**—whichever one appears.
2. Select a template.
3. Click **Attach File** from the email template page.
4. Select the location of the file.
    - If the file is on your computer, select **My Computer**, choose the file, and click **Attach File**. Select and attach more files, as needed, then click **Done**.
    - If the file is in Salesforce, select whether it’s in your personal documents or is a shared document, and click **Search in Documents**. Select the file.
5. Send a test email to verify that the email includes the attachment and that it appears as you intend it to.

The Attachments section on the email template page includes the list of files attached to the template. You can edit, delete, or view each attachment, as needed.