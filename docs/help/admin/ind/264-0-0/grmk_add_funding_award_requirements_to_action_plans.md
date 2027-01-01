---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26e6bde304b056ec4b16453600cd14ad5bcb52feaf10fe42815499acf28a4052
title: Add Funding Award Requirements to Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_add_funding_award_requirements_to_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_add_funding_award_requirements_to_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df25248f4844fb2549cfd3d173cded8cc84d2d2c68ed0545d6acfc43174a245a
description: Create a template of a progress preport using action plans to improve efficiency and standardization.
products:
  - Cross Cloud
release: "264"
---
# Add Funding Award Requirements to Action Plans

Create a template of a progress preport using action plans to improve efficiency and standardization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1233e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1233e68 ">To create forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1233e68 ">Form Framework Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1233e68 ">To create forms for your objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1233e68 ">Read, Create, and Edit on the objects included in the form</td>

          </tr>
        </tbody>
      </table>

## Customize Fields for Funding Award Requirement Sections

Select the fields that can be set and shown in the Funding Award Requirements section of your progress report template.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name for the new template.
4. Select an action plan type.
5. Select **Funding Award Requirements** as the target object.
6. Save your work.
7. From the new action plan template, edit the page.
8. In the Lightning App Builder, select the Funding Award Requirement Sections.
9. Select up to 8 custom fields for users to edit when creating a funding award requirement section record.
    
    The supported custom field types are text, picklist, and checkbox.
10. Select up to 8 fields to use as ‌column headers in the requirement section.
11. Save and activate the page.

## Set Up the New Funding Award Requirements Section

Customize the funding award requirements section of your progress report template.

1. From the action plan template, scroll to the Funding Award Requirement Sections and click New Funding Award Requirement Section.
2. Enter a name for the section.
3. Select a status.
4. Search for and select an application stage definition.
    
    The definition determines which form to use.
    
    Create an application stage definition if you haven't created one.
5. To make this section required, select **Required**.
6. If there are custom fields added to this section, under the Additional Information header, complete the custom fields.
7. Save your work.
    
    The window closes and the section you created is shown in the Funding Award Requirement Sections table of the Action Plan Template.
8. To make the template available to users, click **Publish Template**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-form_framework-264-0-0-production-enus/01f694db-93f8-4493-b998-f6f2bb506a75/images/icon_important.png)
    
    Important After the template is published it can’t be edited.
9. To complete the publishing of the template, on the confirmation window, click **Publish**.