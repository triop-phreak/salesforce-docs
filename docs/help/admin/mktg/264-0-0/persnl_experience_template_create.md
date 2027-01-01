---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 725a9438b857c8233983aea9d9b2cc906185b92b8c24c8a530c536b317cef412
title: Create an Experience Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_template_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a621a22d612f4d7a2619d204d51482026ae42ae741e3441e57f8177462fbba13
description: Create an experience template from scratch or start with a global template. For a web experience, define the content and variables it uses. If the selected template type supports JavaScript, you can also add behavior for the rendered content.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create an Experience Template

Create an experience template from scratch or start with a global template. For a web experience, define the content and variables it uses. If the selected template type supports JavaScript, you can also add behavior for the rendered content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36837e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36837e40 ">To create and edit experience templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36837e40 ">Personalization Admin</td>

          </tr>
        </tbody>
      </table>

1. Define template properties.
    1. On the Personalization app, select **Experience Templates**, and click **New**.
    2. Select the data space, and select Web as the channel.
    3. Enter a unique template name and an API name.
    4. Click **Next**.
2. Connect to your site.
    1. Choose the specific websites where you want to use the template.
    2. Click **Next**.
3. Choose a template type and creation method.
    1. Select a template type. To add JavaScript behavior to a web experience, select Handlebars with JavaScript.
    2. Select a template creation method.
        
        - To prepopulate your experience template with an existing layout, select **Global template**.
        - To build a custom layout from a blank page, select **Start from scratch**.
    3. If you use a global template, select a foundational starting point from the **Global Template** list.
    4. Click **Next**.
4. Define data variables and map them.
    1. Select the Personalization Content Schema that defines your data fields.
    2. Define or review your template variables.
        
        - When you select a global template, the Variables list is automatically populated based on that template's structure. For a Handlebars with JavaScript template, review or update the Label and Output Data Path for each variable.
        - When you start from scratch, click **Populate from Content Schema** to add variables based on the selected Personalization Content Schema. To add a variable manually, click **Add Variable**. For a Handlebars with JavaScript template, enter a Label and an Output Data Path.
    3. For a Handlebars with JavaScript template, use Content Schema Field to select the attribute from your Personalization Content Schema that supplies each variable’s content. For example, select an image URL attribute for a variable used to show a product image.
    4. The selected content schema attribute supplies the variable’s value. If the preview shows an unexpected value, check the selected attribute and how the variable is used in the template code.
    5. Add any other variables that your template needs and configure their mappings. See [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm&release=264.0.0&type=5 "Variables map Personalization Content Schema fields to template content, so your template code doesn't depend on source field names."). See [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.html).
    6. To control variable behavior for agentic experiences, such as making a variable required or overrideable, see [Template Variables Advanced Options](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_options.htm&release=264.0.0&type=5 "These advanced options are primarily for building agentic experiences. For standard experience templates, use the default configurations.").
    7. Click **Next**.
5. Customize and validate your template code.
    1. To add or change content, update the code in the editor. To include dynamic content, select a variable from the **Select variable…** list, and then click **Insert**.
    2. For a Handlebars with JavaScript template, open the JavaScript tab and add the lifecycle hooks that your experience requires. Each hook runs code at a specific stage. For hook timing, personalization context, and cleanup guidance, see [How JavaScript and Lifecycle Hooks Work in Web Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_javascript.htm&release=264.0.0&type=5 "Add custom behavior to personalized web content with optional lifecycle hooks that prepare content, add interactions, and clean up custom changes."). If the editor reports a syntax error, check the highlighted code for missing or misplaced characters, such as brackets, quotes, or commas. See [JavaScript Lifecycle Hooks for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.html).
    3. To prevent tracking user interactions with this content, such as views and clicks, select **Turn off auto-engagement tracking**. By default, tracking is enabled.
6. To store your changes and continue later, click **Save**. To activate the template, click **Save & Activate**.

Use the template in Web Personalization Manager to create a personalization experience. See [Use Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_use_predefined_templates.htm&release=264.0.0&type=5 "You can use custom experience templates to add your personalized content to the website, or replace existing content with personalized options. Experience templates offer the benefits of reuse and extensive styling flexibility, enabling you to customize a wide range of attributes efficiently. Experience templates also provide faster creation, support for personalization features like product recommendations, and greater stability, especially on complex pages."). Before publishing, preview the experience to check its content and any JavaScript interactions. Cancel the preview and check that any custom changes made during the preview are undone. See [Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm&release=264.0.0&type=5 "After creating personalized content, you can use the Web Personalization Manager to preview the content from the perspective of specific site visitors. The preview function helps ensure a consistent and engaging personalized experience before publishing.").

#### See Also

- [Connect a Website or Mobile App to Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mobile-web-connection.html)
- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Track Personalization Engagement](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/track-personalization-engagement.html)