---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5c8f321f65fce4b672bacc7e5e34924cb118fa43fef4bc08f03f346c260bda8
title: Manage Grant Recipient Progress Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_manage_recipient_progress_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_manage_recipient_progress_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2b60162463c6e499a18e5e396261088c6375386ccd545777cf838e24cef1f1e
description: Use Form Framework to provide a streamlined way for grant recipients to complete progress reports on your Experience Cloud site. Recipients can report on budget usage and report outcomes for the grants they receive from your organization.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Manage Grant Recipient Progress Reports

Use Form Framework to provide a streamlined way for grant recipients to complete progress reports on your Experience Cloud site. Recipients can report on budget usage and report outcomes for the grants they receive from your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12692e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12692e69 ">To create a progress report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12692e69 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. Create grantmaking progress report forms on the Funding Award Requirement object by using Form Framework.
    1. Create Omnistudio or flow-based forms for each section of your form. Create an editable and read-only version of each form.
    2. Create application render methods and map them to the Omnistudio or flow-based forms.
    3. Create an application stage definition record that maps to the application render methods, bundling the editable and read-only versions to create the complete form section.
    4. Add the application stage definition to the funding award requirement.
2. The Grantmaking Experience Cloud template includes the Form Framework components on the Funding Award Requirement record page. To add the components to a record page manually:
    1. To show an overview of the progress report form, add the Form Overview component.
    2. To show the progress report form, add the Form Review component.
3. The Grantmaking Experience Cloud template includes the Form Framework component on the Funding Award Requirement Section record page. To add the component to the record page manually, show the progress report section by adding the Form Section component.

#### See Also

- [Form Framework](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework.htm&language=en_US)