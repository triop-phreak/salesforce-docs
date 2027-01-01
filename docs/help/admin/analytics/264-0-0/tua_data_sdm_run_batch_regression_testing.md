---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98827eddfcd492bbe6d27062f5524bbd6550c4a65859b138bdd765c03713ac90
title: Run Batch Regression Testing for Verified Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_run_batch_regression_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_run_batch_regression_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: babfc956a5f5acd0af11a364e2a33105fa2cc51a6ef78555b92d5fffbfdfaac1
description: Run a group of verified queries in one test suite and review which answers still follow the query logic you saved.
products:
  - Tableau Next
release: "264"
---
# Run Batch Regression Testing for Verified Queries

Run a group of verified queries in one test suite and review which answers still follow the query logic you saved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next (<a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>) and Tableau Next Model Context Protocol (MCP)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23573e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23573e71 ">To test verified queries for regression:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23573e71 ">
              <p>Tableau Next Platform Analyst permission set</p>
              <p>Tableau Next Analyst permission set</p>
              <p style="margin-bottom:0;">Edit permission for the relevant semantic model</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information about what the test compares, and for what a pass or a fail does to the question, see [Regression Testing for Verified Queries in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_regression_testing_verified_queries.htm&release=264.0.0&type=5 "Regression testing compares the actual Tableau Agent answer with the expected answer you saved as a verified query. Run the check on one verified query, or run it on a group of verified queries in a test suite. A match stays Verified. A mismatch becomes Regression, and Tableau Agent stops using that verified query as guidance.").

To create and run a test for a group of questions, follow these steps.

1. In Tableau Next, click **Q&A Calibration**.
2. Click **Batch Regression Testing**.
3. On Test Suites, click **Create Test Suite**.
4. Select the verified queries to include.
    
    Filter by **Source** or **Semantic Model**, or search by the question text. To check a model you just changed, filter to that semantic model.
5. Click **Add Tests**.
6. Enter a **Test Name**. A description is optional.
7. From **Agent**, select the Tableau Agent that runs the questions.
8. Click **Create**.
    
    The test starts as soon as the suite is created. Test suite created successfully appears, the suite status is **In Progress**, and each question shows **Processing**. The test checks one question after another. You can leave this page while the test runs. The test continues in the background.
    
    Anyone who opens **Batch Regression Testing** can see a suite that is still running and can read the results when the suite is completed.
9. When the status is **Completed**, review the pass rate percentage and the **Test Result** for each question.
10. For a question, click **Show Results**.

After the suite completes, the warning beside those verified queries is gone. A verified query that passed stays **Verified**. A verified query that failed changes to **Regression**, and Tableau Agent stops using it as guidance.

To run that suite again, open the suite and click **Retest**. On Test Suites, each suite shows its name, pass rate, test status, description, agent, and who ran it. The suite shows only the latest run.

For more information about what the test compares, and for what a pass or a fail does to the question, see [Regression Testing for Verified Queries in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_regression_testing_verified_queries.htm&release=264.0.0&type=5 "Regression testing compares the actual Tableau Agent answer with the expected answer you saved as a verified query. Run the check on one verified query, or run it on a group of verified queries in a test suite. A match stays Verified. A mismatch becomes Regression, and Tableau Agent stops using that verified query as guidance.").