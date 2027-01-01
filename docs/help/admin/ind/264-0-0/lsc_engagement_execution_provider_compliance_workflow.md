---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61d92b883105538542d76a142723fc635f3394c1ab0dc158ebb64abf502b540c
title: Provider Engagement Compliance Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71d7b1817d9a5ab28b69f015ca846d83b014a880b58c82c92d6ca925a5d7c7a9
description: Provider engagement compliance is about generating compliance cycles to monitor a newly launched product, and then using these cycles to record observations for the new launch.
products:
  - Life Sciences
release: "264"
---
# Provider Engagement Compliance Workflow

Provider engagement compliance is about generating compliance cycles to monitor a newly launched product, and then using these cycles to record observations for the new launch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Generate Provider Engagement Compliance Cycles

When a new pharmaceutical product is launched, create a compliance program (care program). Use the related list of the compliance program to associate a product with the compliance program. Based on the territories defined for the product, Salesforce automatically shares the compliance program with territories.

Create a compliance template (action plan template) with the type Provider Engagement Compliance. Set the compliance cycles and how long they are. Every account compliance records created by using the template has these cycles.

Associate a compliance template and a compliance program. So, now you can create account compliance records for the HCO accounts participating in the compliance program.

Next, create an account compliance record (action plan) for an account using a compliance template. The care program associated with the compliance template gets associated with the account compliance.

After a newly launched product is officially delivered to an account, start the account compliance. If the product is delivered to multiple accounts, bulk update the status of the account's compliance to started.

When an account compliance starts and its status changes to In Progress, based on the cycles and the start date defined in the compliance template, Salesforce generates the cycle schedule. If the calculated cycle date is after the care program end date, Salesforce doesn’t create a cycle. If you've configured a pre-survey cycle in the associated compliance template, Salesforce generates a pre-survey cycle. Sales representatives can conduct and log their pre-survey visits before the account compliance period even starts.

## Conduct Provider Engagement Compliance Visits

Each cycle has a color-coded status, such as New, Due Soon, Upcoming, Overdue, Skipped, and Completed. You can see the color-coded compliance list in the Account Compliance tab. Based on the status, sales representatives can identify the accounts that require attention, and create a visit for the compliance cycle and associate its assessment task with a care program. Based on the visit and cycle date, Salesforce links an assessment task to the relevant provider engagement compliance cycle.

During a visit, sales representatives record compliance activities by using an assessment task. After completing an assessment task, sales representatives submit the visit. Salesforce then changes the status of the corresponding provider engagement compliance cycle as completed.

If a product delivery is interrupted, sales representatives can stop and then restart an account compliance. Salesforce handles the compliance cycles based on the Restart Behavior defined in the associated compliance template.