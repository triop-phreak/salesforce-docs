---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fad165316ec8a74890d7d4c9b10b0c30144dd25f17d6740bc4b161cab950e34
title: Test Prompt Templates in Agentforce Testing Center (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_testing_center_prompt_template_batch_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_testing_center_prompt_template_batch_testing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3697f89f486545f10f3a941a7e1019b844b39cc3b83e4762c5da1511a894e83
description: Surface patterns and edge cases missed in smaller-scale testing when you run tests at scale. Test your prompt templates by selecting Prompt Templates as the test type in Agentforce Testing Center. Build test cases and manage test suites, all in a spreadsheet-inspired interface that makes it easier to validate and debug.
products:
  - Cross Cloud
release: "262"
---
# Test Prompt Templates in Agentforce Testing Center (Beta)

Surface patterns and edge cases missed in smaller-scale testing when you run tests at scale. Test your prompt templates by selecting Prompt Templates as the test type in Agentforce Testing Center. Build test cases and manage test suites, all in a spreadsheet-inspired interface that makes it easier to validate and debug.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Setup for AI agents is available on the desktop site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a beta service. Customers may opt to try this beta service in their production environments. Any use of the beta service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

**When:** Batch testing for prompt templates is available starting the week of June 29, 2026.

**How:** In Agentforce Testing Center, create a test suite and select **Prompt Template** as the test type. Under Attachment, click **Upload Files**. Select your test file and, when the upload is complete, click **Done**.

![Testing Center in Agentforce Studio with New Test Suite menu open and Prompt Template selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_prompt_template_testing.png)

Run up to 1,000 test cases per file. Select scorers such as coherence, conciseness, completeness, factuality, adherence, and response assertion. Run your tests and review your results in the workbook.

#### See Also

- [_Salesforce Help_: Set Up and Run Tests in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5&language=en_US)
- [_Salesforce Help_: Review, Revise, and Repeat: Ensure That a Prompt Template Is Effective](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&type=5&language=en_US)