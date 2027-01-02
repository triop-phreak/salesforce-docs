---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ced561a684469d663e971726985b2308fa3623003468cff1308a9e7041c11261
title: Quiddity Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/quiddity/apex-enum-system-quiddity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-system-quiddity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1b3d26bef985278a07e9830078e877e49c71dee2e809c5f11ddec63e653570b
products:
  - Salesforce Platform
---

# Quiddity Enum

Specifies a Quiddity value used by the methods in the [System.Request](https://developer.salesforce.com/docs/platform/apex-ref/references/request/apex-class-system-request.md) class

## Enum Values

The following are the values of the `System.Quiddity` enum.

|Value|Description|
|-----|-----------|
|`ANONYMOUS`|Execution event is an anonymous Apex block.|
|`AURA`|Execution event is an Aura component.|
|`BATCH_ACS`|Execution event is an API Query Cursor driven batch Apex.|
|`BATCH_APEX`|Execution event is a batch Apex job.|
|`BATCH_CHUNK_PARALLEL`|Not used in API version 63.0 and later.|
|`BATCH_CHUNK_SERIAL`|Execution event is chunks of a batch Apex job running in serial.|
|`BULK_API`|Execution event is a bulk API request.|
|`COMMERCE_INTEGRATION`|Execution event is an Apex integration for B2B Commerce.|
|`DISCOVERABLE_LOGIN`|Execution event is Login Discoverable login page used by external users to log in to an Experience Cloud site.|
|`EXTERNAL_SERVICE_CALLBACK`|Execution event is an External Services asynchronous callback function.|
|`FUNCTION_CALLBACK`|Execution event is a callback function.|
|`FUTURE`|Execution event is a future method.|
|`INBOUND_EMAIL_SERVICE`|Execution event is an Apex inbound email service.|
|`INVOCABLE_ACTION`|Execution event is an invocable action.|
|`PLATFORM_EVENT_PUBLISH_CALLBACK`|Execution event is an Apex publish callback for platform events.|
|`POST_INSTALL_SCRIPT`|Execution event is a managed package install or upgrade.|
|`QUEUEABLE`|Execution event is a queueable Apex operation.|
|`QUICK_ACTION`|Execution event is a quick action.|
|`REMOTE_ACTION`|Execution event is a remote action.|
|`REST`|Execution event is an Apex RESTful Web service.|
|`RUNTEST_ASYNC`|Execution event is Apex tests running asynchronously.|
|`RUNTEST_DEPLOY`|Execution event is Apex tests run during deployment.|
|`RUNTEST_SYNC`|Execution event is Apex tests running synchronously.|
|`RUN_INTEGRATION_TESTS`|Execution event is Apex integration tests running.|
|`SCHEDULED`|Execution event is a scheduled Apex job.|
|`SOAP`|Execution event is an Apex SOAP Web service.|
|`SYNCHRONOUS`|Execution event is a synchronous Apex operation.|
|`TRANSACTION_FINALIZER_QUEUEABLE`|Execution event is a queueable job with transaction finalizers attached.|
|`VF`|Execution event is triggered by a Visualforce page.|

