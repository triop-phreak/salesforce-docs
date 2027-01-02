---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fbb24482897eaa812b7125d44466897cb3b82a5db46a489dde8ded475c9f399
title: Updating the DCG Cache
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-updating-the-dcg-cache.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-updating-the-dcg-cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2ebd6391c57e26d9aa1adb7f03b43a0a5aefb7566c0accd3bf0e86fcd43b320
products:
  - Industry Solutions
---
# Updating the DCG Cache

When changes are made to the catalog or product model, you can update the cache if you are using an off-platform solution. The Migrate Cache Records job enables you to migrate CachedAPIResponses from Salesforce to the [Digital Commerce Gateway](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-digital-commerce-gatewaydcgoverview.md) (DCG) running on AWS.

After a major upgrade of CME, you should clear the Redis cache on AWS.

## Prerequisites

Make sure you have completed the [DCG OAuth2 Setup and Usage](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-oauth2-setup-and-usage.md) and received the credentials from Support. Throughout this topic, whenever we refer to OAuth2 credentials, use the `cmig` set of credentials.

For information about configuring CPQ custom settings, see [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5).

## Configure DCG Cache Migration

The DCG Cache Migration Batch job is dependent on the following custom settings. The custom settings store information about the DCG instance and must be configured before running the batch job:

- CacheAPI.ExternalSystemPartitionKey

- CacheAPI.ExternalSystemAuthHeader

- CacheAPI.ExternalSystemURL

To configure Digital Commerce cache migration:

- [Invoke Cache Migration when OAuth2 is Deployed](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-invoke-cache-migration-when-oauth2-is-deployed.md).

- [Configure Remote Site Setting](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-configure-remote-site-setting.md).

## Update the DCG Cache Using a Batch Job

You can update the cache by running a batch job. The batch job does a full migration the first time it is run. On subsequent runs, the batch job performs an incremental migration based on the last synchronization timestamp.

- Navigate to **Vlocity CMT Administration** > **Cacheable API Jobs**.

- Click **Start** next to **Migrate Cache Records**.

You will be notified if the batch job was successful.

## Update the DCG Cache Using a REST API

You can also initialize the cache using a remote API call.

```nolang
Map<String, Object> input = new Map<String, Object>{'methodName' => 'cacheMigrationJobs'};
vlocity_cmt.TelcoAdminConsoleController controllerClass = new vlocity_cmt.TelcoAdminConsoleController();
controllerClass.setParameters(JSON.serialize(input));
controllerClass.invokeMethod();
```

The API migrates CachedAPIResponse\_\_c records from the Salesforce platform and inserts them into the Redis (Remote Dictionary Server) cache on DCG. The API maintains a **lastsynctimestamp** on the Redis cache.

```nolang
REST endpoint:
POST /v3/migrate

Parameters:
fullLoad (Optional) - Used to indicate whether to perform a full or incremental migration of the cache. The default value is false, which means the API will perform an incremental migration based on the last sync timestamp. If set to true, the API will do a full migration.
```

## Troubleshooting

- If no cache is generated on DCG or Salesforce, then run the Populate API Cache job first, then run the Migrate Cache Records job.

- If the Salesforce cache-generated DCG is empty with no history of the last run, then run the Migrate Cache Records job.

- If the Salesforce cache-generated DCG is empty with the history of the last run, then run the Populate API Cache job first, then run the Migrate Cache Records job.

- If DCG has been updated with the Salesforce records but DCG is not synchronized with Salesforce, then run the Migrate Cache Records job. This will synchronize the recently updated records in the DCG cache with Salesforce.
