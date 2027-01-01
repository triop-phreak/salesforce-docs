---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 142f6109c72c801bf23e96a9b64b48db609fa942240326233f1a2393291505e1
title: Event Management Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6113932ae0cb9e391d5aa633567d3305c16b6c7510be381102420688fc2d112
description: Run automated batch jobs to align event products with subject products, calculate expenses against monetary caps, and share provider activity goals based on activity plan type.
products:
  - Life Sciences
release: "264"
---
# Event Management Batch Jobs

Run automated batch jobs to align event products with subject products, calculate expenses against monetary caps, and share provider activity goals based on activity plan type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

| Batch Job | Type | Description |
| --- | --- | --- |
| Align Event Product With Subject Product | Apex Jobs | Determines the valid product set using the Subject Product records and reconciles Managed Event Product records with the Subject Product records by adding missing Managed Event Product records where they’re missing, and removing Managed Event Product records whose product IDs aren’t in the valid set. |
| Calculate Expenses Against Monetary Caps | Apex Jobs | Evaluates Provider Activity Goal Measure records of type Event Management Limit to find the number of Expense Participants records per account, and recalculates the committed, actual, estimated, and total expense amounts against the defined monetary limits. |
| Share Provider Activity Goals Based on Activity Plan Type | Platform Workflow Jobs | Share provider activity goals based on the related activity plan type. For activity plans of type Event Management Limit, the batch job shares the provider activity goals with the territories aligned with an account. For all other types of activity plans, the batch job shares the provider activity goals according to the activity plan’s record sharing settings. |

#### See Also

- [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.")