---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2588f0391a910becc65f520a4698e88e81c9442a7a17a7e7b5d47052313bec1c
title: Schedule Data Mask Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_scheduled_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_scheduled_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2364fac852173f1bfc4321c18c7eb66bd238b2844966c4532918e88ad953371a
description: Decide whether to set a scheduled start with a repeating frequency or continue to run your mask with the manual default.
products:
  - Salesforce Platform
release: "264"
---
# Schedule Data Mask Jobs

Decide whether to set a scheduled start with a repeating frequency or continue to run your mask with the manual default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note These changes don’t persist with a sandbox refresh.

- To schedule your mask to run and start for a daily, weekly, monthly, or yearly repetition, select **Run on a Schedule** from Policy Type in your configuration.
- To automatically run your mask with each sandbox refresh, select **Run on Refresh** from your configuration settings.