---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 789bd853cfe74c4b9090bf253de3936465ff0d0bfda96e05347b7b7cc1245226
title: Enable Non-Blocking Behavior in the Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_non_blocking_enabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_non_blocking_enabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21d6a0ab41bc3e885b5b0838b38ffc06f03d4b0f2bbb953a564d4ffd29da7962
description: Enable non-blocking behavior so that configurator users can change multiple attribute and option values on a product asynchronously. The configuration page loads the changes without waiting for the constraint engine to process each setting individually. After processing is complete, the user can save the configuration.
products:
  - Revenue Cloud
release: "264"
---
# Enable Non-Blocking Behavior in the Configurator

Enable non-blocking behavior so that configurator users can change multiple attribute and option values on a product asynchronously. The configuration page loads the changes without waiting for the constraint engine to process each setting individually. After processing is complete, the user can save the configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208719e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208719e83 ">To enable non-blocking behavior:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208719e83 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

When you turn on Non Blocking Enabled, if the configurator user selects values for attributes or options that violate rules on the constraint model, a warning message appears. For most rules, the constraint engine overrides the user selection that violates a rule, and replaces it with a valid value. For hide/disable rules, the value that the user selects overrides the constraint engine, even if the value violates the rule.

1. From Setup, in the Quick Find box, enter Flow, and then select **Flows**.
2. Open your product configurator flow.
3. Edit the screen element and select the **Product Configurator Data Manager** component.
4. To enable non-blocking behavior, for the Non Blocking Enabled attribute, select **{!$GlobalConstant.True}**.
    
    ![Flow component that shows the enabling of the Non Blocking Enabled attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_nonblocking_enabled_flow.png)
5. If you’re using the default Configurator flow, continue to step 6. For a custom flow, repeat steps 3-4 to set the Non Blocking Enabled attribute for all the screen components.
6. When you've finished setting the attribute values, select **Done**.
7. To activate the changes, select **Save as New Version**, then select **Activate**.