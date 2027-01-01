---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d2ececc665f486b08e9a325fcc7525ede6dfc3297f4b633aa6c07dd913ef49c
title: Verify Extracted Document Data in a Single Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_idp_human_review_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_idp_human_review_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45ac2265ac24a7a16c998e278a6a822fed4a4afdf19ce3fd89e269f24e6c5e08
description: Give your reviewers a way to verify and correct extracted document data without orchestrating multiple flows. The flow pauses at the Extract Data from Document action and resumes automatically after a reviewer submits corrections. Send every extraction for review, or only the low-confidence extractions based on the confidence thresholds in your document processing configuration.
products:
  - Cross Cloud
release: "264"
---
# Verify Extracted Document Data in a Single Flow

Give your reviewers a way to verify and correct extracted document data without orchestrating multiple flows. The flow pauses at the Extract Data from Document action and resumes automatically after a reviewer submits corrections. Send every extraction for review, or only the low-confidence extractions based on the confidence thresholds in your document processing configuration.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional (with API access add-on), Enterprise, Performance, and Unlimited editions. A MuleSoft for Flow: IDP add-on license is required.

**How:** In the Automation app, edit or delete document processing configurations. Add an **Extract Data from Document** action to your flow and configure the **Human Review Settings** section. Select when to require review: **Never**, **Only when needed** (based on confidence score), or **Always**. Optionally assign reviews to specific users. Reviewers access pending reviews in the **Human Reviews** tab of the Automation app, where they validate extracted data against the original document and submit corrections. Each extracted value shows a confidence score, so reviewers can prioritize the fields most likely to need correction, and they can use **Save Changes** to save their work in progress and finish the review later. If a reviewer marks the review as incorrect and records why, the flow follows its fault path.

#### See Also

- [_Salesforce Help_: Extract Data from Digital and Scanned Documents](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_document_processing.htm&language=en_US)