---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83632db59f095576a8018c544efe885d8ce7a0ba4df7826b5eb2e252daa039c9
title: Create a Payout Rule for the Salesforce Spiff Commission Estimator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_payout_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_payout_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b23dd7d81ad28f1896cd00c6c81164ea24d5594af55b672d47e89e656ce5297
description: In some cases, you can reuse the same payout rules in Salesforce Spiff Commission Estimator as you already use for regular commission payouts in Spiff. In other cases, create a separate payout rule specifically for estimations. For example, maybe you don't want to include a What-If? rule on rep commission statements or you configure the estimator for a different object than the regular commission payout rule uses.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Payout Rule for the Salesforce Spiff Commission Estimator

In some cases, you can reuse the same payout rules in Salesforce Spiff Commission Estimator as you already use for regular commission payouts in Spiff. In other cases, create a separate payout rule specifically for estimations. For example, maybe you don't want to include a What-If? rule on rep commission statements or you configure the estimator for a different object than the regular commission payout rule uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34463e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34463e76 ">To create a payout rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34463e76 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

To create a separate rule, copy and update a rule that you already created for standard commission payouts. Follow these best practices.

- Name the estimator rule after the original rule, with an Estimated prefix.
- To make sure that other admins don't mistakenly use an estimator-specific formula in a standard commission payout, give the estimator formula a clear, unique name.
- Test estimated commisions with What-If? and ghost rules.
- When you generate commission rates, Spiff Commission Estimator has only one deal in the calculation. You can use any worksheet fields that you've already created for current year-to-date achievements, instead of creating new accumulations per line.
- Customize data filters to include only open opportunities or quotes. Exclude closed opportunities so that they don't show up in What-If? rules.
- If your rule uses fields on an object other than Quote or Quote Line, add those fields to the Quote or Quote Line objects. Data that isn't native to these objects is synced from Salesforce and delayed.

1. Verify that your rule's objects and data are ready.
    1. In Designer, click the Data tab, and then click **Manage Objects & Fields**. Verify that both the Quote and Quote Line objects are added from Salesforce.
        
        ![Verify that the Quote and Quote Line objects are synced.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_synced_objects.png)
    2. Verify that relationships for data filters are established between objects that your rule depends on.
        
        ![Verify that relationships between dependent objects are established.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_relationships.png)
2. From the payout rules available in Spiff plans, find a rule that you want to copy for use in the Spiff Commission Estimator.
3. Create data filters that use Quote and Quote Line data from Salesforce.
4. In Designer, clone the rule that you want to use with the Spiff Commission Estimator.
5. Update the cloned rule.
    1. Update the rule with a meaningful name that can appear in the Spiff Commission Estimator.
    2. If you want the rule to appear in rep commission statements, turn on **What-If?**. Otherwise, turn on **Ghost**.
    3. If you want the rule to appear in the Spiff Commission Estimator, turn on **Commission Estimator**.
    4. Update all payout rule calculations to reference the Quote and Quote Line data filters and to use Quote and Quote Line fields.
    5. Sync the Quote and Quote Line fields from Salesforce.
6. To test the new rule, recaculate the statement for a rep who's also a Spiff Commission Estimator user.
7. To bring the datasheet fields to the obligation record, add visible fields to the rule's final payout calculation.

#### See Also

- [Create a Payout Rule](https://help.salesforce.com/s/articleView?id=sales.spiff_payout_rule_create.htm&release=264.0.0&type=5 "From Salesforce Spiff Designer, create a payout rule for a commission plan.")
- [Create a Data Filter in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_create.htm&release=264.0.0&type=5 "Create data filters in Salesforce Spiff without writing any code.")
- [Add a Designer Field or Calculation to a Report in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_report_fields_add.htm&release=264.0.0&type=5 "Reports in Salesforce Spiff are generated from fields and metrics used in plan statements or commission logic. Designer fields or calculations not used in statements or commission logic aren't available for reports by default. To show one of these fields in a report, add the field to the payout rule that calculates commission.")