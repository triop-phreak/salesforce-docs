---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3cc2b17d679e182b21828564926bd1c8057a388d0d855c3e30633470e36b4b2
title: Using a Flow to Calculate Indicator Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_using_flow_to_calculate_indicator_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_using_flow_to_calculate_indicator_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9815a7ef3100ca9d212c16bc1a31808fe7199eb77d46ec773542587e5bb41124
description: To have more consistent and real-time results, connect an indicator definition to the raw data that you use to create results. Outcome Management provides the Calculate Goal Completion Percent for Indicator Result flow template that you can modify. The flow helps you see how individual participants progress toward their goal results. You can also create your own indicator result calculation flow using the template as a guide.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Using a Flow to Calculate Indicator Results

To have more consistent and real-time results, connect an indicator definition to the raw data that you use to create results. Outcome Management provides the Calculate Goal Completion Percent for Indicator Result flow template that you can modify. The flow helps you see how individual participants progress toward their goal results. You can also create your own indicator result calculation flow using the template as a guide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3867e59">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e59 ">To use Outcome Management:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e59 ">
            <p>Outcome Management permission set OR Manage Outcomes system permission</p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn
                more about these permissions.</a></p>
            <p>OR</p>
            <p style="margin-bottom:0;">Net Zero Cloud Manager
              permission set OR Manage Environmental, Social, and Governance Programs system
              permission</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e59 ">To manage a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e59 ">Manage Flow app permission</td>

        </tr>
      </tbody>
    </table>

The flow uses the indicator results process type. You can link any flow with the indicator result process type to an indicator definition. Make small modifications to the provided flow template or create a calculation that points to an entirely different data source like assessment question responses or benefit disbursements.

The flow template looks at goal assignments with a target completion date within a time period. It then calculates the percentage of goal assignments that have been completed.

For example, an organization has a Job Readiness program with a goal definition called Find a Job. They also have an outcome called Increase Stable Employment, which is measured with an indicator called % of Participants Finding a Job. Each participant in the program is assigned the goal of finding a job on their care plan. The flow looks at all the Find a Job goal assignments with target completion dates within a time period. It then determines which ones have been completed and creates an indicator result.

You can create more nuanced results by filtering down to a specific goal definition. For example, while executing the flow, you can filter by Find a Job goals or Maintain Stable Housing goals to have different results calculated.

When using this flow, keep these considerations in mind.

- If you’re creating a custom flow, to show the Calculate Indicator Results button on indicator performance periods, use the Indicator Result Flow process type. The button appears only if the linked flow is active. Clicking the button on an indicator performance period runs the flow that’s on the associated indicator definition.
- To calculate results when a user doesn’t have access to all the records that are used to calculate the results, run the flow in system context to get more accurate results.
- In Setup, add the Flow API Name field to the flow list view to let users without the Manage Flow app permission copy the flow API name so that they can run the flow.
- The flow depends on information in Target Completion Date on Goal Assignments. For more accurate results, set this field as required at the page layout level.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Track Progress with Indicator Results](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5 "Measure the value of indicator assignments with indicator results.")