---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84c4ae62fa5bebc5820248abf1bb86839aecbc37912be1f9ca3b1bad5a37153d
title: Manage Test Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_test_mode_manage_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_manage_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfc66c6a56b0cd3d11778a7d78d30fcf42ed53ee637493a49be3f16cdc0681c4
description: View, run, and manage all the test scenarios that you saved for a flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage Test Scenarios

View, run, and manage all the test scenarios that you saved for a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d138187e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138187e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138187e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The list of saved test scenarios shows every scenario that you saved for the flow, split into two tabs based on whether Scenario Testing Automation was on or off when the scenario was last run:

- Manually Evaluated tab: scenarios that you run and evaluate yourself. These scenarios work like debug runs in the Flow Builder debugger.
- Automatically Evaluated tab: scenarios that Flow Builder runs and evaluates for you based on the assertions that you defined. Learn more about assertions in [Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.").

1. In Flow Builder, open the flow that you want to manage test scenarios for.
2. Click **Test** to open Test Mode.
3. If a scenario is open, click the back arrow.
    
    ![Back button on test scenario panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_test_mode_back.png)
    
    The list of saved test scenarios opens.
4. To review manually evaluated test scenarios, click the **Manually Evaluated** tab.
    
    ![Manually evaluated tab with list of test scenarios](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/manual_test_scenarios.png)
5. To review automatically evaluated test scenarios, click the **Automatically Evaluated** tab.
    
    Each row has a checkbox, and **Run Selected** and **Run All** buttons show so that you can run one, several, or all automated scenarios at a time.
    
    ![Automatically evaluated test scenarios tab with list of test scenarios](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automatic_test_scenarios.png)
6. To open a scenario, click its test label.
7. To edit, duplicate, or remove a scenario, open its dropdown list and select **Edit**, **Save as New Scenario**, or **Delete**.
8. To create a scenario, click **New Scenario** in the list view, or **New Scenario** in the Flow Builder toolbar.
    
    The test configuration panel opens to the **Setup** tab, with empty Label and API Name fields in the Details section. Entering a label autofills the API name. Learn more in [Set Up and Run a Test Scenario](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_scenario.htm&release=264.0.0&type=5 "Configure test data and run options, and then run the scenario in Test Mode."). If the new scenario is for an automated test run, **Scenario Testing Automation** is automatically selected.