---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73cc91919a58e1abb210e0af7718de10861019b8563fefffbf1052e3a29ae6da
title: Supported and Unsupported LWC Adapters for Offline Use
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps_offline_adapters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_adapters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9fd9a48993122a1a2287869d306ea9a997c50ce7a2e1f7266de085b2c63ad30
description: Review which Lightning Data Service (LDS) wire adapters support offline data resolution in the Life Sciences Cloud mobile app. Use this information to design your Lightning web components (LWCs) for offline use.
products:
  - Life Sciences
release: "264"
---
# Supported and Unsupported LWC Adapters for Offline Use

Review which Lightning Data Service (LDS) wire adapters support offline data resolution in the Life Sciences Cloud mobile app. Use this information to design your Lightning web components (LWCs) for offline use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Supported Adapters

When you turn on offline support, these adapters have local handlers and resolve requests from the device's local database.

**Record Operations**

  
| Adapter | Module | Offline Behavior |
| --- | --- | --- |
| `getRecord` | `lightning/uiRecordApi` | Returns field values for previously synced records. |
| `createRecord` | `lightning/uiRecordApi` | Creates a record locally with a temporary offline ID and syncs on reconnect. |
| `updateRecord` | `lightning/uiRecordApi` | Updates a record in the local database. |
| `deleteRecord` | `lightning/uiRecordApi` | Marks a record as deleted locally and syncs on reconnect. |
| `getRecordCreateDefaults` | `lightning/uiRecordApi` | Returns cached default field values and layout info. |

**Metadata and Object Info**

  
| Adapter | Module | Offline Behavior |
| --- | --- | --- |
| `getObjectInfo` | `lightning/uiObjectInfoApi` | Returns object schema including fields, relationships, CRUD access, and record types. |
| `getObjectInfos` | `lightning/uiObjectInfoApi` | Returns batch object metadata. Partial failures are possible. |

**Picklist Values**

  
| Adapter | Module | Offline Behavior |
| --- | --- | --- |
| `getPicklistValues` | `lightning/uiObjectInfoApi` | Returns picklist label and value pairs for a single field. |
| `getPicklistValuesByRecordType` | `lightning/uiObjectInfoApi` | Returns all picklist fields for an object and record type. |

**Layout and UI**

  
| Adapter | Module | Offline Behavior |
| --- | --- | --- |
| `getLayout` | `lightning/uiRecordApi` | Returns the record page layout from local metadata. |
| `getRecordUi` | `lightning/uiRecordApi` | Returns combined record, layout, and object info. |

**Lookups**

  
| Adapter | Module | Offline Behavior |
| --- | --- | --- |
| `getLookupRecords` | `lightning/uiRecordApi` | Searches the local database for lookup field matches. |

**Queries**

  
| Adapter | Module | Offline Behavior |
| --- | --- | --- |
| `graphql` | `lightning/uiGraphQLApi` | Fetches data and resolves queries from the device's local database. LSC apps don't support aggregate queries. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note In LSC apps, offline support for GraphQL queries works correctly only with the `graphql` wire adapter in the `lightning/uiGraphQLApi` module. If your queries use the `lightning/graphql` module, results can be inaccurate. See [lightning/uiGraphQLApi (v1)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-graphql-api.html) in the Lightning Web Components Developer Guide.

## Unsupported Adapters

These adapters don't have offline handlers. When the device is offline, these adapters can't resolve requests locally.

 
| Adapter | Module |
| --- | --- |
| `notifyRecordUpdateAvailable` | `lightning/uiRecordApi` |
| `getRelatedListInfo` | `lightning/uiRelatedListApi` |
| `getRelatedListInfoBatch` | `lightning/uiRelatedListApi` |
| `getRelatedListsInfo` | `lightning/uiRelatedListApi` |
| `getRelatedListRecords` | `lightning/uiRelatedListApi` |
| `getRelatedListRecordsBatch` | `lightning/uiRelatedListApi` |
| `getRelatedListCount` | `lightning/uiRelatedListApi` |
| `getNavItems` | `lightning/uiAppsApi` |
| Connect API | Any `/connect/` endpoint |
| Apex REST | Any `/services/apexrest/` endpoint |
| SOQL via REST | `/services/data/{version}/query` |

#### See Also

- [Synchronizing Offline Responses](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_sync_offline_responses.htm&type=5&language=en_US)
- [Mobile and Offline Event Execution](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_mobile_and_offline_execution.htm&type=5&language=en_US)
- [Mobile App Configuration for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_dbschema_metadata.htm&type=5&language=en_US)