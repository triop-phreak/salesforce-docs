---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 020c97ff820041d66e021bd2ea9bbb4f9aa4c2dbff21a9fbe703cfaaed90be09
title: Replication Error States
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_event_replication_error_states.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_error_states.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6c0f0a0633796aacbeadf06c9f0a7b874fee130d9714ff46e20ba4872737edc
description: Failed B2C Commerce process-level replication events (sf.cc.replication.failed) include an errorState field with a machine-readable code that identifies the failure.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Replication Error States

Failed B2C Commerce process-level replication events (`sf.cc.replication.failed`) include an `errorState` field with a machine-readable code that identifies the failure.

B2C Commerce process-level replication events report these error state values.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

| Value | Description |
| --- | --- |
| `ERROR_INITIALIZATION` | Replication process couldn't be initialized |
| `ERROR_STAGING_PROCESS_CREATION` | Couldn't create staging process |
| `ErrorInternalLive` | Internal error in target system |
| `ErrorInternalEdit` | Internal error in source system |
| `ErrorNonStagedParentSites` | Selected content belongs to sites not yet replicated |
| `ErrorConnectLiveSystem` | Couldn't connect to target system |
| `ErrorCreatingLiveStagingProcess` | Failed to initialize process in target system |
| `ErrorExecutingEditingStagingPipeline` | Internal error in source system pipeline |
| `ErrorLiveStagingProcessKilled` | Process stopped in target system |
| `ErrorEditingStagingProcessKilled` | Process stopped in source system |
| `ErrorStagingProcessCancelled` | Process was canceled |
| `NoStagingProcessCreated` | Process couldn't be initialized |
| `ErrorStagingProcessModeNotSupported` | Process mode not supported |
| `ErrorTableLocked` | Locked database table |
| `ErrorInitializingStagingProcessors` | Couldn't initialize processors |
| `ErrorCallingLivePipeline` | Connection to target system failed |
| `ErrorSynonymState` | Critical invalid internal state on target |
| `ErrorAcquiringEditingLocks` | Couldn't acquire locks in source system |
| `ErrorAcquiringLiveLocks` | Couldn't acquire locks in target system |
| `ErrorPreparation` | Preparation failed in source system |
| `ErrorRefreshCache` | Cache refresh failed in target system |
| `ErrorReplication` | Data transfer to target system failed |
| `ErrorPublication` | Publishing of transferred data failed |

## Notes

These notes apply to B2C Commerce replication error states.

- These values are machine-readable codes, not localized text. Use them as-is when building automation logic in your connector.
- Granular replication events also use `errorState` (`GRANULAR_REPLICATION_FAILURE` or `GRANULAR_REPLICATION_INCOMPLETE`). Per-object status is in `failedObjects[].status`. See [Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5 "B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.").

#### See Also

- [Granular Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication_granular.htm&release=264.0.0&type=5 "B2C Commerce fires granular replication events when the granular replication job completes, partially fails, or fully fails. Granular replication operates at the per-object level (products, price tables, content assets) rather than the bulk replication-process level, so its events report which individual object IDs succeeded and which failed.")
- [B2C Commerce Event Types Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_event_types_reference.htm&release=264.0.0&type=5 "Find the event you want to subscribe to. Each row links to the page that documents the headers, payload, and example for that event.")
- [Process-Level Replication Events](https://help.salesforce.com/s/articleView?id=cc.b2c_event_replication.htm&release=264.0.0&type=5 "Process-level replication events fire when a B2C Commerce replication process reaches a terminal state. Use them to track when bulk replication jobs complete or fail.")