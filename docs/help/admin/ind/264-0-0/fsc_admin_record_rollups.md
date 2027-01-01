---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd5f2ff3e528f22b0768043de7cc62b9511e1166d24ce98ffe0c757da8036fac
title: Record Rollups (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_record_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df456084e84267b65ce6cb84341761e9d96e18b27e20f369afa7f9808e66c1f0
description: Record rollups aggregate information from related records for a number of objects in Financial Services Cloud at a client- or group-level. Client-level records are aggregated by default; no setup is required. Enable group-level rollups to aggregate related records for all primary group members.
products:
  - Financial Services
release: "264"
---
# Record Rollups (Managed Package)

Record rollups aggregate information from related records for a number of objects in Financial Services Cloud at a client- or group-level. Client-level records are aggregated by default; no setup is required. Enable group-level rollups to aggregate related records for all primary group members.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Rollup Definitions for Record Rollups](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions.htm&release=264.0.0&type=5 "Use record rollup definitions to aggregate records from multiple objects or groups, without installing the Financial Services Cloud managed package.") feature, which can be accessed without installing the managed package.

When you enable record rollups at the group level, all corresponding records are stamped with the Primary Group in the Household\_\_c lookup field. As a result, these records are displayed at the group level on the corresponding components or related lists.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Don’t change the Household\_\_c field. Any change to this field can cause inconsistent group-level rollups.

Group-level rollups are supported for all primary members.

  
| Object | Where to View | Type |
| --- | --- | --- |
| Financial Account | Financial Account List, Financial Account Role, Bank Account, Investment Account, Insurance Policy | Component |
| Financial Goals | Financial Goal | Component |
| Assets and Liabilities | Assets and Liabilities | Component |
| Referrals | Referrals Expressed Interest List, Referrals Made List | Component |
| Events | Activities | Related List |
| Tasks | Activities | Related List |
| Opportunities | Household Opportunities | Related List |
| Case | Household Cases | Related List |
| Claim | Household Claims | Related List |
| Claim Participant | Household Claim Participants | Related List |
| Insurance Policy | Household Insurance Policies | Related List |
| Insurance Policy Participant | Household Insurance Policy Participants | Related List |

- **[Enable Group Record Rollups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_group_record_rollup.htm&release=264.0.0&type=5)**  
    When you enable record rollups at the group level, all corresponding records are stamped with the Primary Group in the Household\_\_c lookup field. As a result, the rolled up records are displayed at the group level on the corresponding components or related lists.
- **[Extra Steps to Enable Rollups for Opportunities, Policies, Claims, and Referrals (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_group_record_rollup_additional_config.htm&release=264.0.0&type=5)**  
    Not all objects are set up for group-level rollups by default. If you don’t see related lists for insurance-related objects, cases, opportunities, or referrals, add picklist values to the Rollup\_\_c field on the Account Contact Relationship object.
- **[Define Rollup Settings for Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_group_record_rollup.htm&release=264.0.0&type=5)**  
    For faster record rollups at the household level when performing rollups in batches, use the Record Rollup Configuration custom setting to configure various rollup settings for each object individually. For example, you can define a batch size to limit the number of records in each batch. When you run the batch job to roll up records, these settings help improve the performance of the batch job.
- **[Optimize Record Rollup Performance (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_optimize_rollups.htm&release=264.0.0&type=5)**  
    Use Optimize Record Rollups to optimize record rollup performance.
- **[Optimize Record Rollup Triggers in Financial Services Cloud (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_optimize_rollup_triggers.htm&release=264.0.0&type=5)**  
    Use optimized code to improve Before Insert and Before Update record rollup trigger performance.
- **[Record Rollup Batch Jobs (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_rollup_batch_jobs.htm&release=264.0.0&type=5)**  
    Record rollups populate the household on the records that are associated with members of a household. You can perform record rollups in real time (through triggers) or in batches using batch jobs.

#### See Also

- [What Is a Group?](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_data_model_group.htm)