---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba414cd179b324997af41d50bbf5fc92b1bc88c1cb7925a120c9a8edc69349a5
title: Global Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/globaljobs.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/globaljobs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e192f19e1526f45c14885a416bc9d233ec0740b3e8fd4f422957da5ea98f0d
products:
  - B2C Commerce
---
# Global Jobs

There are several global jobs you can use.

## Full Active Data Index Update

This job builds all active-data-related search indexes for the given site scope

| Job Value         | Description                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-search-index-active-data-full-update/executions` |
| Request Document  | [SearchIndexUpdateConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/searchindexupdateconfiguration.md)                                  |
| Response Document | JobExecution                                                                                         |




Faults

| Status | Type                                 | Arguments                      | Description                                                                                                     |
| ------ | ------------------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| 400    | `MissingSiteScopeParameterException` |                                | if the site scope parameter is missing                                                                          |
| 400    | `InvalidSiteScopeParameterException` | siteScopeValue (String)        | if the site scope parameter is empty or contains an invalid site id                                             |
| 400    | `JobAlreadyRunningException`         | jobId (String)                 | if a full active data index update job is already running for any other site scope                              |
| 403    | `UserAccessForbiddenException`       | method (String), path (String) | if the user doesn't have permission to build active-data-related search indexes for all sites of the site scope |

## Full Content Index Update

This job builds all content related search indexes for the given site scope

| Job Value         | Description                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-search-index-content-full-update/executions` |
| Request Document  | [SearchIndexUpdateConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/searchindexupdateconfiguration.md)                              |
| Response Document | JobExecution                                                                                     |




Faults

| Status | Type                                 | Arguments                      | Description                                                                                                 |
| ------ | ------------------------------------ | ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 400    | `MissingSiteScopeParameterException` |                                | if the site scope parameter is missing                                                                      |
| 400    | `InvalidSiteScopeParameterException` | siteScopeValue (String)        | if the site scope parameter is empty or contains an invalid site id                                         |
| 400    | `JobAlreadyRunningException`         | jobId (String)                 | if a full content index update job is already running for any other site scope                              |
| 403    | `UserAccessForbiddenException`       | method (String), path (String) | if the user doesn't have permission to build content related search indexes for all sites of the site scope |

## Full Product Index Update

This job builds all product-related search indexes for the given site scope

| Job Value         | Description                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-search-index-product-full-update/executions` |
| Request Document  | [SearchIndexUpdateConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/searchindexupdateconfiguration.md)                              |
| Response Document | JobExecution                                                                                     |




Faults

| Status | Type                                 | Arguments                      | Description                                                                                                 |
| ------ | ------------------------------------ | ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 400    | `MissingSiteScopeParameterException` |                                | if the site scope parameter is missing                                                                      |
| 400    | `InvalidSiteScopeParameterException` | siteScopeValue (String)        | if the site scope parameter is empty or contains an invalid site id                                         |
| 400    | `JobAlreadyRunningException`         | jobId (String)                 | if a full product index update job is already running for any other site scope                              |
| 403    | `UserAccessForbiddenException`       | method (String), path (String) | if the user doesn't have permission to build product-related search indexes for all sites of the site scope |

Incremental Active Data Index Update

This job updates all active-data-related search indexes for the given site scope

| Job Value         | Description                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-search-index-active-data-incremental-update/executions` |
| Request Document  | [SearchIndexUpdateConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/searchindexupdateconfiguration.md)                                         |
| Response Document | JobExecution                                                                                                |




Faults

| Status | Type                                 | Arguments                      | Description                                                                                          |
| ------ | ------------------------------------ | ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 400    | `MissingSiteScopeParameterException` |                                | if the site scope parameter is missing                                                               |
| 400    | `InvalidSiteScopeParameterException` | siteScopeValue (String)        | if the site scope parameter is empty or contains an invalid site id                                  |
| 400    | `JobAlreadyRunningException`         | jobId (String)                 | if an incremental active data index update job is already running for any other site scope           |
| 403    | `UserAccessForbiddenException`       | method (String), path (String) | if the user doesn't have permission to update active-data-related search indexes for all given sites |

## Incremental Content Index Update

This job updates all content-related search indexes for the given site scope

| Job Value         | Description                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-search-index-content-incremental-update/executions` |
| Request Document  | [SearchIndexUpdateConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/searchindexupdateconfiguration.md)                                     |
| Response Document | JobExecution                                                                                            |




Faults

| Status | Type                                 | Arguments                      | Description                                                                                                 |
| ------ | ------------------------------------ | ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 400    | `MissingSiteScopeParameterException` |                                | if the site scope parameter is missing                                                                      |
| 400    | `InvalidSiteScopeParameterException` | siteScopeValue (String)        | if the site scope parameter is empty or contains an invalid site id                                         |
| 400    | `JobAlreadyRunningException`         | jobId (String)                 | if an incremental content index update job is already running for any other site scope                      |
| 403    | `UserAccessForbiddenException`       | method (String), path (String) | if the user doesn't have permission to build content related search indexes for all sites of the site scope |

## Incremental Product Index Update

This job updates all product-related search indexes for the given site scope

| Job Value         | Description                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-search-index-content-incremental-update/executions` |
| Request Document  | [SearchIndexUpdateConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/searchindexupdateconfiguration.md)                                     |
| Response Document | JobExecution                                                                                            |




Faults

| Status | Type                                 | Arguments                      | Description                                                                                                 |
| ------ | ------------------------------------ | ------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 400    | `MissingSiteScopeParameterException` |                                | if the site scope parameter is missing                                                                      |
| 400    | `InvalidSiteScopeParameterException` | siteScopeValue (String)        | if the site scope parameter is empty or contains an invalid site id                                         |
| 400    | `JobAlreadyRunningException`         | jobId (String)                 | if an incremental product index update job is already running for any other site scope                      |
| 403    | `UserAccessForbiddenException`       | method (String), path (String) | if the user doesn't have permission to build product-related search indexes for all sites of the site scope |

## Site Archive Export

This job is for executing a site export to an archive file based on data unit configuration in json format.

| Job Value         | Description                                                                         |
| ----------------- | ----------------------------------------------------------------------------------- |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-site-archive-export/executions` |
| Request Document  | [SiteArchiveExportConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/sitearchiveexportconfiguration.md)                 |
| Response Document | JobExecution                                                                        |




## Site Archive Import

This job is for importing a whole site import ZIP file. The file is specified by its simple file name and must be already uploaded to the server. You can specify an import mode, where currently only 'merge' is supported.

| Job Value         | Description                                                                         |
| ----------------- | ----------------------------------------------------------------------------------- |
| URL               | `POST https://hostname:port/dw/data/v24_5/jobs/sfcc-site-archive-import/executions` |
| Request Document  | [SiteArchiveImportConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/sitearchiveimportconfiguration.md)                 |
| Response Document | JobExecution                                                                        |




Faults

| Status | Type                     | Arguments         | Description                      |
| ------ | ------------------------ | ----------------- | -------------------------------- |
| 400    | `FileNotExistsException` | filePath (String) | if the import file doesn't exist |
