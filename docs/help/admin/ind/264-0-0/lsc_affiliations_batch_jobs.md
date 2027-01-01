---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df83d3313dcde805c0df464e599040eabb2daa927e956871c7676b5bf218f0d6
title: Batch Jobs for Affiliations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 679f392e313a004e745df07228d0bd48cdaba1fb422aa8c8bf64115b9daf897a
description: Affiliation batch jobs efficiently process large volumes of records at once by bypassing the governor limits faced by trigger handlers. These batch jobs automate tasks such as setting affiliation types, creating reciprocal affiliations, and establishing primary affiliations between accounts and parent organizations.
products:
  - Life Sciences
release: "264"
---
# Batch Jobs for Affiliations

Affiliation batch jobs efficiently process large volumes of records at once by bypassing the governor limits faced by trigger handlers. These batch jobs automate tasks such as setting affiliation types, creating reciprocal affiliations, and establishing primary affiliations between accounts and parent organizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## AffiliationDataLoadProcessorBatch

This batch job is an alternative to the HardAffiliationHandler and AffiliationReciprocalHandler trigger handlers. It performs these primary functions:

- It sets the affiliation type on provider affiliation records to hard or soft when the necessary conditions are met, without requiring explicit user input.
- It creates the corresponding reverse affiliation for a given affiliation record. The batch job determines the reverse role for this reverse affiliation by referring to the mapping configured in the Affiliation Reverse Role Mapping.

## AccountPrimaryAffiliationBatch

This batch job provides an alternative to the HealthcareProviderAffiliationHandler trigger handler. When a parent account is specified on the provider's record, the job creates a primary affiliation between the healthcare provider's account and its parent organization account. If an affiliation already exists, it updates the primary flag accordingly.

- **[Run Affiliation ‌Batch Apex Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_affilation_batch_jobs_run_and_monitor.htm&release=264.0.0&type=5)**  
    Run batch Apex jobs from the Developer console to automate tasks such as setting affiliation types, creating reciprocal affiliations, and establishing primary affiliations between accounts and parent organizations. Track the status and health of your batch Apex jobs and terminate them from Setup when necessary.

#### See Also

- [_Salesforce Help:_ Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch.htm)