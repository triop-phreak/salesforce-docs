---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1fdad14b8e9c0ac24e418832961215b74c700614f4bd45cb74d8dd58a18c3bf
title: Create Application Render Methods for a Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_form_framework_create_application_render_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_create_application_render_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa666ecc206692a70c79c0a0aee5c2da1bba03c1a62ad6e7f226eb6fa9027bf9
description: Create application render method records for each Omniscript, Flexcard, or flow that you want to use in your application.
products:
  - Cross Cloud
release: "264"
---
# Create Application Render Methods for a Form

Create application render method records for each Omniscript, Flexcard, or flow that you want to use in your application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d934e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d934e68 ">To create forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d934e68 ">Form Framework Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d934e68 ">To create forms for your objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d934e68 ">Read, Create, and Edit on the objects included in the form</td>

          </tr>
        </tbody>
      </table>

## Create Render Methods for a Flow

Set the form render method for a flow.

1. From the App Launcher, find and select **Application Render Methods**.
2. Click **New**.
3. Enter a name for the application render method.
    
    For example, Edit Progress Report Flow.
4. Enter the API name of your flow as the method name.
5. Select **Flow** as the method type.
6. Select a usage type that matches your type of form. If you’re uncertain, select **Form Framework**.
7. Save your changes.
8. Create application render method records for each editable and read-only flow that’s used in your form.

## Create Render Method for an Omniscript or Flexcard

Set the form render method for Omnistudio elements.

1. From the App Launcher, find and select **Application Render Methods**.
2. Click **New**.
3. Enter a name for the application render method.
    
    For example, Edit Progress Report Omniscript.
4. In Method Record, select **Omni Process** for an Omniscript or **Omni UI Card** for a Flexcard, and then find and select your copy of the Omniscript or Flexcard that you created for your form.
5. In Method Type, select an option that matches the selected method record type.
    
    For example, if you created an Omniscript for your application, select **Omniscript**.
6. Select a usage type that matches your type of form. If you’re uncertain, select **Form Framework**.
7. Save your changes.
8. Create application render method records for each editable and read-only Omniscript and Flexcard that’s used in your form.