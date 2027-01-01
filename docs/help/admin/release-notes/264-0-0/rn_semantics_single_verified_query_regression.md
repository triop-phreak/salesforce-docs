---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e09cf1db4f7d7741d4319f4953bacb028755a2f43dacfc93710049b78b612c02
title: Test a Single Verified Query in Tableau Next Q&A Calibration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_single_verified_query_regression.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_single_verified_query_regression.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89883ebcab0e16ee9f4750af80ad408c35944ee96c03d0b77396c1b94c4383b4
description: Check whether your verified queries still return the right answers after you change a semantic model. When you open a verified question in Q&A Calibration, Tableau Agent answers it and compares the query logic with the verified query that you saved. If the logic differs, the question is reclassified as Regression, and Tableau Agent stops using the verified query as guidance.
products:
  - Cross Cloud
release: "264"
---
# Test a Single Verified Query in Tableau Next Q&A Calibration

Check whether your verified queries still return the right answers after you change a semantic model. When you open a verified question in Q&A Calibration, Tableau Agent answers it and compares the query logic with the verified query that you saved. If the logic differs, the question is reclassified as Regression, and Tableau Agent stops using the verified query as guidance.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In Tableau Next, open Q&A Calibration. From All Questions, open a question classified as Verified or Regression. The regression test runs after Tableau Agent responds. If the query logic matches, the test passes and the question stays verified. To compare the expected query with the actual query, click **Review Analysis**. If the test fails, update the verified query to match your semantic model changes. If the verified query is still incorrect, calibrate the semantic model. After you change the semantic model, click **Retest** to run the test again.

#### See Also

- [_Salesforce Help_: Regression Testing for Verified Queries in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_regression_testing_verified_queries.htm&language=en_US)