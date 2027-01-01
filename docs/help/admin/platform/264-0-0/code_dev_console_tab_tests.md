---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e75295beb014e95cb3420ea41281cf8e4bf7415ddf1989925df969471a8117
title: Tests Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_tab_tests.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_tests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 612574fa52c2f050497fe47967308355c9f4fc79d10931353e869fe1b8771b0b
description: Use the Developer Console to set up test runs, run tests, and check Apex code coverage.
products:
  - Salesforce Platform
release: "264"
---
# Tests Tab

Use the Developer Console to set up test runs, run tests, and check Apex code coverage.

You can manage your tests from the Developer Console Test menu.

- **Always Run Asynchronously**: If this option isn’t enabled, test runs that include tests from only one class run synchronously. Test runs that include more than one class run asynchronously regardless of whether this option is enabled.
- **New Run**: Create a test run.
- **Rerun**: Run the test selected in the Tests tab.
- **Rerun Failed Tests**: To rerun only the failed tests from the test run that’s highlighted in the Tests tab, choose this option.
- **Run All**: Run all saved test methods.
- **Abort**: Abort the test selected in the Tests tab.
- **New Suite**: Create a suite of test classes that you regularly run together.
- **Suite Manager**: Create or delete test suites, or edit which classes your test suites contain.
- **New Suite Run**: Create a test run of the classes in one or more test suites.
- **Collapse All**: Collapse all open tests in the Tests tab.
- **Expand All**: Expand all tests in the Tests tab.
- **Clear Test Data**: Clear the current test data and code coverage results.

![Developer Console Test menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_test_menu.png)

Completed tests are listed on the Tests tab in the bottom panel of the Developer Console.

![Developer Console Tests tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_tests_tab.png)

The Overall Code Coverage pane displays the percentage of code coverage for each class in your org. The pane always displays the current percentage for every class. After you perform a test run of all classes, it displays the overall org-wide percentage in bold.

For more information on testing, see [_Apex Developer Guide_: Testing Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing.htm).

#### See Also

- [Create a Test Run](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_test_runs_creating.htm&release=264.0.0&type=5 "A test run is a collection of classes that contain test methods. Set up a test run in the Developer Console to execute the test methods in one or more test classes.")
- [Checking Code Coverage](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tests_coverage.htm&release=264.0.0&type=5 "The Developer Console retrieves and displays code coverage information from your organization. Code coverage results come from any tests you’ve run from an API or from a user interface (for example, the Developer Console, the Salesforce Extensions for Visual Studio Code, or the Application Test Execution page).")