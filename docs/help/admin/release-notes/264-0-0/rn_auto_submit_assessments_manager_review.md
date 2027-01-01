---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cb083e452360cec64458c8a96772e39638e624092bebda0771066bc74c9d1f6
title: Submit Pre-Repossession Assessments for Manager Review and Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_submit_assessments_manager_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_submit_assessments_manager_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52502d1b3c1e35bfa493a3b8ba9ecab5f738cc7344a3cec3f1bd997f6d555769
description: Add a governance gate before the repossession request moves to active repossession. Once all pre-repossession assessments are completed, a Submit for Approval action routes the request to a reviewer.
products:
  - Cross Cloud
release: "264"
---
# Submit Pre-Repossession Assessments for Manager Review and Approval

Add a governance gate before the repossession request moves to active repossession. Once all pre-repossession assessments are completed, a Submit for Approval action routes the request to a reviewer.

The manager reviews each assessment response and accepts or rejects it with comments. Rejected assessments return to the specialist, who redoes and resubmits them; the record shows approved versus rejected assessments throughout, creating a clear decision audit trail.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** Repossession analysts submit assessments; repossession reviewers review and approve or reject them. Assign the Industries Repossession Management permission set with the appropriate persona permission (Repossession Analyst User or Repossession Reviewer User).

**How:** After completing the assessments, select the configured Submit for Approval action. The reviewer selects Review Assessment, accepts or rejects each response with comments, and approves or rejects the repossession request. To rework a rejected assessment, select Add Assessment, choose the assessment (applied to the whole repossession or to a specific vehicle), and resubmit.