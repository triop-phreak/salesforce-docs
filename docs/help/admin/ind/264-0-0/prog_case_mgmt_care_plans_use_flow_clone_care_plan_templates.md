---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ce7ab6126b5ab7c570052392f82f0d833edb37515ca4fee6ce399ca0521ead0
title: Use a Flow to Clone Care Plan Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_use_flow_clone_care_plan_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_use_flow_clone_care_plan_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db59f277914b8e4fec16a87811c76d1f8d66deaaae241e961881976c71c7b1cf
description: Create a flow that saves time, enhances consistency and quality in care planning, and makes sure that all essential elements are effectively integrated into your new templates. Your flow, created from the Copy Care Plan Template flow template, copies a care plan template along with its related active or published care plan template goals, care plan template benefits, and action plan template assignments.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Use a Flow to Clone Care Plan Templates

Create a flow that saves time, enhances consistency and quality in care planning, and makes sure that all essential elements are effectively integrated into your new templates. Your flow, created from the Copy Care Plan Template flow template, copies a care plan template along with its related active or published care plan template goals, care plan template benefits, and action plan template assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19666e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19666e61 ">To create care plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19666e61 ">
              <p dir="ltr">Care Plans Access permission set</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19666e61 ">To manage a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19666e61 ">Manage Flow user permission</td>

          </tr>
        </tbody>
      </table>

1. Create a flow by using the Copy Care Plan Template flow template, and read the descriptions in each flow component to learn how to customize the flow for your organization's needs.
2. Create a quick action to launch the flow and add the quick action to the Care Plan Template record page.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?language=en_US&id=platform.lightning_app_builder_customize_lex_pages.htm)
- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&language=en_US)