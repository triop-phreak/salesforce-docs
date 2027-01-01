---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b323c67febab489e4f8bed034707fa45be755b93fa401855f9adf6a194501f95
title: Inspect Code Coverage Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_test_execution_coverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_test_execution_coverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2619c23c3d170c8e15682bb0ba813b28c5968280dcc96c9844f25a1269279125
description: After you run tests using the Application Test Execution page, you can view code coverage details in the Developer Console.
products:
  - Salesforce Platform
release: "264"
---
# Inspect Code Coverage Results

After you run tests using the Application Test Execution page, you can view code coverage details in the Developer Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <span id="code_test_execution_coverage__Apex_Code_editions_text"><a name="code_test_execution_coverage__Apex_Code_editions_text"><!-- --></a><strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
                Editions</span></p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Supported Editions for Flow Builder and Licenses
                for Integrated Features</a></p>
          </td>

        </tr>
      </tbody>
    </table>

See [Checking Code Coverage](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tests_coverage.htm&release=264.0.0&type=5 "The Developer Console retrieves and displays code coverage information from your organization. Code coverage results come from any tests you’ve run from an API or from a user interface (for example, the Developer Console, the Salesforce Extensions for Visual Studio Code, or the Application Test Execution page).")

To reduce calculation time of overall code coverage results obtained through **Estimate your organization's code coverage** on the Application Test Execution page, click **Options...**, select **Store Only Aggregated Code Coverage**, and then click **OK**. Use this option only when you have many tests and large volumes of Apex code, that is, when the number of Apex test methods multiplied by the number of all classes and triggers is in the range of hundreds of thousands. This option causes code coverage results to be stored in aggregate form for all test methods. As a result, you can’t view code coverage results for an individual test method, including the blue and red highlighting that shows line-by-line code coverage in the Developer Console. For more information on running tests, see [Salesforce Help: Create a Test Run](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_test_runs_creating.htm&release=264.0.0&type=5 "A test run is a collection of classes that contain test methods. Set up a test run in the Developer Console to execute the test methods in one or more test classes.") and [_Apex Developer Guide_: Run Unit Test Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_unit_tests_running.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note You can speed up Apex test runs by opting out of collecting code coverage information when you want faster feedback on pass or fail status rather than coverage data. When you opt out, no data about Apex test coverage is stored. To opt out, select the **Skip Code Coverage** option.