---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06657ede8c3405d9734dc48b076213f8d7ad50bb8d349fe6d7ad794e92e7d25e
title: Regression Testing for Verified Queries in Q&A Calibration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_regression_testing_verified_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_regression_testing_verified_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e13a4d5db99843825d902443be455c385f477fb4b18ed3e4857d82ac2860e468
description: Regression testing compares the actual Tableau Agent answer with the expected answer you saved as a verified query. Run the check on one verified query, or run it on a group of verified queries in a test suite. A match stays Verified. A mismatch becomes Regression, and Tableau Agent stops using that verified query as guidance.
products:
  - Tableau Next
release: "264"
---
# Regression Testing for Verified Queries in Q&A Calibration

Regression testing compares the actual Tableau Agent answer with the expected answer you saved as a verified query. Run the check on one verified query, or run it on a group of verified queries in a test suite. A match stays Verified. A mismatch becomes Regression, and Tableau Agent stops using that verified query as guidance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next and Tableau Next Model Context Protocol (MCP)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## What a Regression Test Compares

Regression testing checks whether Tableau Agent still returns the answer you saved for a verified query.

A verified query is a question you already classified as correct, together with the query that produced that answer. Tableau Agent uses verified queries questions for conversational analytics so that similar questions return a consistent, accurate answer.

Those answers depend on the semantic model: the names, descriptions, fields, and relationships Tableau Agent uses to understand the question. When the semantic model changes, the same question can produce a different query. The utterance stays the same. The answer can differ from the one you verified.

Regression testing runs the verified query again. Tableau Agent returns a new answer, and Q&A Calibration compares that answer with the expected answer you saved. The new answer is the actual result. The test compares query logic. The query or its syntax can differ when the logic stays the same.

## Pass and Fail Results

A pass means the saved query and the new query use the same logic. The query SQL text can differ. The query stays **Verified**, and Tableau Agent continues to use the verified query as a guidance.

A fail means the new query logic differs from the saved query. The classification changes to **Regression**, and Tableau Agent stops using the verified query as guidance. The saved query is stale and no longer executable. Revise the verified query so that it matches the current semantic model.

## Single Regression Test

A single regression test runs when you open a verified query from **All Questions**. Tableau Agent responds first. Q&A Calibration then compares the new answer with the saved query and shows the result in a banner on the question page.

For a pass, the banner says that the question passed regression testing and includes the date and time. The classification stays **Verified**. The page shows the question, the agent's answer, and the query. The query is marked **Verified Query**, and Tableau Agent continues to use it as a verified reference for future responses.

**Review Analysis** in the banner opens **Review Differences**. The saved query appears on the left and is labeled **Verified Query** and The query is marked **Verified Query**, and it remains a verified reference that guides future agent responses.

**Retest** runs the same check again after a semantic model change.

To run this check on one verified query, see [Test a Verified Query for Regression in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_test_single_verified_query_regression.htm&release=264.0.0&type=5 "Open a verified query in Q&A Calibration. Tableau Agent runs a regression test that compares the new answer with the query you saved. Retest after a semantic model change.").

## Batch Regression Test

Batch regression testing runs the same comparison on the verified queries you add to one test suite. The test starts when you create the suite. Tableau Agent runs one verified query after another. You can leave the page. A long test continues in the background. Anyone who opens **Batch Regression Testing** can see a suite that is still running.

**Test Suites** lists each suite with its test details and a test status of **Success**, **Partial Failure**, or **Failed**. The pass rate shows how many queries passed out of the queries in the suite.

A suite shows those details and a summary of how many questions passed, failed, and errored. Each row shows the question, semantic model, classification, and test result. **Retest** runs that suite again.

**Show Results** opens **Review Differences**. The saved verified query is on the left and is labeled **Golden Dataset**. The new answer is on the right and is labeled **Actual Answer**.

For a pass or a fail, the note under the queries is **Response Match Analysis**. The note gives the analysis and shows whether the result is a pass or a fail. For a pass, no further action is needed.

To run this check on a group of verified queries, see [Test Multiple Verified Queries in a Test Suite](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_run_batch_regression_testing.htm&release=264.0.0&type=5 "Run a group of verified queries in one test suite and review which answers still follow the query logic you saved.").

- **[Test a Verified Query for Regression in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_test_single_verified_query_regression.htm&release=264.0.0&type=5)**  
    Open a verified query in Q&A Calibration. Tableau Agent runs a regression test that compares the new answer with the query you saved. Retest after a semantic model change.
- **[Run Batch Regression Testing for Verified Queries](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_run_batch_regression_testing.htm&release=264.0.0&type=5)**  
    Run a group of verified queries in one test suite and review which answers still follow the query logic you saved.

#### See Also

- [_Salesforce Help:_ Regression Testing for Verified Queries in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&language=en_US)