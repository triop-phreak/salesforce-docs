---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92a2a2aabd8458cdd243c22a9d31585b42fc3ffe83ecb2c0d77b0127f9fac149
title: Create HTML Classic Letterhead Email Templates in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/creating_html_email_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.creating_html_email_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f279df08ffb21b94542ea058fc2230343e3ceb94783d6154ff75d7e003b9f056
description: You can create HTML-based email templates using Classic letterhead. You can’t change the layout in an existing template, but you can update the Classic letterhead associated with the template. To create a letterhead email template, you must have at least one active Classic letterhead.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create HTML Classic Letterhead Email Templates in Salesforce Classic

You can create HTML-based email templates using Classic letterhead. You can’t change the layout in an existing template, but you can update the Classic letterhead associated with the template. To create a letterhead email template, you must have at least one active Classic letterhead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions, except <strong>Personal</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;" id="creating_html_email_templates__mass_email_edition_exceptions"><a name="creating_html_email_templates__mass_email_edition_exceptions"><!-- --></a>Mass email not available in:
                <strong>Personal</strong>, <strong>Contact Manager</strong>, and <strong>Group</strong> Editions
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62531e96">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62531e96 ">To create or change HTML email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62531e96 ">Edit HTML Templates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62531e96 ">To create or change public email template folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62531e96 ">Manage Public Classic Email Templates</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you’re using a free org, such as a Developer org, you can have up to 500 email templates, of any kind, in that org.

To create an HTML Classic Letterhead email template:

1. Choose one of these options.
    - If you have permission to edit public templates, from Setup, enter Classic Email Templates in the Quick Find box, then select **Classic Email Templates**.
    - If you don’t have permission to edit public templates, go to your personal settings. Enter Templates in the Quick Find box, then select **Email Templates** or **My Templates**—whichever one appears.
2. Click **New Template**.
3. Choose HTML (using Classic Letterhead) and click **Next**.
4. Choose a folder in which to store the template.
5. To make the template available for use, select the **Available For Use** checkbox.
6. Enter an email template name.
7. If necessary, change the Template Unique Name. This unique name refers to the component when you use the Lightning Platform API. In managed packages, this unique name prevents naming conflicts in package installations. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. With the Template Unique Name field, you can change certain components’ names in a managed package and the changes are reflected in a subscriber’s organization.
8. Select a Classic Letterhead. The letterhead determines the logo, page color, and text settings of your email.
9. Select the Email Layout. The email layout determines the columns and page layout of the message text. To see samples, click **View Email Layout Options**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)
    
    Tip In an existing template, you can’t change this field. To use a different email layout after you’ve created a template, create another template.
10. If desired, choose a different character set from the Encoding dropdown list.
11. Enter a description of the template. Both template name and description are for your internal use only. The description is used as the title of any email activities you log when sending mass email.
12. Enter a subject for the email you send. The subject can be edited later, when using the template.
13. Click **Next**.
14. Enter the text of the message by clicking any section and entering text. To prevent anyone using the template from editing a section, click the padlock icon.
15. Change the style of your text by selecting the text and using the format toolbar.
16. If desired, enter merge fields in the template subject and body. When you send an email, these fields are replaced with information from your lead, contact, account, opportunity, case, or solution.
17. Click **Next**.
18. If desired, enter the text-only version of your email or click **Copy text from HTML version** to automatically paste the text from your HTML version without the HTML tags. The text-only version is available to recipients who can’t view HTML emails.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_warning.png)
    
    Warning We recommend that you leave the text-only version blank. If you leave it blank, Salesforce automatically creates the text-only content based on the current HTML version. If you enter content manually, subsequent edits to the HTML version aren't reflected in the text-only version. When left blank, the text-only content is automatically created when sending an email via the UI. If you use that same template to send email via the API or APEX, you must provide the text-only content. Remember to update text-only content when you change the HTML content.
19. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip View a sample of the template populated with data from records you choose and send a test email by clicking **Send Test and Verify Merge Fields**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note HTML and Custom email templates can be used, but not created, in Lightning Experience.

#### See Also

- [Create Custom HTML Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_custom_html_email_templates.htm&release=264.0.0&type=5 "You can create custom HTML email templates without using Classic Letterhead. If you don’t know HTML, you can paste HTML code into your template.")
- [Create Visualforce Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_visualforce_email_templates.htm&release=264.0.0&type=5 "Use the Visualforce programming language to create targeted and personalized email content.")
- [Add Images to Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.email_template_images.htm&release=264.0.0&type=5 "You can include images, such as logos, in your custom HTML and Visualforce email templates. Salesforce allows you to use style tags to add external or internal images to an email.")
- [Create Classic Letterheads for Email Templates](https://help.salesforce.com/s/articleView?id=sales.creating_letterheads.htm&release=264.0.0&type=5 "Create Classic letterheads as the basis for a consistent look for your HTML email templates. Make letterheads available organization-wide so other users can use them in their email templates.")
- [Considerations for Using Merge Fields in Email Templates and Letterheads](https://help.salesforce.com/s/articleView?id=sales.merge_fields_email_templates.htm&release=264.0.0&type=5 "A merge field is a placeholder used in an email, letterhead, mail merge template, custom link, or formula to incorporate values from a record. When you send the email, the placeholder populates with the data from the record or records of the people you’re emailing.")