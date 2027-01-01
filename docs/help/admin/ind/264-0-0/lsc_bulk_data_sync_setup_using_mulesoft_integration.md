---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44e9ed8c4a345b8759aa4ae7452dafef8599b7ae61c73d7a4bfaa97da4a5a9a3
title: Set Up Provider Bulk Sync by Using Built-In MuleSoft Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_bulk_data_sync_setup_using_mulesoft_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_setup_using_mulesoft_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02f89b5efe15fea40a342e043cc49dfdd5a52ac776ab37a0eae07af564e8d18
description: Integrate Life Sciences Cloud with IQVIA’s OneKey to import healthcare provider and organization information from an external system into Salesforce Life Sciences Cloud for Customer Engagement. Life Sciences Cloud offers a prebuilt suite of integrations apps, such as the Provider Bulk Sync API and the Onekey System API. These apps are deployed by using MuleSoft Direct to seamlessly integrate with and import healthcare provider information from various external data sources.
products:
  - Life Sciences
release: "264"
---
# Set Up Provider Bulk Sync by Using Built-In MuleSoft Integration

Integrate Life Sciences Cloud with IQVIA’s OneKey to import healthcare provider and organization information from an external system into Salesforce Life Sciences Cloud for Customer Engagement. Life Sciences Cloud offers a prebuilt suite of integrations apps, such as the Provider Bulk Sync API and the Onekey System API. These apps are deployed by using MuleSoft Direct to seamlessly integrate with and import healthcare provider information from various external data sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- Provider Bulk Sync doesn’t integrate with Data 360 by default. To import data to Data 360, you must extend the MuleSoft Connector.
- Provider Bulk Sync uses Anypoint MQ to process high-volume data. Make sure that you have an active Anypoint MQ license. If you don't have one, ask your Salesforce or MuleSoft account representative to add the Anypoint MQ add-on to your subscription.

The Provider Bulk Sync application is a queue-decoupled, API-led MuleSoft solution designed to perform unidirectional data synchronizations of Healthcare Provider (HCP) and Healthcare Organization (HCO) data from IQVIA OneKey into Salesforce Life Sciences Cloud. By leveraging Anypoint MQ, the application ensures resilient, scalable processing for high-volume data. It automatically transforms OneKey objects such as work locations, addresses, affiliations, specialties, and awards, into the native Salesforce schema. This automation provides commercial, medical science liaison (MSL), and field teams with verified account data to support downstream processes like territory planning and customer engagement.

- System API (Integration & Transformation): Connects directly to IQVIA OneKey to retrieve full or delta provider datasets. It executes batch jobs that map OneKey objects to the Salesforce data model, chunks the resulting payloads, and streams them into Anypoint MQ queues.
- Process API (Orchestration & Data Load): Consumes payloads from the message queues and handles execution control. It orchestrates job lifecycles via REST endpoints (`/sync, /jobs/{jobId}`), tracks job state and idempotency using IntegrationJobRun records in Salesforce, and performs batch upserts into Salesforce using the Composite and Composite-Graph APIs.

## Integrate MuleSoft Direct

To address end-to-end business needs, integrate Salesforce apps with external systems by using Integration Solutions with MuleSoft Direct. To set up MuleSoft Direct, see [Integrate Solutions with Mulesoft Direct](https://developer.salesforce.com/docs/industries/lifesciences/guide/get-started.html). To set up integration for provider bulk sync, see [Explore MuleSoft Direct Integration Apps](https://developer.salesforce.com/docs/industries/lifesciences/guide/mulesoft-direct-integrations.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To deploy MuleSoft apps to CloudHub 2.0 private spaces using MuleSoft Direct, you must enable the Enable Integrations: Private Space permission set. For instructions, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

After the MuleSoft Direct integration is complete, you can sync healthcare provider and organization data. After a sync job is initiated, you can get the status of the sync job and abort the sync job. To ensure your provider data stays up to date, schedule a bulk data synchronization job from Salesforce to automatically pull information from external systems like OneKey regularly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If healthcare provider (HCP) address details aren’t synced, it’s likely due to regulatory restrictions in that country. Alternatively, you can use Salesforce Flows and batch jobs that trigger invocable actions. This approach allows you to copy the missing address information directly from the affiliated healthcare organizations (HCOs). See [Create a Copy of Healthcare Provider Address Records by Using Flows and Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_import_hcp_address_using_batch_jobs.htm&release=264.0.0&type=5 "Regulatory restrictions in certain countries prevent the retrieval of healthcare provider (HCP) addresses via IQVIA OneKey. To ensure data completeness, use Salesforce batch jobs and flows to trigger invocable actions that create copies of address records from the main affiliated healthcare organizations (HCOs) for all corresponding HCP records. The Process Affiliation Address Records invocable action is triggered when a healthcare professional's affiliation status changes, such as joining or leaving a healthcare organization. The Process Contact Point Address Records invocable action is triggered when a healthcare organization's address is added or updated.")

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)

Tip To prevent row-locking errors and record rejections during high-volume initial data loads, temporarily disable triggers, flows, and managed-package handlers on target objects. After the data load completes, re-enable all automations, validate the imported data, and reconcile any processing that was skipped. See [Trigger Handler Best Practices during Data Migration](https://help.salesforce.com/s/articleView?id=ind.lsc_best_practices_data_migration_trigger_handlers.htm&language=en_US).

#### See Also

- [Explore MuleSoft Direct Integration Apps](https://developer.salesforce.com/docs/industries/lifesciences/guide/mulesoft-direct-integrations.html)
- [Provider Bulk Sync Intergration App](https://anypoint.mulesoft.com/exchange/org.mule.examples/provider-bulk-sync-api-impl/)
- [Provider Bulk Sync API](https://anypoint.mulesoft.com/exchange/org.mule.examples/provider-bulk-sync-api/minor/1.0/console/summary/)