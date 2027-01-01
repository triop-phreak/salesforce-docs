---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cae4b3213233c5789014d182ae298f45bb7ddd3e71d28deb4983ce3c892ff9
title: Run a Batch Regression Test for Verified Queries in Tableau Next Q&A Calibration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_batch_regression.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_batch_regression.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 399fd7711b184f226f7811f7baab5871b986cc1d0af046eaa9b88ecb8a81f402
description: Run a group of verified queries through regression testing in one test suite, instead of running each verified query on its own. Q&A Calibration compares each current Tableau Agent answer with the saved query answer and reports the pass rate. A pass keeps the query Verified, clears the semantic model change warning, and leaves the verified query in use as guidance. A fail changes the classification to Regression and removes that verified query from guidance.
products:
  - Cross Cloud
release: "264"
---
# Run a Batch Regression Test for Verified Queries in Tableau Next Q&A Calibration

Run a group of verified queries through regression testing in one test suite, instead of running each verified query on its own. Q&A Calibration compares each current Tableau Agent answer with the saved query answer and reports the pass rate. A pass keeps the query Verified, clears the semantic model change warning, and leaves the verified query in use as guidance. A fail changes the classification to Regression and removes that verified query from guidance.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In Tableau Next, open Q&A Calibration, and then click **Batch Regression Testing**. On Test Suites, click **Create Test Suite**, select the verified queries, enter a **Test Name**, select the **Agent**, and click **Create**. The test starts as soon as the suite is created. When the suite status is **Completed**, review the pass rate and click **Show Results** to compare the saved query, labeled **Golden Dataset**, with **Actual Answer**. A passing suite clears the warning beside those verified queries on All Questions.

#### See Also

- [_Salesforce Help_: Override a Data Object Filter in an Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&language=en_US)