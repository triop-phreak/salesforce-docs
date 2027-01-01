---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a315cdf14934f9c4bf6941b4c42386a43dcece1d895240f6b6407b9fed1378ab
title: Batch Jobs for Provider Engagement Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be8e915c41e8de800cfad0b3e8ca1edfd96174fb0661f269c9983385bb3b85c3
description: Batch jobs are automated processes designed to manage provider engagement compliance efficiently.
products:
  - Life Sciences
release: "264"
---
# Batch Jobs for Provider Engagement Compliance

Batch jobs are automated processes designed to manage provider engagement compliance efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

 
| job name | Description |
| --- | --- |
| Update Assessment Task | Updates an assessment task for a provider engagement compliance cycle based on visit completion and preferred channel criteria. |
| Manage Provider Engagement Compliance Action Plan Sharing | Shares provider engagement compliance action plans and the related provider engagement compliance cycles and assessment tasks. |
| Manage Care Program Sharing | Shares care program records for a specified care program by using a differential compare-and-sync approach. |

Salesforce triggers these batch jobs for provider engagement compliance based on the time defined for these flows.

- Schedule Assessment Task Update
- Schedule Action Plan Sharing
- Schedule Care Program Share Record Recalculation