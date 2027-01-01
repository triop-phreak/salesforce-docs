---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe81aee29c777ffd984a3c0cc752b8ba01e7469121a74310c0a7a0799624993
title: Configure Form and Application Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_form_application_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_form_application_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b01a5400d9ad46aeb411c11a0faa282b769fd4df73d743b2ef2e83dff2f2a08
description: Use Form Framework components on Lightning record pages and Experience Cloud sites to guide users through completing and reviewing forms. The default compact layout for the object determines the fields that Salesforce shows to the applicant in each section. All form components, including Overview, Section, and Review, are fully responsive and mobile-friendly for a powerful user experience on any device.
products:
  - Cross Cloud
release: "264"
---
# Configure Form and Application Components

Use Form Framework components on Lightning record pages and Experience Cloud sites to guide users through completing and reviewing forms. The default compact layout for the object determines the fields that Salesforce shows to the applicant in each section. All form components, including Overview, Section, and Review, are fully responsive and mobile-friendly for a powerful user experience on any device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1461e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1461e66 ">To create and edit Lightning pages in the Lightning App Builder in
              Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1461e66 ">
              <p>View Setup and Configuration system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application system permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1461e66 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1461e66 ">Customize Application system permission</td>

          </tr>
        </tbody>
      </table>

## Add Form Overview to a Record Page

The form overview component organizes sections into tasks so applicants can quickly see what needs attention. When the applicant clicks Edit or View in a form section, the app sends the applicant to the Form Section component.

1. Drag **Form Overview** on the Lightning record or Experience Cloud page.
2. Select a form section configuration that matches the task or form section the user performs on this record page.
    
    For example, on an Application Review record page, select **Application Review**.
3. If needed, select a form sections path.
    
    If there’s only one valid option, Salesforce completes this field for you.
4. To group the required sections on the form, select **Group required sections**.
5. To add badges that indicate required sections, select **Indicate if the section is required or optional**.

## Add Form Review to a Record Page

The form review component shows all sections and the details that the applicant provides on one page.

1. Drag **Form Overview** on the Lightning record or Experience Cloud page.
2. Select a form section configuration that matches the task or form section that the user performs on this record page.
    
    For example, on an Application Review record page, select **Application Review**.
3. If needed, select a form sections path.
    
    If there’s only one valid option, Salesforce completes this field for you.

## Add Form Section to a Record Page

The form section component shows a single section of the form.

1. Drag **Form Overview** on the Lightning record or Experience Cloud page.
2. Select a form section configuration that matches the task or form section that the user performs on this record page.
    
    For example, on an Application Review record page, select **Application Review**.
3. Select a render method:
    
    | Option | Description |
    | --- | --- |
    | View if Submitted | This option dynamically shows unsubmitted sections in edit mode and submitted sections in view mode. Task or section records, such as individual application tasks or intake form sections, create the sections in your form. Salesforce considers these records submitted when users select **Submitted**. |
    | Edit | This option shows the section in edit mode regardless of the submission status. |
    | View | This option shows the section in view mode regardless of the submission status. |