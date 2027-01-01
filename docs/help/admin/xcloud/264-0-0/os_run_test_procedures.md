---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4920936b5b2a0a8797fe4655cafab19a84df482a8e30f391cd90360562158e1
title: Run Test Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_run_test_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_run_test_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 016e3b49f1e8d80ddaccf3fb48f41a21b3a870521656f5880fed8862ee4af486
description: For the managed package runtime, the Test dashboard lets you run Test Procedures (Integration Procedures that perform unit tests) and analyze the results of the tests.
products:
  - Omnistudio
release: "264"
---
# Run Test Procedures (Managed Package)

For the managed package runtime, the Test dashboard lets you run Test Procedures (Integration Procedures that perform unit tests) and analyze the results of the tests.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To create Test Procedures, see [Test Procedures: Integration Procedures for Unit Testing (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_proceduresintegration_procedures_for_unit_testing.htm&release=264.0.0&type=5 "For the managed package runtime, an Integration Procedure that performs a unit test is a Test Procedure. You can use a Test Procedure to unit test almost anything an Integration Procedure can invoke, such as an Omnistudio Data Mapper, a Calculation Matrix, an Apex class, or another Integration Procedure.").

1. Click the List Panel icon (![The List Panel icon, which looks like three stacked horizontal lines.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/dxlistpanelicon.png)).
2. Click **Test Console**.
3. In the **Test User** dropdown list, select a user logged in to an org.
    
    To configure limited access to an org, see [Configure an Org Using a Community User Login (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_org_using_a_community_user_login.htm&release=264.0.0&type=5 "For the managed package runtime, when you configure an org for running Test Procedures, you can specify a Salesforce Community and authenticate as a Community user. This is especially useful for running Test Procedures in which user access affects the results.").
    
    A list of active Test Procedures appears. To refresh the list, click **Get Tests**.
4. Select each Test Procedure to run it. To run all Test Procedures, select **All Tests**.
5. Click **Actions > Start Test**.
    
    When tests are complete, results appear in the Test Results pane.
    
    If a test fails, the failure message and test expression from the Test Procedure's [Assert Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_assert_action_for_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, the Assert Action compares the expected and actual results of a Test Procedure using an expression that evaluates to true or false. You can use environment variables in the Assert Conditional Formula to test performance.") are displayed.
6. To display all of the test result data, click **View JSON**.
7. To display a chart of running times for the Test Procedure steps, click **View Chart**.
    
    If an Assert Action fails, a warning icon (! within a triangle) appears next to the step.
8. To see the running times for an Integration Procedure being tested, expand the Integration Procedure Action step.
9. To go to a step in the org, right-click the step name, then click **Open in Browser**.
    
    For example, right-clicking an Omnistudio Data Mapper Extract Action opens the Data Mapper that the step calls.
10. To display data for a specific step in a pop-up window, click the bar for that step in the chart.
11. You can expand Data and scroll down to see the request and response data.