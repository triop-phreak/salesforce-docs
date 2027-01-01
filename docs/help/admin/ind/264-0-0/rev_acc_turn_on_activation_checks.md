---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb831fc1a618e228881dddac1769893550f4bdbd8b027d8533eb51859dedf24c
title: Customize the Validate Order Before Activation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_turn_on_activation_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_turn_on_activation_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4316387a68c91b5e76f6b0f3973811d5e9f77c9e557afccfaa7c32ac8e4caddf
description: Turn on the activation checks that you need by customizing and activating the Validate Order Before Activation flow.
products:
  - Revenue Cloud
release: "264"
---
# Customize the Validate Order Before Activation Flow

Turn on the activation checks that you need by customizing and activating the Validate Order Before Activation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:43.47826086956522%">
          <col style="width:56.52173913043479%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d208454e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208454e79 ">To open, save, and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208454e79 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Install Order Activation Gate Checks, and then decide which of the four checks apply to your order process before you change the flow.

1. In Salesforce Go, open the installed solution.
2. Under Take the Next Steps, for Turn On the Gate Checks, click **Go to Setup**.
3. Open the Validate Order Before Activation flow.
4. In the top-left corner, click ![Toolbox icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_button_flow_toolbox.png)to open the Toolbox.
5. In the Toolbox, open the Manager tab, and then open Formulas.
6. For the check that you want to turn on, click the formula name.

![Check Formula dialog box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_accelerators/rev_acc_edit_formula.png)

1. Update the Formula field value from false to true.
2. Save the flow and activate it.

When an order is created as Activated or its status changes to Activated, the active flow runs the checks that you turned on and blocks activation if any of them fail.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Activate a test order that fails one turned-on check and a test order that passes every turned-on check. To change a check's logic or message, save a new version of Validate Order Before Activation in a sandbox, test it, and then activate that version.

#### See Also

- [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US)