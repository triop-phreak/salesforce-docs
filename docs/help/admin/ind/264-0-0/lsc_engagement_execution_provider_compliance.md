---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 326fdba6387ad9c7a62ad4cbca93d84c8661532de1b00d51e21f6852a4bfd70e
title: Provider Engagement Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3839296f67f6ae2b31887253afe377ba4f9dbd7f8d60fcc0be3ff14e2388a722
description: "Provider engagement compliance is a regulatory support feature for the Japanese pharmaceutical market. It automates and tracks two mandatory processes: Early Post-Marketing Phase Vigilance (EPPV), which monitors new drug safety for the first few months of sales, and Medical Information Delivery (MID), which ensures the rapid delivery of urgent safety information to healthcare professionals (HCPs). Sales representatives conduct periodic visits (cycles) to healthcare organizations (HCOs) to collect safety data and deliver critical documentation."
products:
  - Life Sciences
release: "264"
---
# Provider Engagement Compliance

Provider engagement compliance is a regulatory support feature for the Japanese pharmaceutical market. It automates and tracks two mandatory processes: Early Post-Marketing Phase Vigilance (EPPV), which monitors new drug safety for the first few months of sales, and Medical Information Delivery (MID), which ensures the rapid delivery of urgent safety information to healthcare professionals (HCPs). Sales representatives conduct periodic visits (cycles) to healthcare organizations (HCOs) to collect safety data and deliver critical documentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Considerations for Using Provider Engagement Compliance

- Product restrictions, including the ones defined at the territory level (account—territory—product combinations) doesn't apply for provider engagement compliance. Salesforce uses product restrictions for controlling sample drops, and don't define the accounts to be monitored for account compliance.
- Assessment tasks for account compliance must be associated with a visit.
- The Type field in Action Plan differentiates a provider engagement compliance action plan from a key account manager action plan.
- The Category field of a care program differentiates a provider engagement compliance care program from any other care program.
- On Mobile, a custom tab shows the Account Compliance component and related records. You can't customize the Account Compliance tab.
- The standard Action Plan object is used for account compliance. So, you see the standard Action Plan tab on the web and on mobile devices. You can't hide the Action Plan tab on your mobile.
- There's no validation to restrict manual status updates on Provider Engagement Compliance Cycle records. You can control access to these records by restricting the visibility of the Provider Engagement Compliance Cycle tab for sales representatives.
- We recommend you avoid migrating to Life Sciences Cloud when a provider engagement compliance is in progress. However, if you must migrate, the ongoing provider engagement compliance data, such as care program, Care Program Product, Action Plan, are migrated from legacy systems. During the migration, system validations and trigger handlers that restrict creation of or updates to provider engagement compliance data are ignored for successful data loading.
- Unlocking a visit doesn't automatically update the visit status to In Progress. You can configure a record-triggered flow to update visit status when unlocked.

- **[Provider Engagement Compliance Glossary](https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_glossary.htm&release=264.0.0&type=5)**  
    Before you dive into the configurations for Provider Engagement Compliance, familiarize yourself with the feature's nomenclature. Learn about the terms that are commonly used to describe Provider Engagement Compliance, including the terminology used throughout the feature's lifecycle.
- **[Provider Engagement Compliance Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_workflow.htm&release=264.0.0&type=5)**  
    Provider engagement compliance is about generating compliance cycles to monitor a newly launched product, and then using these cycles to record observations for the new launch.
- **[Set Up Provider Engagement Compliance](https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_setup.htm&release=264.0.0&type=5)**  
    Prepare your org for Provider Engagement Compliance by enabling and configuring the feature.
- **[Generate Provider Engagement Compliance Cycles](https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_generate_cycles.htm&release=264.0.0&type=5)**  
    Salesforce generates compliance cycles based on the configurations defined in the associated care program and compliance template.
- **[Conduct Provider Engagement Compliance Visits](https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_conduct_visits.htm&release=264.0.0&type=5)**  
    Track account compliance within your assigned territory. Use the color-coded compliance list for an account to make sure that you don't miss any required cycles.