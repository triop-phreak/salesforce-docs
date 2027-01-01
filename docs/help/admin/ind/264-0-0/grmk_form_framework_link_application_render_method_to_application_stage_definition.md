---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec487cbae7763f6baf57afe7d51246b7dc153a7f853b7c23e31f6cec4a02057c
title: Link Application Render Method to an Application Stage Definition for a Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_form_framework_link_application_render_method_to_application_stage_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_link_application_render_method_to_application_stage_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5298594ecd11e1885948c65669d73381449183a3d79c983b5f14d9a6b89c7e03
description: Create application render method assignment records to connect your application stage definitions to their corresponding application render methods.
products:
  - Cross Cloud
release: "264"
---
# Link Application Render Method to an Application Stage Definition for a Form

Create application render method assignment records to connect your application stage definitions to their corresponding application render methods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d475e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d475e68 ">To create forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d475e68 ">Form Framework Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d475e68 ">To create forms for your objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d475e68 ">Read, Create, and Edit on the objects included in the form</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you [turn on Form Framework](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_turn_on.htm&release=264.0.0&type=5 "To use Form Framework, enable it in your Salesforce org.").

1. From the App Launcher, find and select **Application Stage Definitions**.
2. Click **New**.
3. Enter a name for the application stage definition.
    
    For example, Letter of Interest.
4. Select the name of the owner of the application stage definition.
5. If needed, enter a description for the application stage definition.
6. Select a type that matches your type of form. If you’re uncertain, select **Form Framework**.
7. Enter the application render method that you’re using for the editable version of the form section in Edit Type Application Render Method.
8. Enter the application render method that you’re using for the read-only version of the form section in View Type Application Render Method.
9. Save your changes.

SEE ALSO:

- [Create a Form](https://help.salesforce.com/s/articleView?id=ind.grmk_create_grantmaking_form.htm&release=264.0.0&type=5 "Use your objects and Omnistudio components or flows to create multi-section or multi-phase applications and forms. If the object that you use for your form sections works with action plan templates, use action plan templates to bundle Form Sections and provide a consistent presentation to applicants. All form components, including Overview, Section, and Review, are fully responsive and mobile-friendly for a powerful user experience on any device.")