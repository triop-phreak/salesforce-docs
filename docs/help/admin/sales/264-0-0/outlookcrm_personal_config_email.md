---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee53ee46a3b4a225c465b603bc5e6b45a7b4125e67decab738d2b7b8409a700c
title: Edit Your Salesforce for Outlook (Retiring) Email Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_personal_config_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_personal_config_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12068231388675ad7e61f8373ed16da47979a51daaf7832236c3551e5619129c
description: See whether your administrator lets you add emails to Salesforce from Microsoft® Outlook®, and change your email settings based on your needs.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Edit Your Salesforce for Outlook (Retiring) Email Settings

See whether your administrator lets you add emails to Salesforce from Microsoft® Outlook®, and change your email settings based on your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d156279e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156279e93 "><span>To access your Salesforce for Outlook
                configuration</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156279e93 ">
              <span>Assigned to an active configuration</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156279e93 ">To edit email settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156279e93 ">Add Email</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

1. From your personal settings in Salesforce, search for Salesforce for Outlook. Then click **View My Configuration**.
    
    If **Add Email** is selected, the **Add Email** and **Send and Add** options appear in Outlook.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If you don't see the **Add Email** and **Send and Add** options, ask your administrator to activate Email to Salesforce.
2. Click **Email to Salesforce Settings**.
3. Enter your own email address in My Acceptable Email Addresses. If you send email from more than one address, separate each address with a comma.
4. Choose whether all emails are sent to My Unresolved Items (so that you can manually assign them to related records) or to have Salesforce try to assign them first.
5. Configure Email to Salesforce to add emails as activities to matching opportunities, leads, contacts, or all three. If you configure Email to Salesforce to associate emails to matching leads or contacts, Salesforce searches the To and CC fields for the email addresses of your leads or contacts. If any leads or contacts are found, Salesforce saves the email to the Activity History related list on the appropriate record.
6. If you selected leads or contacts:
    1. Specify how Email to Salesforce processes emails that contain lead or contact information that matches duplicate records.
    2. Select If no matching records are found, create a task and send it to My Unresolved Items to have email sent to My Unresolved Items if no matching records are found. If this checkbox isn't selected, and Salesforce can't identify the email addresses in the To or From fields, the email isn’t saved in Salesforce.
7. Select Always save email attachments to save attachments on emails sent to Salesforce.
8. To receive a confirmation email when an email is sent to Salesforce, select Email me confirmation of association.
9. Click **Save**.

#### See Also

- [Manage Your Salesforce for Outlook (Retiring) Configuration](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_personal_configs.htm&release=264.0.0&type=5 "Depending on whether your administrator lets you change your settings, customize Salesforce for Outlook to fit your specific needs.")
- [Add Microsoft® Outlook® Emails to Salesforce Records](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_side_panel_adding_email.htm&release=264.0.0&type=5 "Keep track of important Outlook emails related to Salesforce records from the Salesforce Side Panel.")
- [Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sfo_about.htm&release=264.0.0&type=5 "Sync contacts, events, and tasks between your desktop-based version of Outlook and Salesforce. Select an email in Outlook to see related Salesforce records, like leads, contacts, tasks, and opportunities. And relate that email to the Salesforce records of your choice.")