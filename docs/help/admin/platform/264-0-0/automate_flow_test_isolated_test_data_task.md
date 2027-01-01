---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf0b2f16218971d082dba1c35290d54c98150c01117c1da0dffa25462cd1dbe
title: Test a Flow with Isolated Test Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_test_isolated_test_data_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_isolated_test_data_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1973fa2fab38f11861ba6a84d290a8a85e5dbbcd4db1d77e096a217f850103b
description: Test record-triggered and autolaunched flows using dedicated, reusable test data from an Apex class that includes a test setup method. After a test scenario runs, the isolated test data rolls back like an Apex unit test, so your org's live data stays as it was.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Test a Flow with Isolated Test Data

Test record-triggered and autolaunched flows using dedicated, reusable test data from an Apex class that includes a test setup method. After a test scenario runs, the isolated test data rolls back like an Apex unit test, so your org's live data stays as it was.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d295257e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d295257e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d295257e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

When you use org data for testing, anyone can change that data and your tests can start to fail. Record IDs differ between sandbox and production, so tests that pass in one environment can fail when you deploy to another. Create isolated test data when the test scenario runs, just like Apex Test Setup creates data at run time. Your test data stays consistent so you can deploy it across environments.

To open a flow in Test Mode, see [Set Up and Run a Test Scenario](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_scenario.htm&release=264.0.0&type=5 "Configure test data and run options, and then run the scenario in Test Mode.").

1. Create an Apex class with the `@isTest` annotation and a `@testSetup` method that inserts the records you want available during the test scenario.
    
    For example, this Apex class creates test accounts. See [Using Apex Test Setup Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_testsetup_using.htm).
    
    ```
    @isTest
    global class CommonTestSetup {
      @testSetup
      global static void setup() {
        List<Account> accts = new List<Account>();
        for (Integer i = 1; i <= 2; i++) {
          accts.add(new Account(Name = 'Test Account ' + i));
        }
        insert accts;
      }
    }
    ```
    
    When using isolated test data that’s in a data silo, your input record must reference a record that you created in your isolated test data. If the record doesn't exist in that data, you receive an error. Unlike a test scenario that uses org data, you can't customize the field values of an input record in isolated test data from Flow Builder. The record is selected in the isolated test data by its key fields and used as-is. In your Apex `@testSetup` method, populate all key fields. You select key fields later in these steps.
2. Open a record-triggered flow or autolaunched flow.
3. Click **Test** to enter Test Mode.
4. Turn on **Scenario Testing Automation**, then for Select Data Source, select **Run from Data Silo**.
    
    The required Apex Test Setup field shows. Select the Apex `@testSetup` class that you created. The test scenario uses the Apex class as the data source, with rollback so your org data stays unchanged.
    
    ![Run from Data Source option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_test_data_source.png)
5. Select the key fields for each object used in the test scenario.
    
    The isolated object external key fields identify unique records in the isolated test data. Because test record IDs change after every run, these key fields match input records to the isolated test data at run time. For example, use the `Phone` field as the key field to identify account records.
    
    ![The Set Up Unique Records tab to select key fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_test_key_field.png)
6. Set the triggering record or input values to match a record in your isolated test data.
7. For Expected Results (Assertions), configure any assertions, then click **Save Scenario** and **Run Scenario**.
    
    The test scenario runs against the isolated test data in the data silo, instead of your live org data.

#### See Also

- [Testing Your Flow in Test Mode](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode.htm&release=264.0.0&type=5 "Use Test Mode to configure, save, and run test scenarios for autolaunched and record-triggered flows. To use automated testing in Test Mode, turn on Scenario Testing Automation and add assertions to evaluate expected results automatically.")
- [_Apex Developer Guide_: Using Test Setup Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_testsetup_using.htm)