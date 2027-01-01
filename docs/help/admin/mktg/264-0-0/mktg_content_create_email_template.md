---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 039f4430ce3452e40c29ea45e094565be10e35856050b9d786173f2f035b2326
title: Create an Email Template in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_create_email_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_create_email_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85f4de551e8f4a0f257e1b7a03c1d3f1ba55c6fee50071da4943950133fa3642
description: To keep your marketing campaigns consistent with brand guidelines and save time, create reusable standard and custom email templates.
products:
  - Marketing
release: "264"
---
# Create an Email Template in Marketing Cloud Next

To keep your marketing campaigns consistent with brand guidelines and save time, create reusable standard and custom email templates.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88347e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88347e54 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88347e54 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88347e54 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88347e54 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p>A CMS workspace contributor role
                of content</p>
              <p style="margin-bottom:0;">Admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create an Email Template

To create a reusable email template that matches your branding, select a prebuilt standard layout or design a custom template.

1. On the Content tab in a marketing workspace, select **Add** | **Content** | **Email Template**. Click **Create**.
2. Select a creation method.
    1. Use a standard template: Click **Select a Template** | **Select**. Select a layout from the Standard Templates tab, and then click **Select**.
    2. Build a custom template: Click **Use Components**, and then click **Select**.
3. In Experience Builder, click the Settings tab and configure the properties.
    1. Give your email template a title for internal use and write a subject line.
    2. Enter a preheader summary that appears next to the subject line in the recipient's inbox.
    3. Set the Message Purpose to **Promotional** or **Transactional** depending on your needs.
4. Add or move components to create the layout that you want.
    
    If you’re using a standard template, to change the layout without losing your content, click Template Switcher in the properties panel.
5. Save your work.
6. To preview the template or send a test message, click **Preview**.
7. To make the template available for authors to use, click **Publish Now**.

Whether you started with a standard layout or a custom design, the published template is available in the template library under Custom Templates.

## Edit an Email Template

You can modify an email template at any time.

1. From the Content tab in a marketing workspace, open the email template that you want to use.
2. On the content details page, click **Edit**.
3. Edit the template, and then save it.
4. To make the changes available to authors, click **Publish**.

## Manage Template Content

By default, template-wide settings and individual content components are locked. You can adjust these settings to grant or restrict access as needed.

The state of nested components in the email template mirrors that of the parent component. Locking or unlocking the parent component automatically locks or unlocks all nested components.

1. To configure template-wide settings, on the Settings tab, select or deselect **Allow users to modify template settings for an individual email.**
    
    When you turn on this setting, users can change styles, layouts, settings, and any unlocked components in the email.
2. To control editing subject lines and preheaders, in the Settings tab, use the lock icons next to Subject Line and Preheader.
    
    If editing template-wide settings is disabled, you can still turn on editing for subject lines and preheaders.
3. To let users modify data sources, in the Data Sources tab, select **Allow users to modify data sources**.
4. To let users edit individual components, select a component, column, or section in the canvas. In the Settings tab, select **Allow users to modify this component**.
    
    Users can edit the selected component and all its nested components.
5. Save your work.

## Unpublish an Email Template

To prevent others from using a template, unpublish it.

1. From the Content tab, find the template that you want to hide.
2. Open the content detail page, and then select **Unpublish**.
3. Choose whether to unpublish the template now or later.
    - To unpublish immediately, select **Unpublish Now**.
    - To unpublish later, select **Schedule Unpublish**, and set the date and time.