---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff1d0288e9880dfc14d69cc1660fda1848d2dd4c167131adb4558c91d55faaf8
title: View and Edit Email Templates in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/admin_viewing_emailtemplates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.admin_viewing_emailtemplates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 005bc92615fa4b67f9205687131c7db2cd2ac79ac237dff4c20e2fc751689292
description: You have several options for viewing and editing your Classic email templates. You can add attachments and preview email templates too.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# View and Edit Email Templates in Salesforce Classic

You have several options for viewing and editing your Classic email templates. You can add attachments and preview email templates too.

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
              <p id="admin_viewing_emailtemplates__d1777e1103"><a name="admin_viewing_emailtemplates__d1777e1103"><!-- --></a>Mass email not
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142099e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142099e80 ">To create or change HTML email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142099e80 ">Edit HTML Templates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142099e80 ">To create or change Visualforce email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142099e80 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142099e80 ">To create or change public email template folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142099e80 ">Manage Public Classic Email Templates</td>

          </tr>
        </tbody>
      </table>

![Classic email template examples](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_users_email/1_Classic_Email_Template.png)

Access Classic Email Templates

To access your email templates, do one of the following:

- If you have permission to edit public templates, from Setup, enter Classic Email Templates in the Quick Find box, then select **Classic Email Templates**.
- If you don’t have permission to edit public templates, go to your personal settings. Enter Templates in the Quick Find box, then select **Email Templates** or **My Templates**—whichever one appears.

Click the name of any email template to go to the Classic Email Templates page.

- To edit or delete a template, click **Edit** or **Del** next to the template name in the list.
- Click **New Template** to create any type of Classic email template.
- If you have the “Manage Public Classic Email Templates” permission, you can click **\[Change\]** next to the Author field to select a different author. By default, the author is the person who created the email template.
- If Developer Mode is enabled, see what components the template references by clicking **Show Dependencies**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Partner users can access public email templates.

Edit Classic Email Templates

Editing options vary depending on the template type.

- For text templates, click **Edit** to change the message content, subject, or merge fields.
- For custom and HTML templates:
    - Change the content or merge fields of the HTML version by clicking **Edit HTML Version**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
        
        Note All custom and HTML email templates include a text-only version for recipients who can’t view HTML emails. If you leave the text-only version blank, the text-only version is generated automatically when you edit the HTML version.
    - Change the content or merge fields of the text-only version by clicking **Edit Text Version**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_warning.png)
        
        Warning We recommend that you leave the text-only version blank. If you leave it blank, Salesforce automatically creates the text-only content based on the current HTML version. If you enter content manually, subsequent edits to the HTML version aren't reflected in the text-only version. When left blank, the text-only content is automatically created when sending an email via the UI. If you use that same template to send email via the API, Apex, or Flow or Process Builder email actions, you must provide the text-only content. Remember to update text-only content when you change the HTML content.
- For Visualforce templates:
    - Change the markup of the template page by clicking **Edit Template**.
    - The Visualforce Attachments related list indicates which attachments are being generated through Visualforce markup.
    - If the Visualforce markup references components in installed managed packages, the Version Settings related list shows the package versions of the installed packages containing the components. Some kinds of components in installed managed packages can include another class, a trigger, or a custom object.
    - If the email template includes encrypted data, remember that the data is shown as encrypted within the generated email and in the Visualforce template page. For security reasons, it isn’t shown in plain text.

Add Attachments

Click **Attach File** from the Attachments related list. The attached file is included in every email based on the template.

- To select a file:
    
    - To search for files in the Documents tab, click the **Search in Documents** link. If you select an image logo or other graphics file, mark the document Externally Available on the Documents tab.
    - Alternatively, select a file from your computer or from a document folder by choosing an option from the **File Location** dropdown list.

Preview Classic Email Templates

View a sample of the template populated with data from records that you select and send a test email by clicking **Send Test and Verify Merge Fields**.

#### See Also

- [Clone Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.admin_clone_emailtemplates.htm&release=264.0.0&type=5 "Cloning, or copying, an email template lets you use an existing email template as the basis for another template.")
- [_Knowledge Article_: Delete email templates in the Salesforce Classic UI](https://help.salesforce.com/articleView?id=000320209&language=en_US&type=1)