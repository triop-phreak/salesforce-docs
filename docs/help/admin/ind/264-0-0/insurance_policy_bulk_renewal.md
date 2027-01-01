---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c76af69a3a4a415c368ac02e850e85ced354af40ef3e34aa718ebfc78295cc99
title: Insurance Policy Bulk Renewal Implementor Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_bulk_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e34c128549dc3a0d8f2808ee5e25362dde8ece6bc258ac6360bb18cc843fbe8d
description: Automate the process of renewing multiple insurance policies at once with bulk renewal. Insurance providers can renew policies at scale by grouping eligible policies and processing them in batches.
products:
  - Insurance
release: "264"
---
# Insurance Policy Bulk Renewal Implementor Journey

Automate the process of renewing multiple insurance policies at once with bulk renewal. Insurance providers can renew policies at scale by grouping eligible policies and processing them in batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform</td></tr></tbody></table>

Bulk renewal supports both single-root and multi-root policies. For multi-root lifecycle policies, renewal is initiated only from the parent policy.

Supported bulk policy renewal use cases:

- Policy renewal without changes:
    - Renews single-root and multi-root policies as is with repricing and rules evaluation.
    - Initiates renewal from the parent policy for multi-root policies.
    - Creates new parent and child policy records.
    - Generates premiums and transactions at the child policy level and rolls them up to the parent policy.
    - Supports renewal processing for annual and custom policy terms.
- Policy renewal with changes:
    - Creates renewal quotes with repricing and rules evaluation.
    - Executes rules independently at each child policy level for multi-root policies.
    - Supports renewal processing for both single-root and multi-root policies.
    - Supports renewal processing for annual and custom policy terms.
- Renewal Quotes:
    - Creates renewal quotes as exact replicas of the parent policy.
    - Prices renewal quotes during quote creation.
    - Rolls up individual product-level premiums and taxes to provide quote-level premium and tax amounts.
- Policy modification during renewal:
    - Initiates policy modifications only from the parent policy for multi-root policies.
    - Adds, removes, or updates root products during renewal processing.

- **[Set Up Bulk Renewal](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal.htm&release=264.0.0&type=5)**  
    Configure the flow and batch job definitions for the bulk renewal process.
- **[Schedule a Batch Job](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_schedule_flow.htm&release=264.0.0&type=5)**  
    Use a schedule-triggered flow to schedule your bulk policy renewal jobs to run automatically at a specified time and frequency. Make sure that each job run uses a unique identifier for easier monitoring of the policy renewal process. Schedule a custom Apex action by using the same approach.
- **[Renew Policies with Changes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_policy_renewal_with_changes.htm&release=264.0.0&type=5)**  
    Use an auto-launched flow to make changes to the policy before renewal.
- **[Monitor Progress of Policy Renewals](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renewal_monitoring.htm&release=264.0.0&type=5)**  
    Monitor the status of bulk policy or quote renewals and set up notifications by using entities, reports, and platform events.
- **[Cancel a Bulk Renewal Job](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renewal_cancellation.htm&release=264.0.0&type=5)**  
    Cancel bulk renewal jobs that are in progress to stop the enqueueing of additional policies. Policies that are already enqueued by the renewInsurancePolicies invocation action continue processing and can't be cancelled. When the job is completed, cancellation is no longer possible.
- **[Best Practices for Bulk Policy Renewals](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renewal_best_practices.htm&release=264.0.0&type=5)**  
    Learn best practices and avoid common issues to run bulk policy renewal jobs efficiently.
- **[Troubleshoot Policy Renewal Failures](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renew_troubleshooting.htm&release=264.0.0&type=5)**  
    If some policy renewals fail because of errors, you can retry those policies by using a batch job or a custom action.