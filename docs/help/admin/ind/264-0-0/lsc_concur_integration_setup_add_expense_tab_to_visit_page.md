---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e29459f16a7bf17e0cec2cbacf9b9088b99968cdfec5386e6ddfcdcbfed6f773
title: Add Expense Tab to Visit Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_concur_integration_setup_add_expense_tab_to_visit_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_concur_integration_setup_add_expense_tab_to_visit_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a82d7d3aa6abd8c9c3f0f49896e15620dce19911c6ba2bf0f962129d82164830
description: Enable the Expense tab on visit records so that users can track and update their visit expenses without leaving the page.
products:
  - Life Sciences
release: "264"
---
# Add Expense Tab to Visit Page

Enable the Expense tab on visit records so that users can track and update their visit expenses without leaving the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d113705e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113705e68 ">To edit Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113705e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Visits** tab in the Life Sciences Commercial app.
2. Select a visit record.
3. Click ![Gear Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png), and then select **Edit Page**.
4. [Add a new tab to the page](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US).
5. Add the Expense List View component to the newly created tab.
    1. From the Custom list, select the **Expense List View** component.
    2. Drag and drop it onto the new tab.
6. Save your changes.
7. [Generate the metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US).