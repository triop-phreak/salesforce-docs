---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb81a7425838bd7d49b4c368cb663b72156ae0ce504689dc0ab3ccd71cab7459
title: Stop Data Mask Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_manual_abort.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_manual_abort.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 900bf0b09a2609f0d84e985d67f2f1a95c9677c0aec6acd4045cc0d68d407109
description: You can stop a current running data mask job.
products:
  - Salesforce Platform
release: "264"
---
# Stop Data Mask Job

You can stop a current running data mask job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

From the Jobs tab, click **Cancel Job** for the masking configuration currently running. To resume or rerun a stopped job, use the filtering feature to start the job from a scheduled date rather than rerunning the entire job.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important Stop doesn’t undo any masking that has already been completed.