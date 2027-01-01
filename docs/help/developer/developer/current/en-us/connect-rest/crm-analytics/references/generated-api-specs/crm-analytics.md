---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebd8385f3b1e013b2c2b64c2223d2ad0866ab866e8bf25ec2d7d0f79f970ec3b
title: CRM Analytics REST API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/crm-analytics/references/generated-api-specs/crm-analytics.md
canonical_url: https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15d26e916e782a969d51fc54f799436758cc75e83987d2e39b7baf9e20c9b5e3
products:
  - CRM Analytics
---
CRM Analytics REST API Reference

# CRM Analytics REST API Reference

Use the CRM Analytics REST API to programmatically access Analytics assets, lenses, dashboards, datasets, and dataflows. Send queries, manage replicated datasets, and work with templates, folders, and schedules.

**Version:** v68.0

## Servers

*   `https://{MyDomainName}.my.salesforce.com/services/data/v68.0` API server for your Salesforce org.
    *   ``MyDomainName (default None) Your org's My Domain name, which is used as a subdomain for the URLs that Salesforce uses to serve your org. For example, if your Lightning URL is `https://yourcompanyname.lightning.force.com`, then your My Domain name is `yourcompanyname`. Find your My Domain name and login URL on the My Domain page in Setup, or use the `getMyDomainName()` method in the Apex Domain class.``

## Tags

### Actions Resource

Returns the Salesforce actions available for the user in Analytics. The `entityId` is the user id.

_Available in: v40.0_

#### Available in Postman

To view and test a working example of this resource, see [getActionCollection](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-bb4b7379-80d5-46fc-9368-e7f15b040889?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the CRM Analytics Rest API Quick Start.

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getActions()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-actions.html)

### Analytics Assets Resources

Query Analytics assets using parameters for a collections or query a single asset by ID.

### Annotation Resources

Annotate Analytics dashboard widgets with comments posted in the dashboard and in Chatter.

### Asset Files Resources

Analytics assets contain files to define their previews. Get a collection of files available and individual files, and create and update asset files

### Auto-Install Request Resources

Auto-Install requests are used to create, update, and delete Analytics embedded apps. Analytics embedded apps are run-time implementations of Analytics templates and instead of user interaction, they’re managed via auto-install requests.

### Collection Resources

Analytics collections let users manage their own groups of items and personalize their Analytics Studio home page.

### Dashboard Resources

Analytics dashboards allow users to continuously monitor key metrics of their business. These resources allow users to manage collections of dashboards, individual dashboards, dashboard saved views, dashboard histories, and dashboard publishers.

### Data Connector Resources

Data connectors are prebuilt connectors to quickly connect to data in your Salesforce orgs, apps, data warehouses, and database services. These resources allow users to manage data connectors and their source objects, run data syncs, and check statuses.

### Dataflow Job Resources

Dataflow jobs are used to sync data for data prep recipes and standard dataflows.

### Dataflow Resources

Dataflows are used to prepare data for Analytics, creating one or more datasets using transformations to manipulate the data.

### Dataset Resources

Manage Analytics dataset and dataset versions.

### Dependencies Resource

Returns the dependencies for an asset.

The dependencies resource returns only assets on which you have view access.

_Available in: v36.0_

#### Available in Postman

To view and test a working example of this resource, see [getDependency](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-2da5fcbd-8a02-4169-9fce-30f72677624f?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the CRM Analytics Rest API Quick Start.

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getDependencies()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dependencies.html)

### Eclair Chart Resources

Eclair charts render maps and geodata in Analytics dashboards.

### Features Configuration Resource

The Analytics features that are available to a user.

### Folder Resources

Analytics folders represent apps, a collection of assets. Folders can be created by users or by Analytics templates.

### Limits Resource

The Analytics limits for the Salesforce org.

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getAnalyticsLimits()`](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_wire_adapters_get_analytics_limits)

### Lens Resources

Analytics lenses are how users view data in a dataset and are the basis for building any dashboard. These resources allow users to manage collections of lenses, individual lenses, and lens files.

### Query Resource

Executes a query written in Salesforce Analytics Query Language (SAQL) or SQL for CRM Analytics.

#### Available Components

*   Apex — [`Wave.executeQuery()`](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_apex_query.htm)
*   Aura — [`<wave:sdk> executeQuery()`](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_asset.htm)
*   LWC — [`lightning/analyticsWaveApi executeQuery()`](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_analytics_execute_query)

#### Execute a Query

For examples of how to execute SAQL and SQL queries, see [Query CRM Analytics Data with the Query API](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-api-query-data).

### Recipe Resources

Recipes are used to prepare data, creating a dataset using transformations to manipulate the data.

Recipes prepare data for use in Analytics and the Customer Data Platform. For reference content, see the [Data Prep Recipe REST API Developer Guide](https://developer.salesforce.com/docs/platform/data-prep-recipe/references/data-prep-recipe).

### Replicated Dataset Resources

Manage Analytics replicated datasets, also know as connected objects. A data sync loads source object data as a connected object in Analytics. Connected objects can’t be visualized directly, but are used like a cache to speed up other jobs that pull from the source object and load it into a dataset.

### Schedule Resource

Retrieve, create or delete a schedule for a dataflow, recipe, or connection sync.

Available Version GET (52.0), PUT (40.0), DELETE (43.0)

#### Available in Postman

To view and test a working example of this resource, see [getSchedule](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-0eb40a43-21af-47c0-8be5-1e93a6a38772?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the CRM Analytics Rest API Quick Start.

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getSchedule()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-schedule.html)
*   LWC — [`lightning/analyticsWaveApi updateSchedule()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-schedule.html)

### Subscription Resources

Manages subscriptions for Analytics dashboards.

### Security Coverage Dataset Version Resource

Returns the security coverage (sharing inheritance) for a particular dataset version. The source objects listed are local to the org (there are no objects from other orgs or other external sources).

_Available in: v41.0_

#### Available in Postman

To view and test a working example of this resource, see [getDatasetCoverage](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-edb258a5-cc12-4845-af0a-235373e5c076?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the CRM Analytics Rest API Quick Start.

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getSecurityCoverageDatasetVersion()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-security-coverage-dataset-version.html)

### Template Resources

Manage Analytics templates, template configuration, and template release notes.

### Trended Report Resources

Manage Analytics trending reports.

### Watchlist Resources

Manages watchlists for Analytics dashboards.

### Xmd Resources

Manages Xmds for Analytics datasets and assets.

## Operations

### GET getAnalyticsDataAssetFileCollection

`GET /analytics/assetfiles/{assetIdOrApiName}/files`

Operation ID: `getAnalyticsDataAssetFileCollection`. Tags: Asset Files Resources.

Resource for creating and listing asset files

Returns a collection of asset files for an asset.

_Available in: v57.0_

#### Parameters

*   `assetIdOrApiName` (path, string, required)
    
    The ID or API name of the asset.
    
    _Available in: v52.0_
    

#### Responses

*   **200** _Analytics Data Asset File_
    
    A file used for preview of an Analytics data asset.
    
    Inherits properties from Base File.
    
    Media type: `application/json`. Schema: `AnalyticsDataAssetFile`.
    

### POST postAnalyticsDataAssetFileCollection

`POST /analytics/assetfiles/{assetIdOrApiName}/files`

Operation ID: `postAnalyticsDataAssetFileCollection`. Tags: Asset Files Resources.

Resource for creating and listing asset files

Creates an asset file.

_Available in: v57.0_

#### Parameters

*   `assetIdOrApiName` (path, string, required)
    
    The ID or API name of the asset.
    
    _Available in: v52.0_
    

#### Request body

A binary preview file.

Media type: `application/octet-stream`. Schema: `string (binary)`.

Type: `string (binary)`.

#### Responses

*   **200** _Analytics Data Asset File_
    
    A file used for preview of an Analytics data asset.
    
    Inherits properties from Base File.
    
    Media type: `application/json`. Schema: `AnalyticsDataAssetFile`.
    

### GET getAnalyticsDataAssetFile

`GET /analytics/assetfiles/{assetIdOrApiName}/files/{fileId}`

Operation ID: `getAnalyticsDataAssetFile`. Tags: Asset Files Resources.

An asset file for storing preview images.

Returns the contents of an asset’s preview file as a binary stream.

_Available in: v57.0_

#### Parameters

*   `assetIdOrApiName` (path, string, required)
    
    The ID or API name of the asset.
    
    _Available in: v52.0_
    
*   `fileId` (path, string (Id), required)
    
    The ID of the file.
    
    _Available in: v52.0_
    
      
    Pattern: ^(5us)\\w\*.

#### Responses

*   **200** A binary stream of the contents for the specified file.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    A binary stream of the contents for the specified file.
    
    Type: `string (binary)`.
    

### PUT putAnalyticsDataAssetFile

`PUT /analytics/assetfiles/{assetIdOrApiName}/files/{fileId}`

Operation ID: `putAnalyticsDataAssetFile`. Tags: Asset Files Resources.

An asset file for storing preview images.

Updates the file.

_Available in: v57.0_

#### Parameters

*   `assetIdOrApiName` (path, string, required)
    
    The ID or API name of the asset.
    
    _Available in: v52.0_
    
*   `fileId` (path, string (Id), required)
    
    The ID of the file.
    
    _Available in: v52.0_
    
      
    Pattern: ^(5us)\\w\*.

#### Request body

A binary preview file.

Media type: `application/octet-stream`. Schema: `string (binary)`.

Type: `string (binary)`.

#### Responses

*   **200** _Analytics Data Asset File_
    
    A file used for preview of an Analytics data asset.
    
    Inherits properties from Base File.
    
    Media type: `application/json`. Schema: `AnalyticsDataAssetFile`.
    

### POST postAnalyticsAssetCollection

`POST /analytics/assets/query`

Operation ID: `postAnalyticsAssetCollection`. Tags: Analytics Assets Resources.

A query collection endpoint for Analytics Assets

Returns a collection of Analytics assets.

_Available in: v55.0_

#### Request body

Analytics Asset Collection Query Input The request body can be empty JSON if no query parameters are needed.

Media type: `application/json`. Schema: `AnalyticsAssetCollectionQueryInput`.

#### Responses

*   **200** _Analytics Asset Collection_ A collection of Analytics assets.
    
    Media type: `application/json`. Schema: `AnalyticsAssetCollection`.
    

### GET getAnalyticsAsset

`GET /analytics/assets/query/{assetId}`

Operation ID: `getAnalyticsAsset`. Tags: Analytics Assets Resources.

A query endpoint for an Analytics Asset

Returns an Analytics asset by ID.

_Available in: v55.0_

#### Parameters

*   `assetId` (path, string, required) ID of the asset.

#### Responses

*   **200** _Analytics Asset_ An Analytics asset.
    
    Media type: `application/json`. Schema: `AnalyticsAsset`.
    

### GET getGeoDataCollection

`GET /eclair/geodata`

Operation ID: `getGeoDataCollection`. Tags: Eclair Chart Resources.

A list of geo data

Returns a collection of geodata definitions.

_Available in: v38.0_

#### Parameters

*   `page` (query, integer (int32))
    
    The page number you want to view.
    
    _Available in: v38.0_
    
*   `pageSize` (query, integer (int32))
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v38.0_
    

#### Responses

*   **200** _Geo Data Collection_ A collection of the geo data used by a map.
    
    Media type: `application/json`. Schema: `GeoDataCollection`.
    

### POST postGeoDataCollection

`POST /eclair/geodata`

Operation ID: `postGeoDataCollection`. Tags: Eclair Chart Resources.

A list of geo data

Creates a geodata definition.

_Available in: v38.0_

#### Request body (required)

The geo data used by a map.

_Available in: v39.0_

Media type: `multipart/form-data`. Schema: `object`.

*   `geoDataFile` (_string (binary)_)
*   `geoDataObject` (_GeoDataInput_)
*   `label` (_string_)
    
    The geodata label.
    
    _Available in: v39.0_
    
*   `name` (_string_)
    
    The geodata developer name.
    
    _Available in: v39.0_
    

#### Responses

*   **200** _Geo Data_ The geo data used by a map.
    
    Media type: `application/json`. Schema: `GeoData`.
    

### GET getGeoData

`GET /eclair/geodata/{id}`

Operation ID: `getGeoData`. Tags: Eclair Chart Resources.

A geo data

Returns a geodata definition.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the geodata.  
    Pattern: ^(05o)\\w\*.

#### Responses

*   **200** _Geo Data_ The geo data used by a map.
    
    Media type: `application/json`. Schema: `GeoData`.
    

### DELETE deleteGeoData

`DELETE /eclair/geodata/{id}`

Operation ID: `deleteGeoData`. Tags: Eclair Chart Resources.

A geo data

Deletes a geodata definition.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the geodata.  
    Pattern: ^(05o)\\w\*.

#### Responses

*   **200** Success

### PATCH patchGeoData

`PATCH /eclair/geodata/{id}`

Operation ID: `patchGeoData`. Tags: Eclair Chart Resources.

A geo data

Updates a geodata definition.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the geodata.  
    Pattern: ^(05o)\\w\*.

#### Request body (required)

The geo data used by a map.

_Available in: v39.0_

Media type: `multipart/form-data`. Schema: `object`.

*   `geoDataFile` (_string (binary)_)
*   `geoDataObject` (_GeoDataInput_)
*   `label` (_string_)
    
    The geodata label.
    
    _Available in: v39.0_
    
*   `name` (_string_)
    
    The geodata developer name.
    
    _Available in: v39.0_
    

#### Responses

*   **200** _Geo Data_ The geo data used by a map.
    
    Media type: `application/json`. Schema: `GeoData`.
    

### GET getGeoDataFile

`GET /eclair/geodata/{id}/file`

Operation ID: `getGeoDataFile`. Tags: Eclair Chart Resources.

The geodata's file content.

Returns the binary file associated with a geodata definition.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the geodata.  
    Pattern: ^(05o)\\w\*.

#### Responses

*   **200** _Streamed Representation_ `StreamedRepresentation`. Returns a binary stream of the contents of the specified file.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    `StreamedRepresentation`. Returns a binary stream of the contents of the specified file.
    
    Type: `string (binary)`.
    

### GET getMapCollection

`GET /eclair/maps`

Operation ID: `getMapCollection`. Tags: Eclair Chart Resources.

A list of maps

Returns a list of maps.

_Available in: v38.0_

#### Parameters

*   `page` (query, integer (int32))
    
    The page number you want to view.
    
    _Available in: v38.0_
    
*   `pageSize` (query, integer (int32))
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v38.0_
    

#### Responses

*   **200** _Map Collection_ A collection of maps.
    
    Media type: `application/json`. Schema: `MapCollection`.
    

### POST postMapCollection

`POST /eclair/maps`

Operation ID: `postMapCollection`. Tags: Eclair Chart Resources.

A list of maps

Creates a map.

_Available in: v38.0_

#### Request body (required)

A map for an Eclair chart.

_Available in: v39.0_

Media type: `application/json`. Schema: `object`.

*   `geoMapObject` (_object_, required)
    
    MapInput
    
    All the relevant information about the map, such as `{"label": "My Map"}` .
    
    Includes all fields of `MapInput`.
    

#### Responses

*   **200** _Map_ A map object.
    
    Media type: `application/json`. Schema: `Map`.
    

### GET getMap

`GET /eclair/maps/{id}`

Operation ID: `getMap`. Tags: Eclair Chart Resources.

The resource to get the map

Returns a specific map.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the map.  
    Pattern: ^(05p)\\w\*.

#### Responses

*   **200** _Map_ A map object.
    
    Media type: `application/json`. Schema: `Map`.
    

### DELETE deleteMap

`DELETE /eclair/maps/{id}`

Operation ID: `deleteMap`. Tags: Eclair Chart Resources.

The resource to get the map

Deletes a specific map.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the map.  
    Pattern: ^(05p)\\w\*.

#### Responses

*   **200** Success

### PATCH patchMap

`PATCH /eclair/maps/{id}`

Operation ID: `patchMap`. Tags: Eclair Chart Resources.

The resource to get the map

Updates a specific map.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the map.  
    Pattern: ^(05p)\\w\*.

#### Request body (required)

A map for an Eclair chart.

_Available in: v39.0_

Media type: `application/json`. Schema: `object`.

*   `geoMapObject` (_object_, required)
    
    MapInput
    
    All the relevant information about the map, such as `{"label": "My Map"}` .
    
    Includes all fields of `MapInput`.
    

#### Responses

*   **200** _Map_ A map object.
    
    Media type: `application/json`. Schema: `Map`.
    

### GET getRootDirectory

`GET /wave`

Operation ID: `getRootDirectory`. Tags: Analytics Resource.

Describes the URLs to the sub-resources available under /wave.

Lists the top-level resources available for Analytics.

_Available in: v36.0_

#### Responses

*   **200** _Directory Item Collection_ A collection of directory items.
    
    Media type: `application/json`. Schema: `DirectoryItemCollection`.
    
    _Example: example\_1_ Payload 1
    
    ```
    {
      "auto-install-requests": "/services/data/v68.0/wave/auto-install-requests",
      "dashboards": "/services/data/v68.0/wave/dashboards",
      "dataConnectorTypes": "/services/data/v68.0/wave/dataConnectorTypes",
      "dataConnectors": "/services/data/v68.0/wave/dataConnectors",
      "dataflowjobs": "/services/data/v68.0/wave/dataflowjobs",
      "datasets": "/services/data/v68.0/wave/datasets",
      "folders": "/services/data/v68.0/wave/folders",
      "limits": "/services/data/v68.0/wave/limits",
      "lenses": "/services/data/v68.0/wave/lenses",
      "query": "/services/data/v68.0/wave/query",
      "recipes": "/services/data/v68.0/wave/recipes",
      "replicatedDatasets": "/services/data/v68.0/wave/replicatedDatasets",
      "schedules": "/services/data/v68.0/wave/watchlist/schedules",
      "templates": "/services/data/v68.0/wave/templates",
      "trendedreports": "/services/data/v68.0/wave/trendedreports"
    }
    ```
    

### GET getActionCollection

`GET /wave/actions/{entityId}`

Operation ID: `getActionCollection`. Tags: Actions Resource.

Actions resource

Returns the Salesforce actions available for the user in Analytics. The `entityId` parameter is the user ID.

_Available in: v40.0_

#### Parameters

*   `entityId` (path, string, required)

#### Responses

*   **200** _Action Collection_ A collection of Salesforce actions available to the user.
    
    Media type: `application/json`. Schema: `ActionCollection`.
    

### GET getAnnotationCollection

`GET /wave/annotations`

Operation ID: `getAnnotationCollection`. Tags: Annotation Resources.

A collection of annotations.

Returns a list of annotations.

_Available in: v37.0_

The following GET request shows how to use the `assetId` parameter:

```http
GET /wave/annotations?assetId={id}
```

#### Parameters

*   `assetId` (query, string (Id), required)
    
    The ID of the asset.
    
    _Available in: v37.0_
    

#### Responses

*   **200** _Annotation Collection_ A collection of annotations.
    
    Media type: `application/json`. Schema: `AnnotationCollection`.
    

### POST postAnnotationCollection

`POST /wave/annotations`

Operation ID: `postAnnotationCollection`. Tags: Annotation Resources.

A collection of annotations.

Creates an annotation.

_Available in: v37.0_

#### Request body

An Analytics annotation.

Media type: `application/json`. Schema: `AnnotationInput`.

#### Responses

*   **200** _Annotation_ An Analytics annotation.
    
    Media type: `application/json`. Schema: `Annotation`.
    

### GET getAnnotation

`GET /wave/annotations/{annotationId}`

Operation ID: `getAnnotation`. Tags: Annotation Resources.

An asset's annotations.

Returns an asset's annotations.

_Available in: v37.0_

#### Parameters

*   `annotationId` (path, string (Id), required)  
    Pattern: ^(0LZ)\\w\*.

#### Responses

*   **200** _Annotation_ An Analytics annotation.
    
    Media type: `application/json`. Schema: `Annotation`.
    

### PATCH patchAnnotation

`PATCH /wave/annotations/{annotationId}`

Operation ID: `patchAnnotation`. Tags: Annotation Resources.

An asset's annotations.

Updates an annotation.

_Available in: v37.0_

#### Parameters

*   `annotationId` (path, string (Id), required)  
    Pattern: ^(0LZ)\\w\*.

#### Request body

An Analytics annotation.

Media type: `application/json`. Schema: `AnnotationInput`.

#### Responses

*   **200** _Annotation_ An Analytics annotation.
    
    Media type: `application/json`. Schema: `Annotation`.
    

### GET getSchedule

`GET /wave/asset/{assetId}/schedule`

Operation ID: `getSchedule`. Tags: Schedule Resource.

Schedules for running an asset

Returns the schedule for a dataflow, recipe, or connection sync.

_Available in: v52.0_

#### Parameters

*   `assetId` (path, string (Id), required) ID of the asset.

#### Responses

*   **200** _Schedule_
    
    A schedule on which to execute some type of Analytics asset job.
    
    Inherited by DailySchedule, EmptySchedule, EventDrivenSchedule, HourlyScheduleInput, MinutelyScheduleInput, MonthlyRelativeScheduleInput, MonthlySpecificScheduleInput, and WeeklyScheduleInput
    
    Media type: `application/json`. Schema: `Schedule`.
    

### PUT putSchedule

`PUT /wave/asset/{assetId}/schedule`

Operation ID: `putSchedule`. Tags: Schedule Resource.

Schedules for running an asset

Creates a schedule for a dataflow, recipe, or connection sync.

_Available in: v40.0_

For scheduling examples, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Parameters

*   `assetId` (path, string (Id), required) ID of the asset.

#### Request body

The request body can be one of the following schedule types: Schedule Input, HourlyScheduleInput, WeeklyScheduleInput, MonthlyRelativeScheduleInput, MonthlySpecificScheduleInput, or EventBasedScheduleInput

Media type: `application/json`. Schema: `ScheduleInput`.

#### Responses

*   **200** _Schedule_
    
    A schedule on which to execute some type of Analytics asset job.
    
    Inherited by DailySchedule, EmptySchedule, EventDrivenSchedule, HourlyScheduleInput, MinutelyScheduleInput, MonthlyRelativeScheduleInput, MonthlySpecificScheduleInput, and WeeklyScheduleInput
    
    Media type: `application/json`. Schema: `Schedule`.
    

### DELETE deleteSchedule

`DELETE /wave/asset/{assetId}/schedule`

Operation ID: `deleteSchedule`. Tags: Schedule Resource.

Schedules for running an asset

Deletes the schedule for a dataflow, recipe, or connection sync.

_Available in: v43.0_

#### Parameters

*   `assetId` (path, string (Id), required) ID of the asset.

#### Responses

*   **200** Success

### POST postAnalyticsAssetsArchival

`POST /wave/assets/archive`

Operation ID: `postAnalyticsAssetsArchival`. Tags: Analytics Assets Resources.

Archives or restores one or more CRM Analytics assets by moving them to or from the Recycle Bin.

Archives or restores one or more CRM Analytics assets by moving them to or from the Recycle Bin.

_Available in: v68.0_

**Note:** Although this API is designed to handle bulk operations, it currently supports processing only one asset per request.

For authorization requirements, see [Connect REST API Authorization](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-authentication). For information about HTTP error status codes, see [Error Responses](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses).

This operation is also available at this alternate path.

```http
POST /analytics/assets/archive
```

#### Request body

The assets to archive or restore, and the target archival state.

Media type: `application/json`. Schema: `AnalyticsAssetsArchivalInput`.

#### Responses

*   **200** _Asset Archival Result_ The result of an asset archive or restore request.
    
    Media type: `application/json`. Schema: `AnalyticsAssetsArchivalOutput`.
    

### GET getXmdAssetOnly

`GET /wave/assets/{assetID}/xmds/asset`

Operation ID: `getXmdAssetOnly`. Tags: Xmd Resources.

An Xmd which is associated to an asset (ie. Lens or Dashboard).

Returns the extended metadata (Xmd) that is associated with an asset, like a dashboard.

_Available in: v42.0_

#### Parameters

*   `assetID` (path, string (Id), required)

#### Responses

*   **200** _Xmd_ The extended metadata (Xmd) for an Analytics dataset version.
    
    Media type: `application/json`. Schema: `Xmd`.
    

### GET getAutoInstallRequestCollection

`GET /wave/auto-install-requests`

Operation ID: `getAutoInstallRequestCollection`. Tags: Auto-Install Request Resources.

A collection of auto-install requests.

Returns a collection of auto-install requests for Analytics embedded apps.

_Available in: v50.0_

The following GET request shows how to use the request parameters to filter and sort the results:

```http
GET /wave/auto-install-requests?searchOptions=ExcludeNonExistingApps&sortOptions=RequestStatusAscending
```

#### Parameters

*   `folderId` (query, string (Id))
    
    Filters the results to include only the contents of a specific folder. The id can be the requesting user’s ID for items in the user’s private folder.
    
    _Available in: v50.0_
    
*   `folderLabel` (query, string)
    
    Filters the results to include only the contents of a specific folder by label.
    
    _Available in: v50.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v50.0_
    
*   `requestName` (query, string)
    
    Filters the results to include only the contents with a specific auto-install request name.
    
    _Available in: v50.0_
    
*   `requestStatuses` (query, array of AutoInstallRequestStatusEnum)
    
    Filters the results to include only the contents with a specific auto-install request status.
    
    _Available in: v50.0_
    
*   `requestTypes` (query, array of AutoInstallRequestTypeEnum)
    
    Filters the results to include only the contents with a specific auto-install request type.
    
    _Available in: v50.0_
    
*   `searchOptions` (query, array of AutoInstallRequestSearchOptionEnum)
    
    Filters the results to include only the contents with specific search options.
    
    _Available in: v50.0_
    
*   `sortOptions` (query, array of AutoInstallRequestSortOptionEnum)
    
    Sorts the results according to the given sort option.
    
    _Available in: v50.0_
    
*   `templateApiName` (query, string)
    
    Filters the results to include only the contents created from a specific application template.
    
    _Available in: v50.0_
    

#### Responses

*   **200** _Auto-Install Request Collection_ A collection of auto-install requests.
    
    Media type: `application/json`. Schema: `AutoInstallRequestCollection`.
    

### POST postAutoInstallRequestCollection

`POST /wave/auto-install-requests`

Operation ID: `postAutoInstallRequestCollection`. Tags: Auto-Install Request Resources.

A collection of auto-install requests.

Creates an auto-install request.

_Available in: v50.0_

#### Request body

The insert for an auto-install request.

Media type: `application/json`. Schema: `AutoInstallRequestInsertInput`.

#### Responses

*   **200** _Auto-Install Request_ A auto-install request.
    
    Media type: `application/json`. Schema: `AutoInstallRequest`.
    

### DELETE deleteAutoInstallRequestCollection

`DELETE /wave/auto-install-requests`

Operation ID: `deleteAutoInstallRequestCollection`. Tags: Auto-Install Request Resources.

A collection of auto-install requests.

Deletes groups of auto-install requests by an Analytics folder ID or a template API name.

_Available in: v50.0_

#### Parameters

*   `folderId` (query, string (Id))  
    Pattern: ^(00l)\\w\*.
*   `templateApiName` (query, string)

#### Responses

*   **200** Success

### GET getAutoInstallRequest

`GET /wave/auto-install-requests/{autoInstallRequestId}`

Operation ID: `getAutoInstallRequest`. Tags: Auto-Install Request Resources.

Resource for retrieving a single auto-install request.

Returns an auto-install request for an Analytics embedded app.

_Available in: v50.0_

#### Parameters

*   `autoInstallRequestId` (path, string (Id), required)  
    Pattern: ^(0UZ)\\w\*.

#### Responses

*   **200** _Auto-Install Request_ A auto-install request.
    
    Media type: `application/json`. Schema: `AutoInstallRequest`.
    

### DELETE deleteAutoInstallRequest

`DELETE /wave/auto-install-requests/{autoInstallRequestId}`

Operation ID: `deleteAutoInstallRequest`. Tags: Auto-Install Request Resources.

Resource for retrieving a single auto-install request.

Deletes an auto-install request.

_Available in: v50.0_

#### Parameters

*   `autoInstallRequestId` (path, string (Id), required)  
    Pattern: ^(0UZ)\\w\*.

#### Responses

*   **200** Success

### PATCH patchAutoInstallRequest

`PATCH /wave/auto-install-requests/{autoInstallRequestId}`

Operation ID: `patchAutoInstallRequest`. Tags: Auto-Install Request Resources.

Resource for retrieving a single auto-install request.

Updates an auto-install request.

_Available in: v50.0_

#### Parameters

*   `autoInstallRequestId` (path, string (Id), required)  
    Pattern: ^(0UZ)\\w\*.

#### Request body

The update for an auto-install request.

Media type: `application/json`. Schema: `AutoInstallRequestUpdateInput`.

#### Responses

*   **200** _Auto-Install Request_ A auto-install request.
    
    Media type: `application/json`. Schema: `AutoInstallRequest`.
    

### GET getCollectionList

`GET /wave/collections`

Operation ID: `getCollectionList`. Tags: Collection Resources.

A list of Wave collections.

Returns a list of collections. Each collection contains Analytics resource items.

This operation is also available at this alternate path.

```http
GET /analytics/collections
```

_Available in: v52.0_

#### Parameters

*   `editableOnly` (query, boolean)
    
    Filters the results for only collections the current user has edit access to.
    
    _Available in: v52.0_
    
*   `includeItems` (query, boolean)
    
    Indicates whether the collection items are returned in the response ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `label` (query, string)
    
    Filters the results for collections list to match the specified label.
    
    _Available in: v54.0_
    
*   `limit` (query, integer)
    
    The limit of collections to return.
    
    _Available in: v52.0_
    
*   `offset` (query, integer)
    
    Indicates the starting index for list of collections returned. The default value is 0.
    
    _Available in: v52.0_
    
*   `pageToken` (query, string)
    
    The token to use for next page.
    
    _Available in: v52.0_
    
*   `pinnedOnly` (query, boolean)
    
    Filters the results for pinned collections only.
    
    _Available in: v52.0_
    
*   `type` (query, CollectionTypeEnum)
    
    Filters the results by collection type. The default is to return all types of collections.
    
    _Available in: v52.0_
    
*   `visibleOnly` (query, boolean)
    
    Indicates whether only visible collection items are returned in the response ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    

#### Responses

*   **200** _Wave Collection List_ A list of Analytics collections.
    
    Media type: `application/json`. Schema: `WaveCollectionList`.
    

### POST postCollectionList

`POST /wave/collections`

Operation ID: `postCollectionList`. Tags: Collection Resources.

A list of Wave collections.

Creates a collection. Each collection contains Analytics resource items.

This operation is also available at this alternate path.

```http
POST /analytics/collections
```

_Available in: v52.0_

#### Request body

Wave Collection Input

Media type: `application/json`. Schema: `WaveCollectionInput`.

#### Responses

*   **200** _Wave Collection_ A collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollection`.
    

### GET getCollection

`GET /wave/collections/{collectionId}`

Operation ID: `getCollection`. Tags: Collection Resources.

A wave collection resource

Returns a collection. Each collection contains Analytics resource items.

This operation is also available at this alternate path.

```http
GET /analytics/collections/{collectionId}
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)
    
    The ID of the collection.
    
    _Available in: v52.0_
    

#### Responses

*   **200** _Wave Collection_ A collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollection`.
    

### DELETE deleteCollection

`DELETE /wave/collections/{collectionId}`

Operation ID: `deleteCollection`. Tags: Collection Resources.

A wave collection resource

Deletes a collection. Each collection contains Analytics resource items.

This operation is also available at this alternate path.

```http
DELETE /analytics/collections/{collectionId}
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)
    
    The ID of the collection.
    
    _Available in: v52.0_
    

#### Responses

*   **200** Success

### PATCH patchCollection

`PATCH /wave/collections/{collectionId}`

Operation ID: `patchCollection`. Tags: Collection Resources.

A wave collection resource

Updates a collection. Each collection contains Analytics resource items.

This operation is also available at this alternate path.

```http
PATCH /analytics/collections/{collectionId}
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)
    
    The ID of the collection.
    
    _Available in: v52.0_
    

#### Request body

Wave Collection Input

Media type: `application/json`. Schema: `WaveCollectionInput`.

#### Responses

*   **200** _Wave Collection_ A collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollection`.
    

### POST postBulkCollectionItems

`POST /wave/collections/{collectionId}/bulk-items`

Operation ID: `postBulkCollectionItems`. Tags: Collection Resources.

A list of collection items

Adds items in bulk to the collection.

This operation is also available at this alternate path.

```http
POST /analytics/collections/{collectionId}/bulk-items
```

_Available in: v63.0_

#### Parameters

*   `collectionId` (path, string, required)
    
    The ID of the collection the item belongs to.
    
    _Available in: v63.0_
    

#### Request body

Wave Collection Item Bulk Add Input

Media type: `application/json`. Schema: `WaveCollectionItemBulkAddInput`.

#### Responses

*   **200** _Wave Collection Item List_ A list of items in a collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollectionItemList`.
    

### GET getCollectionItemList

`GET /wave/collections/{collectionId}/items`

Operation ID: `getCollectionItemList`. Tags: Collection Resources.

A list of collection items

Returns a list of Analytics collection items.

This operation is also available at this alternate path.

```http
GET /analytics/collections/{collectionId}/items
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)
*   `itemType` (query, CollectionItemAssetTypeEnum)
    
    Filters the results by the collection item asset type.
    
    _Available in: v52.0_
    
*   `limit` (query, integer)
    
    The limit of collections to return.
    
    _Available in: v52.0_
    
*   `mobileOnly` (query, boolean)
    
    Filters the results to return only mobile asset items.
    
    _Available in: v52.0_
    
*   `offset` (query, integer)
    
    Indicates the starting index for list of collections items returned. The default value is 0.
    
    _Available in: v52.0_
    
*   `pageToken` (query, string)
    
    The token to use for next page.
    
    _Available in: v52.0_
    

#### Responses

*   **200** _Wave Collection Item List_ A list of items in a collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollectionItemList`.
    

### POST postCollectionItemList

`POST /wave/collections/{collectionId}/items`

Operation ID: `postCollectionItemList`. Tags: Collection Resources.

A list of collection items

Creates the collection item list.

This operation is also available at this alternate path.

```http
POST /analytics/collections/{collectionId}/items
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)

#### Request body

Wave Collection Item Input

Media type: `application/json`. Schema: `WaveCollectionItemInput`.

#### Responses

*   **200** _Wave Collection Item_ An item in a collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollectionItem`.
    

### PATCH patchCollectionItemList

`PATCH /wave/collections/{collectionId}/items`

Operation ID: `patchCollectionItemList`. Tags: Collection Resources.

A list of collection items

Updates the collection item list.

This operation is also available at this alternate path.

```http
PATCH /analytics/collections/{collectionId}/items
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)

#### Request body

Wave Collection Item List Input

Media type: `application/json`. Schema: `WaveCollectionItemListInput`.

#### Responses

*   **200** _Wave Collection Item List_ A list of items in a collection of Analytics resources.
    
    Media type: `application/json`. Schema: `WaveCollectionItemList`.
    

### DELETE deleteCollectionItem

`DELETE /wave/collections/{collectionId}/items/{collectionItemId}`

Operation ID: `deleteCollectionItem`. Tags: Collection Resources.

A wave collection item resource

Deletes an item from the collection.

This operation is also available at this alternate path.

```http
DELETE /analytics/collections/{collectionId}/items/{collectionItemId}
```

_Available in: v52.0_

#### Parameters

*   `collectionId` (path, string, required)
    
    The ID of the collection the item belongs to.
    
    _Available in: v52.0_
    
*   `collectionItemId` (path, string, required)
    
    The ID of the item to delete from the collection.
    
    _Available in: v52.0_
    

#### Responses

*   **200** Success

#### Code samples

_Example: Example 1 · HTTP_

```
DELETE /wave/collections/<collectionId>/items/<collectionItemId>
```

### GET getFeatures

`GET /wave/config/features`

Operation ID: `getFeatures`. Tags: Features Configuration Resource.

The Wave features that are available to a user

Returns the Analytics features available to a user.

_Available in: v36.0_

#### Responses

*   **200** _Wave Features_ The Analytics features enabled for a user.
    
    Media type: `application/json`. Schema: `WaveFeatures`.
    
    _Example: example\_1_ Payload 1
    
    JSON example
    
    ```
    {
      "canCreateAndEditDashboards": true,
      "canCreateApplications": true,
      "isWaveCommunitiesUser": false
    }
    ```
    

### GET getDashboardCollection

`GET /wave/dashboards`

Operation ID: `getDashboardCollection`. Tags: Dashboard Resources.

A collection of Wave dashboards.

Returns a list of Analytics dashboards.

_Available in: v36.0_

#### Available in Postman

To view and test a working example of this resource, see [getDashboardCollection](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-348611a2-5c12-4744-bc3e-cd2d4b2c57a2?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see [CRM Analytics REST API Quick Start](https://developer.salesforce.com/docs/platform/crm-analytics/guide/crma-rest-api-quick-start).

#### Available Components

*   Aura — [`<wave:sdk> listDashboards()`](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_asset.htm)

#### Parameters

*   `folderId` (query, string (Id))
    
    Filters the results to include only the contents of a specific folder. The id can be the requesting user’s ID for items in the user’s private folder.
    
    _Available in: v36.0_
    
*   `ids` (query, string)
    
    Filters the results to include only the dashboards with the specified ids.
    
    _Available in: v52.0_
    
*   `mobileOnly` (query, boolean)
    
    Filters the results for mobile enabled dashboards only.
    
    _Available in: v41.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of dashboard to be returned.
    
    _Available in: v36.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v36.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v36.0_
    
*   `scope` (query, ConnectWaveScopeTypeEnum)
    
    The type of scope to be applied to the returned collection. Valid values are:
    
    *   `CreatedByMe`
    *   `Mru` (Most Recently Used)
    *   `SharedWithMe`
    
    _Available in: v38.0_
    
*   `sort` (query, ConnectWaveSortOrderTypeEnum)
    
    The type of sort order to be applied to the returned collection. Valid values are:
    
    *   `App`
    *   `CreatedBy`
    *   `CreatedDate`
    *   `LastModified`
    *   `LastModifiedBy`
    *   `Mru` (Most Recently Used, last viewed date)
    *   `Name`
    *   `Type`
    
    _Available in: v38.0_
    
*   `templateApiName` (query, string)
    
    Filters the results to include only a collection of dashboards created from a specific application template
    
    _Available in: v38.0_
    
*   `type` (query, ConnectWaveAssetTypeEnum)
    
    The asset type. The default type is Dashboard.
    
    Small, 36.0
    
    _Available in: v36.0_
    

#### Responses

*   **200** _Dashboard Collection_ A collection of Analytics dashboards.
    
    Media type: `application/json`. Schema: `DashboardCollection`.
    

### POST postDashboardCollection

`POST /wave/dashboards`

Operation ID: `postDashboardCollection`. Tags: Dashboard Resources.

A collection of Wave dashboards.

Creates a dashboard.

_Available in: v36.0_

#### Request body

Dashboard Input

Media type: `application/json`. Schema: `DashboardInput`.

#### Responses

*   **200** _Dashboard_ An Analytics dashboard.
    
    Media type: `application/json`. Schema: `Dashboard`.
    

### GET getDashboardImage

`GET /wave/dashboards/image/{imageFqn}`

Operation ID: `getDashboardImage`. Tags: Dashboard Resources.

Image id fetcher

Returns a dashboard’s image as an asset reference.

_Available in: v39.0_

#### Parameters

*   `imageFqn` (path, string, required)

#### Responses

*   **200** _Asset Reference_
    
    An Analytics asset reference.
    
    This wraps the Base Asset Reference.
    
    Media type: `application/json`. Schema: `AssetReference1`.
    

### GET getDashboard

`GET /wave/dashboards/{dashboardIdOrApiName}`

Operation ID: `getDashboard`. Tags: Dashboard Resources.

A Wave Dashboard.

Returns the dashboard with the specified ID or API name.

**Note:** If the specified dashboard is archived (moved to the Recycle Bin), a GET request returns a 404 Not Found error.

_Available in: v36.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** _Dashboard_ An Analytics dashboard.
    
    Media type: `application/json`. Schema: `Dashboard`.
    

### DELETE deleteDashboard

`DELETE /wave/dashboards/{dashboardIdOrApiName}`

Operation ID: `deleteDashboard`. Tags: Dashboard Resources.

A Wave Dashboard.

Deletes the dashboard with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** Success

### PATCH patchDashboard

`PATCH /wave/dashboards/{dashboardIdOrApiName}`

Operation ID: `patchDashboard`. Tags: Dashboard Resources.

A Wave Dashboard.

Updates the dashboard with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Request body

Dashboard Input

Media type: `application/json`. Schema: `DashboardInput`.

#### Responses

*   **200** _Dashboard_ An Analytics dashboard.
    
    Media type: `application/json`. Schema: `Dashboard`.
    

### GET getDashboardBundle

`GET /wave/dashboards/{dashboardIdOrApiName}/bundle`

Operation ID: `getDashboardBundle`. Tags: Dashboard Resources.

Bundled wave dashboard.

Returns the dashboard bundle with the specified ID or API name.

_Available in: v41.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
*   `historyId` (query, string (Id))
    
    Get a bundled dashboard resource representation
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Wave Asset Bundle_ The Analytics asset bundled with the associated metadata.
    
    Media type: `application/json`. Schema: `WaveAssetBundle`.
    

### PUT putDashboardBundle

`PUT /wave/dashboards/{dashboardIdOrApiName}/bundle`

Operation ID: `putDashboardBundle`. Tags: Dashboard Resources.

Bundled wave dashboard.

Updates the dashboard bundle with the specified ID or API name.

_Available in: v41.0_

Returns the same response body as the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation. See that operation for the full response schema.

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Request body (required)

The Analytics asset history to use for a revert request.

_Available in: v45.0_

Media type: `application/json`. Schema: `object`.

*   `history` (_object_, required)
    
    AssetRevertHistoryInput
    
    Revert a dashboard to a previous historical record.
    
    Includes all fields of `AssetRevertHistoryInput`.
    

#### Responses

*   **200** _Wave Asset Bundle_ The Analytics asset bundled with the associated metadata.
    
    Media type: `application/json`. Schema: `object`.
    
    Returns the same response body as the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation. See that operation for the full response schema.
    

### GET getDashboardHistoryCollection

`GET /wave/dashboards/{dashboardIdOrApiName}/histories`

Operation ID: `getDashboardHistoryCollection`. Tags: Dashboard Resources.

A collection of Wave dashboards histories.

Returns the dashboard histories with the specified ID or API name.

_Available in: v46.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
*   `historyId` (query, string (Id))
    
    Get a bundled dashboard resource representation
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Asset History Collection_ A collection of asset histories.
    
    Media type: `application/json`. Schema: `AssetHistoryCollection`.
    

### GET getAssetPublisherCollection

`GET /wave/dashboards/{dashboardIdOrApiName}/publishers`

Operation ID: `getAssetPublisherCollection`. Tags: Dashboard Resources.

A collection of Wave asset publishers.

Returns a list of users who are assigned as publishers for the given dashboard.

_Available in: v47.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** _Asset Publishers Collection_ A collection of asset publishers.
    
    Media type: `application/json`. Schema: `AssetPublisherCollection`.
    

### POST postAssetPublisherCollection

`POST /wave/dashboards/{dashboardIdOrApiName}/publishers`

Operation ID: `postAssetPublisherCollection`. Tags: Dashboard Resources.

A collection of Wave asset publishers.

Adds the current user to the list of publishers for the given dashboard.

_Available in: v47.0_

This request requires no query parameters or request body. It creates the asset publisher record for the user making the request.

**Note:** A user with `VIEW` permission but without `EDIT` permission on a dashboard can add themselves as a publisher to view newer versions of the dashboard. This functionality supports users who test or approve newer versions.

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** _Asset Publisher_ The publisher of an Analytics asset.
    
    Media type: `application/json`. Schema: `AssetPublisher`.
    

### DELETE deleteAssetPublisherCollection

`DELETE /wave/dashboards/{dashboardIdOrApiName}/publishers`

Operation ID: `deleteAssetPublisherCollection`. Tags: Dashboard Resources.

A collection of Wave asset publishers.

Removes all users from the dashboard's publisher list.

_Available in: v47.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** Success

### GET getAssetPublisher

`GET /wave/dashboards/{dashboardIdOrApiName}/publishers/{assetPublisherId}`

Operation ID: `getAssetPublisher`. Tags: Dashboard Resources.

Asset publisher resource

Returns user detail information about the publisher for the given dashboard.

_Available in: v47.0_

#### Parameters

*   `assetPublisherId` (path, string (Id), required)  
    Pattern: ^(0dU)\\w\*.
*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** _Asset Publisher_ The publisher of an Analytics asset.
    
    Media type: `application/json`. Schema: `AssetPublisher`.
    

### DELETE deleteAssetPublisher

`DELETE /wave/dashboards/{dashboardIdOrApiName}/publishers/{assetPublisherId}`

Operation ID: `deleteAssetPublisher`. Tags: Dashboard Resources.

Asset publisher resource

Removes a user from the list of publishers for the given dashboard.

_Available in: v47.0_

#### Parameters

*   `assetPublisherId` (path, string (Id), required)  
    Pattern: ^(0dU)\\w\*.
*   `dashboardIdOrApiName` (path, string, required)

#### Responses

*   **200** Success

### GET getDashboardSavedViewCollection

`GET /wave/dashboards/{dashboardIdOrApiName}/savedviews`

Operation ID: `getDashboardSavedViewCollection`. Tags: Dashboard Resources.

Dashboard Saved View endpoint for getting a collection of views or creating a single view.

Returns a list of dashboard saved views.

_Available in: v42.0_

**Note:** If a dashboard fails to load for a user, their saved view might reference dataset fields that were renamed or removed after the view was created. See [Delete a Dashboard Saved View](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/deleteDashboardSavedView) for how to remove a stale default view.

The following GET request shows how to use the `type` parameter:

```http
GET /wave/dashboards/{dashboardIdOrApiName}/savedviews?type=User
```

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
    
    The ID or API name of the dashboard to retrieve the saved views for.
    
    _Available in: v42.0_
    
*   `type` (query, ConnectWaveDashboardSavedViewType)
    
    The type of saved view.﻿
    
    _Available in: v42.0_
    

#### Responses

*   **200** _Dashboard Saved View Collection_ A collection of Analytics dashboard saved views.
    
    Media type: `application/json`. Schema: `DashboardSavedViewCollection`.
    

### POST postDashboardSavedViewCollection

`POST /wave/dashboards/{dashboardIdOrApiName}/savedviews`

Operation ID: `postDashboardSavedViewCollection`. Tags: Dashboard Resources.

Dashboard Saved View endpoint for getting a collection of views or creating a single view.

Creates a single view.

_Available in: v42.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
    
    The ID or API name of the dashboard to retrieve the saved views for.
    
    _Available in: v42.0_
    

#### Request body

A saved view for an Analytics dashboard.

Media type: `application/json`. Schema: `DashboardSavedViewInput`.

#### Responses

*   **200** _Dashboard Saved View_ A saved view for an Analytics dashboard.
    
    Media type: `application/json`. Schema: `DashboardSavedView`.
    

### GET getDashboardSavedViewInitial

`GET /wave/dashboards/{dashboardIdOrApiName}/savedviews/initial`

Operation ID: `getDashboardSavedViewInitial`. Tags: Dashboard Resources.

Dashboard Saved View endpoint for getting the initial view informtion.

Returns the initial view information for a dashboard saved view. In the UI, the initial view is the default view.

_Available in: v42.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
    
    The ID or API name of the dashboard to retrieve the initial saved view for.
    
    _Available in: v42.0_
    
*   `viewId` (query, string (Id))  
    Pattern: ^(8wk)\\w\*.

#### Responses

*   **200** _Dashboard Saved View Initial_ The initial saved view of an Analytics dashboard.
    
    Media type: `application/json`. Schema: `DashboardSavedViewInitial`.
    

### GET getDashboardSavedView

`GET /wave/dashboards/{dashboardIdOrApiName}/savedviews/{viewId}`

Operation ID: `getDashboardSavedView`. Tags: Dashboard Resources.

Dashboard saved view.

Returns a dashboard saved view.

_Available in: v42.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
    
    The ID or API name of the dashboard to retrieve the saved views for.
    
    _Available in: v42.0_
    
*   `viewId` (path, string (Id), required)
    
    The ID of the saved view.
    
    _Available in: v42.0_
    
      
    Pattern: ^(8wk)\\w\*.

#### Responses

*   **200** _Dashboard Saved View_ A saved view for an Analytics dashboard.
    
    Media type: `application/json`. Schema: `DashboardSavedView`.
    

### DELETE deleteDashboardSavedView

`DELETE /wave/dashboards/{dashboardIdOrApiName}/savedviews/{viewId}`

Operation ID: `deleteDashboardSavedView`. Tags: Dashboard Resources.

Dashboard saved view.

Deletes a dashboard saved view.

_Available in: v42.0_

**Note:** If a dashboard fails to load because its saved view references dataset fields that were renamed or removed, delete the saved view where `isInitial` is `true` to force the dashboard to reload against the current dataset schema. Because saved views of type `User` are private to their owner, make this request as that user.

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
    
    The ID or API name of the dashboard to retrieve the saved views for.
    
    _Available in: v42.0_
    
*   `viewId` (path, string (Id), required)
    
    The ID of the saved view.
    
    _Available in: v42.0_
    
      
    Pattern: ^(8wk)\\w\*.

#### Responses

*   **200** Success

### PATCH patchDashboardSavedView

`PATCH /wave/dashboards/{dashboardIdOrApiName}/savedviews/{viewId}`

Operation ID: `patchDashboardSavedView`. Tags: Dashboard Resources.

Dashboard saved view.

Updates a dashboard saved view.

_Available in: v42.0_

#### Parameters

*   `dashboardIdOrApiName` (path, string, required)
    
    The ID or API name of the dashboard to retrieve the saved views for.
    
    _Available in: v42.0_
    
*   `viewId` (path, string (Id), required)
    
    The ID of the saved view.
    
    _Available in: v42.0_
    
      
    Pattern: ^(8wk)\\w\*.

#### Request body

A saved view for an Analytics dashboard.

Media type: `application/json`. Schema: `DashboardSavedViewInput`.

#### Responses

*   **200** _Dashboard Saved View_ A saved view for an Analytics dashboard.
    
    Media type: `application/json`. Schema: `DashboardSavedView`.
    

### GET getDataConnectorTypeCollection

`GET /wave/dataConnectorTypes`

Operation ID: `getDataConnectorTypeCollection`. Tags: Data Connector Resources.

A collection of Wave Data Connector Types.

Returns a collection of Analytics connector types.

_Available in: v39.0_

#### Responses

*   **200** _Data Connector Type Collection_ A collection of Analytics data connector types.
    
    Media type: `application/json`. Schema: `DataConnectorTypeCollection`.
    

### GET getDataConnectorCollection

`GET /wave/dataConnectors`

Operation ID: `getDataConnectorCollection`. Tags: Data Connector Resources.

A collection of Wave Data Connectors.

Returns a collection of Analytics connectors.

_Available in: v39.0_

#### Parameters

*   `category` (query, ConnectWaveConnectorCategoryEnum)
    
    The categories that the data connector belongs to.
    
    _Available in: v49.0_
    
*   `connectorType` (query, ConnectWaveDataConnectorTypeEnum)
    
    For a full list of the data connector types, see the enum description .
    
    _Available in: v39.0_
    
*   `folderId` (query, string (Id))
    
    Filters the results to include on the contents of a specific folder. The id can be the requesting user's ID for items in the user's private folder.
    
    _Available in: v49.0_
    
*   `scope` (query, ConnectWaveScopeTypeEnum)
    
    The type of scope to be applied to the returned collection. Valid values are:
    
    *   `Browse`
    *   `CreatedByMe`
    *   `InsightsApplicationsIsCansEdit`
    *   `Mru` (Most Recently Used)
    *   `SharedWithMe`
    
    _Available in: v38.0_
    

#### Responses

*   **200** _Data Connector Collection_ A collection of Analytics data connectors.
    
    Media type: `application/json`. Schema: `DataConnectorCollection`.
    

### POST postDataConnectorCollection

`POST /wave/dataConnectors`

Operation ID: `postDataConnectorCollection`. Tags: Data Connector Resources.

A collection of Wave Data Connectors.

Creates an Analytics connector.

_Available in: v39.0_

The request example creates a connector of type `SalesforceExternal`.

#### Request body

Data Connector Input

Media type: `application/json`. Schema: `DataConnectorInput`.

#### Responses

*   **200** _Data Connector_ An Analytics data connector.
    
    Media type: `application/json`. Schema: `DataConnector`.
    

#### Code samples

_Example: Request body · JSON_

```
{
  "label": "My SalesforceExternal Connector",
  "name" : "mySFDCExt",
  "description" : "Connection to another Salesforce org.",
  "connectorType" : "SalesforceExternal",
  "connectorHandler" : "Legacy",
  "connectionProperties" : [ {
      "name" : "Password",
      "value" : "*******"
    }, {
      "name" : "Service_URL",
      "value" : "https://MyDomainName.my.salesforce.com/services/Soap/u/53.0"
    }, {
      "name" : "Username",
      "value" : "user@yourSalesforceOrg.org"
    }, {
      "name" : "APIType",
      "value" : "BULKV2"
    }
  ]
}
```

### GET getDataConnector

`GET /wave/dataConnectors/{connectorIdOrApiName}`

Operation ID: `getDataConnector`. Tags: Data Connector Resources.

Returns data connection properties.

Returns the properties of the specified Analytics connector.

_Available in: v39.0_

To schedule a connection, use [Create a Schedule](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Schedule-Resource/operation/putSchedule). For examples, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Parameters

*   `connectorIdOrApiName` (path, string, required)
*   `userId` (query, string)
    
    Retrieve the data connector with a user ID.
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Data Connector_ An Analytics data connector.
    
    Media type: `application/json`. Schema: `DataConnector`.
    

### DELETE deleteDataConnector

`DELETE /wave/dataConnectors/{connectorIdOrApiName}`

Operation ID: `deleteDataConnector`. Tags: Data Connector Resources.

Returns data connection properties.

Deletes the specified Analytics connector.

_Available in: v39.0_

#### Parameters

*   `connectorIdOrApiName` (path, string, required)

#### Responses

*   **200** Success

### PATCH patchDataConnector

`PATCH /wave/dataConnectors/{connectorIdOrApiName}`

Operation ID: `patchDataConnector`. Tags: Data Connector Resources.

Returns data connection properties.

Updates the specified Analytics connector.

_Available in: v39.0_

After a connector is created, `name` and `connectorType` can’t be changed. You can update only `label`, `description`, and `connectionProperties`.

To schedule a connection, use [Create a Schedule](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Schedule-Resource/operation/putSchedule). For examples, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Parameters

*   `connectorIdOrApiName` (path, string, required)

#### Request body

Data Connector Input

Media type: `application/json`. Schema: `DataConnectorInput`.

#### Responses

*   **200** _Data Connector_ An Analytics data connector.
    
    Media type: `application/json`. Schema: `DataConnector`.
    

#### Code samples

_Example: Request body · JSON_

```
{
    "label": "My Salesforce External Connector",
    "description" : "Updated connection to another Salesforce org.",
    "connectionProperties" : [
        {
          "name" : "Password",
          "value" : "*******"
        }, {
          "name" : "Service_URL",
          "value" : "https://MyDomainName.my.salesforce.com/services/Soap/u/41.0"
        }, {
          "name" : "Username",
          "value" : "user@yourSalesforceOrg.org"
      }
    ]
}
```

### GET getDataConnectorStatus

`GET /wave/dataConnectors/{connectorIdOrApiName}/status`

Operation ID: `getDataConnectorStatus`. Tags: Data Connector Resources.

Checks status of a connection

Tests the status of an external Analytics connector. This API doesn't work to test a local Salesforce connector.

_Available in: v45.0_

#### Parameters

*   `connectorIdOrApiName` (path, string, required)

#### Responses

*   **200** _Data Connector Status_ The status for an Analytics data connector.
    
    Media type: `application/json`. Schema: `DataConnectorStatus`.
    

### POST postDataConnectorIngest

`POST /wave/dataConnectors/{connectorId}/ingest`

Operation ID: `postDataConnectorIngest`. Tags: Data Connector Resources.

Ingest objects configured with this connection

Triggers the Analytics connector to run a data sync, equivalent to the “Run Now” UI feature.

_Available in: v43.0_

Send an empty JSON object (`{}`) in the request body. For an example, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Parameters

*   `connectorId` (path, string (Id), required)

#### Responses

*   **200** _Restore Dataset Version_ The message returned for an Analytics data connector ingest request or an Analytics dataset version update request.
    
    Media type: `application/json`. Schema: `RestoreDatasetVersion`.
    

### GET getSourceObjectCollection

`GET /wave/dataConnectors/{connectorId}/sourceObjects`

Operation ID: `getSourceObjectCollection`. Tags: Data Connector Resources.

A list of all the Source Objects that the named Data Connector knows about.

Returns a list of all the source objects that are present under the specified Analytics connection.

_Available in: v37.0_

#### Parameters

*   `connectorId` (path, string (Id), required)
*   `page` (query, string)
    
    A generated token that indicates the view of the objects to be returned.
    
    _Available in: v37.0_
    
*   `pageSize` (query, integer (int32))
    
    Number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v37.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v54.0_
    

#### Responses

*   **200** _Source Object Collection_ A collection of source objects for an Analytics data connector.
    
    Media type: `application/json`. Schema: `SourceObjectCollection`.
    

### GET getSourceObject

`GET /wave/dataConnectors/{connectorId}/sourceObjects/{sourceObjectName}`

Operation ID: `getSourceObject`. Tags: Data Connector Resources.

A Source Object represents a specific category or type of data that the Data Connector knows about. When a Source Object is replicated into Wave, it can be use to create Datasets.

Returns a source object resource for an Analytics connector. A source object represents a specific category or type of data that the Analytics connector knows about. When a source object is synced to Analytics, it can be used to create datasets.

_Available in: v37.0_

#### Parameters

*   `sourceObjectName` (path, string, required)
*   `connectorId` (path, string (Id), required)

#### Responses

*   **200** _Source Object_ A source object for an Analytics data connector.
    
    Media type: `application/json`. Schema: `SourceObject`.
    

### GET getSourceObjectData

`GET /wave/dataConnectors/{connectorId}/sourceObjects/{sourceObjectName}/dataPreview`

Operation ID: `getSourceObjectData`. Tags: Data Connector Resources.

A Source Object Data represents data that the Data Connector knows about. When a Source Object is replicated into Wave, it can be use to create Datasets.

Returns a preview of the source object data that the Analytics connector knows about. When a source object is synced to Analytics, it can be used to create datasets.

**Available components:** LWC — [lightning/analyticsWaveApi getDataConnectorSourceObjectDataPreviewWithFields()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-source-object-data-previewwithfields.html).

_Available in: v40.0_

#### Parameters

*   `sourceObjectName` (path, string, required)
*   `connectorId` (path, string (Id), required)

#### Responses

*   **200** _Source Object Data_ The data retrieved from a source object given a list of fields and advanced properties.
    
    Media type: `application/json`. Schema: `SourceObjectData`.
    
    _Example: dataPreview_ Source object data preview
    
    ```
    {
      "dataListJson": {
        "records": [
          {
            "Id": "xxxxxxxxx1",
            "Name": "Record Name One"
          },
          {
            "Id": "xxxxxxxxx2",
            "Name": "Record Name Two"
          }
        ]
      },
      "url": "/services/data/v48.0/wave/dataConnectors/0ItS7000000xxxxxx/sourceObjects/<sourceObjectName>/dataPreview"
    }
    ```
    

### POST postSourceObjectData

`POST /wave/dataConnectors/{connectorId}/sourceObjects/{sourceObjectName}/dataPreview`

Operation ID: `postSourceObjectData`. Tags: Data Connector Resources.

A Source Object Data represents data that the Data Connector knows about. When a Source Object is replicated into Wave, it can be use to create Datasets.

Returns a preview of the source object data that the Analytics connector knows about. When a source object is synced to Analytics, it can be used to create datasets.

**Available components:** LWC — [lightning/analyticsWaveApi getDataConnectorSourceObjectDataPreviewWithFields()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-source-object-data-previewwithfields.html).

_Available in: v40.0_

#### Parameters

*   `sourceObjectName` (path, string, required)
*   `connectorId` (path, string (Id), required)

#### Request body (required)

Source Object Data Input. At least one field value must be specified in the list.

Media type: `application/json`. Schema: `SourceObjectDataInput`.

_Example: example\_1_ Payload 1

Fields to return in the source object data preview.

```
{
  "sourceObjectFields": [
    "Id",
    "Name"
  ]
}
```

#### Responses

*   **200** _Source Object Data_ The data retrieved from a source object given a list of fields and advanced properties.
    
    Media type: `application/json`. Schema: `SourceObjectData`.
    
    _Example dataPreview: same as GET /wave/dataConnectors/{connectorId}/sourceObjects/{sourceObjectName}/dataPreview 200 response._ Source object data preview
    
    _Example: dataPreview_ Source object data preview
    

### GET getSourceFieldCollection

`GET /wave/dataConnectors/{connectorId}/sourceObjects/{sourceObjectName}/fields`

Operation ID: `getSourceFieldCollection`. Tags: Data Connector Resources.

A list of Source Fields of a particular Source Object.

Returns a list of source fields for a particular source object.

_Available in: v37.0_

#### Parameters

*   `sourceObjectName` (path, string, required)
*   `connectorId` (path, string (Id), required)

#### Responses

*   **200** _Source Field Collection_ A collection of fields for a source object.
    
    Media type: `application/json`. Schema: `SourceFieldCollection`.
    

### POST postSourceFieldCollection

`POST /wave/dataConnectors/{connectorId}/sourceObjects/{sourceObjectName}/fields`

Operation ID: `postSourceFieldCollection`. Tags: Data Connector Resources.

A list of Source Fields of a particular Source Object.

Returns a list of source fields for a particular source object.

_Available in: v67.0_

#### Parameters

*   `sourceObjectName` (path, string, required)
*   `connectorId` (path, string (Id), required)

#### Request body

Source Object Data Input

Media type: `application/json`. Schema: `SourceObjectDataInput`.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `SourceFieldCollection`.
    

### GET getDataflowJobCollection

`GET /wave/dataflowjobs`

Operation ID: `getDataflowJobCollection`. Tags: Dataflow Job Resources.

A list of dataflow jobs.

Returns a list of dataflow jobs for standard dataflows and recipes.

_Available in: v42.0_

**Note:** If neither `page` nor `pageSize` is provided, the response includes only jobs run in the past 7 days. To see older jobs, provide `page` or `pageSize`.

#### Parameters

*   `dataflowId` (query, string (Id))
    
    Filters the collection to only contain dataflow jobs tied to this specific dataflow. ID must start with ‘02K’
    
    _Available in: v42.0_
    
*   `jobTypes` (query, array of ConnectJobTypeEnum)
    
    Filters the collection to only contain dataflow jobs for specified job types.
    
    _Available in: v53.0_
    
*   `licenseType` (query, ConnectAnalyticsLicenseTypeEnum)
    
    Filters the collection by the Analytics license type. Valid values are:
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v53.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of dataflow jobs to be returned.
    
    _Available in: v51.0_
    
*   `page Size` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v51.0_
    
*   `pageSize` (query, integer)
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v51.0_
    
*   `startedAfter` (query, string)
    
    Filters the collection to only contain dataflow jobs started at or after the specified date-time (in Epoch seconds in UTC).
    
    _Available in: v53.0_
    
*   `startedBefore` (query, string)
    
    Filters the collection to only contain dataflow jobs started at or before the specified date-time (in Epoch seconds in UTC).
    
    _Available in: v53.0_
    
*   `status` (query, ConnectWaveDataflowJobStatusEnum)
    
    Filters the collection to only contain dataflow jobs with a specific runtime status.
    
    _Available in: v51.0_
    

#### Responses

*   **200** _Dataflow Job Collection_ A collection of Analytics dataflow jobs.
    
    Media type: `application/json`. Schema: `DataflowJobCollection`.
    

### POST postDataflowJobCollection

`POST /wave/dataflowjobs`

Operation ID: `postDataflowJobCollection`. Tags: Dataflow Job Resources.

A list of dataflow jobs.

Starts a new dataflow job for a standard dataflow or recipe.

_Available in: v42.0_

For examples of starting and stopping jobs, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Request body

An Analytics dataflow job.

Media type: `application/json`. Schema: `DataflowJobInput`.

_Example: example\_1_ Payload 1

Use the POST API request to start a Dataflow. To stop a Dataflow, use the PATCH request on `/wave/dataflowjobs/<dataflowjobId>`. Dataflow Job Input The following JSON shows how to start a dataflowJob.

```
{
  "dataflowId": "02KS700000004G3eMAE",
  "command": "start"
}
```

#### Responses

*   **200** _Dataflow Job_ An Analytics dataflow job.
    
    Media type: `application/json`. Schema: `DataflowJob`.
    

### GET getDataflowJob

`GET /wave/dataflowjobs/{dataflowjobId}`

Operation ID: `getDataflowJob`. Tags: Dataflow Job Resources.

A dataflow job.

Returns a dataflow job for a standard dataflow or recipe.

_Available in: v42.0_

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.

#### Responses

*   **200** _Dataflow Job_ An Analytics dataflow job.
    
    Media type: `application/json`. Schema: `DataflowJob`.
    

### PATCH patchDataflowJob

`PATCH /wave/dataflowjobs/{dataflowjobId}`

Operation ID: `patchDataflowJob`. Tags: Dataflow Job Resources.

A dataflow job.

Updates a dataflow job for a standard dataflow or recipe. Use this operation to stop a running job.

_Available in: v42.0_

To start a new job, use [Start a Dataflow Job](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dataflow-Job-Resources/operation/postDataflowJobCollection). For examples, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.

#### Request body

Dataflow Job Input Use the PATCH API request to stop a Dataflow. To start a Dataflow, use the POST request on `/wave/dataflowjobs`.

Media type: `application/json`. Schema: `DataflowJobInput`.

_Example: example\_1_ Payload 1

Request body for PATCH Dataflow Job Input Use the PATCH API request to stop a Dataflow. To start a Dataflow, use the POST request on `/wave/dataflowjobs`. The following JSON shows how to stop a dataflowJob. If the dataflowJob ID is `{03CS70000004LcDMAU}`, the resource endpoint is `{/services/data/v68.0/wave/dataflowJobs/03CS70000004LcDMAU}`.

```
{
  "command": "stop"
}
```

#### Responses

*   **200** _Dataflow Job_ An Analytics dataflow job.
    
    Media type: `application/json`. Schema: `DataflowJob`.
    

### GET getDataflowJobNodeCollection

`GET /wave/dataflowjobs/{dataflowjobId}/nodes`

Operation ID: `getDataflowJobNodeCollection`. Tags: Dataflow Job Resources.

A collection of dataflow job nodes.

Returns a collection of dataflow job nodes for a standard dataflow or a recipe. This request only works for dataflow jobs with IDs starting with `030`, `03C`, or `0eP`. If the dataflow job ID starts with `030`, the result is an empty collection.

_Available in: v50.0_

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.

#### Responses

*   **200** _Dataflow Job Node Collection_ The collection of nodes for an Analytics dataflow job.
    
    Media type: `application/json`. Schema: `DataflowJobNodeCollection`.
    

### GET getDataflowJobNode

`GET /wave/dataflowjobs/{dataflowjobId}/nodes/{nodeId}`

Operation ID: `getDataflowJobNode`. Tags: Dataflow Job Resources.

A dataflow job node.

Returns a dataflow job node for a standard dataflow or a recipe. This request only works for dataflow jobs with IDs starting with `030`, `03C`, or `0eP`. The node ID must start with `03L`.

_Available in: v50.0_

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.
*   `nodeId` (path, string (Id), required)  
    Pattern: ^(03L)\\w\*.

#### Responses

*   **200** _Dataflow Job Node_ A node in a dataflow job.
    
    Media type: `application/json`. Schema: `DataflowJobNode`.
    

### GET getDataflowJobNodeStageCollection

`GET /wave/dataflowjobs/{dataflowjobId}/nodes/{nodeId}/stages`

Operation ID: `getDataflowJobNodeStageCollection`. Tags: Dataflow Job Resources.

A collection of dataflow job node stages (specifically Spark execution stages).

Returns a collection of dataflow job node stages for a standard dataflow or a recipe. This request only works for dataflow jobs with IDs starting with `030`, `03C`, or `0eP`. If the dataflow job ID starts with `030`, the result is an empty collection.

_Available in: v66.0_

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.
*   `nodeId` (path, string (Id), required)  
    Pattern: ^(03L)\\w\*.
*   `includeMetrics` (query, string (Id))
    
    Indicates whether to include stage metrics in the response ( `true` ) or not ( `false` )
    
    _Available in: v66.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page.
    
    _Available in: v66.0_
    
*   `pageToken` (query, string) Encoded cursor for pagination. Returned in nextPageUrl from previous page. When provided, retrieves next page of results. Only used in list mode.
*   `stageIds` (query, array of string)
    
    Filters the collection using a list of stage Ids to return.
    
    _Available in: v66.0_
    
*   `status` (query, ConnectWaveDataflowJobNodeStageStatusEnum)
    
    Filters the collection by the stage status.
    
    _Available in: v66.0_
    

#### Responses

*   **200** _Dataflow Job Node Stage Collection_ The collection of stages for an Analytics dataflow job node.
    
    Media type: `application/json`. Schema: `DataflowJobNodeStageCollection`.
    

### GET getDataflowJobNodeStage

`GET /wave/dataflowjobs/{dataflowjobId}/nodes/{nodeId}/stages/{stageId}`

Operation ID: `getDataflowJobNodeStage`. Tags: Dataflow Job Resources.

A dataflow job node stage (Spark execution stage).

Returns a stage for a dataflow job node. This request only works for dataflow jobs with IDs starting with `030`, `03C`, or `0eP`. The node ID must start with `03L`.

_Available in: v66.0_

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.
*   `nodeId` (path, string (Id), required)  
    Pattern: ^(03L)\\w\*.
*   `stageId` (path, string, required)

#### Responses

*   **200** _Dataflow Job Node Stage_ A stage in a dataflow job node.
    
    Media type: `application/json`. Schema: `DataflowJobNodeStage`.
    

### GET getDataflowJobNodeStageParents

`GET /wave/dataflowjobs/{dataflowjobId}/nodes/{nodeId}/stages/{stageId}/parents`

Operation ID: `getDataflowJobNodeStageParents`. Tags: Dataflow Job Resources.

Parent stage information for a dataflow Job node stage.

Returns a collection of parents for a dataflow job node stage. This request only works for dataflow jobs with IDs starting with `030`, `03C`, or `0eP`. The node ID must start with `03L`.

_Available in: v66.0_

#### Parameters

*   `dataflowjobId` (path, string (Id), required)  
    Pattern: ^(030|03C|0eP)\\w\*.
*   `nodeId` (path, string (Id), required)  
    Pattern: ^(03L)\\w\*.
*   `stageId` (path, string, required)

#### Responses

*   **200** _Dataflow Job Node Stage Parents_ The parent information for a dataflow job node stage.
    
    Media type: `application/json`. Schema: `DataflowJobNodeStageParents`.
    

### GET getDataflowCollection

`GET /wave/dataflows`

Operation ID: `getDataflowCollection`. Tags: Dataflow Resources.

A collection of dataflows.

Returns a collection of dataflows.

_Available in: v37.0_

The following GET request shows how to use the `q` parameter as a search query:

```http
GET /wave/dataflows?q=MyDataflow
```

#### Parameters

*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Dataflow Collection_ A collection of Analytics dataflows.
    
    Media type: `application/json`. Schema: `DataflowCollection`.
    

### GET getDataflow

`GET /wave/dataflows/{dataflowId}`

Operation ID: `getDataflow`. Tags: Dataflow Resources.

A Wave Dataflow

Returns a dataflow.

_Available in: v37.0_

#### Parameters

*   `dataflowId` (path, string (Id), required)  
    Pattern: ^(02K)\\w\*.
*   `historyId` (query, string)
    
    Use the history ID to request a specific dataflow version.
    
    _Available in: v42.0_
    

#### Responses

*   **200** _Dataflow_ An Analytics dataflow.
    
    Media type: `application/json`. Schema: `Dataflow`.
    

### PUT putDataflow

`PUT /wave/dataflows/{dataflowId}`

Operation ID: `putDataflow`. Tags: Dataflow Resources.

A Wave Dataflow

Reverts a dataflow to a previous version.

_Available in: v37.0_

#### Parameters

*   `dataflowId` (path, string (Id), required)  
    Pattern: ^(02K)\\w\*.

#### Request body

The Analytics asset history to use for a revert request.

Media type: `application/json`. Schema: `AssetRevertHistoryInput`.

_Example: example\_1_ Payload 1

Use the PUT API request to revert to a previous historical version. Asset Revert History Input The following JSON shows the revert request for a dataflow version.

```
{
  "historyId": "0RmS7000000xxxxxxx"
}
```

#### Responses

*   **200** _Dataflow_ An Analytics dataflow.
    
    Media type: `application/json`. Schema: `Dataflow`.
    

### PATCH patchDataflow

`PATCH /wave/dataflows/{dataflowId}`

Operation ID: `patchDataflow`. Tags: Dataflow Resources.

A Wave Dataflow

Updates a dataflow.

_Available in: v37.0_

#### Parameters

*   `dataflowId` (path, string (Id), required)  
    Pattern: ^(02K)\\w\*.

#### Request body

An Analytics dataflow.

Media type: `application/json`. Schema: `DataflowInput`.

#### Responses

*   **200** _Dataflow_ An Analytics dataflow.
    
    Media type: `application/json`. Schema: `Dataflow`.
    

### GET getDatasetCollection

`GET /wave/datasets`

Operation ID: `getDatasetCollection`. Tags: Dataset Resources.

A collection of Wave datasets.

Returns a collection of Analytics datasets.

_Available in: v36.0_

You can filter the results to include only datasets that have a current dataset version by using the `hasCurrentOnly` parameter. You can also request supplemental information about those datasets by using the `filterGroup` parameter. For example, the following GET request sets these parameters:

```http
GET /wave/datasets?hasCurrentOnly=true&filterGroup=Supplemental
```

This request filters the list of datasets and adds the following supplemental fields to the output representation:

*   `currentVersionCreatedBy`
*   `currentVersionCreatedDate`
*   `currentVersionLastModifiedBy`
*   `currentVersionLastModifiedDate`

For more information about the `filterGroup` parameter, see [Specifying Response Sizes](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_returns_filters) in the Connect REST API Developer Guide.

#### Parameters

*   `createdAfter` (query, string)
    
    Filters the results to include only the contents created after a specific timestamp.
    
    _Available in: v56.0_
    
*   `createdBefore` (query, string)
    
    Filters the results to include only the contents created before a specific timestamp.
    
    _Available in: v56.0_
    
*   `datasetTypes` (query, ConnectWaveDatasetTypeEnum)
    
    The type of the dataset.
    
    _Available in: v50.0_
    
*   `folderId` (query, string (Id))
    
    Filters the results to include only the contents of a specific folder. The id can be the requesting user’s ID for items in the user’s private folder.
    
    _Available in: v36.0_
    
*   `hasCurrentOnly` (query, boolean)
    
    Indicates whether to filter the list of datasets to include only those datasets that have a current version ( `true` ) or not ( `false` ). The default is `false` .
    
    _Available in: v52.0_
    
*   `ids` (query, array of string (Id))
    
    Filter the list of datasets to include only datasets with the specified ids.
    
    _Available in: v53.0_
    
*   `includeCurrentVersion` (query, boolean)
    
    Indicates whether to include the current dataset version metadata in the collection ( `true` ) or not ( `false` ). The default is `false` .
    
    _Available in: v52.0_
    
*   `lastQueriedAfter` (query, string)
    
    Filters the results to include only the contents last queried after a specific timestamp.
    
    _Available in: v56.0_
    
*   `lastQueriedBefore` (query, string)
    
    Filters the results to include only the contents last queried before a specific timestamp.
    
    _Available in: v56.0_
    
*   `licenseType` (query, ConnectAnalyticsLicenseTypeEnum)
    
    Filters the collection by the Analytics license type. Valid values are:
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v52.0_
    
*   `order` (query, ConnectWaveSortOrderEnum)
    
    Ordering applied to the results.
    
    _Available in: v42.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of datasets to be returned.
    
    _Available in: v36.0_
    
*   `pageSize` (query, integer (int32))
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v36.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v36.0_
    
*   `scope` (query, ConnectWaveScopeTypeEnum)
    
    The type of scope to be applied to the returned collection. Valid values are:
    
    *   `Browse`
    *   `CreatedByMe`
    *   `InsightsApplicationsIsCansEdit`
    *   `Mru` (Most Recently Used)
    *   `SharedWithMe`
    
    _Available in: v38.0_
    
*   `sort` (query, ConnectWaveDatasetSortOrderTypeEnum)
    
    The type of sort order to be applied to the returned dataset collection. Valid values are:
    
    *   `ConnectionName` (only valid if the dataset is a Live Dataset)
    *   `CreatedBy`
    *   `CreatedDate`
    *   `LastArchivedBy`
    *   `LastArchivedDate`
    *   `LastModified`
    *   `LastQueried`
    *   `LastRefreshed`
    *   `Mru` (Most Recently Used, last viewed date)
    *   `Name`
    *   `TotalRows`
    
    _Available in: v38.0_
    
*   `supportsNewDates` (query, boolean)
    
    Indicates whether to filter the list of datasets to include only those datasets that support new dates ( `true` ) or not ( `false` ). The default is `false` .
    
    _Available in: v52.0_
    
*   `typeOfDataflow` (query, string)
    
    Filters the list of datasets to include only those datasets that have the specified type of dataflow.
    
    _Available in: v61.0_
    

#### Responses

*   **200** _Dataset Collection_ A collection of datasets.
    
    Media type: `application/json`. Schema: `DatasetCollection`.
    

### POST postDatasetCollection

`POST /wave/datasets`

Operation ID: `postDatasetCollection`. Tags: Dataset Resources.

A collection of Wave datasets.

Creates a dataset.

_Available in: v50.0_

#### Request body

Dataset Input

Media type: `application/json`. Schema: `DatasetInput`.

#### Responses

*   **200** _Dataset_ An Analytics dataset.
    
    Media type: `application/json`. Schema: `Dataset`.
    

### GET getDataset

`GET /wave/datasets/{datasetIdOrApiName}`

Operation ID: `getDataset`. Tags: Dataset Resources.

A Wave dataset.

Returns a dataset with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)

#### Responses

*   **200** _Dataset_ An Analytics dataset.
    
    Media type: `application/json`. Schema: `Dataset`.
    

### DELETE deleteDataset

`DELETE /wave/datasets/{datasetIdOrApiName}`

Operation ID: `deleteDataset`. Tags: Dataset Resources.

A Wave dataset.

Deletes a dataset with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)

#### Responses

*   **200** Success

### PATCH patchDataset

`PATCH /wave/datasets/{datasetIdOrApiName}`

Operation ID: `patchDataset`. Tags: Dataset Resources.

A Wave dataset.

Updates a dataset with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)

#### Request body

Dataset Input

Media type: `application/json`. Schema: `DatasetInput`.

_Example: example\_1_ Payload 1

Request body for PATCH Dataset Input The following JSON shows how to edit an existing dataset description.

```
{
  "description": "This is my dataset",
  "label": "Test Dataset"
}
```

#### Responses

*   **200** _Dataset_ An Analytics dataset.
    
    Media type: `application/json`. Schema: `Dataset`.
    

### GET getDatasetVersionCollection

`GET /wave/datasets/{datasetIdOrApiName}/versions`

Operation ID: `getDatasetVersionCollection`. Tags: Dataset Resources.

A collection of dataset versions for a particular dataset.

Returns a list of dataset versions for a particular dataset.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `createdAfter` (query, string)
    
    Filters the results to include only dataset versions created after a specific timestamp.
    
    _Available in: v62.0_
    
*   `createdBefore` (query, string)
    
    Filters the results to include only dataset versions created before a specific timestamp.
    
    _Available in: v62.0_
    
*   `includeArchived` (query, boolean)
    
    Filters the results to include archived dataset versions ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    

#### Responses

*   **200** _Dataset Version Collection_ A collection of versions for an Analytics dataset.
    
    Media type: `application/json`. Schema: `DatasetVersionCollection`.
    

### POST postDatasetVersionCollection

`POST /wave/datasets/{datasetIdOrApiName}/versions`

Operation ID: `postDatasetVersionCollection`. Tags: Dataset Resources.

A collection of dataset versions for a particular dataset.

Creates a dataset version.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)

#### Request body

Restore Dataset Version Input

Media type: `application/json`. Schema: `RestoreDatasetVersionInput`.

#### Responses

*   **200** _Restore Dataset Version_ The message returned for an Analytics data connector ingest request or an Analytics dataset version update request.
    
    Media type: `application/json`. Schema: `RestoreDatasetVersion`.
    

### GET getDatasetVersion

`GET /wave/datasets/{datasetIdOrApiName}/versions/{versionID}`

Operation ID: `getDatasetVersion`. Tags: Dataset Resources.

A Wave dataset version.

Returns an Analytics dataset version.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `versionID` (path, string (Id), required)

#### Responses

*   **200** _Dataset Version_ A specific version of an Analytics dataset.
    
    Media type: `application/json`. Schema: `DatasetVersion`.
    

### PATCH patchDatasetVersion

`PATCH /wave/datasets/{datasetIdOrApiName}/versions/{versionID}`

Operation ID: `patchDatasetVersion`. Tags: Dataset Resources.

A Wave dataset version.

Updates the predicate for a dataset version.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `versionID` (path, string (Id), required)

#### Request body

Dataset Version Input

Media type: `application/json`. Schema: `DatasetVersionInput`.

_Example: example\_1_ Payload 1

Request body for PATCH Dataset Version Input The following JSON shows how to edit an existing dataset version predicate.

```
{
  "predicate": "<predicate value>"
}
```

#### Responses

*   **200** _Dataset Version_ A specific version of an Analytics dataset.
    
    Media type: `application/json`. Schema: `DatasetVersion`.
    

### GET getXmdMetadataCollection

`GET /wave/datasets/{datasetIdOrApiName}/versions/{versionID}/xmds`

Operation ID: `getXmdMetadataCollection`. Tags: Xmd Resources.

Xmds collection which is part of a Version of a Dataset.

Returns a list of extended metadata (XMD) resources for a dataset version, including `main`, `system`, and `user` types. For asset metadata, see [Asset XMD](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Xmd-Resources/operation/getXmdAssetOnly).

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `versionID` (path, string (Id), required)

#### Responses

*   **200** _Xmd Metadata Collection_ A collection of Analytics Xmd metadata.
    
    Media type: `application/json`. Schema: `XmdMetadataCollection`.
    
    _Example: xmdMetadataCollection_ Extended metadata for a dataset version
    
    ```
    {
      "url": "/services/data/v68.0/wave/datasets/0Fb4000000000FtCAI/versions/0Fc4000000001VOCAY/xmds",
      "xmds": [
        {
          "type": "main",
          "url": "/services/data/v68.0/wave/datasets/0Fb4000000000FtCAI/versions/0Fc4000000001VOCAY/xmds/main"
        },
        {
          "type": "user",
          "url": "/services/data/v68.0/wave/datasets/0Fb4000000000FtCAI/versions/0Fc4000000001VOCAY/xmds/user"
        },
        {
          "type": "system",
          "url": "/services/data/v68.0/wave/datasets/0Fb4000000000FtCAI/versions/0Fc4000000001VOCAY/xmds/system"
        }
      ]
    }
    ```
    

### GET getDatasetVersionFile

`GET /wave/datasets/{datasetIdOrApiName}/versions/{versionId}/files/{fileId}`

Operation ID: `getDatasetVersionFile`. Tags: Dataset Resources.

A file which is part of a version of a dataset.

Returns the binary content of the specified dataset version file.

_Available in: v36.0_

**Note:** This resource is accessible only by the Integration User.

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `fileId` (path, string (Id), required) ID of a file.  
    Pattern: ^(0Fd)\\w\*.
*   `versionId` (path, string (Id), required) ID of the version.  
    Pattern: ^(0Fc)\\w\*.

#### Responses

*   **200** Returns the binary content of the dataset file.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    Returns the binary content of the dataset file.
    
    Type: `string (binary)`.
    

### GET getXmd

`GET /wave/datasets/{datasetIdOrApiName}/versions/{versionId}/xmds/{xmdType}`

Operation ID: `getXmd`. Tags: Xmd Resources.

Extended metadata for a dataset version.

Returns the extended metadata (Xmd) of the given type for a version of a dataset.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `versionId` (path, string (Id), required) ID of the version.  
    Pattern: ^(0Fc)\\w\*.
*   `xmdType` (path, ConnectWaveXmdTypeEnum, required)

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `Xmd`.
    

### PUT updateXmd

`PUT /wave/datasets/{datasetIdOrApiName}/versions/{versionId}/xmds/{xmdType}`

Operation ID: `updateXmd`. Tags: Xmd Resources.

Extended metadata for a dataset version.

Updates the user Xmd file for a version of a dataset. The PUT request can't update System or Main Xmd types.

_Available in: v36.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `versionId` (path, string (Id), required) ID of the version.  
    Pattern: ^(0Fc)\\w\*.
*   `xmdType` (path, ConnectWaveXmdTypeEnum, required)

#### Request body

Media type: `application/json`. Schema: `XmdInput`.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `Xmd`.
    

### GET getDependency

`GET /wave/dependencies/{assetId}`

Operation ID: `getDependency`. Tags: Dependencies Resource.

An asset's dependencies.

Returns the dependencies for an asset.

The dependencies resource returns only assets on which you have view access.

_Available in: v36.0_

#### Parameters

*   `assetId` (path, string (Id), required) ID of the asset.

#### Responses

*   **200** _Dependency_ An Analytics asset dependency.
    
    Media type: `application/json`. Schema: `Dependency`.
    

### GET getFolderCollection

`GET /wave/folders`

Operation ID: `getFolderCollection`. Tags: Folder Resources.

Resource for management of Wave folders or applications.

Returns a collection of Analytics apps or folders. An Analytics app is a folder for datasets, lenses, and dashboards.

_Available in: v36.0_

#### Parameters

*   `isPinned` (query, boolean)
    
    Indicates whether to filter the collection of folders to return only pinned folders ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `mobileOnlyFeaturedAssets` (query, boolean)
*   `page` (query, string)
    
    A generated token that indicates the view of folders to be returned.
    
    _Available in: v36.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v36.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v36.0_
    
*   `scope` (query, ConnectWaveScopeTypeEnum)
    
    The type of scope to be applied to the returned collection. Valid values are:
    
    *   `Browse`
    *   `CreatedByMe`
    *   `InsightsApplicationsIsCansEdit`
    *   `Mru` (Most Recently Used)
    *   `SharedWithMe`
    
    _Available in: v38.0_
    
*   `sort` (query, ConnectWaveSortOrderTypeEnum)
    
    The type of sort order to be applied to the returned collection. Valid values are:
    
    *   `App`
    *   `CreatedBy`
    *   `CreatedById`
    *   `CreatedDate`
    *   `FolderName`
    *   `LastModified`
    *   `LastModifiedBy`
    *   `LastModifiedById`
    *   `LastModifiedDate`
    *   `Location`
    *   `Mru` (Most Recently Used, last viewed date)
    *   `Name`
    *   `Outcome`
    *   `Owner`
    *   `RefreshDate` (for assets like datasets)
    *   `RunDate` (for assets like reports)
    *   `Status`
    *   `Title`
    *   `Type`
    
    _Available in: v38.0_
    
*   `templateFilters` (query, string)
    
    The filter templates to apply to the returned collection. Valid values are:
    
    *   `AppsConstructedByTemplate`
    *   `AppsWithInstallHistory`
    
    _Available in: v57.0_
    
*   `templateSourceId` (query, string)
    
    Filters the results to include only a collection of folders created from a specific template source
    
    _Available in: v36.0_
    
*   ﻿`mobileOnlyFeaturedAssets` (query, boolean)
    
    Indicates whether to filter the collection of folders to show only dashboards that are enabled for the Analytics mobile app ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    

#### Responses

*   **200** _Wave Folder Collection_ A collection of Analytics folders.
    
    Media type: `application/json`. Schema: `WaveFolderCollection`.
    

### POST postFolderCollection

`POST /wave/folders`

Operation ID: `postFolderCollection`. Tags: Folder Resources.

Resource for management of Wave folders or applications.

Creates an Analytics app, which is a folder for datasets, lenses, and dashboards.

_Available in: v36.0_

#### Request body

This is a Wave Folder Input or a Wave Folder Template Input, both of which implement the Base Wave Folder Input.

Media type: `application/json`. Schema: `BaseWaveFolderInput`.

#### Responses

*   **200** _Wave Folder_ An Analytics folder.
    
    Media type: `application/json`. Schema: `WaveFolder`.
    

### GET getFolder

`GET /wave/folders/{folderID}`

Operation ID: `getFolder`. Tags: Folder Resources.

A Wave application folder.

Returns an Analytics app or folder with the specified ID.

_Available in: v36.0_

To get the application log for the folder, use the `filterGroup` request parameter with the `Supplemental` value:

```http
GET /wave/folders/{folderID}?filterGroup=Supplemental
```

#### Parameters

*   `disableMru` (query, boolean)
    
    Indicates whether to update the MRU should be updated ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
*   `folderID` (path, string (Id), required)
*   `mobileOnlyFeaturedAssets` (query, boolean)
*   ﻿`mobileOnlyFeaturedAssets` (query, boolean)
    
    Indicates whether to filter the collection of folders to show only dashboards that are enabled for the Analytics mobile app ( `true` ) or not ( `false` ) .
    
    _Available in: v43.0_
    

#### Responses

*   **200** _Wave Folder_ An Analytics folder.
    
    Media type: `application/json`. Schema: `WaveFolder`.
    

### PUT putFolder

`PUT /wave/folders/{folderID}`

Operation ID: `putFolder`. Tags: Folder Resources.

A Wave application folder.

Replaces an Analytics app or folder with the specified ID.

_Available in: v36.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Request body

This can be a Wave Folder Input or a Wave Folder Template Input, both of which implement the Base Wave Folder Input.

Media type: `application/json`. Schema: `BaseWaveFolderInput`.

#### Responses

*   **200** _Wave Folder_ An Analytics folder.
    
    Media type: `application/json`. Schema: `WaveFolder`.
    

### DELETE deleteFolder

`DELETE /wave/folders/{folderID}`

Operation ID: `deleteFolder`. Tags: Folder Resources.

A Wave application folder.

Deletes an Analytics app or folder with the specified ID.

_Available in: v36.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Responses

*   **200** Success

### PATCH patchFolder

`PATCH /wave/folders/{folderID}`

Operation ID: `patchFolder`. Tags: Folder Resources.

A Wave application folder.

Updates an Analytics app or folder with the specified ID.

_Available in: v36.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Request body

This can be a Wave Folder Input or a Wave Folder Template Input, both of which implement the Base Wave Folder Input.

Media type: `application/json`. Schema: `BaseWaveFolderInput`.

#### Responses

*   **200** _Wave Folder_ An Analytics folder.
    
    Media type: `application/json`. Schema: `WaveFolder`.
    

### GET getFolderSchedule

`GET /wave/folders/{folderID}/schedule`

Operation ID: `getFolderSchedule`. Tags: Folder Resources.

A Wave application folder schedule for data refresh.

Returns the schedule for an Analytics app or folder with the specified ID.

_Available in: v57.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Responses

*   **200** _Wave Folder Schedule_ An Analytics folder schedule.
    
    Media type: `application/json`. Schema: `WaveFolderSchedule`.
    

### DELETE deleteFolderSchedule

`DELETE /wave/folders/{folderID}/schedule`

Operation ID: `deleteFolderSchedule`. Tags: Folder Resources.

A Wave application folder schedule for data refresh.

Deletes the schedule for an Analytics app or folder with the specified ID.

_Available in: v57.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Responses

*   **200** Success

### PATCH patchFolderSchedule

`PATCH /wave/folders/{folderID}/schedule`

Operation ID: `patchFolderSchedule`. Tags: Folder Resources.

A Wave application folder schedule for data refresh.

Updates the schedule for an Analytics app or folder with the specified ID.

_Available in: v57.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Request body

An Analytics folder schedule.

Media type: `application/json`. Schema: `WaveFolderScheduleInput`.

#### Responses

*   **200** _Wave Folder Schedule_ An Analytics folder schedule.
    
    Media type: `application/json`. Schema: `WaveFolderSchedule`.
    

### GET getAnalyticsAppSettingCollection

`GET /wave/folders/{folderID}/settings`

Operation ID: `getAnalyticsAppSettingCollection`. Tags: Folder Resources.

Resource for management of settings for an Analytics Application.

Returns the settings for an Analytics app or folder with the specified ID.

_Available in: v57.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Responses

*   **200** _Analytics App Setting Collection_ The collection of Analytics app settings.
    
    Media type: `application/json`. Schema: `AnalyticsAppSettingCollection`.
    

### PUT putAnalyticsAppSettingCollection

`PUT /wave/folders/{folderID}/settings`

Operation ID: `putAnalyticsAppSettingCollection`. Tags: Folder Resources.

Resource for management of settings for an Analytics Application.

Updates the settings for an Analytics app or folder with the specified ID.

_Available in: v57.0_

#### Parameters

*   `folderID` (path, string (Id), required)

#### Request body

The collection of Analytics app settings.

Media type: `application/json`. Schema: `AnalyticsAppSettingCollectionInput`.

#### Responses

*   **200** _Analytics App Setting Collection_ The collection of Analytics app settings.
    
    Media type: `application/json`. Schema: `AnalyticsAppSettingCollection`.
    

### GET getLensCollection

`GET /wave/lenses`

Operation ID: `getLensCollection`. Tags: Lens Resources.

A collection of Wave lenses.

Returns a list of Analytics lenses.

_Available in: v36.0_

#### Parameters

*   `folderId` (query, string (Id))
    
    Filters the results to include only the contents of a specific folder. The id can be the requesting user’s ID for items in the user’s private folder.
    
    _Available in: v36.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of the lenses to be returned.
    
    _Available in: v36.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v36.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v36.0_
    
*   `scope` (query, ConnectWaveScopeTypeEnum)
    
    The type of scope to be applied to the returned collection. Valid values are:
    
    *   `CreatedByMe`
    *   `Mru` (Most Recently Used)
    *   `SharedWithMe`
    
    _Available in: v38.0_
    
*   `sort` (query, ConnectWaveSortOrderTypeEnum)
    
    The type of sort order to be applied to the returned collection. Valid values are:
    
    *   `App`
    *   `CreatedBy`
    *   `CreatedDate`
    *   `LastModified`
    *   `LastModifiedBy`
    *   `Mru` (Most Recently Used, last viewed date)
    *   `Name`
    *   `Type`
    
    _Available in: v38.0_
    

#### Responses

*   **200** _Lens Collection_ A collection of Analytics lenses.
    
    Media type: `application/json`. Schema: `LensCollection`.
    

### POST postLensCollection

`POST /wave/lenses`

Operation ID: `postLensCollection`. Tags: Lens Resources.

A collection of Wave lenses.

Creates a lens.

_Available in: v36.0_

#### Request body

Media type: `application/json`. Schema: `BaseLensInput`.

#### Responses

*   **200** _Lens_ Am Analytics lenses.
    
    Media type: `application/json`. Schema: `Lens`.
    

### GET getLens

`GET /wave/lenses/{lensIdOrApiName}`

Operation ID: `getLens`. Tags: Lens Resources.

A Wave lens.

Returns the lens with the specified ID or API name.

_Available in: v36.0_

**Note:** If the specified lens is archived (moved to the Recycle Bin), a GET request returns a 404 Not Found error.

#### Parameters

*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to return or update.
    
    _Available in: v36.0_
    

#### Responses

*   **200** _Lens_ Am Analytics lenses.
    
    Media type: `application/json`. Schema: `Lens`.
    

### DELETE deleteLens

`DELETE /wave/lenses/{lensIdOrApiName}`

Operation ID: `deleteLens`. Tags: Lens Resources.

A Wave lens.

Deletes the lens with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to return or update.
    
    _Available in: v36.0_
    

#### Responses

*   **200** Success

### PATCH patchLens

`PATCH /wave/lenses/{lensIdOrApiName}`

Operation ID: `patchLens`. Tags: Lens Resources.

A Wave lens.

Updates the lens with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to return or update.
    
    _Available in: v36.0_
    

#### Request body

Lens Input

Media type: `application/json`. Schema: `LensInput`.

#### Responses

*   **200** _Lens_ Am Analytics lenses.
    
    Media type: `application/json`. Schema: `Lens`.
    

### GET getLensBundle

`GET /wave/lenses/{lensIdOrApiName}/bundle`

Operation ID: `getLensBundle`. Tags: Lens Resources.

Bundled wave lens.

Returns the lens bundle with the specified ID or API name.

_Available in: v43.0_

Returns the same response body as the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation. See that operation for the full response schema.

#### Parameters

*   `lensIdOrApiName` (path, string, required)
*   `historyId` (query, string (Id))
    
    Get a bundled lens resource representation for a specific lens history.
    
    _Available in: v43.0_
    
*   `isUpdateMru` (query, boolean)
    
    Indicates whether to retrieve the bundle if the MRU is updated ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    

#### Responses

*   **200** _Wave Asset Bundle_ The Analytics asset bundled with the associated metadata.
    
    Media type: `application/json`. Schema: `object`.
    
    Returns the same response body as the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation. See that operation for the full response schema.
    

### PUT putLensBundle

`PUT /wave/lenses/{lensIdOrApiName}/bundle`

Operation ID: `putLensBundle`. Tags: Lens Resources.

Bundled wave lens.

Updates the lens bundle with the specified ID or API name.

_Available in: v43.0_

Returns the same response body as the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation. See that operation for the full response schema.

#### Parameters

*   `lensIdOrApiName` (path, string, required)

#### Request body (required)

The Analytics asset history to use for a revert request.

_Available in: v45.0_

Media type: `application/json`. Schema: `object`.

*   `history` (_object_, required)
    
    AssetRevertHistoryInput
    
    Revert a lens to a previous historical record.
    
    Includes all fields of `AssetRevertHistoryInput`.
    

#### Responses

*   **200** _Wave Asset Bundle_ The Analytics asset bundled with the associated metadata.
    
    Media type: `application/json`. Schema: `object`.
    
    Returns the same response body as the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation. See that operation for the full response schema.
    

### GET getLensFileMetadataCollection

`GET /wave/lenses/{lensIdOrApiName}/files`

Operation ID: `getLensFileMetadataCollection`. Tags: Lens Resources.

Resource for management of Wave lens file metadata.

Returns the lens file metadata with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to request the files for.
    
    _Available in: v36.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of the lenses to be returned.
    
    _Available in: v36.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1,
    
    maximum is 200, and default is 25.
    
    _Available in: v36.0_
    

#### Responses

*   **200** _Wave File Metadata Collection_ A collection of the metadata for Analytics files.
    
    Media type: `application/json`. Schema: `WaveFileMetadataCollection`.
    

### POST postLensFileMetadataCollection

`POST /wave/lenses/{lensIdOrApiName}/files`

Operation ID: `postLensFileMetadataCollection`. Tags: Lens Resources.

Resource for management of Wave lens file metadata.

Creates the lens file metadata with the specified ID or API name.

_Available in: v36.0_

#### Parameters

*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to request the files for.
    
    _Available in: v36.0_
    

#### Request body

The binary upload to create the preview file.

Media type: `application/octet-stream`. Schema: `string (binary)`.

Type: `string (binary)`.

#### Responses

*   **200** _Wave File Metadata_ The metadata for an Analytics file.
    
    Media type: `application/json`. Schema: `WaveFileMetadata`.
    

### GET getLensFile

`GET /wave/lenses/{lensIdOrApiName}/files/{fileId}`

Operation ID: `getLensFile`. Tags: Lens Resources.

A file which is part of a lens.

Returns the contents of the specified Analytics lens file as a binary stream.

_Available in: v36.0_

#### Parameters

*   `fileId` (path, string (Id), required)
    
    The 18 character file ID to return.
    
    _Available in: v36.0_
    
      
    Pattern: ^(0FJ)\\w\*.
*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to request the files for.
    
    _Available in: v36.0_
    

#### Responses

*   **200** Returns the binary stream of the contents of the specified file.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    Returns the binary stream of the contents of the specified file.
    
    Type: `string (binary)`.
    

### PUT putLensFile

`PUT /wave/lenses/{lensIdOrApiName}/files/{fileId}`

Operation ID: `putLensFile`. Tags: Lens Resources.

A file which is part of a lens.

Updates a file that is part of an Analytics lens.

_Available in: v36.0_

#### Parameters

*   `fileId` (path, string (Id), required)
    
    The 18 character file ID to return.
    
    _Available in: v36.0_
    
      
    Pattern: ^(0FJ)\\w\*.
*   `lensIdOrApiName` (path, string, required)
    
    The lens ID or API name to request the files for.
    
    _Available in: v36.0_
    

#### Request body

The binary upload to update the preview file with.

Media type: `application/octet-stream`. Schema: `string (binary)`.

Type: `string (binary)`.

#### Responses

*   **200** _Wave File Metadata_ The metadata for an Analytics file.
    
    Media type: `application/json`. Schema: `WaveFileMetadata`.
    

### GET getAnalyticsLimitCollection

`GET /wave/limits`

Operation ID: `getAnalyticsLimitCollection`. Tags: Limits Resource.

Retrieves the analytics limits

Returns the Analytics limits for the Salesforce org.

_Available in: v51.0_

#### Parameters

*   `licenseType` (query, ConnectAnalyticsLicenseTypeEnum)
    
    Filters the results by the Analytics license type. Valid values are:
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v51.0_
    
*   `types` (query, ConnectAnalyticsLimitTypeEnum)
    
    Filters the results by the type of limits used in Analytics. Valid values are:
    
    *   `BatchTransformationHours` (Maximum dataflow runtime per month)
    *   `DatasetQueries` (Maximum queries on datasets for all users)
    *   `DatasetRowCount` (Maximum row of all datasets combined)
    *   `MaxDailyRowsDataCloudOutputCon` (Maximum rows for Data 360 output per rolling 24-hour period)
    *   `MaxDailyRowsHighOutputCon` (Maximum rows for all high volume tier output connectors per rolling 24-hour period)
    *   `MaxDailyRowsLowOutputCon` (Maximum rows for all low volume tier output connectors per rolling 24-hour period)
    *   `MaxDailyRowsMedOutputCon` (Maximum rows for all medium volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeHighOutputCon` (Maximum data size for all high volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeLowOutputCon` (Maximum data size for all low volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeMedOutputCon` (Maximum data size for all medium volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeVirtualPrivateCloudCon` (Maximum cumulative bytes of data sent through connections using a virtual private cloud in a rolling 24-hour period)
    *   `MaxDailyUploadVolume` (Maximum cumulative bytes of data files uploaded to Salesforce in a rolling 24-hour period)
    *   `MaxDailyWorkflowExecutions` (Maximum number of dataflow and recipe runs in a rolling 24-hour period)
    *   `MaxRecipeOutRowsPerMonth` (Maximum number of rows output by all recipes to all datasets in a month)
    *   `MaxReplicatedObjects` (Maximum number of connected objects)
    *   `OutputLocalConnectorVolume` (Maximum cumulative bytes of data files written to Salesforce in a rolling 24-hour period)
    *   `StagedDatasetRowCount` (Maximum rows for staged datasets)
    
    _Available in: v51.0_
    

#### Responses

*   **200** _Wave Analytics Limit Collection_ The collection of Analytics limits.
    
    Media type: `application/json`. Schema: `WaveAnalyticsLimitCollection`.
    

### POST postQuery

`POST /wave/query`

Operation ID: `postQuery`. Tags: Query Resource.

Wave query resource.

Executes a query written in Salesforce Analytics Query Language (SAQL) or SQL for CRM Analytics.

_Available in: v36.0_

#### Parameters

*   `name` (query, string)
*   `querySource` (query, QuerySourceEnum)
*   `queryString` (query, string)
*   `timezone` (query, string)

#### Request body

An Analytics query written in SAQL or SQL.

Media type: `application/json`. Schema: `SaqlQueryInput`.

#### Responses

*   **200** _Literal Json_ A string of JSON content results, usually for a query response.
    
    Media type: `application/json`. Schema: `LiteralJson`.
    

### GET getReplicatedDatasetCollection

`GET /wave/replicatedDatasets`

Operation ID: `getReplicatedDatasetCollection`. Tags: Replicated Dataset Resources.

A list of Replicated Datasets.

Returns a list of replicated datasets, also known as connected objects.

_Available in: v37.0_

#### Parameters

*   `category` (query, ConnectWaveReplicatedDatasetCategoryEnum)
    
    The category for connected objects.
    
    _Available in: v50.0_
    
*   `connector` (query, string)
    
    Filter the list of returned connected objects by specifying the name of an Analytics connector.
    
    _Available in: v37.0_
    
*   `includeLive` (query, boolean)
    
    Indicates whether to include live datasets in the list ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v53.0_
    
*   `sourceObject` (query, string)
    
    Filter the list of returned connected objects by specifying the name of a source object.
    
    _Available in: v37.0_
    

#### Responses

*   **200** _Replicated Dataset Collection_ A collection of Analytics replicated datasets, also know as connected objects.
    
    Media type: `application/json`. Schema: `ReplicatedDatasetCollection`.
    

### POST postReplicatedDatasetCollection

`POST /wave/replicatedDatasets`

Operation ID: `postReplicatedDatasetCollection`. Tags: Replicated Dataset Resources.

A list of Replicated Datasets.

Creates a connected object to replicate a source object from an Analytics connector.

_Available in: v37.0_

#### Request body

Replicated Dataset Input

Media type: `application/json`. Schema: `ReplicatedDatasetInput`.

_Example: example\_1_ Payload 1

Request body for POST Replicated Dataset Input The following JSON shows how to create a connected object from an Analytics connector.

```
{
  "connectorId": "0ItS7000000xxxxxxx",
  "sourceObjectName": "Account"
}
```

#### Responses

*   **200** _Replicated Dataset_ An Analytics replicated dataset, also know as a connected object.
    
    Media type: `application/json`. Schema: `ReplicatedDataset`.
    

### GET getReplicatedFieldCollection

`GET /wave/replicatedDatasets/{Id}/fields`

Operation ID: `getReplicatedFieldCollection`. Tags: Replicated Dataset Resources.

A list of Replicated Fields for a particular Replicated Dataset.

Retrieves a list of fields for the specified connected object.

_Available in: v37.0_

#### Parameters

*   `Id` (path, string (Id), required) The ID of the replicatedDataset.

#### Responses

*   **200** _Replicated Field Collection_ A collection of fields for an Analytics replicated dataset, also known as a connected object.
    
    Media type: `application/json`. Schema: `ReplicatedFieldCollection`.
    

### PATCH patchReplicatedFieldCollection

`PATCH /wave/replicatedDatasets/{Id}/fields`

Operation ID: `patchReplicatedFieldCollection`. Tags: Replicated Dataset Resources.

A list of Replicated Fields for a particular Replicated Dataset.

Updates the fields for the specified connected object.

_Available in: v37.0_

#### Parameters

*   `Id` (path, string (Id), required) The ID of the replicatedDataset.

#### Request body

Replicated Field Collection Input

Media type: `application/json`. Schema: `ReplicatedFieldCollectionInput`.

_Example: example\_1_ Payload 1

PATCH Request Body Replicated Field Collection Input The following JSON shows how to update fields for a connected object.

```
{
  "fields": [
    {
      "fieldType": "text",
      "label": "Id",
      "name": "Id",
      "skipped": "false"
    },
    {
      "fieldType": "text",
      "label": "Name",
      "name": "Name",
      "skipped": "false"
    },
    {
      "fieldType": "numeric",
      "label": "Amount",
      "name": "Amount",
      "precision": 18,
      "scale": 2,
      "skipped": "false"
    },
    {
      "fieldType": "date",
      "label": "CloseDate",
      "name": "CloseDate",
      "format": "yyyy-MM-dd‘T‘HH:mm:ss.SSS‘Z‘",
      "skipped": "false"
    }
  ]
}
```

#### Responses

*   **200** _Replicated Field Collection_ A collection of fields for an Analytics replicated dataset, also known as a connected object.
    
    Media type: `application/json`. Schema: `ReplicatedFieldCollection`.
    

### GET getReplicatedDataset

`GET /wave/replicatedDatasets/{id}`

Operation ID: `getReplicatedDataset`. Tags: Replicated Dataset Resources.

Replicates data from an external Source Object into a Wave as a dataset. Replicated Datasets are not intended to be visualized directly, but are used like a cache to speed up other workflows which refer to the same source object.

Returns the specified replicated dataset, also known as a connected object.

_Available in: v37.0_

A data sync loads source object data as a connected object in Analytics. Connected objects can’t be visualized directly, but act as a cache for jobs that load source object data into a dataset.

#### Parameters

*   `id` (path, string (Id), required) The ID of the replicatedDataset.  
    Pattern: ^(0Iu)\\w\*.

#### Responses

*   **200** _Replicated Dataset_ An Analytics replicated dataset, also know as a connected object.
    
    Media type: `application/json`. Schema: `ReplicatedDataset`.
    

### DELETE deleteReplicatedDataset

`DELETE /wave/replicatedDatasets/{id}`

Operation ID: `deleteReplicatedDataset`. Tags: Replicated Dataset Resources.

Replicates data from an external Source Object into a Wave as a dataset. Replicated Datasets are not intended to be visualized directly, but are used like a cache to speed up other workflows which refer to the same source object.

Deletes the specified replicated dataset, also known as a connected object.

_Available in: v37.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the replicatedDataset.  
    Pattern: ^(0Iu)\\w\*.

#### Responses

*   **200** Success

### PATCH patchReplicatedDataset

`PATCH /wave/replicatedDatasets/{id}`

Operation ID: `patchReplicatedDataset`. Tags: Replicated Dataset Resources.

Replicates data from an external Source Object into a Wave as a dataset. Replicated Datasets are not intended to be visualized directly, but are used like a cache to speed up other workflows which refer to the same source object.

Updates the specified replicated dataset, also known as a connected object.

_Available in: v37.0_

A data sync loads source object data as a connected object in Analytics. Connected objects can’t be visualized directly, but act as a cache for jobs that load source object data into a dataset.

The request example adds a pass-through filter and sets `connectionMode` to `Full`.

#### Parameters

*   `id` (path, string (Id), required) The ID of the replicatedDataset.  
    Pattern: ^(0Iu)\\w\*.

#### Request body

Replicated Dataset Input

Media type: `application/json`. Schema: `ReplicatedDatasetInput`.

#### Responses

*   **200** _Replicated Dataset_ An Analytics replicated dataset, also know as a connected object.
    
    Media type: `application/json`. Schema: `ReplicatedDataset`.
    

#### Code samples

_Example: Request body · JSON_

```
{
  "passThroughFilter": "(FiscalQuarter = 2 OR FiscalQuarter = 3) AND Amount > 1000 AND Amount <= 20000",
  "connectionMode": "Full"
}
```

### GET getDatasetCoverage

`GET /wave/security/coverage/datasets/{datasetIdOrApiName}/versions/{versionId}`

Operation ID: `getDatasetCoverage`. Tags: Security Coverage Dataset Version Resource.

The security coverage for a particular dataset version.

Returns the security coverage (sharing inheritance) for a particular dataset version. The source objects listed are local to the org (there are no objects from other orgs or other external sources).

_Available in: v41.0_

#### Parameters

*   `datasetIdOrApiName` (path, string, required)
*   `versionId` (path, string (Id), required) ID of the version.  
    Pattern: ^(0Fc)\\w\*.

#### Responses

*   **200** _Dataset Coverage_ The security coverage for a specific dataset version.
    
    Media type: `application/json`. Schema: `DatasetCoverage`.
    

### GET getObjectCoverage

`GET /wave/security/coverage/objects/{objectApiName}`

Operation ID: `getObjectCoverage`. Tags: Security Coverage Object Resource.

The security coverage for a particular object.

Returns the security coverage for a particular object. Use this API to discover whether Analytics can inherit sharing settings from an object.

_Available in: v41.0_

#### Parameters

*   `objectApiName` (path, string, required) API name of the object.

#### Responses

*   **200** _Object Coverage_ The security coverage for a source object.
    
    Media type: `application/json`. Schema: `ObjectCoverage`.
    

### GET getSubscriptionCollection

`GET /wave/subscriptions`

Operation ID: `getSubscriptionCollection`. Tags: Subscription Resources.

A collection of subscriptions.

Returns a list of subscriptions.

_Available in: v47.0_

#### Parameters

*   `type` (query, ConnectSubscriptionSourceTypeEnum)
    
    Filters the collection by the subscription source type.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Subscription Collection_ A collection of Analytics subscriptions.
    
    Media type: `application/json`. Schema: `SubscriptionCollection`.
    

### POST postSubscriptionCollection

`POST /wave/subscriptions`

Operation ID: `postSubscriptionCollection`. Tags: Subscription Resources.

A collection of subscriptions.

Creates a subscription schedule.

_Available in: v47.0_

#### Request body (required)

An Analytics subscription.

_Available in: v47.0_

Media type: `application/json`. Schema: `object`.

*   `runNow` (_boolean_, required)
    
    Indicates whether to run the subscription schedule now ( `true` ) or not ( `false` ).
    
    _Available in: v47.0_
    
*   `subscription` (_object_, required)
    
    SubscriptionInput
    
    The subscription schedule to create
    
    Includes all fields of `SubscriptionInput`.
    

#### Responses

*   **200** _Subscription_ An Analytics subscription.
    
    Media type: `application/json`. Schema: `Subscription`.
    

### GET getSubscription

`GET /wave/subscriptions/{subscriptionId}`

Operation ID: `getSubscription`. Tags: Subscription Resources.

A user's subscription schedule.

Retrieves a subscription.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Subscription_ An Analytics subscription.
    
    Media type: `application/json`. Schema: `Subscription`.
    

### DELETE deleteSubscription

`DELETE /wave/subscriptions/{subscriptionId}`

Operation ID: `deleteSubscription`. Tags: Subscription Resources.

A user's subscription schedule.

Deletes a subscription.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    

#### Responses

*   **200** Success

### PATCH patchSubscription

`PATCH /wave/subscriptions/{subscriptionId}`

Operation ID: `patchSubscription`. Tags: Subscription Resources.

A user's subscription schedule.

Updates a subscription.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    
*   `runNow` (query, boolean)

#### Request body

Media type: `application/json`. Schema: `SubscriptionInput`.

#### Responses

*   **200** _Subscription_ An Analytics subscription.
    
    Media type: `application/json`. Schema: `Subscription`.
    

### PATCH patchSubscriptionGridLayout

`PATCH /wave/subscriptions/{subscriptionId}/layout`

Operation ID: `patchSubscriptionGridLayout`. Tags: Subscription Resources.

Subscription GridLayouts.

Updates the grid layout for a subscription.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v51.0_
    

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `gridLayout` (_object_, required)
    
    The update to the grid layout for the subscription.
    
    _Available in: v47.0_
    
    Includes all fields of `GridLayoutInput`.
    

#### Responses

*   **200** _Subscription_ An Analytics subscription.
    
    Media type: `application/json`. Schema: `Subscription`.
    

### POST postSubscriptionWidgetCollection

`POST /wave/subscriptions/{subscriptionId}/widgets`

Operation ID: `postSubscriptionWidgetCollection`. Tags: Subscription Resources.

A widgets's subscription.

Creates a subscription for a widget.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v51.0_
    

#### Request body

An Analytics widget subscription inherits properties from the base Dashboard Widget Item Input.

Media type: `application/json`. Schema: `SubscriptionWidgetInput`.

#### Responses

*   **200** _Subscription_ An Analytics subscription.
    
    Media type: `application/json`. Schema: `Subscription`.
    

### DELETE deleteSubscriptionWidget

`DELETE /wave/subscriptions/{subscriptionId}/widgets/{widgetId}`

Operation ID: `deleteSubscriptionWidget`. Tags: Subscription Resources.

A widgets's subscription.

Deletes a subscription for a widget.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    
*   `widgetId` (path, string, required)
    
    The ID of the widget.
    
    _Available in: v47.0_
    

#### Responses

*   **200** Success

### PATCH patchSubscriptionWidget

`PATCH /wave/subscriptions/{subscriptionId}/widgets/{widgetId}`

Operation ID: `patchSubscriptionWidget`. Tags: Subscription Resources.

A widgets's subscription.

Updates a subscription for a widget.

_Available in: v47.0_

#### Parameters

*   `subscriptionId` (path, string (Id), required)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    
*   `widgetId` (path, string, required)
    
    The ID of the widget.
    
    _Available in: v47.0_
    

#### Request body

An Analytics widget subscription inherits properties from the base Dashboard Widget Item Input.

Media type: `application/json`. Schema: `SubscriptionWidgetInput`.

#### Responses

*   **200** _Subscription_ An Analytics subscription.
    
    Media type: `application/json`. Schema: `Subscription`.
    

### GET getTemplateCollection

`GET /wave/templates`

Operation ID: `getTemplateCollection`. Tags: Template Resources.

Resource for a collection of Wave analytics templates.

Returns a list of Analytics templates.

_Available in: v36.0_

#### Parameters

*   `options` (query, ConnectWaveTemplateVisibilityOptionsEnum)
    
    The template visibility option.
    
    _Available in: v52.0_
    
*   `type` (query, ConnectWaveTemplateTypeEnum)
    
    The template type. Valid values are:
    
    *   `App`
    *   `Dashboard`
    *   `Data`
    *   `Embedded`
    *   `Lens`
    
    _Available in: v36.0_
    

#### Responses

*   **200** _Template Collection_ A collection of Analytics templates.
    
    Media type: `application/json`. Schema: `TemplateCollection`.
    

### POST postTemplateCollection

`POST /wave/templates`

Operation ID: `postTemplateCollection`. Tags: Template Resources.

Resource for a collection of Wave analytics templates.

Creates a template.

_Available in: v36.0_

#### Request body

Template Input

Media type: `application/json`. Schema: `TemplateInput`.

#### Responses

*   **200** _Template_ An Analytics template.
    
    Media type: `application/json`. Schema: `Template`.
    

### GET getTemplate

`GET /wave/templates/{templateIdOrApiName}`

Operation ID: `getTemplate`. Tags: Template Resources.

Resource for retrieving the details of a single Wave analytics template.

Returns an Analytics template.

_Available in: v36.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v36.0_
    
*   `options` (query, ConnectWaveTemplateVisibilityOptionsEnum)
    
    The template visibility options.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Template_ An Analytics template.
    
    Media type: `application/json`. Schema: `Template`.
    

### PUT putTemplate

`PUT /wave/templates/{templateIdOrApiName}`

Operation ID: `putTemplate`. Tags: Template Resources.

Resource for retrieving the details of a single Wave analytics template.

Updates an Analytics template.

_Available in: v36.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v36.0_
    

#### Request body

Template Input

_Available in: v47.0_

Media type: `application/json`. Schema: `TemplateInput`.

#### Responses

*   **200** _Template_ An Analytics template.
    
    Media type: `application/json`. Schema: `Template`.
    

### DELETE deleteTemplate

`DELETE /wave/templates/{templateIdOrApiName}`

Operation ID: `deleteTemplate`. Tags: Template Resources.

Resource for retrieving the details of a single Wave analytics template.

Deletes an Analytics template.

_Available in: v36.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v36.0_
    

#### Responses

*   **200** Success

### GET getTemplateConfig

`GET /wave/templates/{templateIdOrApiName}/configuration`

Operation ID: `getTemplateConfig`. Tags: Template Resources.

Resource for retrieving the configuration of a single Wave analytics template.

Returns the configuration of an Analytics template.

_Available in: v36.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v36.0_
    
*   `disableApex` (query, boolean)
    
    Indicates whether apex integration hooks are disabled ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `options` (query, ConnectWaveTemplateVisibilityOptionsEnum)
    
    Filter the template configuration by specifying a visibility option.
    
    _Available in: v57.0_
    

#### Responses

*   **200** _Template Configuration_ The configuration for an Analytics Template.
    
    Media type: `application/json`. Schema: `TemplateConfiguration`.
    

### GET getLintTemplate

`GET /wave/templates/{templateIdOrApiName}/lint`

Operation ID: `getLintTemplate`. Tags: Template Resources.

Resource for retrieving the lint value of a single Wave analytics template.

Returns the lint value for an Analytics template.

_Available in: v58.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v58.0_
    

#### Responses

*   **200** _Template Lint_ The lint score for an Analytics template.
    
    Media type: `application/json`. Schema: `TemplateLint`.
    

### PUT putLintTemplate

`PUT /wave/templates/{templateIdOrApiName}/lint`

Operation ID: `putLintTemplate`. Tags: Template Resources.

Resource for retrieving the lint value of a single Wave analytics template.

Creates the lint value for an Analytics template.

_Available in: v58.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v58.0_
    

#### Responses

*   **200** _Template Lint_ The lint score for an Analytics template.
    
    Media type: `application/json`. Schema: `TemplateLint`.
    

### DELETE deleteLintTemplate

`DELETE /wave/templates/{templateIdOrApiName}/lint`

Operation ID: `deleteLintTemplate`. Tags: Template Resources.

Resource for retrieving the lint value of a single Wave analytics template.

Deletes the lint value for an Analytics template.

_Available in: v58.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v58.0_
    

#### Responses

*   **200** Success

### GET getTemplateReleaseNotes

`GET /wave/templates/{templateIdOrApiName}/releasenotes`

Operation ID: `getTemplateReleaseNotes`. Tags: Template Resources.

Resource for retrieving the release notes for a single Wave Analytics Template.

Returns the release notes for a single Analytics template.

_Available in: v37.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to retrieve or delete the lint value for.
    
    _Available in: v37.0_
    

#### Responses

*   **200** _Template Release Notes_ The release notes for an Analytics template.
    
    Media type: `application/json`. Schema: `TemplateReleaseNotes`.
    

### POST postTemplateValidateCollection

`POST /wave/templates/{templateIdOrApiName}/validate`

Operation ID: `postTemplateValidateCollection`. Tags: Template Resources.

Resource for performing an org readiness check on a template.

Validates an Analytics template for org readiness.

_Available in: v58.0_

#### Parameters

*   `templateIdOrApiName` (path, string, required)
    
    The ID of template to run org readiness validation for.
    
    _Available in: v58.0_
    

#### Request body

Template Validate Input

Media type: `application/json`. Schema: `TemplateValidateInput`.

#### Responses

*   **200** _Template Validate_ The validation for an Analytics template.
    
    Media type: `application/json`. Schema: `TemplateValidate`.
    

### GET getTrendedReportCollection

`GET /wave/trendedreports`

Operation ID: `getTrendedReportCollection`. Tags: Trended Report Resources.

A collection of Trended Reports.

Returns a list of trending reports.

_Available in: v37.0_

#### Responses

*   **200** _Trended Report Collection_ A collection of Analytics trended reports.
    
    Media type: `application/json`. Schema: `TrendedReportCollection`.
    

### POST postTrendedReportCollection

`POST /wave/trendedreports`

Operation ID: `postTrendedReportCollection`. Tags: Trended Report Resources.

A collection of Trended Reports.

Creates a trending report.

_Available in: v37.0_

#### Request body

An Analytics trended report.

Media type: `application/json`. Schema: `TrendedReportInput`.

#### Responses

*   **200** _Trended Report_ An Analytics trended report.
    
    Media type: `application/json`. Schema: `TrendedReport`.
    

### GET getTrendedReport

`GET /wave/trendedreports/{trendedReportId}`

Operation ID: `getTrendedReport`. Tags: Trended Report Resources.

A Trended Report.

Returns a trending report.

_Available in: v37.0_

#### Parameters

*   `trendedReportId` (path, string (Id), required)
    
    The ID of the trended report.
    
    _Available in: v37.0_
    
      
    Pattern: ^(0LR)\\w\*.

#### Responses

*   **200** _Trended Report_ An Analytics trended report.
    
    Media type: `application/json`. Schema: `TrendedReport`.
    

### DELETE deleteTrendedReport

`DELETE /wave/trendedreports/{trendedReportId}`

Operation ID: `deleteTrendedReport`. Tags: Trended Report Resources.

A Trended Report.

Deletes a trending report.

_Available in: v37.0_

#### Parameters

*   `trendedReportId` (path, string (Id), required)
    
    The ID of the trended report.
    
    _Available in: v37.0_
    
      
    Pattern: ^(0LR)\\w\*.

#### Responses

*   **200** Success

### PATCH patchTrendedReport

`PATCH /wave/trendedreports/{trendedReportId}`

Operation ID: `patchTrendedReport`. Tags: Trended Report Resources.

A Trended Report.

Updates a trending report.

_Available in: v37.0_

#### Parameters

*   `trendedReportId` (path, string (Id), required)
    
    The ID of the trended report.
    
    _Available in: v37.0_
    
      
    Pattern: ^(0LR)\\w\*.

#### Request body

An Analytics trended report.

Media type: `application/json`. Schema: `TrendedReportInput`.

#### Responses

*   **200** _Trended Report_ An Analytics trended report.
    
    Media type: `application/json`. Schema: `TrendedReport`.
    

### POST postUnsupportedFeatures

`POST /wave/unsupportedFeatures`

Operation ID: `postUnsupportedFeatures`. Tags: Unsupported Features Resource.

Retrieves the unsupported Wave features

Returns the unsupported features for CRM Analytics in the current datacenter environment.

_Available in: v68.0_

#### Responses

*   **200** _Wave Unsupported Features_ The unsupported Analytics features for the org.
    
    Media type: `application/json`. Schema: `WaveUnsupportedFeatures`.
    

### GET getWatchlist

`GET /wave/watchlist`

Operation ID: `getWatchlist`. Tags: Watchlist Resources.

A user's watchlist

Returns a watchlist.

_Available in: v48.0_

#### Responses

*   **200** _Watchlist_ An Analytics watchlist collection.
    
    Media type: `application/json`. Schema: `Watchlist`.
    

### POST postWatchlist

`POST /wave/watchlist`

Operation ID: `postWatchlist`. Tags: Watchlist Resources.

A user's watchlist

Creates a watchlist.

_Available in: v48.0_

#### Request body

An Analytics watchlist item.

Media type: `application/json`. Schema: `WatchlistItemInput`.

#### Responses

*   **200** _Watchlist_ An Analytics watchlist collection.
    
    Media type: `application/json`. Schema: `Watchlist`.
    

### PATCH patchWatchlist

`PATCH /wave/watchlist`

Operation ID: `patchWatchlist`. Tags: Watchlist Resources.

A user's watchlist

Updates a watchlist.

_Available in: v48.0_

#### Request body

An Analytics watchlist.

Media type: `application/json`. Schema: `WatchlistInput`.

#### Responses

*   **200** _Watchlist_ An Analytics watchlist collection.
    
    Media type: `application/json`. Schema: `Watchlist`.
    

### POST postWatchlistScheduleCollection

`POST /wave/watchlist/schedules`

Operation ID: `postWatchlistScheduleCollection`. Tags: Watchlist Resources.

A user's watchlist schedules.

Creates a watchlist schedule.

_Available in: v48.0_

#### Request body

An Analytics watchlist schedule.

Media type: `application/json`. Schema: `WatchlistScheduleInput`.

#### Responses

*   **200** _Watchlist_ An Analytics watchlist collection.
    
    Media type: `application/json`. Schema: `Watchlist`.
    

### PATCH patchWatchlistSchedule

`PATCH /wave/watchlist/schedules/{scheduleId}`

Operation ID: `patchWatchlistSchedule`. Tags: Watchlist Resources.

A watchlist schedule.

Updates a watchlist schedule.

_Available in: v53.0_

#### Parameters

*   `scheduleId` (path, string (Id), required)
    
    The ID of the schedule to update.
    
    _Available in: v53.0_
    
      
    Pattern: ^(0Au)\\w\*.

#### Request body

An Analytics watchlist schedule.

Media type: `application/json`. Schema: `WatchlistScheduleInput`.

#### Responses

*   **200** _Watchlist_ An Analytics watchlist collection.
    
    Media type: `application/json`. Schema: `Watchlist`.
    

### GET getWatchlistItem

`GET /wave/watchlist/{watchlistItemId}`

Operation ID: `getWatchlistItem`. Tags: Watchlist Resources.

Endpoint to perform update, delete and retieve data on item being watched.

Returns a watchlist item.

_Available in: v48.0_

#### Parameters

*   `watchlistItemId` (path, string (Id), required)
    
    The ID of the watchlist item to return.
    
    _Available in: v48.0_
    

#### Responses

*   **200** _Dashboard Snapshot Item Result_ An Analytics dashboard snapshot item.
    
    Media type: `application/json`. Schema: `DashboardSnapshotItemResult`.
    

### DELETE deleteWatchlistItem

`DELETE /wave/watchlist/{watchlistItemId}`

Operation ID: `deleteWatchlistItem`. Tags: Watchlist Resources.

Endpoint to perform update, delete and retieve data on item being watched.

Deletes a watchlist item.

_Available in: v48.0_

#### Parameters

*   `watchlistItemId` (path, string (Id), required)
    
    The ID of the watchlist item to return.
    
    _Available in: v48.0_
    

#### Responses

*   **200** Success

### PATCH patchWatchlistItem

`PATCH /wave/watchlist/{watchlistItemId}`

Operation ID: `patchWatchlistItem`. Tags: Watchlist Resources.

Endpoint to perform update, delete and retieve data on item being watched.

Updates a watchlist item.

_Available in: v48.0_

#### Parameters

*   `watchlistItemId` (path, string (Id), required)
    
    The ID of the watchlist item to return.
    
    _Available in: v48.0_
    

#### Request body

An Analytics watchlist item.

Media type: `application/json`. Schema: `WatchlistItemInput`.

#### Responses

*   **200** _Watchlist_ An Analytics watchlist collection.
    
    Media type: `application/json`. Schema: `Watchlist`.
    

### GET getDataCloudExtendedMetadata

`GET /analytics/data-cloud-objects/{objectName}/extended-metadata`

Operation ID: `getDataCloudExtendedMetadata`. Tags: Xmd Resources.

Returns and updates the extended metadata (Xmd) associated with a Data 360 object, data model object (DMO), data lake object (DLO), or Calculated Insight Object (CIO). For full details on XMD, refer to the [Analytics Extended Metadata (XMD) Reference](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_xmd.meta/bi_dev_guide_xmd/bi_xmd_intro.htm).

Returns the extended metadata (Xmd) associated with a Data 360 object.

_Available in: v68.0_

#### Parameters

*   `objectName` (path, string, required) The API name of the data object.
*   `dataspace` (query, string, required)
    
    The Data 360 data space the data object belongs to.
    
    _Available in: v68.0_
    

#### Responses

*   **200** _Data Cloud Extended Metadata Output_ Data Cloud Extended Metadata Output.
    
    Media type: `application/json`. Schema: `DataCloudExtendedMetadataOutput`.
    

### PUT updateDataCloudExtendedMetadata

`PUT /analytics/data-cloud-objects/{objectName}/extended-metadata`

Operation ID: `updateDataCloudExtendedMetadata`. Tags: Xmd Resources.

Returns and updates the extended metadata (Xmd) associated with a Data 360 object, data model object (DMO), data lake object (DLO), or Calculated Insight Object (CIO). For full details on XMD, refer to the [Analytics Extended Metadata (XMD) Reference](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_xmd.meta/bi_dev_guide_xmd/bi_xmd_intro.htm).

Updates the extended metadata (Xmd) associated with a Data 360 object.

_Available in: v68.0_

#### Parameters

*   `objectName` (path, string, required) The API name of the data object.

#### Request body (required)

The updated data object extended metadata.

Media type: `application/json`. Schema: `DataCloudExtendedMetadataInput`.

#### Responses

*   **200** _Data Cloud Extended Metadata Output_ Data Cloud Extended Metadata Output.
    
    Media type: `application/json`. Schema: `DataCloudExtendedMetadataOutput`.
    

### POST postJsonTransformation

`POST /wave/jsonxform/transformation`

Operation ID: `postJsonTransformation`. Tags: JsonXform Transformation Resource.

JSON transformation endpoint.

Performs a JSON transformation by invoking a set of rules and expressions on a JSON document. The transformed JSON is returned in the REST response and isn't saved on the server. This service is provided to test rules used in Analytics templates.

_Available in: v43.0_

#### Request body (required)

The JSON request to perform transformation rules on.

_Available in: v43.0_

Media type: `application/json`. Schema: `object`.

*   `definition` (_string_, required)
    
    The definition of constants, macros, and rules to apply to the provided `document` parameter.
    
    _Available in: v43.0_
    
*   `document` (_object_, required)
    
    The arbitrary JSON document to run the rules from the `definition` parameter against.
    
    _Available in: v43.0_
    
    Additional properties: `object`.
    
*   `values` (_object_, required)
    
    A map of value objects used to resolve variables in the `definition` parameter expressions
    
    _Available in: v43.0_
    
    Additional properties: `object`.
    

#### Responses

*   **200** _Json Transformation_ The transformed JSON after processing the transformation rules.
    
    Media type: `application/json`. Schema: `object`.
    
    The transformed JSON after processing the transformation rules.
    
    *   `document` (_object_)
        
        The arbitrary JSON document result after the constants, rules, and macros have been applied.
        
        _Available in: v43.0_
        
        Additional properties: `object`.
        

## Schemas

### AnalyticsDataAssetFile

Files used for preview.

*   `contentType` (_string_)
    
    The content type of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileLength` (_integer_)
    
    The length of the file in KB.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileName` (_string_)
    
    The name of the file.
    
    _Available in: v36.0_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last time the file was modified,.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The file URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AnalyticsAssetCollectionQueryInput

The query parameters used to request a collection of Analytics assets.

*   `archiveScope` (_string_)
    
    The scope for archived assets.
    
    _Available in: v67.0_
    
      
    Allowed values: `Active`, `Archived`.
*   `filterPlaceholderDatasets` (_boolean_)
    
    Indicates whether to filter the assets with placeholder datasets from the collection (`true`) or not (`false`).
    
    _Available in: v50.0_
    
*   `filters` (_object_)
    
    A map of filters to apply to the collection query.
    
    _Available in: v47.0_
    
    Additional properties: `AnalyticsAssetFilterInput`.
    
*   `includeSubfolders` (_boolean_)
    
    Indicates whether to include the assets in subfolders in the collection (`true`) or not (`false`).
    
    _Available in: v56.0_
    
*   `limit` (_integer_)
    
    The limit of assets to include in the collection.
    
    _Available in: v47.0_
    
*   `mobileHidden` (_boolean_)
    
    Indicates whether to exclude mobile assets from the collection (`true`) or not (`false`).
    
    _Available in: v47.0_
    
*   `mobileOnly` (_boolean_) Hide assets for mobile
*   `nextPageToken` (_string_)
    
    The next page token value for the collection.
    
    _Available in: v47.0_
    
*   `offset` (_integer_)
    
    The offset value for the collection.
    
    _Available in: v47.0_
    
*   `order` (_string_)
    
    The type of sort order to be applied to the returned collection. Valid values are:
    
    *   `App`
    *   `CreatedBy`
    *   `CreatedById`
    *   `CreatedDate`
    *   `FolderName`
    *   `LastModified`
    *   `LastModifiedBy`
    *   `LastModifiedById`
    *   `LastModifiedDate`
    *   `Location`
    *   `Mru` (Most Recently Used, last viewed date)
    *   `Name`
    *   `Outcome`
    *   `Owner`
    *   `RefreshDate` (for assets like datasets)
    *   `RunDate` (for assets like reports)
    *   `Status`
    *   `Title`
    *   `Type`
    
    _Available in: v52.0_
    
      
    Allowed values: `App`, `CreatedBy`, `CreatedById`, `CreatedDate`, `FolderName`, `LastModified`, `LastModifiedBy`, `LastModifiedById`, `LastModifiedDate`, `Location`, `Mru`, `Name`, `Outcome`, `Owner`, `RefreshDate`, `RunDate`, `Status`, `Title`, `Type`.
*   `scope` (_string_)
    
    The type of scope to be applied to the returned collection. Valid values are:
    
    *   `Browse`
    *   `CreatedByMe`
    *   `InsightsApplicationsICanEdit`
    *   `Mru` (Most Recently Used)
    *   `SharedWithMe`
    
    _Available in: v38.0_
    
      
    Allowed values: `Browse`, `CreatedByMe`, `InsightsApplicationsICanEdit`, `Mru`, `SharedWithMe`.
*   `searchTerm` (_string_)
    
    The search term to use for assets in the collection.
    
    _Available in: v47.0_
    
*   `sortDirection` (_string_)
    
    The ordering applied to the collection results.
    
    _Available in: v52.0_
    
      
    Allowed values: `Ascending`, `Descending`.
*   `useAutoSuggestions` (_boolean_)
    
    Indicates whether to use automated suggestions to populate the collection (`true`) or not (`false`).
    
    _Available in: v48.0_
    

### AnalyticsAssetCollection

A collection of Analytics assets.

*   `assets` (_array of AnalyticsAsset_)
    
    The list of Analytics assets.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `nextPageToken` (_string_)
    
    The token for the next page.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `totalCount` (_integer_)
    
    The total count of assets in the collection
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### AnalyticsAsset

An Analytics asset.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataRefreshDate` (_string (date)_)
    
    The date when the dataset was last refreshed.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `datasetType` (_string_)
    
    ConnectWaveDatasetTypeEnum
    
    The dataset type.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Default`, `Live`, `StagedData`, `Trended`.
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `files` (_array of BaseFile_)
    
    The list of files used to create the asset. Valid values are:
    
    *   AnalyticsDataAssetFile
    *   LensFile
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference1_)
    
    The folder that the asset belongs to.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `folderType` (_string_)
    
    ConnectFolderType
    
    The folder type field for folder assets.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ActionCadence`, `Capstone`, `Dashboard`, `Document`, `Email`, `EmailTemplate`, `Insights`, `Macro`, `QuickText`, `Report`.
*   `icons` (_TemplateIcons_)
    
    The icons for the asset.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastArchivedBy` (_WaveUser_)
    
    The user who last archived the asset.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `lastArchivedDate` (_string (date)_)
    
    The date and time when the asset was last archived.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `outcome` (_AnalysisConfigurationOutcome_)
    
    The analysis outcome for an Einstein Discovery asset.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `owner` (_WaveUser_)
    
    The owner of the asset.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    The status for an Einstein Discovery asset.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `AnalyticsAsset`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    The visibility type. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Limited`.

### GeoDataCollection

A collection of the geo data used by a map.

*   `geoData` (_array of GeoData_)
    
    A list of the geodata.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### GeoDataInput

The geo data used by a map.

*   `label` (_string_)
    
    The geodata label.
    
    _Available in: v39.0_
    
*   `name` (_string_)
    
    The geodata developer name.
    
    _Available in: v39.0_
    

### GeoData

The geo data used by a map.

*   `id` (_string (Id)_)
    
    The ID of the geodata record.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The geodata label.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The geodata developer name.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the geodata.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectEclairGeoDataTypeEnum
    
    The type of geodata.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
      
    Allowed values: `GeoJSON`.
*   `url` (_string (url)_)
    
    The url to retrieve the geodata.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    

### MapCollection

A collection of maps.

*   `maps` (_array of Map_)
    
    The list of the maps.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### MapInput

A map for an Eclair chart.

*   `boundingBox` (_MapBoundingBoxInput_)
    
    The map bounding box.
    
    _Available in: v39.0_
    
*   `geoData` (_AssetReferenceInput_, required)
    
    The parent geodata asset.
    
    _Available in: v39.0_
    
*   `label` (_string_, required)
    
    The map label.
    
    _Available in: v39.0_
    
*   `name` (_string_)
    
    The map developer name.
    
    _Available in: v39.0_
    
*   `projection` (_string_, required)
    
    ConnectEclairMapProjectionTypeEnum
    
    The map projection.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AlbersUSA`, `Equirectangular`, `Mercator`, `Miller`.

### Map

A map object.

*   `boundingBox` (_BoundingBox_)
    
    The bounding box of the geo map
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `createdBy` (_User_)
    
    The creator of the map
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The date when this map was created
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `geoData` (_GeoData_)
    
    The geo data of the map
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character map ID
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The map label
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The map developer name.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the map
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `projection` (_string_)
    
    ConnectEclairMapProjectionTypeEnum
    
    The map projection.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AlbersUSA`, `Equirectangular`, `Mercator`, `Miller`.
*   `url` (_string (url)_)
    
    The url to the map representation
    
    _Available in: v38.0_
    
    _Filter group: Small_
    

### DirectoryItemCollection

A collection of directory items.

*   `auto-install-requests` (_string_)
    
    URL of the auto-install requests resource for the organization.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `dashboards` (_string_)
    
    URL of the dashboards resource for the organization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataConnectors` (_string_)
    
    URL of the dataConnectors resource for the organization.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `dataConnectorTypes` (_string_)
    
    URL of the dataConnectorTypes resource for the organization.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `dataflowjobs` (_string_)
    
    URL of the dataflowjobs resource for the organization.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `datasets` (_string_)
    
    URL of the datasets resource for the organization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folders` (_string_)
    
    URL of the folders resource for the organization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lenses` (_string_)
    
    URL of the lenses resource for the organization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `limits` (_string_)
    
    URL of the limits resource for the organization
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    URL of the query resource for the organization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `recipes` (_string_)
    
    URL of the recipes resource for the organization.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `replicatedDatasets` (_string_)
    
    URL of the replicatedDatasets resource for the organization.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `schedules` (_string_)
    
    URL of the watchlist schedules resource for the organization.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `templates` (_string_)
    
    URL of the templates resource for the organization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `trendedreports` (_string_)
    
    URL of the trendedreports resource for the organization.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### ActionCollection

A collection of Salesforce actions available to the user.

*   `actions` (_array of Action_)
    
    The list of Salesforce actions for the current user.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    

### AnnotationCollection

A collection of annotations.

*   `annotations` (_array of Annotation_)
    
    The list of annotations for this asset and feedSubject.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `feedSubject` (_AssetReference1_)
    
    The feed subject for all annotations.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `subscriptionId` (_string (Id)_)
    
    The 18-character ID of the subscription.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get this collection.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### AnnotationInput

An Analytics annotation.

*   `anchor` (_string_)
    
    The anchor of the annotation.
    
    _Available in: v37.0_
    
*   `asset` (_AssetReferenceInput_, required)
    
    The referenced asset of the annotation.
    
    _Available in: v37.0_
    
*   `feedElement` (_AssetReferenceInput_, required)
    
    The referenced feed element of the annotation.
    
    _Available in: v37.0_
    
*   `resolved` (_boolean_)
    
    Indicates whether the state of the annotation is resolved or not.
    
    _Available in: v37.0_
    
*   `urlFragment` (_string_) The url fragment of the annotation.

### Annotation

An Analytics annotation.

*   `anchor` (_string_)
    
    The anchor key.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `asset` (_AssetReference1_)
    
    The referenced asset.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `feedElement` (_AssetReference1_)
    
    The referenced feed element.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character annotation ID.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `resolved` (_boolean_)
    
    Indicates whether the state of the annotation is resolved or not.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get this annotation.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `urlFragment` (_string_) The url fragment of the annotation.

### Schedule

A schedule on which to execute some type of Analytics asset job.

Inherited by DailySchedule, EmptySchedule, EventDrivenSchedule, HourlyScheduleInput, MinutelyScheduleInput, MonthlyRelativeScheduleInput, MonthlySpecificScheduleInput, and WeeklyScheduleInput

Discriminator: `frequency` selects the concrete type. Mapping: `Daily` → `DailySchedule`, `EventDriven` → `EventDrivenSchedule`, `Hourly` → `HourlySchedule`, `Minutely` → `MinutelySchedule`, `Monthly` → `MonthlySpecificSchedule`, `MonthlyRelative` → `MonthlyRelativeSchedule`, `none` → `EmptySchedule`, `Weekly` → `WeeklySchedule`.

One of: `DailySchedule`, `EventDrivenSchedule`, `HourlySchedule`, `MinutelySchedule`, `MonthlySpecificSchedule`, `MonthlyRelativeSchedule`, `EmptySchedule`, `WeeklySchedule`.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    ConnectWaveScheduleFrequencyTypeEnum
    
    Frequency on which this schedule is run. Valid values are:
    
    *   `Daily` (Run once per day)
    *   `EventDriven` (Create Event Driven schedule)
    *   `Hourly` (Run on one or more hours each day)
    *   `Minutely` (Run subhourly each day)
    *   `Monthly` (Run on one or more specific numeric days per month)
    *   `MonthlyRelative` (Run on one or more relative days for month)
    *   `None` (Not scheduled to run)
    *   `Weekly` (Run on one or more days each week)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Daily`, `EventDriven`, `Hourly`, `Minutely`, `Monthly`, `MonthlyRelative`, `None`, `Weekly`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### ScheduleInput

A schedule on which to execute some type of Analytics asset.

Inherited by DailyScheduleInput, EventBasedScheduleInput, HourlyScheduleInput, MinutelyScheduleInput, MonthlyRelativeScheduleInput, MonthlySpecificScheduleInput, and WeeklyScheduleInput.

Discriminator: `frequency` selects the concrete type. Mapping: `Daily` → `DailyScheduleInput`, `EventDriven` → `EventDrivenScheduleInput`, `Hourly` → `HourlyScheduleInput`, `Minutely` → `MinutelyScheduleInput`, `Monthly` → `MonthlySpecificScheduleInput`, `MonthlyRelative` → `MonthlyRelativeScheduleInput`, `none` → `EmptyScheduleInput`, `Weekly` → `WeeklyScheduleInput`.

One of: `DailyScheduleInput`, `EventDrivenScheduleInput`, `HourlyScheduleInput`, `MinutelyScheduleInput`, `MonthlySpecificScheduleInput`, `MonthlyRelativeScheduleInput`, `EmptyScheduleInput`, `WeeklyScheduleInput`.

*   `frequency` (_object_, required)
    
    ConnectWaveScheduleFrequencyTypeEnum
    
    Frequency on which this schedule is run. Valid values are:
    
    *   `Daily` (Run once per day)
    *   `EventDriven` (Create Event Driven schedule)
    *   `Hourly` (Run on one or more hours each day)
    *   `Minutely` (Run subhourly each day)
    *   `Monthly` (Run on one or more specific numeric days per month)
    *   `MonthlyRelative` (Run on one or more relative days for month)
    *   `None` (Not scheduled to run)
    *   `Weekly` (Run on one or more days each week)
    
    _Available in: v39.0_
    
      
    Allowed values: `Daily`, `EventDriven`, `Hourly`, `Minutely`, `Monthly`, `MonthlyRelative`, `None`, `Weekly`.
    
    Includes all fields of `ConnectWaveScheduleFrequencyTypeEnum`.
    
    Allowed values: `Daily`, `EventDriven`, `Hourly`, `Minutely`, `Monthly`, `MonthlyRelative`, `None`, `Weekly`.
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Valid types of email notification levels you can set.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_TimeInput_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### AnalyticsAssetsArchivalInput

The assets to archive or restore, and the target archival state.

*   `archived` (_boolean_, required)
    
    The target archival state for the requested assets. Set to `true` to archive (move to the Recycle Bin) the specified assets, or `false` to restore them.
    
    _Available in: v68.0_
    
*   `assets` (_array of AnalyticsAssetArchivalInput_, required)
    
    The list of assets to archive or restore.
    
    _Available in: v68.0_
    

### AnalyticsAssetsArchivalOutput

The result of an asset archive or restore request.

*   `action` (_string_)
    
    The action performed on the target assets. Valid values are `archive` and `restore`.
    
    _Available in: v68.0_
    
*   `archivalResults` (_array of AnalyticsAssetArchivalOutput_)
    
    The archival status and result for each requested asset.
    
    _Available in: v68.0_
    
*   `failureCount` (_integer_)
    
    The number of assets that failed to process.
    
    _Available in: v68.0_
    
*   `overallStatus` (_string_)
    
    ConnectBulkActionOverallStatusEnum
    
    The consolidated execution status of the request. Valid values are `success`, `partial success`, and `failure`.
    
    _Available in: v68.0_
    
      
    Allowed values: `FAILURE`, `PARTIAL`, `SUCCESS`.
*   `successCount` (_integer_)
    
    The number of assets successfully processed.
    
    _Available in: v68.0_
    
*   `totalCount` (_integer_)
    
    The total number of assets included in the request.
    
    _Available in: v68.0_
    

### Xmd

The extended metadata (Xmd) for an Analytics dataset version.

*   `createdBy` (_WaveUser_)
    
    The user who created the Xmd.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the Xmd was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataset` (_XmdDataset_)
    
    Locale-specific information about the dataset represented by this Xmd.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dates` (_array of XmdDate_)
    
    A list of dates with formatting information.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `derivedDimensions` (_array of XmdDimension_)
    
    A list of derived dimensions with formatting information.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `derivedMeasures` (_array of XmdMeasure_)
    
    A list of derived measures with formatting information.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dimensions` (_array of XmdDimension_)
    
    A list of dimensions with formatting information.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `errorMessage` (_string_)
    
    The message if there was error copying forward the current version's user Xmd to the newly created version.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `language` (_string_)
    
    ConnectWaveLanguageEnum
    
    The language in which this Xmd is localized. Values are:
    
    *   `bg`: Bulgarian
    *   `zh_CN`: Chinese Simplified
    *   `zh_TW`: Chinese Traditional
    *   `hr`: Croatian
    *   `cs`: Czech
    *   `da`: Danish
    *   `nl_NL`: Dutch
    *   `en`: English
    *   `en_GB`: English (United Kingdom)
    *   `fi`: Finnish
    *   `fr`: French
    *   `de`: German
    *   `el`: Greek
    *   `hu`: Hungarian
    *   `in`: Indonesian
    *   `it`: Italian
    *   `ja`: Japanese
    *   `ko`: Korean
    *   `no`: Norwegian
    *   `pl`: Polish
    *   `pt_PT`: Portuguese (Portugal)
    *   `pt_BR`: Portuguese (Brazil)
    *   `ro`: Romanian
    *   `ru`: Russian
    *   `sk`: Slovak
    *   `sl`: Slovenian
    *   `es`: Spanish
    *   `es_MX`: Spanish (Mexico)
    *   `sv`: Swedish
    *   `th`: Thai
    *   `tr`: Turkish
    *   `uk`: Ukrainian
    *   `vi`: Vietnamese
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bulgarian`, `ChineseSimplified`, `ChineseTraditional`, `Croatian`, `Czech`, `Danish`, `Dutch`, `English`, `EnglishUnitedKingdom`, `Finnish`, `French`, `German`, `Greek`, `Hungarian`, `Indonesian`, `Italian`, `Japanese`, `Korean`, `Norwegian`, `Polish`, `Portuguese`, `PortugueseBrazil`, `Romanian`, `Russian`, `Slovak`, `Slovenian`, `Spanish`, `SpanishMexico`, `Swedish`, `Thai`, `Turkish`, `Ukrainian`, `Vietnamese`.
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the Xmd.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last time the Xmd was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `measures` (_array of XmdMeasure_)
    
    A list of measures with formatting information.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `organizations` (_array of XmdOrganization_)
    
    A list of organizations for multi-organization support.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `showDetailsDefaultFields` (_array of string_)
    
    An ordered list of dimensions and measures. The list defines the default order in which to show the dimensions and measures in the user interface.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveXmdTypeEnum
    
    The type of Xmd.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Asset`, `Main`, `System`, `User`.
*   `url` (_string (url)_)
    
    The location where this Xmd is stored.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AutoInstallRequestStatusEnum

The status of the auto-install request.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AppInProgress`, `Cancelled`, `Enqueued`, `Failed`, `InProgress`, `New`, `Skipped`, `Success`.

### AutoInstallRequestTypeEnum

The type of the auto-install request.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `OrgCompatibilityCheck`, `StartDataflow`, `WaveAppAutoUpdate`, `WaveAppCreate`, `WaveAppDelete`, `WaveAppUpdate`, `WaveEnable`.

### AutoInstallRequestSearchOptionEnum

Search options for auto-install request searches.

Type: `string`.

Allowed values: `ExcludeNonExistingApps`, `MostRecentOnlyByTemplateAndFolder`, `NonExistingAppsOnly`.

### AutoInstallRequestSortOptionEnum

Sort options for auto-install request searches.

Type: `string`.

Allowed values: `CreatedDateAscending`, `CreatedDateDescending`, `FolderIdAscending`, `FolderIdDescending`, `FolderLabelAscending`, `FolderLabelDescending`, `LastModifiedDateAscending`, `LastModifiedDateDescending`, `RequestNameAscending`, `RequestNameDescending`, `RequestStatusAscending`, `RequestStatusDescending`, `RequestTypeAscending`, `RequestTypeDescending`, `TemplateApiNameAscending`, `TemplateApiNameDescending`.

### AutoInstallRequestCollection

A collection of auto-install requests.

*   `requests` (_array of AutoInstallRequest_)
    
    A collection of auto-install requests
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AutoInstallRequestInsertInput

Wave Auto Install Request insert input representation.

*   `configuration` (_AutoInstallConfigurationInput_)
*   `folderId` (_string (Id)_) The Einstein Analytics application folder ID.
*   `requestLog` (_string_) The request log for the request, to be used as comments for cancelling the auto-install request.
*   `requestName` (_string_) The name of the auto-install request.
*   `requestStatus` (_AutoInstallRequestStatusEnum_)
*   `requestType` (_AutoInstallRequestTypeEnum_)
*   `templateApiName` (_string_) The Einstein Analytics template api name or ID.

### AutoInstallRequest

A auto-install request.

*   `appFromRequest` (_WaveFolder_)
    
    The Analytics application that this auto-install request is associated with.
    
    _Available in: v50.0_
    
*   `configuration` (_AutoInstallConfiguration_)
    
    The configuration attributes for the auto-install request.
    
    _Available in: v50.0_
    
*   `createdBy` (_WaveUser_)
    
    The user that created the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The date and time the auto-install request was created.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `failedReason` (_string_)
    
    AutoInstallRequestFailedReasonEnum
    
    The reason that the auto-install request failed, where applicable.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AppConstructionFailure`, `AppCreateFailure`, `AppInstallationSkipped`, `AppUpdateFailure`, `CancelFailed`, `DeleteFailed`, `DependencyCancelled`, `DependencyFailure`, `FailedOther`, `FailedToEnqueue`, `OrganizationIncompatible`, `RequestCancelled`, `RetriesExhausted`, `WaveDisabled`.
*   `folderId` (_string (Id)_)
    
    The Analytics application folder ID for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `folderLabel` (_string_)
    
    The Analytics application folder label for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user that last modified the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The date and time the auto-install request was last modified.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `parentRequests` (_array of AutoInstallRequest_)
    
    The collection of auto-install requests that the auto-install request depends on.
    
    _Available in: v50.0_
    
*   `requestDetailsUrl` (_string (url)_) URL to the request details in UI.
*   `requestLog` (_string_)
    
    The log for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Big_
    
*   `requestName` (_string_)
    
    The user specified name for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `requestStatus` (_string_)
    
    AutoInstallRequestStatusEnum
    
    The status of the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AppInProgress`, `Cancelled`, `Enqueued`, `Failed`, `InProgress`, `New`, `Skipped`, `Success`.
*   `requestTemplate` (_Template_)
    
    The Analytics template used to create and update the app, where applicable.
    
    _Available in: v50.0_
    
*   `requestType` (_string_)
    
    AutoInstallRequestTypeEnum
    
    The type of the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `OrgCompatibilityCheck`, `StartDataflow`, `WaveAppAutoUpdate`, `WaveAppCreate`, `WaveAppDelete`, `WaveAppUpdate`, `WaveEnable`.
*   `templateApiName` (_string_)
    
    The Analytics template API name or ID for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `templateVersion` (_string_)
    
    The Analytics template version for the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the auto-install request.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AutoInstallRequestUpdateInput

Wave Auto Install Request update input representation.

*   `configuration` (_AutoInstallConfigurationInput_)
*   `folderId` (_string (Id)_) The Einstein Analytics application folder ID.
*   `requestLog` (_string_) The request log for the request, to be used as comments for cancelling the auto-install request.
*   `requestName` (_string_) The name of the auto-install request.
*   `requestStatus` (_AutoInstallRequestStatusEnum_)
*   `requestType` (_AutoInstallRequestTypeEnum_)
*   `templateApiName` (_string_) The Einstein Analytics template api name or ID.

### CollectionTypeEnum

Type of a collection

Type: `string`.

Allowed values: `FieldServiceIntelligence`, `Static`.

### WaveCollectionList

A list of Analytics collections.

*   `collections` (_array of WaveCollection_)
    
    A collection of Analytics resources.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `nextPageToken` (_string_)
    
    The next page token if there are more records in the collection.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `totalCollectionCount` (_integer_)
    
    The total size of the accessible items in the collections, with no visibility or pinning filters applied.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `totalCount` (_integer_)
    
    The total count of collections.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### WaveCollectionInput

Input representation for creating/editing a collection record.

*   `color` (_string_) color configured on a collection
*   `description` (_string_) collection description
*   `label` (_string_) label of a collection
*   `pins` (_array of WaveCollectionPinInput_) pinning rules for a collection
*   `shares` (_array of WaveFolderShareInput_) sharing rules for a collection
*   `type` (_CollectionTypeEnum_)

### WaveCollection

A collection of Analytics resources.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `collectionType` (_object_)
    
    CollectionTypeEnum
    
    The collection type.
    
    Includes all fields of `CollectionTypeEnum`.
    
*   `color` (_string_) The configured color for the collection, represented as a hexadecimal value.
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isPinned` (_boolean_)
    
    Indicates whether this collection is pinned for the current user (`true`) or not (`false`).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `isVisible` (_boolean_)
    
    Indicates whether this collection is visible for the current user (`true`) or not (`false`).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `itemList` (_object_)
    
    WaveCollectionItemList
    
    The list of items in the collection.
    
    Includes all fields of `WaveCollectionItemList`.
    
*   `itemsUrl` (_string (url)_) The URL to get the items in the collection.
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `pinnedBy` (_object_)
    
    CollectionCreatedByTypeEnum
    
    The type of user who created the pin.
    
    Includes all fields of `CollectionCreatedByTypeEnum`.
    
*   `pins` (_array of CollectionPin_) The list of pinning rules for the collection.
*   `shares` (_array of WaveFolderShare_) The list of sharing rules for the collection.
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `Collection`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### WaveCollectionItemBulkAddInput

Input representation for adding collection items in bulk

*   `items` (_array of WaveCollectionItemInput_) items in a collection

### WaveCollectionItemList

Representation for list of collection items.

*   `collectionItems` (_array of WaveCollectionItem_) list of collection items
*   `nextPageToken` (_string_) next page token if there are more records
*   `totalCount` (_integer_) total count of collection items

### CollectionItemAssetTypeEnum

Invalid asset type

Type: `string`.

Allowed values: `Component`, `Dashboard`, `DashboardSavedView`, `Lens`, `LightningDashboard`, `Report`, `TableauDashboard`, `TableauWorkbook`.

### WaveCollectionItemInput

Input representation for creating/editing a collection record.

*   `assetType` (_CollectionItemAssetTypeEnum_)
*   `id` (_string (Id)_) collection item Id
*   `itemId` (_string (Id)_) Id of item

### WaveCollectionItem

Collection item asset representation.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `assetType` (_CollectionItemAssetTypeEnum_)
*   `collectionItemId` (_string_) Id of association between collection and asset
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `files` (_array of BaseFile_) List of files used to create this asset.
*   `folder` (_AssetReference1_)
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `CollectionItem`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_ConnectWaveAssetVisibilityType_)

### WaveCollectionItemListInput

Input representation for patching collection items

*   `items` (_array of WaveCollectionItemInput_) items in a collection

### WaveFeatures

The Analytics features enabled for a user.

*   `canAccessFirebirdEditor` (_boolean_)
    
    Indicates whether the user can access the Recipes 3.0 editor ( `true` ) or not ( `false` ).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `canCreateAndEditDashboards` (_boolean_)
    
    Indicates whether the user can create and edit Dashboards ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `canCreateApplications` (_boolean_)
    
    Indicates whether the user can create applications ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `canEditReplication` (_boolean_)
    
    Indicates whether the user can edit data sync setup ( `true` ) or not ( `false` ).
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `canManageTemplatesInStudio` (_boolean_)
    
    Indicates whether the user can manage app templates within Analytics Analytics Studio ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `canUpdateDataCloudObject` (_boolean_)
    
    Indicates whether the org can update Data 360 objects ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `canUploadExternalData` (_boolean_)
    
    Indicates whether the user can upload external data ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `canUseAppTemplates` (_boolean_)
    
    Indicates whether the user can access application templates ( `true` ) or not ( `false` ).
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `canUseDashboardSavedViews` (_boolean_)
    
    Indicates whether the org has dashboard saved views enabled ( `true` ) or not ( `false` ).
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `canUseDataPrepPilot` (_boolean_)
    
    Indicates whether the org has the Data Prep pilot feature enabled ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `canUseExploreRecommendation` (_boolean_)
    
    Indicates whether the org has asset recommendation enabled ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `canUseJSLayoutOnMobile` (_boolean_)
    
    Indicates whether the org can use the JS engine to layout widgets in a dashboard on mobile apps ( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `canUseUnifiedAnalytics` (_boolean_)
    
    Indicates whether the org has unified analytics enabled ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `canUseWatchRecommendation` (_boolean_)
    
    Indicates whether the org has watch asset recommendation enabled ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `canUseWave` (_boolean_)
    
    Indicates whether the user can access Analytics ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `canUseWaveAnnotation` (_boolean_)
    
    Indicates whether the user can access annotations ( `true` ) or not ( `false` ).
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `canUseWaveSparkELT` (_boolean_)
    
    Indicates whether the user can access updated ELT features ( `true` ) or not ( `false` ).
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `canWriteToDataCloud` (_boolean_)
    
    Indicates whether the org has write access to Data 360 ( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `dmoCreationEnabled` (_boolean_)
    
    Indicates whether the org can create data model objects (DMO) in Data 360 ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `isWaveCommunitiesUser` (_boolean_)
    
    Indicates whether the user is an Analytics Communities user ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `orgCanViewTableau` (_boolean_)
    
    Indicates whether the org has view access to Tableau dashboards enabled ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `orgCanViewTableauWorkbook` (_boolean_)
    
    Indicates whether the org has view access to Tableau workbooks enabled ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `orgCanViewThumbnailsForOA` (_boolean_)
    
    Indicates whether the org has view access to thumbnails for Lightning Experience reports and dashboards enabled ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `orgHasAppFramework3_0` (_boolean_)
    
    Indicates whether the org has the App Framework 3.0 enabled ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `orgHasCustomFiscal` (_boolean_)
    
    Indicates whether the org has Analytics custom fiscal enabled ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `orgHasDataCloudReportingEnabled` (_boolean_)
    
    Indicates whether the org has Data 360 reporting enabled ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `orgHasEltOrchestration` (_boolean_)
    
    Indicates whether the org has ETL orchestration enabled ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `orgHasEtlOrchestration` (_boolean_) The current user has the permissions to use ETL Orchestration
*   `orgHasExploreInTableau` (_boolean_)
    
    Indicates whether the org has data exploration in Tableau enabled ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `orgHasFavorites` (_boolean_)
    
    Indicates whether the org has favorites enabled ( `true` ) or not ( `false` ).
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `orgHasFirebirdEditor` (_boolean_)
    
    Indicates whether the org has Recipes 3.0 enabled ( `true` ) or not ( `false` ).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `orgHasMobileOfflineEnabled` (_boolean_)
    
    Indicates whether the org has mobile offine enabled ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `orgHasOptimizedAppendEnabled` (_boolean_)
    
    Indicates whether the org has optimized append for recipes enabled ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `orgHasOptimizedUpdateEnabled` (_boolean_)
    
    Indicates whether the org has optimized update for recipes enabled ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `orgHasRecipeDirectData` (_boolean_)
    
    Indicates whether the org has access to data directly from recipes ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `orgHasRecipeFiscal` (_boolean_)
    
    Indicates whether the org has recipe fiscal configuration enabled ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `orgHasRecipeStagedData` (_boolean_)
    
    Indicates whether the org has access to staged data from recipes ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `orgHasTableauSeamlessAuth` (_boolean_)
    
    Indicates whether the org has token authentication for Tableau configured ( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `orgHasWatchEnabled` (_boolean_) Org has watch enabled
*   `orgHasWatchlistEnabled` (_boolean_)
    
    Indicates whether the org has watchlist enabled ( `true` ) or not ( `false` ).
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `orgHasWaveNullDimensionSAQLEnabled` (_boolean_)
    
    Indicates whether the org has null dimensions for CRM Analytics SAQL enabled ( `true` ) or not ( `false` ).
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `sdmCreationEnabled` (_boolean_)
    
    Indicates whether the org can create semantic models in Data 360 ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `secPredicateTranslEnabled` (_boolean_)
    
    Indicates whether the org has security predicate translation for writes to Data 360 enabled ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `specialGroupIdForOrg` (_boolean_)
    
    Indicates whether the org has a special group ID ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `userCanUseInsights` (_boolean_)
    
    Indicates whether the user can use Analytics ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `userCanViewRecipes` (_boolean_)
    
    Indicates whether the user has read-only access to recipes ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `userHasCdcReportingCreateReports` (_boolean_) User can create cdc reports
*   `userHasCdcReportingManageFolders` (_boolean_)
    
    Indicates whether the user can manage Data 360 report folders ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `userHasCdcReportingViewFolders` (_boolean_)
    
    Indicates whether the user can view Data 360 report folders ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `userHasCdcReportingViewReports` (_boolean_)
    
    Indicates whether the user can view Data 360 reports ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `userHasDataCloudReportingEnabled` (_boolean_)
    
    Indicates whether the user can export Data 360 reports enabled ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `userHasDataCloudTabluarDownload` (_boolean_)
    
    Indicates whether the user can export Data 360 data ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `userHasDataCloudTabularDownload` (_boolean_) User can export data cloud data
*   `userHasInsightsAdmin` (_boolean_) User perm to indicate if current user is insights app admin or not.
*   `userHasWatchEnabled` (_boolean_)
    
    Indicates whether the user has Analytics watch enabled ( `true` ) or not ( `false` ).
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `userUseInsightsAdmin` (_boolean_)
    
    Indicates whether the user is an CRM Analtyics admin ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### ConnectWaveScopeTypeEnum

Type of scope to be applied to a collection resource representation

Type: `string`.

Allowed values: `Browse`, `CreatedByMe`, `Favorites`, `IncludeAllPrivate`, `InsightsApplicationsICanEdit`, `Mru`, `SharedWithMe`.

### ConnectWaveSortOrderTypeEnum

Type of sort order to be applied to a collection resource representation

Type: `string`.

Allowed values: `App`, `CreatedBy`, `CreatedById`, `CreatedDate`, `FolderName`, `LastArchivedBy`, `LastArchivedDate`, `LastModified`, `LastModifiedBy`, `LastModifiedById`, `LastModifiedDate`, `Location`, `Mru`, `Name`, `Outcome`, `Owner`, `RefreshDate`, `RunDate`, `Status`, `Title`, `Type`.

### ConnectWaveAssetTypeEnum

The asset type. The default type is Dashboard.

_Available in: v36.0_

Type: `string`.

Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.

### DashboardCollection

A collection of Analytics dashboards.

*   `dashboards` (_array of Dashboard_)
    
    A collection of Analytics dashboards.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DashboardInput

Wave Dashboard asset input representation.

*   `clonedTemplateOrigin` (_string_) An optional template origin if the dashboard is cloned (logging purposes only)
*   `currentHistoryId` (_string_) The current saved history id to display for the dashboard
*   `dateVersion` (_integer_) Version of dates used by the dashboard.
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `folder` (_object_)
    
    AssetReferenceInput
    
    The folder in which this dashboard is stored.
    
    Required for POST, optional for PATCH
    
    _Available in: v44.0_
    
    Includes all fields of `AssetReferenceInput`.
    
*   `historyLabel` (_string_) An optional history label to tag the dashboard version being saved
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `layoutAutoSync` (_string_) If the dashboard has auto sync layouts set
*   `mobileDisabled` (_boolean_) If the dashboard is disabled on mobile.
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `semanticModels` (_array of MappedSdmInput_) List of semantic models (id, label, name per item). Set from client update request.
*   `state` (_object_)
    
    DashboardStateInput
    
    The state of the dashboard.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
    Includes all fields of `DashboardStateInput`.
    
*   `templateSourceId` (_string_) The source template ID or api name used to create the dashboard.
*   `templateValues` (_object_) The runtime template values to use during dashboard creation, as specified by the individual dashboard template.
    
    Additional properties: `object`.
    
*   `type` (_ConnectWaveAssetTypeEnum_)
*   `visibility` (_ConnectWaveAssetVisibilityType_)
*   `xmd` (_XmdInput_)

### Dashboard

An Analytics dashboard.

*   `allowPreview` (_boolean_)
    
    Indicates whether this dashboard is available for preview.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `clonedTemplateOrigin` (_string_)
    
    If the asset was cloned from an asset that was created from a template, this is the template origin of the original asset.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `currentHistoryId` (_string_)
    
    The current saved history to display for the dashboard. If null, the latest dashboard is displayed
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `dataset` (_AssetReference_)
    
    DEPRECATED A reference to the dataset used to create this lens.
    
    _Available in: v36.0–42.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference1_)
    
    The list of datasets used to create this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dateVersion` (_integer_)
    
    The version of dates used by the dashboard. Valid values are:
    
    *   `1`
    *   `2`
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `files` (_array of LensFile_)
    
    The list of files used to create this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `filesUrl` (_string (url)_)
    
    The URL for the files associated with the dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference1_)
    
    The folder that contains this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `historiesUrl` (_string (url)_)
    
    The URL for the dashboard histories associated with this dashboard.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `layoutAutoSync` (_string_, nullable)
    
    Indicates whether the dashboard has auto sync enabled for layouts( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `mobileDisabled` (_boolean_)
    
    Indicates whether the dashboard is disabled for mobile ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `refreshDate` (_string (date)_)
    
    The date of the most recent current dataset that is used by the dashboard, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `semanticModels` (_array of MappedSdm_, nullable)
    
    A list of sementic models for this dashboard.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `state` (_DashboardState_)
    
    The state of the dashboard
    
    _Available in: v36.0_
    
    _Filter group: Big_
    
*   `templateAssetSourceName` (_string_)
    
    If the asset was created from a template, this is the corresponding template asset developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `templateSourceId` (_string_)
    
    If the asset was created from a template, this is the corresponding template name or ID.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)  
    Allowed values: `Dashboard`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the asset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Limited`.
*   `visualizationType` (_string_)
    
    The visualization type used for this lens. Valid values are: Valid values are:
    
    *   `Bullet`
    *   `CalendarHeatMap`
    *   `Combo`
    *   `ComparisonTable`
    *   `Flatgauge`
    *   `Gantt`
    *   `Gauge`
    *   `HeatMap`
    *   `HorizontalBar`
    *   `HorizontalDot`
    *   `Line`
    *   `Matrix`
    *   `ParallelCoordinates`
    *   `Pie`
    *   `PivotTable`
    *   `Polargauge`
    *   `Pyramid`
    *   `Rating`
    *   `Scatter`
    *   `StackWaterfall`
    *   `StackedHorizontalBar`
    *   `StackedVerticalBar`
    *   `Time`
    *   `TimeBar`
    *   `TimeCombo`
    *   `ValuesTable`
    *   `VerticalBar`
    *   `VerticalDot`
    *   `Waterfall`
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AssetReference1

An Analytics asset reference.

This wraps the Base Asset Reference.

*   `description` (_string_)
    
    The image description.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `platformId` (_string_)
    
    The Slack platform ID.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `version` (_string_)
    
    The version of the source dashboard.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### WaveAssetBundle

The Analytics asset bundled with the associated metadata.

*   `asset` (_BaseWaveAsset_)
    
    The primary asset for the bundle.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `components` (_object_)
    
    The metadata of components for the bundle.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Additional properties: `BaseWaveAsset`.
    
*   `datasets` (_array of Dataset_)
    
    A list of datasets for the bundle.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only) ETag like field, readOnly, handy while caching.
*   `id` (_string_)
    
    The ID of the primary asset for the bundle.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sobjects` (_array of AssetReference1_)
    
    A list of sObjects for the bundle.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `xmds` (_object_)
    
    A list of xmds for the bundle.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `Xmd`.
    

### AssetRevertHistoryInput

The Analytics asset history to use for a revert request.

*   `historyId` (_string_, required)
    
    The required source history id for this asset to revert to.
    
    _Available in: v42.0_
    
*   `historyLabel` (_string_)
    
    The history label to tag the revert change with.
    
    _Available in: v42.0_
    

### AssetHistoryCollection

A collection of asset histories.

*   `histories` (_array of AssetHistory_)
    
    A list of asset histories
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AssetPublisherCollection

Representation for Wave Asset Publishers

*   `publishers` (_array of AssetPublisher_) The collection of asset publishers.

### AssetPublisher

The publisher of an Analytics asset.

*   `assetId` (_string_)
    
    The id for the asset
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The id for the asset publisher record.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `publisherUser` (_WaveUser_)
    
    The user in publish mode.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### ConnectWaveDashboardSavedViewType

The type of saved view.﻿

_Available in: v42.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Shared`, `User`.

### DashboardSavedViewCollection

A collection of Analytics dashboard saved views.

*   `eTag` (_string_, read-only) ETag like field, readOnly, handy while caching.
*   `savedViews` (_array of DashboardSavedView_)
    
    A collection of dashboard saved views.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### DashboardSavedViewInput

A saved view for an Analytics dashboard.

*   `isInitial` (_boolean_)
    
    Indicates whether the view is the initial view when loading the dashboard or not.
    
    _Available in: v42.0_
    
*   `label` (_string_, required)
    
    The saved view label.
    
    _Available in: v42.0_
    
*   `pageId` (_string_, required)
    
    The dashboard page id this saved view applies to.
    
    _Available in: v42.0_
    
*   `state` (_DashboardSavedViewStateInput_, required)
    
    The selections and filters to apply to the dashboard.
    
    _Available in: v42.0_
    
*   `type` (_string_)
    
    ConnectWaveDashboardSavedViewType
    
    The type of saved view.﻿
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Shared`, `User`.

### DashboardSavedView

A saved view for an Analytics dashboard.

*   `eTag` (_string_, read-only) ETag like field, readOnly, handy while caching.
*   `id` (_string_)
    
    The saved view id.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `isInitial` (_boolean_)
    
    Indicates whether the view is the initial view when loading the dashboard or not.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The saved view label.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `pageId` (_string_)
    
    The id of dashboard page this saved view loads on the dashboard.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `state` (_DashboardSavedViewState_)
    
    The selections and filters that were applied directly to the dashboard.
    
    _Available in: v42.0_
    
    _Filter group: Big_
    
*   `type` (_string_)
    
    ConnectWaveDashboardSavedViewType
    
    The type of saved view.﻿
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Shared`, `User`.

### DashboardSavedViewInitial

The initial saved view of an Analytics dashboard.

*   `eTag` (_string_, read-only) ETag like field, readOnly, handy while caching.
*   `userViewCount` (_integer_)
    
    The number of views saved by the current user on the dashboard.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `view` (_DashboardSavedView_)
    
    The user or shared saved view to initially apply to the dashboard.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### DataConnectorTypeCollection

A collection of Analytics data connector types.

*   `types` (_array of DataConnectorType_)
    
    A list of Analytics connector types.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### ConnectWaveConnectorCategoryEnum

Category/capability for EA connector

Type: `string`.

Allowed values: `AdvancedPropertiesSupport`, `BatchRead`, `Direct`, `FileBased`, `FilterSupport`, `MuleSoft`, `Output`, `Private`.

### ConnectWaveDataConnectorTypeEnum

The type of Analytics connector. Valid values are:

*   `AmazonAthena`
*   `AmazonRedshiftOutput`
*   `AmazonS3`
*   `AmazonS3Output`
*   `AmazonS3Private`
*   `AwsRdsAuroraMySQL`
*   `AwsRdsAuroraPostgres`
*   `AwsRdsMariaDB`
*   `AwsRdsMySQL`
*   `AwsRdsPostgres`
*   `AwsRdsPostgresPrivate`
*   `AwsRdsSqlServer`
*   `AzureDataLakeGen2Output`
*   `AzureSqlDatabase`
*   `AzureSqlDatawarehouse`
*   `Databricks (Beta)`
*   `GoogleAnalytics4`
*   `GoogleBigQuery`
*   `GoogleBigQueryDirect`
*   `GoogleBigQueryStandardSQL`
*   `GoogleSpanner`
*   `HerokuPostgres`
*   `HubSpot`
*   `MarketoV2`
*   `NetSuite`
*   `OracleEloqua`
*   `Redshift`
*   `RedshiftPrivate`
*   `SalesforceExternal`
*   `SalesforceMarketingCloudOAuth2`
*   `SapHanaCloud`
*   `SfdcLocal`
*   `SnowflakeComputing`
*   `SnowflakeDirect`
*   `SnowflakeOutput`
*   `SnowflakePrivate`
*   `SnowflakePrivateOutput`
*   `TableauOnline`
*   `TableauHyperOutput`
*   `Zendesk`

.

_Available in: v39.0_

_Filter group: Small_

Type: `string`.

Allowed values: `ActCRM`, `ActOn`, `AdobeAnalytics`, `AmazonAthena`, `AmazonDynamoDB`, `AmazonRedshiftOutput`, `AmazonS3`, `AmazonS3Output`, `AmazonS3Private`, `AwsMarketplace`, `AwsRdsAuroraMySQL`, `AwsRdsAuroraPostgres`, `AwsRdsMariaDB`, `AwsRdsMySQL`, `AwsRdsOracle`, `AwsRdsPostgres`, `AwsRdsPostgresPrivate`, `AwsRdsSqlServer`, `AzureCosmosDB`, `AzureDataLakeGen2Output`, `AzureSqlDatabase`, `AzureSqlDatawarehouse`, `AzureTable`, `Cassandra`, `CdpDirect`, `DataCloudOutput`, `Databricks`, `GoogleAds`, `GoogleAnalytics4`, `GoogleBigQuery`, `GoogleBigQueryDirect`, `GoogleBigQueryStandardSQL`, `GoogleSheets`, `GoogleSpanner`, `HerokuPostgres`, `HubSpot`, `IbmCloudSqlQuery`, `MarkLogic`, `MarketoV2`, `MicrosoftAdvertising`, `MicrosoftDynamics365`, `MongoDB`, `MulesoftAnaplan`, `MulesoftConcur`, `MulesoftHubSpot`, `MulesoftMarkLogic`, `MulesoftMongoDB`, `MulesoftMySQL`, `MulesoftOracle`, `MulesoftServiceNow`, `MulesoftSqlServer`, `MulesoftWorkday`, `MulesoftZuora`, `NetSuite`, `OracleEloqua`, `Redshift`, `RedshiftPrivate`, `SalesforceEinsteinAnalytics`, `SalesforceExternal`, `SalesforceMarketingCloudFull`, `SalesforceMarketingCloudOAuth2`, `SalesforceOutput`, `SalesforceReport`, `SapConcur`, `SapHanaCloud`, `ServiceNow`, `SfdcLocal`, `SnowflakeComputing`, `SnowflakeDirect`, `SnowflakeOutput`, `SnowflakePrivate`, `SnowflakePrivateOutput`, `TableauHyperOutput`, `TableauOnline`, `VeevaVault`, `Zendesk`, `ZohoCRM`.

### DataConnectorCollection

A collection of Analytics data connectors.

*   `dataConnectors` (_array of DataConnector_)
    
    A list of Analytics connectors.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `stats` (_ConnectionsStats_)
    
    The statistics information for all Analytics connectors.
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    A URL for the collection.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### DataConnectorInput

An Analytics data connector.

*   `connectionProperties` (_array of DataConnectorPropertyInput_)
    
    The list of connection properties for the Analytics connector.
    
    Required for POST and PATCH (can be an empty list)
    
    _Available in: v39.0_
    
*   `connectorHandler` (_string_)
    
    ConnectWaveDataConnectorHandlerEnum
    
    The type of Analytics connector. Valid values are:
    
    *   `AmazonAthena`
    *   `AmazonRedshiftOutput`
    *   `AmazonS3`
    *   `AmazonS3Output`
    *   `AmazonS3Private`
    *   `AwsRdsAuroraMySQL`
    *   `AwsRdsAuroraPostgres`
    *   `AwsRdsMariaDB`
    *   `AwsRdsMySQL`
    *   `AwsRdsPostgres`
    *   `AwsRdsPostgresPrivate`
    *   `AwsRdsSqlServer`
    *   `AzureDataLakeGen2Output`
    *   `AzureSqlDatabase`
    *   `AzureSqlDatawarehouse`
    *   `Databricks (Beta)`
    *   `GoogleAnalytics4`
    *   `GoogleBigQuery`
    *   `GoogleBigQueryDirect`
    *   `GoogleBigQueryStandardSQL`
    *   `GoogleSpanner`
    *   `HerokuPostgres`
    *   `HubSpot`
    *   `MarketoV2`
    *   `NetSuite`
    *   `OracleEloqua`
    *   `Redshift`
    *   `RedshiftPrivate`
    *   `SalesforceExternal`
    *   `SalesforceMarketingCloudOAuth2`
    *   `SapHanaCloud`
    *   `SfdcLocal`
    *   `SnowflakeComputing`
    *   `SnowflakeDirect`
    *   `SnowflakeOutput`
    *   `SnowflakePrivate`
    *   `SnowflakePrivateOutput`
    *   `TableauOnline`
    *   `TableauHyperOutput`
    *   `Zendesk`
    
    .
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v52.0_
    
      
    Allowed values: `Base`, `Infa`, `Legacy`.
*   `connectorType` (_string_)
    
    ConnectWaveDataConnectorTypeEnum
    
    For a full list of the data connector types, see the enum description .
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ActCRM`, `ActOn`, `AdobeAnalytics`, `AmazonAthena`, `AmazonDynamoDB`, `AmazonRedshiftOutput`, `AmazonS3`, `AmazonS3Output`, `AmazonS3Private`, `AwsMarketplace`, `AwsRdsAuroraMySQL`, `AwsRdsAuroraPostgres`, `AwsRdsMariaDB`, `AwsRdsMySQL`, `AwsRdsOracle`, `AwsRdsPostgres`, `AwsRdsPostgresPrivate`, `AwsRdsSqlServer`, `AzureCosmosDB`, `AzureDataLakeGen2Output`, `AzureSqlDatabase`, `AzureSqlDatawarehouse`, `AzureTable`, `Cassandra`, `CdpDirect`, `DataCloudOutput`, `Databricks`, `GoogleAds`, `GoogleAnalytics4`, `GoogleBigQuery`, `GoogleBigQueryDirect`, `GoogleBigQueryStandardSQL`, `GoogleSheets`, `GoogleSpanner`, `HerokuPostgres`, `HubSpot`, `IbmCloudSqlQuery`, `MarkLogic`, `MarketoV2`, `MicrosoftAdvertising`, `MicrosoftDynamics365`, `MongoDB`, `MulesoftAnaplan`, `MulesoftConcur`, `MulesoftHubSpot`, `MulesoftMarkLogic`, `MulesoftMongoDB`, `MulesoftMySQL`, `MulesoftOracle`, `MulesoftServiceNow`, `MulesoftSqlServer`, `MulesoftWorkday`, `MulesoftZuora`, `NetSuite`, `OracleEloqua`, `Redshift`, `RedshiftPrivate`, `SalesforceEinsteinAnalytics`, `SalesforceExternal`, `SalesforceMarketingCloudFull`, `SalesforceMarketingCloudOAuth2`, `SalesforceOutput`, `SalesforceReport`, `SapConcur`, `SapHanaCloud`, `ServiceNow`, `SfdcLocal`, `SnowflakeComputing`, `SnowflakeDirect`, `SnowflakeOutput`, `SnowflakePrivate`, `SnowflakePrivateOutput`, `TableauHyperOutput`, `TableauOnline`, `VeevaVault`, `Zendesk`, `ZohoCRM`.
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `folder` (_AssetReferenceInput_)
    
    The folder for the live connector.
    
    _Available in: v49.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `targetConnector` (_AssetReferenceInput_)
    
    The target connector associated with the current source connector.
    
    _Available in: v50.0_
    

### DataConnector

An Analytics data connector.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `connectionProperties` (_array of ConnectionPropertyValue_)
    
    The connection properties. These are name and value pairs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `connectorHandler` (_string_)
    
    ConnectWaveDataConnectorHandlerEnum
    
    The connector handler associated with the Analytics connector.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Base`, `Infa`, `Legacy`.
*   `connectorType` (_string_)
    
    ConnectWaveDataConnectorTypeEnum
    
    The type of Analytics connector. Valid values are:
    
    *   `AmazonAthena`
    *   `AmazonRedshiftOutput`
    *   `AmazonS3`
    *   `AmazonS3Output`
    *   `AmazonS3Private`
    *   `AwsRdsAuroraMySQL`
    *   `AwsRdsAuroraPostgres`
    *   `AwsRdsMariaDB`
    *   `AwsRdsMySQL`
    *   `AwsRdsPostgres`
    *   `AwsRdsPostgresPrivate`
    *   `AwsRdsSqlServer`
    *   `AzureDataLakeGen2Output`
    *   `AzureSqlDatabase`
    *   `AzureSqlDatawarehouse`
    *   `Databricks (Beta)`
    *   `GoogleAnalytics4`
    *   `GoogleBigQuery`
    *   `GoogleBigQueryDirect`
    *   `GoogleBigQueryStandardSQL`
    *   `GoogleSpanner`
    *   `HerokuPostgres`
    *   `HubSpot`
    *   `MarketoV2`
    *   `NetSuite`
    *   `OracleEloqua`
    *   `Redshift`
    *   `RedshiftPrivate`
    *   `SalesforceExternal`
    *   `SalesforceMarketingCloudOAuth2`
    *   `SapHanaCloud`
    *   `SfdcLocal`
    *   `SnowflakeComputing`
    *   `SnowflakeDirect`
    *   `SnowflakeOutput`
    *   `SnowflakePrivate`
    *   `SnowflakePrivateOutput`
    *   `TableauOnline`
    *   `TableauHyperOutput`
    *   `Zendesk`
    
    .
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ActCRM`, `ActOn`, `AdobeAnalytics`, `AmazonAthena`, `AmazonDynamoDB`, `AmazonRedshiftOutput`, `AmazonS3`, `AmazonS3Output`, `AmazonS3Private`, `AwsMarketplace`, `AwsRdsAuroraMySQL`, `AwsRdsAuroraPostgres`, `AwsRdsMariaDB`, `AwsRdsMySQL`, `AwsRdsOracle`, `AwsRdsPostgres`, `AwsRdsPostgresPrivate`, `AwsRdsSqlServer`, `AzureCosmosDB`, `AzureDataLakeGen2Output`, `AzureSqlDatabase`, `AzureSqlDatawarehouse`, `AzureTable`, `Cassandra`, `CdpDirect`, `DataCloudOutput`, `Databricks`, `GoogleAds`, `GoogleAnalytics4`, `GoogleBigQuery`, `GoogleBigQueryDirect`, `GoogleBigQueryStandardSQL`, `GoogleSheets`, `GoogleSpanner`, `HerokuPostgres`, `HubSpot`, `IbmCloudSqlQuery`, `MarkLogic`, `MarketoV2`, `MicrosoftAdvertising`, `MicrosoftDynamics365`, `MongoDB`, `MulesoftAnaplan`, `MulesoftConcur`, `MulesoftHubSpot`, `MulesoftMarkLogic`, `MulesoftMongoDB`, `MulesoftMySQL`, `MulesoftOracle`, `MulesoftServiceNow`, `MulesoftSqlServer`, `MulesoftWorkday`, `MulesoftZuora`, `NetSuite`, `OracleEloqua`, `Redshift`, `RedshiftPrivate`, `SalesforceEinsteinAnalytics`, `SalesforceExternal`, `SalesforceMarketingCloudFull`, `SalesforceMarketingCloudOAuth2`, `SalesforceOutput`, `SalesforceReport`, `SapConcur`, `SapHanaCloud`, `ServiceNow`, `SfdcLocal`, `SnowflakeComputing`, `SnowflakeDirect`, `SnowflakeOutput`, `SnowflakePrivate`, `SnowflakePrivateOutput`, `TableauHyperOutput`, `TableauOnline`, `VeevaVault`, `Zendesk`, `ZohoCRM`.
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference1_)
    
    The folder for the live connection.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `ingestionSchedule` (_Schedule_)
    
    Schedule for the Analytics connector data sync.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `targetConnector` (_AssetReference1_)
    
    The target connector associated with the current source connector.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `dataConnector`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DataConnectorStatus

The status for an Analytics data connector.

*   `message` (_string_)
    
    Message from testing a connection status.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ConnectWaveDataConnectorStatusEnum
    
    Result from testing the Analytics connector.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Failure`, `Success`.
*   `url` (_string (url)_)
    
    The URL for the data connector status.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    

### RestoreDatasetVersion

The message returned for an Analytics data connector ingest request or an Analytics dataset version update request.

*   `message` (_string_)
    
    The message result of the Analytics connector data sync request or the restore dataset version.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the status of the request.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    

### SourceObjectCollection

A collection of source objects for an Analytics data connector.

*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of source objects in the collection.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `sourceObjects` (_array of SourceObject_)
    
    A list of source objects.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of elements in the collection, irrespective of the page.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### SourceObject

A source object for an Analytics data connector.

*   `accessDeniedReason` (_string_)
    
    If this source object is inaccessible, this property contains a message describing the reason.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `accessible` (_boolean_)
    
    If this property is present and `false` , the source object is inaccessible and can’t be synced. Check the accessDeniedReason property for more information.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `connectorLabel` (_string_)
    
    The label of this source object. The specifics depend on the connector type.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `dataConnector` (_AssetReference1_)
    
    A reference to the data connector that the source object belongs to.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `dataPreviewUrl` (_string (url)_)
    
    The URL to retrieve the data preview associated with this source object.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `dataUrl` (_string_)
    
    The URL to get the data associated with this source object.
    
    _Available in: v39.0–39.0_
    
    _Filter group: Small_
    
*   `fieldsUrl` (_string (url)_)
    
    The URL to get the list of source fields that this source object has.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The external name of this source object. The specifics depend on the connector type.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `replicated` (_boolean_)
    
    Indicates whether this source object is synced in Analytics ( `true` ) or not ( `false` ).
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get this source object.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### SourceObjectData

The data retrieved from a source object given a list of fields and advanced properties.

*   `dataListJson` (_string_)
    
    The JSON representation, as a string, for data preview to show.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get this Source Object Data.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### SourceObjectDataInput

The request to retrieve data from a source object given a list of fields and advanced properties.

*   `advancedProperties` (_array of AdvancedPropertyValueInput_)
    
    A list of user-specified advanced properties associated with this source object.
    
    _Available in: v40.0_
    
*   `sourceObjectFields` (_array of string_, required)
    
    A list of fields used to filter the results returned in the response.
    
    _Available in: v40.0_
    
      
    Minimum items: 1.

### SourceFieldCollection

A collection of fields for a source object.

*   `dataConnector` (_AssetReference1_)
    
    A reference to the data connector that the fields belong to.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `fields` (_array of AbstractField_)
    
    A list of Source Fields.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `sourceObjectName` (_string_)
    
    The name of the source object that the fields belong to.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    URL to get the collection.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### ConnectJobTypeEnum

Valid Einstein Analytics job type values.

Type: `string`.

Allowed values: `DataCloudRecipe`, `DataSync`, `FileUpload`, `Internal`, `Orchestrated`, `Recipe`, `Recipe_V3`, `Report`, `Restore`, `User`.

### ConnectAnalyticsLicenseTypeEnum

The Analytics license type. Valid values are:

*   `Cdp` (Data 360)
*   `DataPipelineQuery` (Data Pipeline Query)
*   `EinsteinAnalytics` (CRM Analytics)
*   `IntelligentApps` (Intelligent Apps)
*   `Sonic` (Salesforce Data Pipeline)

_Available in: v51.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Cdp`, `DataPipelineQuery`, `EinsteinAnalytics`, `IntelligentApps`, `MulesoftDataPath`, `Sonic`.

### ConnectWaveDataflowJobStatusEnum

The status of the job runnsing the node.

_Available in: v57.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Cancelled`, `Failure`, `Preprocessing`, `Queued`, `Running`, `Success`, `Warning`.

### DataflowJobCollection

A collection of Analytics dataflow jobs.

*   `dataflowJobs` (_array of DataflowJob_)
    
    A list of dataflow jobs.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of results.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### DataflowJobInput

An Analytics dataflow job.

*   `command` (_string_, required)
    
    ConnectDataflowJobCommandEnum
    
    Dataflow job command.
    
    _Available in: v42.0_
    
      
    Allowed values: `Start`, `Stop`.
*   `dataflowId` (_string (Id)_)
    
    The dataflow ID.
    
    ; only required when the command is Start
    
    _Available in: v42.0_
    
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    

### DataflowJob

An Analytics dataflow job.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataflow` (_AssetReference_)
    
    The recipe or dataflow run by this dataflow job.
    
    _Available in: v42.0–45.0_
    
    , Removed in 46.0
    
    _Filter group: Small_
    
*   `dataflowVersionId` (_string_, nullable)
    
    The recipe or dataflow version ID the dataflow job ran against.
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `duration` (_integer_)
    
    The run time, in seconds, of a dataflow job.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `endDate` (_string (date)_)
    
    The end time of a job’s execution.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
    
    The events for this dataflow job.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `executedDate` (_string (date)_, nullable)
    
    The start date and time of a job’s execution.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `inputNodes` (_DataflowNodeCollection_)
    
    The input nodes for this dataflow job.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `jobType` (_string_)
    
    ConnectJobTypeEnum
    
    The type of job.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `DataCloudRecipe`, `DataSync`, `FileUpload`, `Internal`, `Orchestrated`, `Recipe`, `Recipe_V3`, `Report`, `Restore`, `User`.
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `licenseAttributes` (_LicenseAttributes_)
    
    The Analytics license type and other properties.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `message` (_string_, nullable)
    
    The error or informational message of a dataflow job.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextRunDate` (_string (date)_)
    
    The next time to run a job.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `nodesUrl` (_string (url)_)
    
    The URL to the collection of dataflow job nodes.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `outputNodes` (_DataflowNodeCollection_)
    
    The output nodes for this dataflow job.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `progress` (_number (double)_)
    
    The progress of a job.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `retryCount` (_integer_)
    
    The number of retries for a job.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `source` (_AssetReference1_)
    
    The source of a job.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `startDate` (_string (date)_)
    
    The start date of the dataflow job.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ConnectWaveDataflowJobStatusEnum
    
    The runtime status of a dataflow job.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `Failure`, `Preprocessing`, `Queued`, `Running`, `Success`, `Warning`.
*   `syncDataflows` (_DataflowCollection_)
    
    The dataflows to sync when the job is triggered.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `transformNodes` (_DataflowNodeCollection_)
    
    The transform nodes for this dataflow job.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `DataflowJob`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `waitTime` (_integer_, nullable)
    
    The wait time in seconds before the start of a dataflow job execution.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### DataflowJobNodeCollection

The collection of nodes for an Analytics dataflow job.

*   `nodes` (_array of DataflowJobNode_)
    
    A list of dataflow job nodes.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### DataflowJobNode

A node in a dataflow job.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `duration` (_integer_)
    
    The run time in seconds of a node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `errorLogUrl` (_string_, nullable)
    
    The URL to download the error log blob.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `inputRows` (_NodeRowCount_)
    
    The count of input rows to a node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `message` (_string_, nullable)
    
    The error or informational message of a node
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nodeType` (_string_)
    
    ConnectWaveEltNodeActionEnum
    
    The node type.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Append`, `Augment`, `BinDigest`, `ComputeExpression`, `ComputeRelative`, `CsvDigest`, `Dataset`, `DeleteRows`, `Delta`, `Digest`, `Dim2Mea`, `Export`, `Filter`, `Flatten`, `IndexDim`, `Internal`, `Prediction`, `RecipeExport`, `RecipeTransforms`, `Register`, `SfdcFetch`, `SliceDataset`, `SobjectDigest`, `Update`.
*   `outputRows` (_NodeRowCount_)
    
    The count of output rows to a node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `startDate` (_string (date)_)
    
    The start date of a node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ConnectWaveDataflowJobNodeStatusEnum
    
    The run-time status of the node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aborted`, `Error`, `Pending`, `Running`, `Success`, `Warning`.
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `DataflowJobNode`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ConnectWaveDataflowJobNodeStageStatusEnum

The status of the stage.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Failed`, `Succeeded`.

### DataflowJobNodeStageCollection

The collection of stages for an Analytics dataflow job node.

*   `dataflowjobId` (_string (Id)_) The ID of the associated DataflowJob.
*   `dataflowJobId` (_string (Id)_)
    
    The ID of the dataflow job.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `executionPlanId` (_string (Id)_, nullable)
    
    The ID of the execution plan, where the execution plan is a recipe.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `foundCount` (_integer_, nullable)
    
    The number of stages found for the node, only present in batch mode.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    For pagination, the URL to the next page of stages. Returns `null` if there aren't more pages.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `nodeId` (_string (Id)_)
    
    The ID of the dataflow job node.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `notFoundStageIds` (_array of string_, nullable)
    
    A list of stage Ids that weren't found. Only present in batch mode. Returns an empty list if all Ids are found.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `requestedStageIds` (_array of string_, nullable)
    
    A list of requested stage Ids. Only present in batch mode.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `stages` (_array of DataflowJobNodeStage_)
    
    A list of the stages.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `totalStages` (_integer_, nullable)
    
    The total number of stages for the node.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for this collection of dataflow job node stages.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    

### DataflowJobNodeStage

A stage in a dataflow job node.

*   `allParentStageIds` (_array of string_, nullable)
    
    A list of all the parent stage IDs.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_, nullable)
    
    The creation date for the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `dataflowjobId` (_string (Id)_) The ID of the associated DataflowJob.
*   `dataflowJobId` (_string (Id)_)
    
    The ID of the dataflow job.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `durationMillis` (_integer (int64)_, nullable)
    
    The duration of the stage in milliseconds.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `failureReason` (_string_, nullable)
    
    The failure reason if the stage failed.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last modified date for the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `nodeId` (_string (Id)_)
    
    The ID of the node.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `parentStageIds` (_array of string_, nullable)
    
    The list of immediate parent stage Ids.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `recipeNodeApiNames` (_array of string_, nullable)
    
    The recipe node API names associated with the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `rowsIn` (_integer (int64)_, nullable)
    
    The number of input rows processed by the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `rowsOut` (_integer (int64)_, nullable)
    
    The number of output rows produced by the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `stageId` (_string_)
    
    The Spark engine stage ID.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `stageMetricsJson` (_array of string_, nullable)
    
    The full stage metrics as JSON. Only included in a single stage GET
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ConnectWaveDataflowJobNodeStageStatusEnum
    
    The status of the stage.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Failed`, `Succeeded`.
*   `url` (_string (url)_, nullable)
    
    The URL for the stage.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    

### DataflowJobNodeStageParents

The parent information for a dataflow job node stage.

*   `allParentStageIds` (_array of string_, nullable)
    
    A list of all the parent stage IDs.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `dataflowjobId` (_string (Id)_) The ID of the associated DataflowJob.
*   `dataflowJobId` (_string (Id)_)
    
    The ID of the dataflow job.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `nodeId` (_string (Id)_) The ID of the associated DataflowJobNode.
*   `parentStageIds` (_array of string_, nullable)
    
    The list of immediate parent stage Ids.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `stageId` (_string_)
    
    The Spark engine stage ID.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    

### DataflowCollection

A collection of Analytics dataflows.

*   `dataflows` (_array of Dataflow_)
    
    A collection of dataflows.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### Dataflow

An Analytics dataflow.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `current` (_DataflowVersion_)
*   `definition` (_DataflowDefinition_)
    
    The representation of the dataflow nodes.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `emailNotificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Valid types of email notification levels you can set.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `historiesUrl` (_string (url)_, nullable)
    
    The URL that retrieves the dataflow histories associated with this dataflow.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date)_, nullable)
    
    The time of the next scheduled run, in ISO8601 date format.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `scheduleAttributes` (_string_, nullable)
    
    The schedule details for the dataflow, which includes the frequency and start time.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `Dataflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DataflowInput

Wave Dataflow input representation

*   `definition` (_DataflowDefinitionInput_) Dataflow definition
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `historyLabel` (_string_) An optional history label to tag the dataflow version being saved
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    

### ConnectWaveDatasetTypeEnum

The types that a dataset can be

Type: `string`.

Allowed values: `Default`, `Live`, `StagedData`, `Trended`.

### ConnectWaveSortOrderEnum

Ordering applied to ConnectWaveSortOrderTypeEnum

Type: `string`.

Allowed values: `Ascending`, `Descending`.

### ConnectWaveDatasetSortOrderTypeEnum

Property names that can be sorted in dataset collection API

Type: `string`.

Allowed values: `ConnectionName`, `CreatedBy`, `CreatedDate`, `LastModified`, `LastQueried`, `LastRefreshed`, `Mru`, `Name`, `TotalRows`.

### DatasetCollection

A collection of datasets.

*   `datasets` (_array of Dataset_)
    
    The list of datasets available to the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    The URL to retrieve the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection, including all pages.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_, nullable)
    
    The URL to retrieve the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DatasetInput

An Analytics dataset.

*   `currentVersionId` (_string (Id)_)
    
    DEPRECATED The 18-character ID of the current version of this dataset.
    
    _Available in: v36.0–40.0_
    
*   `datasetType` (_string_, required)
    
    ConnectWaveDatasetTypeEnum
    
    The type of the dataset.
    
    _Available in: v50.0_
    
      
    Allowed values: `Default`, `Live`, `StagedData`, `Trended`.
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `folder` (_AssetReferenceInput_)
    
    The 18-character ID of the folder that contains the dataset.
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `liveConnection` (_LiveConnectionInput_)
    
    The live connection details for the dataset.
    
    _Available in: v50.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `userXmd` (_XmdInput_)
    
    The user XMD associated with this dataset.
    
    _Available in: v39.0_
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the dataset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
      
    Allowed values: `All`, `Limited`.

### Dataset

An Analytics dataset.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `clientShardsUrl` (_string (url)_)
    
    The URL for the dataset shards.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `currentVersionCreatedBy` (_WaveUser_)
    
    The creator of the current version of the dataset. Only returned if the filterGroup input parameter is set to `Supplemental` .
    
    _Available in: v36.0_
    
*   `currentVersionCreatedDate` (_string (date)_)
    
    The time at which the current version of the dataset was created, in ISO8601 date format. Only returned if the filterGroup input parameter is set to `Supplemental` .
    
    _Available in: v36.0_
    
*   `currentVersionId` (_string (Id)_)
    
    The 18-character ID of the current dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `currentVersionLastModifiedBy` (_WaveUser_)
    
    The user who last updated the current version of the dataset. Only returned if the filterGroup input parameter is set to `Supplemental` .
    
    _Available in: v36.0_
    
*   `currentVersionLastModifiedDate` (_string (date)_)
    
    The last time the current version of the dataset was modified, in ISO8601 date format. Only returned if the filterGroup input parameter is set to `Supplemental` .
    
    _Available in: v36.0_
    
*   `currentVersionPredicate` (_SecurityPredicate_)
    
    The security predicate information for the current version of the dataset.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `currentVersionSharingInheritance` (_SharingInheritance_)
    
    The sharing inheritance information for the current version of the dataset.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `currentVersionSupportsNewDates` (_boolean_)
    
    Indicates whether the current dataset version supports new date formats ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `currentVersionTotalRowCount` (_integer (int64)_)
    
    The total number of rows in the dataset.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `currentVersionTotalRows` (_integer_)
    
    The total number of rows in the dataset.
    
    _Available in: v42.0–52.0_
    
*   `currentVersionUrl` (_string (url)_)
    
    The URL for the current dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataRefreshDate` (_string (date)_)
    
    The last time this dataset was updated.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `datasetType` (_string_)
    
    ConnectWaveDatasetTypeEnum
    
    The type of the dataset.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Default`, `Live`, `StagedData`, `Trended`.
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference1_)
    
    The reference to the folder in which this dataset is stored.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastQueriedDate` (_string (date)_)
    
    The last time this dataset was queried.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `licenseAttributes` (_LicenseAttributes_)
    
    The Analytics license attributes associated with this dataset.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `liveConnection` (_LiveConnection_)
    
    The live connection details for the dataset.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `Dataset`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `userXmd` (_Xmd_)
    
    The associated user XMD.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `versionsUrl` (_string (url)_)
    
    The URL for dataset versions.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the dataset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Limited`.

### DatasetVersionCollection

A collection of versions for an Analytics dataset.

*   `url` (_string (url)_)
    
    The URL to retrieve the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `versions` (_array of DatasetVersion_)
    
    The collection of dataset versions for a particular dataset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### RestoreDatasetVersionInput

A specific version to restore an Analytics dataset to.

*   `sourceVersion` (_AssetReferenceInput_, required)
    
    The source version to restore.
    
    _Available in: v41.0_
    

### DatasetVersion

A specific version of an Analytics dataset.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataset` (_AssetReference1_)
    
    A reference to the dataset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `files` (_array of WaveFileMetadata_)
    
    The list of information about the data files that make up the dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `filesUrl` (_string (url)_)
    
    The URL of the files resource for this dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `predicate` (_string_)
    
    The row-level security predicate. Only returned if the predicate is set in the input request.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `predicateVersion` (_number (double)_)
    
    The version of the row-level security predicate. Only returned if the predicate is set in the input request.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `securityCoverageUrl` (_string (url)_)
    
    The dataset sharing inheritance coverage information resource.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sharingSource` (_AssetReference1_)
    
    The entity from which sharing rules will be inherited for the dataset version.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `source` (_AssetReference1_)
    
    The parent dataflow or file for the dataset version..
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `supportsNewDates` (_boolean_) Dataset version supports new date format
*   `totalRowCount` (_integer (int64)_)
    
    The total number of rows for the dataset version.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `totalRows` (_integer_)
    
    The total number of rows for the dataset version.
    
    _Available in: v40.0–52.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `DatasetVersion`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `xmdMain` (_Xmd_)
    
    The Xmd for this dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `xmdsUrl` (_string (url)_)
    
    The URL of the Xmd collection resource for this dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DatasetVersionInput

A specific version of an Analytics dataset.

*   `isComplete` (_boolean_)
    
    Indicates whether the Dataset Version is complete or not.
    
    _Available in: v36.0_
    
*   `predicate` (_string_)
    
    The row level security predicate to be applied to this Dataset Version.
    
    _Available in: v36.0_
    
*   `sharingSource` (_AssetReferenceInput_)
    
    Entity from which sharing rules should be inherited.
    
    _Available in: v40.0_
    
*   `totalRowCount` (_number (int64)_) The total number of rows for the dataset version
*   `totalRows` (_integer_)
    
    The total number of rows that make up the dataset version.
    
    _Available in: v36.0_
    

### XmdMetadataCollection

A collection of Analytics Xmd metadata.

*   `url` (_string (url)_)
    
    The location of the Xmd collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `xmds` (_array of XmdMetadata_)
    
    The list of Xmd resources.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ConnectWaveXmdTypeEnum

The type of Xmd.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Asset`, `Main`, `System`, `User`.

### XmdInput

The extended metadata (Xmd) for an Analytics dataset version.

*   `dataset` (_XmdDatasetInput_)
    
    Locale-specific information about the Dataset represented by this Xmd.
    
    _Available in: v36.0_
    
*   `dates` (_array of XmdDateInput_)
    
    A list of dates with formatting information.
    
    _Available in: v36.0_
    
*   `derivedDimensions` (_array of XmdDerivedDimensionInput_)
    
    A list of derived dimensions with formatting information.
    
    _Available in: v36.0_
    
*   `derivedMeasures` (_array of XmdDerivedMeasureInput_)
    
    A list of derived measures with formatting information.
    
    _Available in: v36.0_
    
*   `dimensions` (_array of XmdDimensionInput_)
    
    A list of dimensions with formatting information.
    
    _Available in: v36.0_
    
*   `measures` (_array of XmdMeasureInput_)
    
    A list of measures with formatting information.
    
    _Available in: v36.0_
    
*   `organizations` (_array of XmdOrganizationInput_)
    
    A list of organizations for multi-organization support.
    
    _Available in: v36.0_
    
*   `showDetailsDefaultFields` (_array of string_)
    
    An ordered list of dimensions and measures. Represents the default order to show them in the UI.
    
    _Available in: v36.0_
    

### Dependency

An Analytics asset dependency.

*   `assetSharingUrl` (_string (url)_)
    
    The sharing URL for an asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `components` (_DependencyCollection_)
    
    The components that depend on the asset.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `dashboards` (_DependencyCollection_)
    
    The dashboards that depend on the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `datasets` (_DependencyCollection_)
    
    The datasets that depend on the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference1_)
    
    The folder containing the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18-character asset ID.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isArchived` (_boolean_)
    
    Indicates whether the asset is archived ( `true` ) or not ( `false` ).
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_)
    
    The time at which the asset was last accessed.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last modified the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lenses` (_DependencyCollection_)
    
    The lenses that depend on the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `recipes` (_DependencyCollection_)
    
    The recipes that depend on the asset.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The URL to retrieve the definition of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `workflows` (_DependencyCollection_)
    
    The dataflows that depend on the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### WaveFolderCollection

A collection of Analytics folders.

*   `folders` (_array of WaveFolder_)
    
    A list of folders or applications.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    The URL for the next page of content in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_, nullable)
    
    The total count of the elements in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL for the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### BaseWaveFolderInput

The base Analytics folder asset.

Inherited by Wave Folder Input and Wave Folder Template Input.

*   `applicationStatus` (_string_)
    
    ConnectWaveApplicationStatusEnum
    
    The creation status of application.
    
    _Available in: v36.0_
    
      
    Allowed values: `CancelledStatus`, `CompletedStatus`, `DataflowInProgressStatus`, `ExtensionAssetTypeInProgressStatus`, `FailedStatus`, `InProgressStatus`, `NewStatus`.
*   `assetIcon` (_string_)
    
    The icon enumeration that best represents the new folder or application. Valid values are 1.png through 20.png.
    
    _Available in: v36.0_
    
*   `attachedFiles` (_array of AssetReferenceInput_)
    
    The list of attached file IDs.
    
    _Available in: v39.0_
    
*   `canBeSharedExternally` (_boolean_)
    
    Indicates whether the app is shared in Communities ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `defaultAsset` (_AssetReferenceInput_)
    
    The default dashboard or lens presented for this app during app runtime.
    
    _Available in: v37.0_
    
*   `description` (_string_)
    
    The description of the folder or application.
    
    _Available in: v36.0_
    
*   `featuredAssets` (_object_)
    
    The map of featured assets for this application to be used in the UI.
    
    _Available in: v39.0_
    
    Additional properties: `FeaturedAssetsInput`.
    
*   `isPinned` (_boolean_)
    
    Indicates whether the app is a pinned app ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `label` (_string_)
    
    The user-facing name of the folder or application.
    
    _Available in: v36.0_
    
*   `name` (_string_)
    
    The internal API name of the new folder or application.
    
    _Available in: v36.0_
    
*   `shares` (_array of WaveFolderShareInput_)
    
    The folder shares list.
    
    _Available in: v36.0_
    
*   `templateOptions` (_TemplateOptionsInput_)
    
    The template directive options for determining the final actions when upgraded a Analytics app from a template.
    
    _Available in: v37.0_
    
*   `templateSourceId` (_string_)
    
    The template source ID or API name used to create the Analytics app.
    
    _Available in: v36.0_
    
*   `templateValues` (_object_)
    
    The runtime template values to use when creating a Analytics app, as specified by the template.
    
    _Available in: v36.0_
    
    Additional properties: `object`.
    

### WaveFolder

An Analytics folder.

*   `applicationStatus` (_string_)
    
    ConnectWaveApplicationStatusEnum
    
    The creation status of application.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
      
    Allowed values: `CancelledStatus`, `CompletedStatus`, `DataflowInProgressStatus`, `ExtensionAssetTypeInProgressStatus`, `FailedStatus`, `InProgressStatus`, `NewStatus`.
*   `appLog` (_array of AppLog_)
    
    The application log from the creation or upgrade of the application.
    
    _Available in: v49.0_
    
*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `attachedFiles` (_array of AssetReference1_)
    
    The id's of the files attached to the Analytics folder
    
    _Available in: v39.0_
    
    _Filter group: Big_
    
*   `canBeSharedExternally` (_boolean_)
    
    Indicates whether this app can be shared with Experience Cloud site users ( `true` ) or not ( `false` ).
    
    _Available in: v37.0_
    
    _Filter group: Big_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `defaultAsset` (_AssetReference1_)
    
    The default dashboard or lens that is presented when the app is viewed in App Runtime mode.
    
    _Available in: v37.0_
    
    _Filter group: Big_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `featuredAssets` (_object_)
    
    The map of featured assets for this application to be used in the UI.
    
    _Available in: v39.0_
    
    _Filter group: Big_
    
    Additional properties: `FeaturedAssets`.
    
*   `icon` (_AssetReference1_)
    
    The asset icon.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `installationHistoryUrl` (_string (url)_, nullable)
    
    The URL to the app's installation history.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `isPinned` (_boolean_)
    
    Indicates whether this app is pinned ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `schedule` (_WaveFolderSchedule_)
    
    The reoccurring schedule for app related tasks, like data refresh.
    
    _Available in: v57.0_
    
    _Filter group: Big_
    
*   `shares` (_array of WaveFolderShare_)
    
    The folder shares list.
    
    _Available in: v36.0_
    
    _Filter group: Big_
    
*   `templateOptions` (_TemplateOptions_)
    
    The options used on the last action performed on a templated Analytics application.
    
    _Available in: v37.0_
    
    _Filter group: Big_
    
*   `templateSourceId` (_string_)
    
    The source template ID or api name used to create the folder or application.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `templateValues` (_object_)
    
    The map of template values used to create or update the folder or application.
    
    _Available in: v37.0_
    
    _Filter group: Big_
    
    Additional properties: `object`.
    
*   `templateVersion` (_string_)
    
    The version of the template this application was created from.
    
    _Available in: v37.0_
    
    _Filter group: Medium_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `WaveFolder`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `usageUrl` (_string (url)_) Url to resource usage for application.

### WaveFolderSchedule

An Analytics folder schedule.

*   `dataRefreshSchedule` (_ScheduledItem1_)
    
    The reoccurring schedule for performing data refresh for an Analytics app.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_, nullable)
    
    The URL of the schedule.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### WaveFolderScheduleInput

An Analytics folder schedule.

*   `dataRefreshSchedule` (_ScheduledItem_, required)
    
    The reoccurring schedule for performing data refresh for an Analytics app.
    
    _Available in: v57.0_
    

### AnalyticsAppSettingCollection

Representation for Analytics App Settings

*   `settings` (_object_) The collection of app settings.
    
    Additional properties: `AnalyticsAppSetting`.
    

### AnalyticsAppSettingCollectionInput

Input representation for analytics app settings.

*   `settings` (_object_) The Analytics App Settings.
    
    Additional properties: `AnalyticsAppSettingInput`.
    

### LensCollection

A collection of Analytics lenses.

*   `lenses` (_array of Lens_)
    
    The list of lenses available to the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### BaseLensInput

Wave Lens Asset Representation

*   `datasets` (_array of AssetReferenceInput_)
    
    The list of datasets used to create this lens.
    
    Required for POST, optional for PATCH
    
    _Available in: v43.0_
    
*   `dateVersion` (_integer_) Version of dates used by the lens.
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `folder` (_AssetReferenceInput_)
    
    The folder in which this lens is stored.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
*   `historyLabel` (_string_) An optional history label to tag the lens version being saved
*   `historylabel` (_string_)
    
    The history label of the lens version being saved.
    
    _Available in: v46.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `state` (_StateInput_)
    
    The state of the lens.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
*   `templateSourceId` (_string_) The source template ID or api name used to create the lens.
*   `templateValues` (_object_) The runtime template values to use during lens creation, as specified by the individual lens template.
    
    Additional properties: `object`.
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the asset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
      
    Allowed values: `All`, `Limited`.
*   `visualizationType` (_string_)
    
    ConnectWaveVisualizationTypeEnum
    
    The visualization type of the lens.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
      
    Allowed values: `Bullet`, `CalendarHeatMap`, `Combo`, `ComparisonTable`, `Flatgauge`, `Funnel`, `Gantt`, `Gauge`, `HeatMap`, `HorizontalBar`, `HorizontalDot`, `Line`, `Matrix`, `Origami`, `ParallelCoordinates`, `Pie`, `PivotTable`, `Polargauge`, `Pyramid`, `Rating`, `Sankey`, `Scatter`, `StackWaterfall`, `StackedHorizontalBar`, `StackedPyramid`, `StackedVerticalBar`, `Time`, `TimeBar`, `TimeCombo`, `TreeMap`, `ValuesTable`, `VerticalBar`, `VerticalDot`, `Waterfall`.
*   `xmd` (_XmdInput_)
    
    The asset XMD of the lens.
    
    _Available in: v43.0_
    

### Lens

Am Analytics lenses.

*   `allowPreview` (_boolean_)
    
    Indicates whether the user is allowed to preview the lens.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `clonedTemplateOrigin` (_string_)
    
    If the asset was cloned from an asset that was created from a template, this is the template origin of the original asset.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `currentHistoryId` (_string_)
    
    The current saved history to display for the dashboard. If null, the latest dashboard is displayed
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `dataset` (_AssetReference_)
    
    DEPRECATED A reference to the dataset used to create this lens.
    
    _Available in: v36.0–42.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference1_)
    
    A list of the datasets that the lens uses.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `dateVersion` (_integer_)
    
    The version of dates used by the lens. Valid values are:
    
    *   `1`
    *   `2`
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `files` (_array of LensFile_)
    
    The list of the lens files.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `filesUrl` (_string (url)_)
    
    The URL to the lens files.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference1_)
    
    A reference to the folder in which this lens is stored.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `historiesUrl` (_string (url)_)
    
    The URL for the lens histories associated with this lens.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `layoutAutoSync` (_string_, nullable)
    
    Indicates whether the dashboard has auto sync enabled for layouts( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `mobileDisabled` (_boolean_)
    
    Indicates whether the dashboard is disabled for mobile ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `refreshDate` (_string (date)_)
    
    The date of the most recent current dataset that is used by the lens, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `semanticModels` (_array of MappedSdm_, nullable)
    
    A list of sementic models for this dashboard.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `state` (_State_)
    
    The state of the lens.
    
    _Available in: v36.0_
    
    _Filter group: Big_
    
*   `templateAssetSourceName` (_string_)
    
    If the asset was created from a template, this is the corresponding template asset developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `templateSourceId` (_string_)
    
    If the asset was created from a template, this is the corresponding template name or ID.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `Lens`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the asset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Limited`.
*   `visualizationType` (_string_)
    
    The visualization type used for this lens. Valid values are: Valid values are:
    
    *   `Bullet`
    *   `CalendarHeatMap`
    *   `Combo`
    *   `ComparisonTable`
    *   `Flatgauge`
    *   `Gantt`
    *   `Gauge`
    *   `HeatMap`
    *   `HorizontalBar`
    *   `HorizontalDot`
    *   `Line`
    *   `Matrix`
    *   `ParallelCoordinates`
    *   `Pie`
    *   `PivotTable`
    *   `Polargauge`
    *   `Pyramid`
    *   `Rating`
    *   `Scatter`
    *   `StackWaterfall`
    *   `StackedHorizontalBar`
    *   `StackedVerticalBar`
    *   `Time`
    *   `TimeBar`
    *   `TimeCombo`
    *   `ValuesTable`
    *   `VerticalBar`
    *   `VerticalDot`
    *   `Waterfall`
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### LensInput

An Analytics lens.

*   `datasets` (_array of AssetReferenceInput_)
    
    The list of datasets used to create this lens.
    
    Required for POST, optional for PATCH
    
    _Available in: v43.0_
    
*   `dateVersion` (_integer_) Version of dates used by the lens.
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `folder` (_AssetReferenceInput_)
    
    The folder in which this lens is stored.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
*   `historyLabel` (_string_) An optional history label to tag the lens version being saved
*   `historylabel` (_string_)
    
    The history label of the lens version being saved.
    
    _Available in: v46.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `state` (_StateInput_)
    
    The state of the lens.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
*   `templateSourceId` (_string_) The source template ID or api name used to create the lens.
*   `templateValues` (_object_) The runtime template values to use during lens creation, as specified by the individual lens template.
    
    Additional properties: `object`.
    
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the asset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
      
    Allowed values: `All`, `Limited`.
*   `visualizationType` (_string_)
    
    ConnectWaveVisualizationTypeEnum
    
    The visualization type of the lens.
    
    Required for POST, optional for PATCH
    
    _Available in: v36.0_
    
      
    Allowed values: `Bullet`, `CalendarHeatMap`, `Combo`, `ComparisonTable`, `Flatgauge`, `Funnel`, `Gantt`, `Gauge`, `HeatMap`, `HorizontalBar`, `HorizontalDot`, `Line`, `Matrix`, `Origami`, `ParallelCoordinates`, `Pie`, `PivotTable`, `Polargauge`, `Pyramid`, `Rating`, `Sankey`, `Scatter`, `StackWaterfall`, `StackedHorizontalBar`, `StackedPyramid`, `StackedVerticalBar`, `Time`, `TimeBar`, `TimeCombo`, `TreeMap`, `ValuesTable`, `VerticalBar`, `VerticalDot`, `Waterfall`.
*   `xmd` (_XmdInput_)
    
    The asset XMD of the lens.
    
    _Available in: v43.0_
    

### WaveFileMetadataCollection

A collection of the metadata for Analytics files.

*   `files` (_array of WaveFileMetadata_)
    
    The list of file metadata.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### WaveFileMetadata

The metadata for an Analytics file.

*   `createdBy` (_WaveUser_)
    
    The user that created the file.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `createdDate` (_string (date)_)
    
    The created date of the file.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `id` (_string (Id)_)
    
    The 18 character file ID.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_)
    
    The last accessed date of the file.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the file.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `length` (_integer_)
    
    The size of the binary file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ConnectAnalyticsLimitTypeEnum

The limit type. Valid values are

*   `BatchTransformationHours` (Maximum dataflow runtime per month)
*   `DatasetQueries` (Maximum queries on datasets for all users)
*   `DatasetRowCount` (Maximum row of all datasets combined)
*   `MaxDailyRowsDataCloudOutputCon` (Maximum rows for Data 360 output per rolling 24-hour period)
*   `MaxDailyRowsHighOutputCon` (Maximum rows for all high volume tier output connectors per rolling 24-hour period)
*   `MaxDailyRowsLowOutputCon` (Maximum rows for all low volume tier output connectors per rolling 24-hour period)
*   `MaxDailyRowsMedOutputCon` (Maximum rows for all medium volume tier output connectors per rolling 24-hour period)
*   `MaxDailySizeHighOutputCon` (Maximum data size for all high volume tier output connectors per rolling 24-hour period)
*   `MaxDailySizeLowOutputCon` (Maximum data size for all low volume tier output connectors per rolling 24-hour period)
*   `MaxDailySizeMedOutputCon` (Maximum data size for all medium volume tier output connectors per rolling 24-hour period)
*   `MaxDailySizeVirtualPrivateCloudCon` (Maximum cumulative bytes of data sent through connections using a virtual private cloud in a rolling 24-hour period)
*   `MaxDailyUploadVolume` (Maximum cumulative bytes of data files uploaded to Salesforce in a rolling 24-hour period)
*   `MaxDailyWorkflowExecutions` (Maximum number of dataflow and recipe runs in a rolling 24-hour period)
*   `MaxRecipeOutRowsPerMonth` (Maximum number of rows output by all recipes to all datasets in a month)
*   `MaxReplicatedObjects` (Maximum number of connected objects)
*   `OutputLocalConnectorVolume` (Maximum cumulative bytes of data files written to Salesforce in a rolling 24-hour period)
*   `StagedDatasetRowCount` (Maximum rows for staged datasets)

_Available in: v51.0_

_Filter group: Small_

Type: `string`.

Allowed values: `BatchTransformationHours`, `DatasetQueries`, `DatasetRowCount`, `MaxDailyRowsDataCloudOutputCon`, `MaxDailyRowsHighOutputCon`, `MaxDailyRowsLowOutputCon`, `MaxDailyRowsMedOutputCon`, `MaxDailySizeHighOutputCon`, `MaxDailySizeLowOutputCon`, `MaxDailySizeMedOutputCon`, `MaxDailySizeVirtualPrivateCloudCon`, `MaxDailyUploadVolume`, `MaxDailyWorkflowExecutions`, `MaxRecipeOutRowsPerMonth`, `MaxReplicatedObjects`, `OutputLocalConnectorVolume`, `StagedDatasetRowCount`.

### WaveAnalyticsLimitCollection

The collection of Analytics limits.

*   `limits` (_array of WaveAnalyticsLimit_)
    
    A collection of Analytics limits.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### QuerySourceEnum

Functional area calling query resource.

Type: `string`.

Allowed values: `ActionableSegmentation`, `AnalyticsQueryService`, `AnalyticsTemplateService`, `AssetUsageTracking`, `BillingSchedulesforInvoiceGeneration`, `IndustriesDecisionTable`, `InvoiceGeneration`, `LoyaltyAgents`, `MetalyticsAssetRecommendation`, `MetalyticsQueryProxy`, `PardotB2BMarketing`, `PardotEmbedded`, `ReportTypeCluster`, `ReportTypeFieldUsage`, `SalesActivity`, `SalesConversation`, `SalesEngagement`, `SalesForecasting`, `WaveDatasetFacts`, `WaveDatasetShards`, `WaveDiscovery`, `WaveDiscoveryProxy`, `WaveDiscoveryWithNoPredicate`, `WaveEinsteinCommander`, `WaveFormattedQuery`, `WaveMoanaProxy`, `WaveNotification`, `WaveSdkAuraController`, `WaveSubscription`, `WaveTrendedReport`, `WaveWatchlist`, `WaveWireAdapterAuraAction`.

### SaqlQueryInput

An Analytics query written in SAQL or SQL.

*   `licenseAttributes` (_LicenseAttributesInput_)
    
    The Analytics license type and other properties.
    
    _Available in: v53.0_
    
*   `metadata` (_QueryMetadataInput_)
*   `name` (_string_)
    
    The query name.
    
    _Available in: v41.0_
    
*   `query` (_string_, required)
    
    The query string.
    
    _Available in: v40.0_
    
*   `queryLanguage` (_string_)
    
    AnalyticsQueryLanguageEnum
    
    The language in which the query in written. The default value is `SAQL` .
    
    Required if the query is `SQL` .
    
    _Available in: v48.0_
    
      
    Allowed values: `Saql`, `Sql`.
*   `timezone` (_string_)
    
    The timezone for the query. The org must have timezone enabled for use in queries.
    
    _Available in: v43.0_
    

### LiteralJson

A string of JSON content results, usually for a query response.

*   `eTag` (_string_, read-only) ETag like field, readOnly, handy while caching.
*   `json` (_string_)
    
    The JSON content to be serialized
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ConnectWaveReplicatedDatasetCategoryEnum

Category for EA replicated datasets/objects

Type: `string`.

Allowed values: `Input`, `Output`.

### ReplicatedDatasetCollection

A collection of Analytics replicated datasets, also know as connected objects.

*   `replicatedDatasets` (_array of ReplicatedDataset_)
    
    A list of connected objects.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### ReplicatedDatasetInput

An Analytics replicated dataset, also know as a connected object.

*   `advancedProperties` (_array of AdvancedPropertyValueInput_)
    
    The user-specified advanced properties associated with this connected object.
    
    _Available in: v44.0_
    
*   `connectionMode` (_string_)
    
    ConnectWaveConnectionModeEnum
    
    The connection mode for data sync. For faster extracts, use `Incremental` or `PeriodicFull` .
    
    _Available in: v46.0_
    
      
    Allowed values: `Full`, `Incremental`, `PeriodicFull`.
*   `connectorId` (_string_, required)
    
    The id of the Analytics connector used to sync this connected object.
    
    _Available in: v39.0_
    
*   `fullRefresh` (_boolean_)
    
    Indicates whether to perform a one-time full refresh during the next run ( `true` ) as opposed to an incremental refresh ( `false` ).
    
    _Available in: v41.0_
    
*   `parquetOutputEnabled` (_boolean_)
    
    Indicates whether to provide output in parquet format ( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
*   `passThroughFilter` (_string_)
    
    The pass through filter for the connected object
    
    _Available in: v38.0_
    
*   `rowLevelSharing` (_boolean_) Inherit row level sharing rules for this object
*   `sourceObjectName` (_string_, required)
    
    The name of the source object to be synced.
    
    _Available in: v37.0_
    

### ReplicatedDataset

An Analytics replicated dataset, also know as a connected object.

*   `advancedProperties` (_array of AdvancedPropertyValue_)
    
    The advanced properties associated with this connected object.
    
    _Available in: v44.0_
    
*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `connectionMode` (_string_)
    
    ConnectWaveConnectionModeEnum
    
    The connection mode for data sync. For faster extracts, use `Incremental` or `PeriodicFull` .
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Full`, `Incremental`, `PeriodicFull`.
*   `connector` (_DataConnector_)
    
    Analytics connector information associated with this connected object
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `datasetId` (_string_)
    
    The ID of the dataset for the connected object.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `datasetLabel` (_string_)
    
    The label of the dataset for the connected object.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fieldCount` (_integer_)
    
    The number of columns in the connected object.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `fieldsUrl` (_string (url)_)
    
    URL to get the fields associated with the connected object.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `filterApplied` (_boolean_)
    
    Indicates whether filters have been applied to this connected object ( `true` ) or not ( `false` ).
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `folderId` (_string_)
    
    The ID of the folder associated with the dataset for the connected object.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `incrementalOn` (_boolean_)
    
    Indicates whether this connected object is incrementally synced `true` ) or not ( `false` ).
    
    _Available in: v38.0–45.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastRefreshedDate` (_string (date)_)
    
    The date when this connected object was last synced.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `outputSource` (_OutputSource_)
    
    The output source, either a recipe or a connection, configured for this connected object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `parquetOutputEnabled` (_boolean_)
    
    Indicates whether to provide output in parquet format ( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `passThroughFilter` (_string_)
    
    The pass through filter string for this connected object.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `replicationDataflowId` (_string_)
    
    The data sync job ID used to populate this connected object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `rowLevelSharing` (_string_)
    
    Inherit row level sharing rules for this connected object.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `sourceObjectName` (_string_)
    
    The name of the source object to sync.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ReplicatedDataflowStatusEnum
    
    The status of the connected object.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `Checkpoint`, `Dequeued`, `Enqueued`, `Failure`, `Initiated`, `New`, `Serviced`, `Stale`, `Success`, `Warnings`.
*   `supportedConnectionModes` (_array of ConnectWaveConnectionModeEnum_)
    
    The connection mode for data sync. For faster extracts, use `Incremental` or `PeriodicFull` .
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `replicatedDataset`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `uuid` (_string_)
    
    The unique identifier for this dataset.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### ReplicatedFieldCollection

A collection of fields for an Analytics replicated dataset, also known as a connected object.

*   `fields` (_array of AbstractField_)
    
    A list of fields belonging to the connected object.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `replicatedDataset` (_AssetReference1_)
    
    A reference to the replicated dataset that the fields belong to.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `sourceObjectParam` (_SourceObjectData_)
    
    The source object data used to filter the fields.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    URL to get the collection.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### ReplicatedFieldCollectionInput

A collection of fields for an Analytics replicated dataset, also known as a connected object.

*   `fields` (_array of ReplicatedFieldInput_, required)
    
    The list of field configurations.
    
    _Available in: v37.0_
    
*   `sourceObjectParam` (_SourceObjectDataInput_)
    
    The source object data used to filter the fields.
    
    _Available in: v67.0_
    

### DatasetCoverage

The security coverage for a specific dataset version.

*   `datasetVersion` (_DatasetVersionReference_)
    
    The dataset version for which the coverage information applies.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sources` (_array of DatasetSource_)
    
    The source objects for the dataset version.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for retrieving this information.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### ObjectCoverage

The security coverage for a source object.

*   `eligibleSharingSource` (_boolean_)
    
    Indicates whether the object is an eligible sharing source or not.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace of the object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `securityFields` (_array of string_) Fields relevant to security for the object
*   `unsupportedRecords` (_UnsupportedRecordCollection_)
    
    The specific records that are unsupported for sharing inheritance.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for retrieving this information.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### ConnectSubscriptionSourceTypeEnum

Type of Subscription notification

Type: `string`.

Allowed values: `Collection`, `Dashboard`, `Widget`.

### SubscriptionCollection

A collection of Analytics subscriptions.

*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `subscriptions` (_array of Subscription_)
    
    A collection of subscriptions.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `watchlistItems` (_array of Watchlist_) List of watchlist items available to the current user.

### SubscriptionInput

Input representation for wave subscriptions.

*   `actions` (_array of NotificationActionInput_) Actions of the subscription
*   `active` (_boolean_) Active status of subscription schedule
*   `schedule` (_SubscriptionScheduleInput_)
*   `source` (_SubscriptionSourceInput_)

### Subscription

An Analytics subscription.

*   `actions` (_array of NotificationAction_)
    
    The list of actions taken when the subscription is executed.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `active` (_boolean_)
    
    Indicates whether the subscription is active ( `true` ) or not ( `false` ).
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `assetBundle` (_object_)
    
    WaveAssetBundle
    
    The asset bundle associated with the subscription.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    See the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation for the full schema. This field is shown empty in this operation's Response samples but is populated in actual API responses.
    
*   `createdDate` (_string (date)_)
    
    The date the subscription was created.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The date the subscription was last modified on.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `schedule` (_SubscriptionSchedule_)
    
    The schedule for the subscription notifications.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `snapshotItems` (_array of DashboardSnapshotItem_)
    
    The list of watchlist items available to the current user.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `source` (_SubscriptionSource_)
    
    The subscription source including type, label, and record ID.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### GridLayoutInput

Input for a grid layout.

*   `maxWidth` (_integer_)
    
    The maximum width that the dashboard flexes to.
    
    _Available in: v38.0_
    
*   `name` (_string_, required)
    
    Name of this layout.
    
    _Available in: v36.0_
    
*   `numColumns` (_integer_)
    
    The number of columns for a customizable dashboard grid layout.
    
    _Available in: v38.0_
    
*   `pages` (_array of GridLayoutPageInput_)
    
    The list of pages of widgets within the layout.
    
    _Available in: v36.0_
    
*   `rowHeight` (_string_)
    
    ConnectWaveRowHeightEnum
    
    Specifies the grid cell row height.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fine`, `Normal`.
*   `selectors` (_array of string_)
    
    The list of selectors the layout applies to.
    
    _Available in: v36.0_
    
*   `style` (_GridLayoutStyleInput_)
    
    The styling for the layout.
    
    _Available in: v37.0_
    
*   `version` (_number (double)_, required)
    
    Version of this layout.
    
    _Available in: v36.0_
    
*   `widgetStyle` (_GridLayoutWidgetStyleInput_)
    
    DEPRECATED Default styling for widgets within the layout.
    
    _Available in: v36.0–37.0_
    

### SubscriptionWidgetInput

Input representation for wave widget subscriptions.

*   `destinationLink` (_object_, required)
    
    The link destination of the widget subscription.
    
    _Available in: v47.0_
    
*   `driftState` (_ConnectDashboardSnapshotDriftState_)
*   `id` (_string_) Id of the watchlist item
*   `parameters` (_VisualParametersInput_)
*   `sortOrder` (_integer_) Sort order of the watchlist Item
*   `sourceDashboardId` (_string_) Source Dashboard Id of the Watchlist Item
*   `state` (_DashboardStateInput_, required)
    
    The state of the widget subscription.
    
    _Available in: v47.0_
    
*   `title` (_string_, required)
    
    The title of the widget subscription.
    
    _Available in: v47.0_
    
*   `xmd` (_XmdInput_, required)
    
    The asset Xmd of the widget subscription.
    
    _Available in: v47.0_
    

### ConnectWaveTemplateVisibilityOptionsEnum

Options for returning templates that are visible based on certain conditions.

Type: `string`.

Allowed values: `CreateApp`, `ManageableOnly`, `OrgCanViewOnly`, `ViewOnly`.

### ConnectWaveTemplateTypeEnum

The type of template. Valid values are:

*   `App`
*   `Dashboard`
*   `Data`
*   `Embedded`
*   `Lens`

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `App`, `Dashboard`, `Data`, `EmbeddedApp`, `Lens`.

### TemplateCollection

A collection of Analytics templates.

*   `templates` (_array of Template_)
    
    A list of templates.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### TemplateInput

An Analytics template.

*   `assetVersion` (_number (double)_)
    
    The asset version to set for this template. Only used on template update.
    
    _Available in: v54.0_
    
*   `dataflow` (_AssetReferenceInput_)
    
    The dataflow associated with this app.
    
    _Available in: v39.0_
    
*   `dataTransformIds` (_array of string_)
    
    A list of data transform IDs to include in the template. Data transforms bring data from Data 360 into Analytics.
    
    _Available in: v59.0_
    
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `folderSource` (_AssetReferenceInput_, required)
    
    The folder that this template is created from.
    
    _Available in: v39.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `recipeIds` (_array of string_)
    
    A list of recipe IDs to include in the template. Recipes with datasets are automatically included using the dataset to folder connection. This list is for recipes without datasets.
    
    _Available in: v55.0_
    

### Template

An Analytics template.

*   `assetIcon` (_string_)
    
    The icon that best represents the Analytics application.
    
    _Available in: v36.0–41.0_
    
    _Filter group: Small_
    
*   `assetVersion` (_number (double)_)
    
    The asset version (API version) of all the dashboards and lenses.
    
    _Available in: v37.0_
    
    _Filter group: Big_
    
*   `configurationUrl` (_string (url)_)
    
    The URL to the configuration of the template.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user that created the template.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_, nullable)
    
    The date and time the template was created.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `customAttributes` (_array of TemplateCustomAttributes_)
    
    The custom attribute definitions of the template.
    
    _Available in: v44.0_
    
    _Filter group: Big_
    
*   `description` (_string_, nullable)
    
    The description of the template.
    
    _Available in: v36.0_
    
    _Filter group: Big_
    
*   `folderSource` (_AssetReference1_)
    
    The folder source of the template
    
    _Available in: v39.0_
    
    _Filter group: Medium_
    
*   `icons` (_TemplateIcons_)
    
    The icons configured for the template.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The ID or fully qualified API name of the template.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The localized name of the application template.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user that last updated the template.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last date and time the template was modified.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The local API name of the template.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `namespace` (_string_, nullable)
    
    The namespace of the template provider.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `releaseInfo` (_TemplateRelease_)
    
    The release information for the template
    
    _Available in: v37.0_
    
    _Filter group: Medium_
    
*   `tags` (_array of string_)
    
    A list of tag definitions for the template.
    
    _Available in: v44.0_
    
    _Filter group: Big_
    
*   `templateIcon` (_string_)
    
    The icon that best represents the Analytics application template.
    
    _Available in: v36.0–41.0_
    
    _Filter group: Small_
    
*   `templateType` (_string_)
    
    ConnectWaveTemplateTypeEnum
    
    The type of template. Valid values are:
    
    *   `App`
    *   `Dashboard`
    *   `Data`
    *   `Embedded`
    *   `Lens`
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `App`, `Dashboard`, `Data`, `EmbeddedApp`, `Lens`.
*   `url` (_string (url)_)
    
    The URL to the detail of the template.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `videos` (_array of VideoInfo_)
    
    The videos associated with the template.
    
    _Available in: v46.0_
    
    _Filter group: Big_
    

### TemplateConfiguration

The configuration for an Analytics Template.

*   `id` (_string_)
    
    The ID or fully qualified name of the template.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `layout` (_UiLayoutDefinition_)
    
    The user interface layout definition for the template.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The local API name of the template.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_, nullable)
    
    The namespace of the template provider.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `ui` (_UiDefinition_)
    
    The user interface definition for the template.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `variables` (_object_)
    
    A map of the defined variables for the template.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    

### TemplateLint

The lint score for an Analytics template.

*   `label` (_string_)
    
    The template name
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `score` (_number (double)_)
    
    The lint score for the template, up to 100.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `tasks` (_array of TemplateLintItem_)
    
    A list of individual validation task for the template.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### TemplateReleaseNotes

The release notes for an Analytics template.

*   `id` (_string_)
    
    The ID or fully qualified name of the template.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The local API name of the template.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_, nullable)
    
    The namespace of the template provider.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `notes` (_string_, nullable)
    
    The release note's markdown.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### TemplateValidateInput

The input to validate an Analytics template.

*   `values` (_object_)
    
    A map of runtime template values to use during validation. These values override any default values.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    

### TemplateValidate

The validation for an Analytics template.

*   `id` (_string_)
    
    The ID or qualified name of the template.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `state` (_object_)
    
    A map of the context values containing the result from the validate call.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `tasks` (_array of TemplateReadinessItem_)
    
    A list of the individual validation tasks for the template.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### TrendedReportCollection

A collection of trended reports.

*   `trendedReports` (_array of TrendedReport_) A collection of trended reports.
*   `url` (_string (url)_) URL to get the collection.

### TrendedReportInput

An Analytics trended report.

*   `apexHooksClass` (_object_)
    
    AssetReferenceInput
    
    The reference to the apex class to execute after successful trending.
    
    _Available in: v38.0_
    
    Includes all fields of `AssetReferenceInput`.
    
*   `dashboardLabel` (_string_, required)
    
    The label for the Analytics dashboard that will be created.
    
    _Available in: v37.0_
    
*   `datasetLabel` (_string_, required)
    
    The reference to the dataset used for the report.
    
    _Available in: v37.0_
    
*   `report` (_object_, required)
    
    AssetReferenceInput
    
    The reference to the report being trended.
    
    _Available in: v37.0_
    
    Includes all fields of `AssetReferenceInput`.
    
*   `schedule` (_object_)
    
    ScheduleInput
    
    The schedule on which the trending report should be run. Valid values are:
    
    *   DailyScheduleInput
    *   EventBasedScheduleInput
    *   HourlyScheduleInput
    *   MinutelyScheduleInput
    *   MonthlyRelativeScheduleInput
    *   MonthlySpecificScheduleInput
    *   WeeklyScheduleInput
    
    _Available in: v39.0_
    
    Includes all fields of `ScheduleInput`.
    

### TrendedReport

A Trended Report.

*   `apexHooksClass` (_AssetReference1_)
*   `dashboard` (_AssetReference1_)
*   `dataset` (_AssetReference1_)
*   `id` (_string (Id)_) The 18 character ID of the trended report.
*   `report` (_AssetReference1_)
*   `schedule` (_Schedule_)
*   `status` (_ConnectWaveTrendReportStatusEnum_)
*   `url` (_string (url)_) The URL for the trended report.

### WaveUnsupportedFeatures

The unsupported Analytics features for the org.

*   `features` (_array of string_) A list of unsupported Wave feature identifiers (e.g., 'VPCConnectors')
*   `waveUnsupportedFeatures` (_array of string_)
    
    A list of the unsupported feature identifiers.
    
    _Available in: v68.0_
    
    _Filter group: Small_
    

### Watchlist

An Analytics watchlist collection.

*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of contents in the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection irrespective of the page.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `watchlistSnapshots` (_array of WatchlistSnapshot_)
    
    The list of watchlist snapshots available to the current user.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### WatchlistItemInput

Input representation for watchlist Item.

*   `scheduleId` (_string_) Schedule Id of the Watchlist Item
*   `watchlistWidgetItem` (_WatchlistItemMetadataInput_)

### WatchlistInput

Input representation for watchlist.

*   `watchlistItems` (_array of WatchlistItemInput_) List of watchlist snapshots available to the current user.

### WatchlistScheduleInput

Input representation for a watchlist schedule.

*   `actions` (_array of NotificationActionInput_) Actions of the subscription
*   `active` (_boolean_) Active status of subscription schedule
*   `schedule` (_SubscriptionScheduleInput_)
*   `source` (_SubscriptionSourceInput_)

### DashboardSnapshotItemResult

An Analytics dashboard snapshot item.

*   `dataRows` (_array of DashboardSnapshotItemDataRow_)
    
    The collection of dashboard snapshot item data.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastRunInfo` (_DashboardSnapshotItemLastRun_)
    
    The last run of the dashboard snapshot item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### DataCloudExtendedMetadataOutput

The extended metadata (Xmd) for a Data 360 object data source for Analytics.

*   `dataspace` (_string_)
    
    The Data 360 data space the data object belongs to.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `fields` (_array of DataCloudFieldExtendedMetadata_)
    
    The list of fields for the data object.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `objectName` (_string_)
    
    The API name for the data object.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    

### DataCloudExtendedMetadataInput

The extended metadata (Xmd) for a Data 360 object data source for Analytics.

*   `dataspace` (_string_)
    
    The Data 360 data space the data object belongs to. Defaults to `default` if not specified.
    
    _Available in: v68.0_
    
*   `fields` (_array of DataCloudFieldExtendedMetadataInput_, required)
    
    The list of fields for the data object.
    
    _Available in: v68.0_
    
*   `objectName` (_string_, required)
    
    The API name for the data object.
    
    _Available in: v68.0_
    

### AnalyticsAssetFilterInput

A filter for the Analtyics asset collection parameters.

*   `operator` (_string_)
    
    The filter operation value.
    
    _Available in: v47.0_
    
*   `value` (_array of string_)
    
    A list of filter values.
    
    _Available in: v47.0_
    

### WaveUser

An Analytics user.

*   `id` (_string (Id)_)
    
    The 18-character user ID.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `profilePhotoUrl` (_string (url)_, nullable)
    
    The Chatter profile photo of the user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### BaseFile

The base Analytics file.

Inherited by Analytics Data Asset File and Lens File.

*   `contentType` (_string_)
    
    The content type of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileLength` (_integer_)
    
    The length of the file in KB.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileName` (_string_)
    
    The name of the file.
    
    _Available in: v36.0_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last time the file was modified,.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The file URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### TemplateIcons

The icons for an Analytics template.

*   `appBadge` (_AssetReference1_)
    
    The badge icon used on any app created from this template.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `templateBadge` (_AssetReference1_)
    
    The badge icon used to represent this template in the template configuration wizard.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `templatePreviews` (_array of ImageAssetReference_)
    
    The list of images to display in the carousel on the template detail page when the template is selected in the wizard.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    

### AnalysisConfigurationOutcome

The outcome for an Einstein Discovery story.

*   `field` (_string_)
    
    The field selected by the user to create a story.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `goal` (_string_)
    
    The goal selected for the story.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the outcome.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    The type of prediction.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The type of the outcome.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### Permissions

The user permissions for an Analytics asset.

*   `create` (_boolean_)
    
    Indicates whether the user can create an asset ( `true` ) or not ( `false` ).
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `manage` (_boolean_)
    
    Indicates whether the user can manage access on the asset ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `modify` (_boolean_)
    
    Indicates whether the user can modify the asset ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `view` (_boolean_)
    
    Indicates whether the user can view the asset ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### MapBoundingBoxInput

A bounding box of a map..

*   `bottom` (_number (double)_, required)
    
    The bottom boundary of the geo map
    
    _Available in: v39.0_
    
*   `left` (_number (double)_, required)
    
    The left boundary of the geo map
    
    _Available in: v39.0_
    
*   `right` (_number (double)_, required)
    
    The right boundary of the geo map
    
    _Available in: v39.0_
    
*   `top` (_number (double)_, required)
    
    The top boundary of the geo map
    
    _Available in: v39.0_
    

### AssetReferenceInput

Simple, reference input representation for wave assets.

*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `id` (_string_)
    
    The 18 character ID of the asset.
    
    (Id or Name must be provided)
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    Only required in orgs with namespace defined
    
    _Available in: v37.0_
    
*   `platformId` (_string_)
    
    The Slack platform ID.
    
    _Available in: v53.0_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.

### BoundingBox

A bounding box of a map.

*   `bottom` (_number (double)_)
    
    The bottom boundary of the geo map
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `left` (_number (double)_)
    
    The left boundary of the geo map
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `right` (_number (double)_)
    
    The right boundary of the geo map
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `top` (_number (double)_)
    
    The top boundary of the geo map
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### User

Information about a user.

*   `id` (_string (Id)_) The 18 character user ID.
*   `name` (_string_) The name of the user.

### Action

A Salesforce action.

*   `apiName` (_string_)
    
    The API name of the action.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `iconUrl` (_string_)
    
    The icon URL of the action.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the action.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `primaryColor` (_string_)
    
    The primary color of the action.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `subType` (_string_)
    
    The sub type of the action.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    

### JobEventCollection

A collection of audit events for jobs, like recipe start or dataflow cancelled.

*   `events` (_array of JobEvent_)
    
    The list of audit events for a job.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    

### Time

The time at which something should happen, usually in relation to an Analytics schedule.

*   `hour` (_integer_)
    
    Hour at which this schedule is run (0-23).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `minute` (_integer_)
    
    Minute at which this schedule is run (0-59).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `timeZone` (_TimeZone_)
    
    Time zone of the hour at which the schedule is run.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### DailySchedule

Daily schedule on which to execute some type of job

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Daily`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### EventDrivenSchedule

Specify an event-driven schedule for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `EventDriven`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    
*   `triggerRule` (_string_)
    
    The expression defining the events that trigger the schedule of the target asset.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### HourlySchedule

Specify an hourly schedule for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Hourly`.
*   `hourlyInterval` (_integer_)
    
    Number of hours in between queuing or scheduling of an asset.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `lastHour` (_integer_)
    
    Hour of day at which the schedule stops queuing the asset for processing.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### MinutelySchedule

Specify a schedule that runs multiple times an hour for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Minutely`.
*   `lastHour` (_integer_)
    
    Hour of day at which the schedule stops queuing the asset for processing.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `minutelyInterval` (_integer_)
    
    Number of minutes in between queuing or scheduling of an asset.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### MonthlySpecificSchedule

Specify a schedule that runs monthly on a specific day within the month for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfMonth` (_array of integer_)
    
    Days of the month on which the schedule runs (1-31). Months lacking specific days will skip the job.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Monthly`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### MonthlyRelativeSchedule

Specify a schedule that runs monthly on a relative day within the month for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `dayInWeek` (_string_)
    
    ConnectWaveDayOfWeekEnum
    
    Days of the week on which the schedule runs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Friday`, `Monday`, `Saturday`, `Sunday`, `Thursday`, `Tuesday`, `Wednesday`.
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `MonthlyRelative`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    
*   `weekInMonth` (_string_)
    
    ConnectWaveRelativeWeekEnum
    
    Week within a month. Values
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `First`, `Fourth`, `Last`, `Second`, `Third`.

### EmptySchedule

Represents the schedule in an asset when the asset is not scheduled to run

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `none`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### WeeklySchedule

Specify a schedule that runs weekly for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Weekly`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### ConnectWaveScheduleFrequencyTypeEnum

The frequency on which this schedule is run. Valid values are:

*   `Daily` (Run once per day)
*   `EventDriven` (Create Event Driven schedule)
*   `Hourly` (Run on one or more hours each day)
*   `Minutely` (Run subhourly each day)
*   `Monthly` (Run on one or more specific numeric days per month)
*   `MonthlyRelative` (Run on one or more relative days for month)
*   `None` (Not scheduled to run)
*   `Weekly` (Run on one or more days each week)

_Available in: v47.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Daily`, `EventDriven`, `Hourly`, `Minutely`, `Monthly`, `MonthlyRelative`, `None`, `Weekly`.

### TimeInput

The time at which something should happen, usually in relation to an Analytics schedule.

*   `hour` (_integer_, required)
    
    First hour in the day on which the schedule is run.
    
    _Available in: v39.0_
    
*   `minute` (_integer_, required)
    
    Minute offset from hour on which the schedule is first run.
    
    _Available in: v39.0_
    
*   `timeZone` (_string_, required)
    
    The time zone the schedule is stored in, which by default, is the user's time zone.
    
    _Available in: v39.0_
    

### DailyScheduleInput

Daily schedule on which to execute some type of job

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Daily`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### EventDrivenScheduleInput

Specify an event-driven schedule for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `EventDriven`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    
*   `triggerRule` (_string_)
    
    The expression defining the events that trigger the schedule of the target asset.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### HourlyScheduleInput

Specify an hourly schedule for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Hourly`.
*   `hourlyInterval` (_integer_)
    
    Number of hours in between queuing or scheduling of an asset.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `lastHour` (_integer_)
    
    Hour of day at which the schedule stops queuing the asset for processing.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### MinutelyScheduleInput

Specify a schedule that runs multiple times an hour for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Minutely`.
*   `lastHour` (_integer_)
    
    Hour of day at which the schedule stops queuing the asset for processing.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `minutelyInterval` (_integer_)
    
    Number of minutes in between queuing or scheduling of an asset.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### MonthlySpecificScheduleInput

Specify a schedule that runs monthly on a specific day within the month for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfMonth` (_array of integer_)
    
    Days of the month on which the schedule runs (1-31). Months lacking specific days will skip the job.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Monthly`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### MonthlyRelativeScheduleInput

Specify a schedule that runs monthly on a relative day within the month for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `dayInWeek` (_string_)
    
    ConnectWaveDayOfWeekEnum
    
    Days of the week on which the schedule runs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Friday`, `Monday`, `Saturday`, `Sunday`, `Thursday`, `Tuesday`, `Wednesday`.
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `MonthlyRelative`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    
*   `weekInMonth` (_string_)
    
    ConnectWaveRelativeWeekEnum
    
    Week within a month. Values
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `First`, `Fourth`, `Last`, `Second`, `Third`.

### EmptyScheduleInput

Represents the schedule in an asset when the asset is not scheduled to run

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `none`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### WeeklyScheduleInput

Specify a schedule that runs weekly for an Analytics asset.

*   `assetId` (_string (Id)_)
    
    The asset ID that this schedule belongs to.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `daysOfWeek` (_array of ConnectWaveDayOfWeekEnum_)
    
    Days of the week on which the schedule runs.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `events` (_JobEventCollection_)
*   `frequency` (_string_, required)
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Weekly`.
*   `nextScheduledDate` (_string (date)_)
    
    Next scheduled time (in UTC) for this schedule
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Email notification level of dataflow associated with this schedule.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `time` (_Time_, required)
    
    Hour,minute, and timezone in which this schedule is run
    
    _Available in: v39.0_
    

### AnalyticsAssetArchivalInput

A reference to a single CRM Analytics asset to archive or restore.

*   `id` (_string (Id)_, required)
    
    The 18-character Salesforce ID of the asset.
    
    _Available in: v68.0_
    
*   `type` (_string_, required)
    
    ConnectWaveAssetArchivalAssetTypeEnum
    
    The type of CRM Analytics asset.
    
    _Available in: v68.0_
    
      
    Allowed values: `Dashboard`, `Lens`.

### AnalyticsAssetArchivalOutput

The archival status and result for a single requested asset.

*   `archived` (_boolean_)
    
    Indicates whether the asset is currently archived (`true`) or restored (`false`).
    
    _Available in: v68.0_
    
*   `errorCode` (_string_) Error code if operation failed (e.g., 'PERMISSION\_DENIED')
*   `favoriteId` (_string_) UserFavorite record ID (present only on successful 'Add' operations)
*   `id` (_string (Id)_)
    
    The 18-character Salesforce ID of the asset.
    
    _Available in: v68.0_
    
*   `message` (_string_)
    
    Describes why the operation failed for this asset. Present only when `status` is `failure`.
    
    _Available in: v68.0_
    
*   `status` (_string_)
    
    The execution status for the individual asset operation. Valid values are `success` and `failure`.
    
    _Available in: v68.0_
    
*   `type` (_string_)
    
    The type of CRM Analytics asset. Valid values are: `dashboard` and `lens`.
    
    _Available in: v68.0_
    
*   `visibility` (_ConnectWaveAssetVisibilityType_)

### XmdDataset

The extended metadata (Xmd) for currency settings of a currency field.

*   `baseCurrency` (_string_) Base currency for the dataset.
*   `basecurrency` (_string_)
    
    The base currency for the dataset.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `connector` (_string_)
    
    The connector source for the dataset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    The description of the dataset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fullyQualifiedName` (_string_)
    
    The fully qualified name for the dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `origin` (_string_)
    
    The origin for the dataset version.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `supportedCurrencies` (_array of string_)
    
    A list of the supported currencies for the dataset.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### XmdDate

The extended metadata (Xmd) for a date.

*   `alias` (_string_)
    
    The alias of the Date column.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `compact` (_boolean_)
    
    Indicates whether the date should be displayed as compact or not.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    The description of the Date column.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fields` (_XmdDateField_)
    
    The formatting information for the date fields.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `firstDayOfWeek` (_integer_)
    
    Denotes the first day of the week.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fiscalMonthOffset` (_integer_)
    
    The offset number of months for the fiscal year in relation to the calendar year.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `format` (_string_)
    
    The format for date field.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `fullyQualifiedName` (_string_)
    
    The fully qualified name of the date.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isConvertedDateTime` (_boolean_)
    
    Indicates if the DateTime type is from timezone auto conversion or not.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `isYearEndFiscalYear` (_boolean_)
    
    Indicates if the year end is the fiscal year or not.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the Date column.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `showInExplorer` (_boolean_)
    
    Indicates whether the dataset field can be selected from the dashboard designer or explorer when creating dashboards and lenses ( `true` ) or not ( `false` ). Even if `showInExplorer` is `false` , the field can still be used for SAQL queries, manually added in JSON, and accessed using the Analytics REST API.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDateType
    
    The Date type.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`, `DateOnly`, `DateTime`.

### XmdDimension

The extended metadata (Xmd) for a dimension in an Analytics dataset.

*   `conditionalFormatting` (_object_)
    
    The conditional formatting for a dimension.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `ConditionalFormattingProperty`.
    
*   `customActions` (_array of XmdDimensionCustomAction_)
    
    The custom actions linked to this dimension.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `customActionsEnabled` (_boolean_)
    
    Indicates whether the dimension has custom actions enabled ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dateFormat` (_string_) Date format to be used for a Date that is a dimension.
*   `defaultAction` (_string_)
    
    The default action for the dimension.
    
    _Available in: v50_
    
    _Filter group: Small_
    
*   `description` (_string_) Description of the Dimension.
*   `field` (_string_)
    
    The field name of the dimension (used in queries).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fullyQualifiedName` (_string_) Fully qualified name of the dimension.
*   `imageTemplate` (_string_) Image template.
*   `isMultiValue` (_boolean_) Whether the Dimension is multi-value.
*   `label` (_string_)
    
    The display name for the dataset field. Can be up to 40 characters.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `linkTemplate` (_string_)
    
    The URL to open when the user clicks the link in the actions menu. Overrides the default URL link, which is `/{{row.recordIdField}}.` The default finds the Salesforce record with the record ID specified in the `recordIdField` Xmd parameter. Must be 255 characters or less. To open a Salesforce record from a multi-org environment, enter `{{instanceUrl}}` to populate the org URL specified in the `organizations` section of the Xmd. Example: `/{{row.dimensionNameId}}.`
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `linkTemplateEnabled` (_boolean_)
    
    Indicates whether to display the link to open a Salesforce record or URL ( `true` ) or not ( `false` ). If set to `false` or not set, the menu doesn't display the Open Record link option.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `linkTooltip` (_string_)
    
    The tooltip that a dashboard viewer sees when they hover over the link in a Analytics lens or dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `members` (_array of XmdDimensionMember_)
    
    Any customizations for specific values of the dataset fields. For example, for the "Country" field, change the label of the "USA" to "United States." And change the color for this value in a chart to blue.
    
    When you change the label, the new label only appears in the user interface. You can’t use the label in queries, like a query filter. For this, the best practice is to modify the field values when you create the dataset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `origin` (_string_) Origin of this dimension.
*   `recordDisplayFields` (_array of string_)
    
    An ordered list of dimensions and measures. These dataset fields are used to help a dashboard viewer identify a Salesforce record when multiple records match the action. For each field, specify its API name. In some instances, a dimension value is associated with multiple IDs and isn’t unique. For example, an opportunity with the name “acme” has multiple opportunity IDs (and records). But the action or link can only be directed to one record.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `recordIdField` (_string_)
    
    The dataset field that contains the record ID of the Salesforce object that you want to perform the action on.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `recordOrganizationIdField` (_string_)
    
    The record organization ID for this dimension.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `salesforceActions` (_array of XmdDimensionSalesforceAction_)
    
    The actions that appear in the action menu. You can only add actions that are defined in the page layouts for the corresponding Salesforce object. If left blank, Analytics shows all actions.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `salesforceActionsEnabled` (_boolean_)
    
    Indicates if the Salesforce actions menu is enabled to appear on the field ( `true` ) or not ( `false` ). If set to `false` or not set, the menu doesn't display any actions.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `showInExplorer` (_boolean_)
    
    Indicates whether the dataset field can be selected from the dashboard designer or explorer when creating dashboards and lenses ( `true` ) or not ( `false` ). Even if `showInExplorer` is `false` , the field can still be used for SAQL queries, manually added in JSON, and accessed using the Analytics REST API.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### XmdMeasure

The extended metadata (Xmd) for a measure in an Analytics dataset.

*   `conditionalFormatting` (_object_)
    
    The conditional formatting for the measure.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `ConditionalFormattingProperty`.
    
*   `currencySettings` (_XmdCurrencySettings_)
    
    The currency settings for the currencies supported for a currency field.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `dateFormat` (_string_) Date format to be used for a Date that is a measure.
*   `description` (_string_) Description of the Measure.
*   `field` (_string_)
    
    The identifier (API name) for the dataset field.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `format` (_XmdMeasureFormat_)
    
    The format details for the measure.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fullyQualifiedName` (_string_) Fully qualified name of the Measure.
*   `label` (_string_)
    
    The display name for the dataset field. Can be up to 40 characters. For example, “Sales Amount".
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `origin` (_string_) Origin of this measure.
*   `showInExplorer` (_boolean_)
    
    Indicates whether the dataset field can be selected from the dashboard designer or explorer when creating dashboards and lenses ( `true` ) or not ( `false` ). Even if `showInExplorer` is `false` , the field can still be used for SAQL queries, manually added in JSON, and accessed using the Analytics REST API.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### XmdOrganization

The extended metadata (Xmd) for an organization in an Analytics dataset.

*   `id` (_string (Id)_)
    
    The ID of the org.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `instanceUrl` (_string_)
    
    The org’s My Domain login URL in the format `https://{MyDomainName}.my.salesforce.com` .
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display name for the Salesforce org. Can be up to 40 characters.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AutoInstallConfigurationInput

Wave Auto Install Request configuration input representation.

*   `appConfiguration` (_AutoInstallAppConfigurationInput_)
*   `parentRequestIds` (_array of string_) The collection of parent auto-install request ids that this request depends on.

### AutoInstallConfiguration

Wave auto-install request configuration representation.

*   `appConfiguration` (_AutoInstallAppConfiguration_)
*   `parentRequestIds` (_array of string_) The collection of parent auto-install request ids that this request depends on.

### WaveCollectionPinInput

Input representation to define pinning rules on a collection.

*   `pinnedFor` (_string (Id)_) ID of a group or role or a user for which pinning rule is defined
*   `pinnedForType` (_ConnectWaveShareTypeEnum_)
*   `type` (_CollectionPinTypeEnum_)

### WaveFolderShareInput

An Analytics folder sharing rule.

*   `accessType` (_string_, required)
    
    ConnectWaveAccessTypeEnum
    
    The access type.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Edit`, `Manage`, `View`.
*   `sharedWithId` (_string (Id)_, required)
    
    The ID of the entity that the folder is shared with.
    
    _Available in: v36.0_
    
*   `shareType` (_string_, required)
    
    ConnectWaveShareTypeEnum
    
    The share type.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AllCspUsers`, `AllPrmUsers`, `CustomerPortalUser`, `Group`, `Organization`, `PartnerUser`, `PortalRole`, `PortalRoleAndSubordinates`, `Role`, `RoleAndSubordinates`, `RoleAndSubordinatesInternal`, `User`.

### CollectionCreatedByTypeEnum

Enum for defining the type of user who created the collection management rules, e.g. user or admin

Type: `string`.

Allowed values: `Admin`, `None`, `User`.

### CollectionPin

Wave collection pin representation.

*   `id` (_string (Id)_) id of collection pin rule
*   `pinnedFor` (_string (Id)_) id of user or group for collection is pinned.
*   `type` (_CollectionPinTypeEnum_)

### WaveFolderShare

An Analytics folder sharing rule.

*   `accessType` (_string_)
    
    ConnectWaveAccessTypeEnum
    
    The access type.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Edit`, `Manage`, `View`.
*   `imageUrl` (_string (url)_)
    
    The URL of the user image.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `sharedWithId` (_string (Id)_)
    
    The ID of the user with the share representation.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `sharedWithLabel` (_string_)
    
    The label for the shared user, group, or org.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `shareType` (_string_)
    
    ConnectWaveShareTypeEnum
    
    The share type.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AllCspUsers`, `AllPrmUsers`, `CustomerPortalUser`, `Group`, `Organization`, `PartnerUser`, `PortalRole`, `PortalRoleAndSubordinates`, `Role`, `RoleAndSubordinates`, `RoleAndSubordinatesInternal`, `User`.
*   `uniqueName` (_string_)
    
    The unique name of the entity that the folder is shared with, applicable only to a user.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    

### ConnectWaveAssetVisibilityType

If asset should be hidden from users with view access

Type: `string`.

Allowed values: `All`, `Limited`.

### MappedSdmInput

A mapped Tableau Next semantic model.

*   `id` (_string_, required)
    
    The ID of the mapped semantic model
    
    _Available in: v67.0_
    
*   `label` (_string_, required)
    
    The label of the mapped semantic model
    
    _Available in: v67.0_
    
*   `name` (_string_, required)
    
    The API name of the mapped semantic model
    
    _Available in: v67.0_
    

### DashboardStateInput

The state of the dashboard.

*   `dataSourceLinks` (_array of DashboardDataSourceLinkInput_, deprecated)
    
    The list of datasource links used as part of the dashboard.
    
    _Available in: DEPRECATED 39.0-56.0_
    
*   `dataSourceLinksInfo` (_object_)
    
    DashboardDataSourceLinksInfoInput
    
    The list of datasource links information used as part of the dashboard.
    
    _Available in: v57.0_
    
    Available Version 57.0
    
    Includes all fields of `DashboardDataSourceLinksInfoInput`.
    
*   `filters` (_array of FilterItemInput_)
    
    The list of datasource filters applied in the dashboard.
    
    _Available in: v41.0_
    
    Available Version 41.0
    
*   `gridLayouts` (_array of GridLayoutInput_)
    
    The list of GridLayoutInputRepresentation objects used as part of this dashboard. If present, `layouts` must not be set.
    
    _Available in: v36.0_
    
    Available Version 36.0
    
*   `layouts` (_array of LayoutInput_, deprecated)
    
    DEPRECATED The list of layouts for this dashboard. The `gridLayouts` parameter replaces this list.
    
    _Available in: v36.0_
    
    Available Version 36.0
    
*   `parameters` (_array of ParameterItemInput_)
    
    The list of parameters created for this dashboard.
    
    _Available in: v58.0_
    
    Available Version 58.0
    
*   `steps` (_object_)
    
    The map of all the steps used to create this dashboard keyed with the step names. Valid step types are:
    
    *   AggregateFlexQueryStepInputRepresentation
    *   AggregateStepInputRepresentation
    *   ApexStepInputRepresentation
    *   CdpStepInputRepresentation
    *   DirectReportStepInputRepresentation
    *   ForecastingStepInputRepresentation
    *   HierarchyStepInputRepresentation
    *   InputStepInputRepresentation
    *   GrainStepInputRepresentation
    *   LensStepInputRepresentation
    *   MultistepInputRepresentation
    *   SqlStepInputRepresentation
    *   SaqlStepInputRepresentation
    *   SoqlStepInputRepresentation
    *   StaticFlexStepInputRepresentation
    *   StaticStepInputRepresentation
    
    _Available in: v36.0_
    
    Available Version 36.0
    
    Additional properties: `StepInput`.
    
*   `widgets` (_object_)
    
    The map of all the DashboardWidgetInputRepresentation objects used to create this dashboard keyed with their names.
    
    _Available in: v36.0_
    
    Available Version 36.0
    
    Additional properties: `DashboardWidgetInput`.
    
*   `widgetStyle` (_object_)
    
    GridLayoutWidgetStyleInput
    
    The default styling for widgets in this dashboard.
    
    _Available in: v37.0_
    
    Available Version 37.0
    
    Includes all fields of `GridLayoutWidgetStyleInput`.
    

### AssetReference

AssetReference1

Includes all fields of `AssetReference1`.

*   `id` (_object_)
    
    AssetReference1
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
    Includes all fields of `AssetReference1`.
    
*   `label` (_object_)
    
    AssetReference1
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
    Includes all fields of `AssetReference1`.
    
*   `name` (_object_)
    
    AssetReference1
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
    Includes all fields of `AssetReference1`.
    
*   `namespace` (_object_)
    
    AssetReference1
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
    Includes all fields of `AssetReference1`.
    
*   `url` (_object_)
    
    AssetReference1
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
    Includes all fields of `AssetReference1`.
    

### LensFile

Files used to generate the lens.

*   `contentType` (_string_)
    
    The content type of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileLength` (_integer_)
    
    The length of the file in KB.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileName` (_string_)
    
    The name of the file.
    
    _Available in: v36.0_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the file.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last time the file was modified,.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The file URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### MappedSdm

A mapped Tableau Next semantic model.

*   `id` (_string_)
    
    The ID of the mapped semantic model
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the mapped semantic model
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the mapped semantic model
    
    _Available in: v67.0_
    
    _Filter group: Small_
    

### DashboardState

The state of the dashboard.

*   `dataSourceLinks` (_array of DashboardDataSourceLink_, deprecated)
    
    The list of all datasource links in a dashboard.
    
    _Available in: DEPRECATED 39.0-56.0_
    
    _Filter group: Small_
    
*   `dataSourceLinksInfo` (_object_)
    
    DashboardDataSourceLinksInfo
    
    The list of datasource links information used as part of the dashboard.
    
    _Available in: v57.0_
    
    Available Version 57.0
    
    _Filter group: Small_
    
    Includes all fields of `DashboardDataSourceLinksInfo`.
    
*   `filters` (_array of FilterItem_)
    
    The list of datasource filters applied in this dashboard.
    
    _Available in: v41.0_
    
    Available Version 41.0
    
    _Filter group: Small_
    
*   `gridLayouts` (_array of GridLayout_)
    
    The list of all grid layouts for this dashboard. This property replaces the 'layouts' property and the two are mutually exclusive.
    
    _Available in: v36.0_
    
    Available Version 36.0
    
    _Filter group: Small_
    
*   `layouts` (_array of Layout_, deprecated)
    
    DEPRECATED The list of layouts for this dashboard. The `gridLayouts` parameter replaces this list.
    
    _Available in: v36.0_
    
    Available Version 36.0
    
    _Filter group: Small_
    
*   `parameters` (_array of ParameterItem_)
    
    The list of parameters created for this dashboard.
    
    _Available in: v58.0_
    
    Available Version 58.0
    
    _Filter group: Small_
    
*   `steps` (_object_)
    
    The map of steps used to create this dashboard. The key string is the step name. Valid step types are:
    
    *   AggregateFlexStepRepresentation
    *   AggregateStepRepresentation
    *   ApexStepRepresentation
    *   ApexStepQueryRepresentation
    *   CdpStepRepresentation
    *   DirectReportStepRepresentation
    *   ForecastingStepRepresentation
    *   GrainStepRepresentation
    *   HierarchyStepRepresentation
    *   InputStepRepresentation
    *   LensStepRepresentation
    *   MultiQueryStepRepresentation
    *   SqlStepRepresentation
    *   SaqlStepRepresentation
    *   SoqlStepRepresentation
    *   StaticFlexStepRepresentation
    *   StaticStepRepresentation
    
    _Available in: v36.0_
    
    Available Version 36.0
    
    _Filter group: Small_
    
    Additional properties: `Step`.
    
*   `widgets` (_object_)
    
    The map of widgets used to create this dashboard. The key string is the widget name.
    
    _Available in: v36.0_
    
    Available Version 36.0
    
    _Filter group: Small_
    
    Additional properties: `DashboardWidget`.
    
*   `widgetStyle` (_object_)
    
    GridLayoutWidgetStyle
    
    Default styling for widgets in this dashboard.
    
    _Available in: v37.0_
    
    Available Version 37.0
    
    _Filter group: Small_
    
    Includes all fields of `GridLayoutWidgetStyle`.
    

### BaseWaveAsset

The base Analytics asset.

Inherited by Analytics Asset, Base Templated Asset, Contextual Source Asset, Coverage Job, Dashboard Context Asset, Data Connector, Dataflow Job Node, Dataflow Job, Dataflow, Dataset, Dataset Version, Lens Source Asset, [Recipe Configuration](https://developer.salesforce.com/docs/atlas.en-us.api_recipes.meta/api_recipes/sforce_recipes_api_responses_recipe_configuration.htm), [Recipe](https://developer.salesforce.com/docs/atlas.en-us.api_recipes.meta/api_recipes/sforce_recipes_api_responses_recipe.htm), Replicated Dataset, Report Source Asset, Wave Collection Item, Wave Collection, and Wave Folder.

Discriminator: `type` selects the concrete type. Mapping: `AnalyticsAsset` → `AnalyticsAsset`, `Collection` → `WaveCollection`, `CollectionItem` → `WaveCollectionItem`, `dag` → `Dag`, `Dashboard` → `Dashboard`, `dataConnector` → `DataConnector`, `Dataflow` → `Dataflow`, `DataflowJob` → `DataflowJob`, `DataflowJobNode` → `DataflowJobNode`, `Dataset` → `Dataset`, `DatasetShard` → `DatasetShard`, `DatasetVersion` → `DatasetVersion`, `Lens` → `Lens`, `recipe` → `Recipe`, `RecipeFiscalOffsetConfiguration` → `RecipeConfigurationFiscalOffset`, `recipeModel` → `RecipeModel`, `replicatedDataset` → `ReplicatedDataset`, `UserCoverage` → `UserCoverage`, `UserCoverageJob` → `CoverageJob`, `WaveFolder` → `WaveFolder`.

One of: `AnalyticsAsset`, `WaveCollection`, `WaveCollectionItem`, `Dashboard`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `Lens`, `RecipeConfigurationFiscalOffset`, `UserCoverage`, `CoverageJob`, `WaveFolder`, `Dag`, `DataConnector`, `Recipe`, `RecipeModel`, `ReplicatedDataset`.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type. The default type is Dashboard.
    
    _Available in: v36.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AssetHistory

The history of an Analytics asset.

*   `createdBy` (_WaveUser_)
    
    The user who created the history record.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date-time)_)
    
    The date the history record was created for the asset.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `historyUrl` (_string (url)_)
    
    The url to the history metadata details.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The id for the history record.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `isCurrent` (_boolean_)
    
    Indicates whether this history record is the current version of the asset or not.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The optional label for the history record.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The generated name for the history record.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `previewUrl` (_string (url)_)
    
    The url to a preview of how an asset looked at a particular point in time. This url doesn’t revert the asset.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `privatePreviewUrl` (_string_) The internal url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `revertUrl` (_string (url)_)
    
    The url to revert to this history record.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    The optional status value of the asset.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `summary` (_array of AssetHistorySummary_) Asset history summary

### DashboardSavedViewStateInput

The state for an Analytics dashboard saved view.

*   `cdpObjects` (_object_, required)
    
    A map of the fully qualified cdpObject name to cdpObject state.
    
    _Available in: v55.0_
    
    Additional properties: `DashboardSavedViewDataSourceStateInput`.
    
*   `components` (_object_, required)
    
    A map of the fully qualified component names to component state.
    
    _Available in: v51.0_
    
    Additional properties: `ComponentSavedViewInput`.
    
*   `datasets` (_object_, required)
    
    A map of the fully qualified dataset names to dataset state.
    
    _Available in: v42.0_
    
    Additional properties: `DashboardSavedViewDataSourceStateInput`.
    
*   `sObjects` (_object_, required)
    
    A map of the fully qualified sObject name to sObject state.
    
    _Available in: v55.0_
    
    Additional properties: `DashboardSavedViewDataSourceStateInput`.
    
*   `steps` (_object_, required)
    
    Map of the step ids to step state.
    
    _Available in: v42.0_
    
    Additional properties: `DashboardSavedViewStepStateInput`.
    

### DashboardSavedViewState

A state for the saved view of an Analytics dashboard.

*   `cdpObjects` (_object_)
    
    Map of the fully qualified cdpObject names to cdpObject state.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewDataSourceState`.
    
*   `components` (_object_)
    
    Map of the fully qualified component names to component state.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
    Additional properties: `ComponentSavedView`.
    
*   `datasets` (_object_)
    
    Map of the fully qualified dataset names to dataset state.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewDataSourceState`.
    
*   `sObjects` (_object_)
    
    Map of the fully qualified sObject names to sObject state.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewDataSourceState`.
    
*   `steps` (_object_)
    
    Map of the step ids to step state.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewStepState`.
    

### DataConnectorType

An Analytics data connector type.

*   `advancedProperties` (_array of AdvancedProperty_)
    
    The advanced properties of the Analytics connector type.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `associatedCategories` (_array of ConnectWaveConnectorCategoryEnum_)
    
    The categories that the data connector belongs to.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `bundle` (_string_)
    
    ConnectWaveDataConnectorBundleEnum
    
    The bundle type that the data connector belongs to.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AmazonRedshift`, `AmazonS3`, `Azure`, `Cdp`, `Salesforce`, `Snowflake`, `Tableau`.
*   `connectionProperties` (_array of ConnectionProperty_)
    
    The connection properties of the Analytics connector type.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isExternal` (_boolean_)
    
    Indicates whether the Analytics connector type is external ( `true` ) or internal ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the Analytics connector type.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the Analytics connector type.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `supportedConnectorHandlers` (_array of ConnectWaveDataConnectorHandlerEnum_)
    
    The list of supported connector handlers for the Analytics connector type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDataConnectorTypeEnum
    
    The type of Analytics connector. Valid values are:
    
    *   `AmazonAthena`
    *   `AmazonRedshiftOutput`
    *   `AmazonS3`
    *   `AmazonS3Output`
    *   `AmazonS3Private`
    *   `AwsRdsAuroraMySQL`
    *   `AwsRdsAuroraPostgres`
    *   `AwsRdsMariaDB`
    *   `AwsRdsMySQL`
    *   `AwsRdsPostgres`
    *   `AwsRdsPostgresPrivate`
    *   `AwsRdsSqlServer`
    *   `AzureDataLakeGen2Output`
    *   `AzureSqlDatabase`
    *   `AzureSqlDatawarehouse`
    *   `Databricks (Beta)`
    *   `GoogleAnalytics4`
    *   `GoogleBigQuery`
    *   `GoogleBigQueryDirect`
    *   `GoogleBigQueryStandardSQL`
    *   `GoogleSpanner`
    *   `HerokuPostgres`
    *   `HubSpot`
    *   `MarketoV2`
    *   `NetSuite`
    *   `OracleEloqua`
    *   `Redshift`
    *   `RedshiftPrivate`
    *   `SalesforceExternal`
    *   `SalesforceMarketingCloudOAuth2`
    *   `SapHanaCloud`
    *   `SfdcLocal`
    *   `SnowflakeComputing`
    *   `SnowflakeDirect`
    *   `SnowflakeOutput`
    *   `SnowflakePrivate`
    *   `SnowflakePrivateOutput`
    *   `TableauOnline`
    *   `TableauHyperOutput`
    *   `Zendesk`
    
    .
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ActCRM`, `ActOn`, `AdobeAnalytics`, `AmazonAthena`, `AmazonDynamoDB`, `AmazonRedshiftOutput`, `AmazonS3`, `AmazonS3Output`, `AmazonS3Private`, `AwsMarketplace`, `AwsRdsAuroraMySQL`, `AwsRdsAuroraPostgres`, `AwsRdsMariaDB`, `AwsRdsMySQL`, `AwsRdsOracle`, `AwsRdsPostgres`, `AwsRdsPostgresPrivate`, `AwsRdsSqlServer`, `AzureCosmosDB`, `AzureDataLakeGen2Output`, `AzureSqlDatabase`, `AzureSqlDatawarehouse`, `AzureTable`, `Cassandra`, `CdpDirect`, `DataCloudOutput`, `Databricks`, `GoogleAds`, `GoogleAnalytics4`, `GoogleBigQuery`, `GoogleBigQueryDirect`, `GoogleBigQueryStandardSQL`, `GoogleSheets`, `GoogleSpanner`, `HerokuPostgres`, `HubSpot`, `IbmCloudSqlQuery`, `MarkLogic`, `MarketoV2`, `MicrosoftAdvertising`, `MicrosoftDynamics365`, `MongoDB`, `MulesoftAnaplan`, `MulesoftConcur`, `MulesoftHubSpot`, `MulesoftMarkLogic`, `MulesoftMongoDB`, `MulesoftMySQL`, `MulesoftOracle`, `MulesoftServiceNow`, `MulesoftSqlServer`, `MulesoftWorkday`, `MulesoftZuora`, `NetSuite`, `OracleEloqua`, `Redshift`, `RedshiftPrivate`, `SalesforceEinsteinAnalytics`, `SalesforceExternal`, `SalesforceMarketingCloudFull`, `SalesforceMarketingCloudOAuth2`, `SalesforceOutput`, `SalesforceReport`, `SapConcur`, `SapHanaCloud`, `ServiceNow`, `SfdcLocal`, `SnowflakeComputing`, `SnowflakeDirect`, `SnowflakeOutput`, `SnowflakePrivate`, `SnowflakePrivateOutput`, `TableauHyperOutput`, `TableauOnline`, `VeevaVault`, `Zendesk`, `ZohoCRM`.

### ConnectionsStats

the stats for all connections

*   `currentParquetOptInObjects` (_integer_) current amount of objects opting in datasync to parquet
*   `maximumParquetOptInObjects` (_integer_) max allowance of objects opting in datasync to parquet

### DataConnectorPropertyInput

A property for an Analytics data connector.

*   `name` (_string_, required)
    
    The name of the connection property.
    
    _Available in: v39.0_
    
*   `value` (_object_, required)
    
    The value of the connection property.
    
    _Available in: v39.0_
    

### ConnectionPropertyValue

A connection property name and value pair.

*   `name` (_string_)
    
    The name of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `value` (_object_)
    
    The value of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### AdvancedPropertyValueInput

An advanced property name and value pair.

*   `name` (_string_, required)
    
    The name of the advanced property.
    
    _Available in: v44.0_
    
*   `value` (_string_, required)
    
    The value of the advanced property.
    
    _Available in: v44.0_
    

### AbstractField

The base definition of a dataset field.

Discriminator: `fieldType` selects the concrete type. Mapping: `replicatedField` → `ReplicatedField`, `sourceField` → `SourceField`.

One of: `ReplicatedField`, `SourceField`.

*   `accessDeniedReason` (_string_)
    
    The message describing why a field is inaccessible.
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `accessible` (_boolean_)
    
    Indicates whether this field is accessible ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `defaultValue` (_object_)
    
    An optional default value
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    An optional description of the field
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fieldType` (_string_)
    
    ConnectWaveFieldTypeEnum
    
    The type of the field.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`, `DateOnly`, `DateTime`, `Numeric`, `Text`.
*   `format` (_string_)
    
    For date field types, the format is used to parse the input value. For other field types, the format string is used for display.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the field.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `multiValue` (_boolean_)
    
    Indicates if the field is a multivalue field ( `true` ) or not ( `false` ). The default is false.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `multiValueSeparator` (_string_)
    
    Required only for fields where `multiValue` is true. This is the value separator for multivalues.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The field developer name.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `precision` (_integer_)
    
    The numeric precision or text length depending on the field type.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `scale` (_integer_)
    
    The numeric scale for numeric field types only.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `skipped` (_boolean_)
    
    If set to `true` , this field isn’t synced, but the field metadata can still be stored and retrieved.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `systemField` (_boolean_)
    
    Indicates if the field is a system field ( `true` ) or not ( `false` ). The default is false. System fields are not queryable.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `uniqueId` (_boolean_)
    
    Indicates whether the field is a unique ID for the data set ( `true` ) or not ( `false` ). The default is false. There can only be one unique ID for any data set.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### DataflowNodeCollection

The collection of nodes for an Analytics dataflow.

*   `nodes` (_array of DataflowNode_)
    
    A list of dataflow nodes.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `totalRowCount` (_integer (int64)_)
    
    The sum of rows count.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `totalSizeInBytes` (_integer (int64)_)
    
    The sum of the collection size.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### LicenseAttributes

The Analytics license attributes.

*   `type` (_string_)
    
    ConnectAnalyticsLicenseTypeEnum
    
    The Analytics license type. Valid values are:
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cdp`, `DataPipelineQuery`, `EinsteinAnalytics`, `IntelligentApps`, `MulesoftDataPath`, `Sonic`.

### NodeRowCount

The node row count for an Analytics dataflow job node.

*   `failedCount` (_integer (int64)_, nullable)
    
    The number of failed rows for the node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `processedCount` (_integer (int64)_, nullable)
    
    The number of processed rows for the node.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### DataflowVersion

A Wave dataflow version.

*   `createdBy` (_WaveUser_)
*   `createdDate` (_string (date-time)_) Time the asset was created.
*   `definition` (_DataflowDefinition_)
*   `id` (_string (Id)_) The 18 character asset ID.

### DataflowDefinition

A Wave dataflow definition.

*   `nodes` (_object_) node definitions
    
    Additional properties: `AbstractDataflowNode`.
    

### DataflowDefinitionInput

Wave Dataflow definitions input representation

*   `nodes` (_object_) Node definitions
    
    Additional properties: `AbstractDataflowNodeInput`.
    

### LiveConnectionInput

The connection details of an Analytics live dataset.

*   `connectionName` (_string_, required)
    
    The developer name of the live connection.
    
    _Available in: v50.0_
    
*   `sourceObjectName` (_string_, required)
    
    The source object name for the live connection.
    
    _Available in: v50.0_
    

### SecurityPredicate

The security predicate for an Analytics dataset.

*   `predicate` (_string_)
    
    The security predicate expression.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `predicateVersion` (_string (double)_)
    
    The security predicate version.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    

### SharingInheritance

The sharing inheritance for an Analytics dataset.

*   `sharingEnabled` (_boolean_)
    
    Indicates whether sharing is enabled for the dataset version (true) or not (false).
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `sharingSource` (_string_)
    
    The name of object from which this dataset version inherits sharing rules.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    

### LiveConnection

The connection details of an Analytics live dataset.

*   `connectionLabel` (_string_)
    
    The label of the live connection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `connectionName` (_string_)
    
    The developer name of the live connection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `connectionType` (_string_)
    
    ConnectWaveDataConnectorTypeEnum
    
    The type of Analytics connector. Valid values are:
    
    *   `AmazonAthena`
    *   `AmazonRedshiftOutput`
    *   `AmazonS3`
    *   `AmazonS3Output`
    *   `AmazonS3Private`
    *   `AwsRdsAuroraMySQL`
    *   `AwsRdsAuroraPostgres`
    *   `AwsRdsMariaDB`
    *   `AwsRdsMySQL`
    *   `AwsRdsPostgres`
    *   `AwsRdsPostgresPrivate`
    *   `AwsRdsSqlServer`
    *   `AzureDataLakeGen2Output`
    *   `AzureSqlDatabase`
    *   `AzureSqlDatawarehouse`
    *   `Databricks (Beta)`
    *   `GoogleAnalytics4`
    *   `GoogleBigQuery`
    *   `GoogleBigQueryDirect`
    *   `GoogleBigQueryStandardSQL`
    *   `GoogleSpanner`
    *   `HerokuPostgres`
    *   `HubSpot`
    *   `MarketoV2`
    *   `NetSuite`
    *   `OracleEloqua`
    *   `Redshift`
    *   `RedshiftPrivate`
    *   `SalesforceExternal`
    *   `SalesforceMarketingCloudOAuth2`
    *   `SapHanaCloud`
    *   `SfdcLocal`
    *   `SnowflakeComputing`
    *   `SnowflakeDirect`
    *   `SnowflakeOutput`
    *   `SnowflakePrivate`
    *   `SnowflakePrivateOutput`
    *   `TableauOnline`
    *   `TableauHyperOutput`
    *   `Zendesk`
    
    .
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ActCRM`, `ActOn`, `AdobeAnalytics`, `AmazonAthena`, `AmazonDynamoDB`, `AmazonRedshiftOutput`, `AmazonS3`, `AmazonS3Output`, `AmazonS3Private`, `AwsMarketplace`, `AwsRdsAuroraMySQL`, `AwsRdsAuroraPostgres`, `AwsRdsMariaDB`, `AwsRdsMySQL`, `AwsRdsOracle`, `AwsRdsPostgres`, `AwsRdsPostgresPrivate`, `AwsRdsSqlServer`, `AzureCosmosDB`, `AzureDataLakeGen2Output`, `AzureSqlDatabase`, `AzureSqlDatawarehouse`, `AzureTable`, `Cassandra`, `CdpDirect`, `DataCloudOutput`, `Databricks`, `GoogleAds`, `GoogleAnalytics4`, `GoogleBigQuery`, `GoogleBigQueryDirect`, `GoogleBigQueryStandardSQL`, `GoogleSheets`, `GoogleSpanner`, `HerokuPostgres`, `HubSpot`, `IbmCloudSqlQuery`, `MarkLogic`, `MarketoV2`, `MicrosoftAdvertising`, `MicrosoftDynamics365`, `MongoDB`, `MulesoftAnaplan`, `MulesoftConcur`, `MulesoftHubSpot`, `MulesoftMarkLogic`, `MulesoftMongoDB`, `MulesoftMySQL`, `MulesoftOracle`, `MulesoftServiceNow`, `MulesoftSqlServer`, `MulesoftWorkday`, `MulesoftZuora`, `NetSuite`, `OracleEloqua`, `Redshift`, `RedshiftPrivate`, `SalesforceEinsteinAnalytics`, `SalesforceExternal`, `SalesforceMarketingCloudFull`, `SalesforceMarketingCloudOAuth2`, `SalesforceOutput`, `SalesforceReport`, `SapConcur`, `SapHanaCloud`, `ServiceNow`, `SfdcLocal`, `SnowflakeComputing`, `SnowflakeDirect`, `SnowflakeOutput`, `SnowflakePrivate`, `SnowflakePrivateOutput`, `TableauHyperOutput`, `TableauOnline`, `VeevaVault`, `Zendesk`, `ZohoCRM`.
*   `sourceObjectName` (_string_)
    
    The source object name for the live connection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### XmdMetadata

The metadata for an Analytics Xmd.

*   `type` (_string_)
    
    ConnectWaveXmdTypeEnum
    
    The type of Xmd.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Asset`, `Main`, `System`, `User`.
*   `url` (_string (url)_)
    
    The location of this Xmd.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### XmdDatasetInput

The extended metadata (Xmd) for an Analytics dataset.

*   `connector` (_string_, required)
    
    The connector source for the dataset.
    
    _Available in: v36.0_
    
*   `description` (_string_)
    
    The description of the dataset.
    
    _Available in: v36.0_
    
*   `fullyQualifiedName` (_string_, required)
    
    The fully qualified name of the dataset version.
    
    _Available in: v36.0_
    
*   `origin` (_string_)
    
    The origin representing where this dataset version comes from.
    
    _Available in: v36.0_
    

### XmdDateInput

The extended metadata (Xmd) for a date.

*   `alias` (_string_, required)
    
    The alias of the Date column.
    
    _Available in: v36.0_
    
*   `compact` (_boolean_) Whether the Date should be displayed as compact.
*   `description` (_string_) Description of the Date column.
*   `fields` (_XmdDateFieldsInput_, required)
    
    The formatting information for the date fields.
    
    _Available in: v36.0_
    
*   `firstDayOfWeek` (_integer_)
    
    Denotes the first day of the week.
    
    _Available in: v36.0_
    
*   `fiscalMonthOffset` (_integer_)
    
    The offset number of months for the fiscal year in relation to the calendar year.
    
    _Available in: v36.0_
    
*   `fullyQualifiedName` (_string_, required)
    
    The fully qualified name of the date.
    
    _Available in: v39.0_
    
*   `isYearEndFiscalYear` (_boolean_) Whether the Year End is the Fiscal year.
*   `label` (_string_)
    
    The label of the Date column.
    
    _Available in: v36.0_
    
*   `showInExplorer` (_boolean_) Whether the Date should be show in the explorer.

### XmdDerivedDimensionInput

The extended metadata (Xmd) for a derived dimension in an Analytics dataset.

*   `conditionalFormatting` (_object_) Conditional formatting for a Dimension.
    
    Additional properties: `ConditionalFormattingPropertyInput`.
    
*   `customActions` (_array of XmdDerivedDimensionCustomActionInput_)
    
    A list of custom actions for the derived dimension.
    
    _Available in: v36.0_
    
*   `customActionsEnabled` (_boolean_) Whether the Dimension has custom actions enabled.
*   `dateFormat` (_string_) Date format to be used for a Date that is a dimension.
*   `defaultAction` (_string_) Default action for the dimension.
*   `description` (_string_) Description of the Dimension.
*   `field` (_string_) Field name of the Dimension (used in queries).
*   `fullyQualifiedName` (_string_) Fully qualified name of the dimension.
*   `imageTemplate` (_string_) Image template.
*   `isMultiValue` (_boolean_)
    
    Indicates whether the derived dimension is multi-value ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_) Label for the Dimension.
*   `linkTemplate` (_string_) Template for formatting a Link.
*   `linkTemplateEnabled` (_boolean_) Whether the Dimension has link templates enabled.
*   `linkTooltip` (_string_) Tooltip to be displayed for links.
*   `members` (_array of XmdDerivedDimensionMemberInput_)
    
    Any customizations for specific values of the dataset fields. For example, change the color for this value in a chart to blue.
    
    When you change the label, the new label only appears in the user interface. You can’t use the label in queries, like a query filter. For this, the best practice is to modify the field values when you create the dataset.
    
    _Available in: v36.0_
    
*   `origin` (_string_) Origin of this dimension.
*   `recordDisplayFields` (_array of string_) Ordered list of Dimensions and Measures. Represents the default order to show them in the UI.
*   `recordIdField` (_string_) Record Id for this dimension.
*   `recordOrganizationIdField` (_string_) Record Organization Id for this dimension.
*   `salesforceActions` (_array of XmdDerivedDimensionSalesforceActionInput_)
    
    The actions that appear in the action menu. You can only add actions that are defined in the page layouts for the corresponding Salesforce object. If left blank, Analytics shows all actions.
    
    _Available in: v36.0_
    
*   `salesforceActionsEnabled` (_boolean_) Whether the Dimension has salesforce actions enabled.
*   `showInExplorer` (_boolean_) Whether the Dimension should be shown in the Explorer.

### XmdDerivedMeasureInput

The extended metadata (Xmd) for a derived measure in an Analytics dataset.

*   `conditionalFormatting` (_object_) Conditional formatting for a Measure.
    
    Additional properties: `ConditionalFormattingPropertyInput`.
    
*   `currencySettings` (_XmdCurrencySettingsInput_)
*   `dateFormat` (_string_) Date format to be used for a Date that is a measure.
*   `description` (_string_) Description of the Measure.
*   `field` (_string_) Field name of the Measure (used in queries).
*   `format` (_XmdDerivedMeasureFormatInput_, required)
    
    Format details for the Derived Measure.
    
    _Available in: v36.0_
    
*   `fullyQualifiedName` (_string_) Fully qualified name of the Measure.
*   `label` (_string_) Label for the Measure.
*   `origin` (_string_) Origin of the Measure.
*   `showInExplorer` (_boolean_) Whether the Measure should be shown in the Explorer.

### XmdDimensionInput

The extended metadata (Xmd) for a dimension in an Analytics dataset.

*   `conditionalFormatting` (_object_) Conditional formatting for a Dimension.
    
    Additional properties: `ConditionalFormattingPropertyInput`.
    
*   `customActions` (_array of XmdDimensionCustomActionInput_)
    
    A list of custom actions for the dimension.
    
    _Available in: v36.0_
    
*   `customActionsEnabled` (_boolean_) Whether the Dimension has custom actions enabled.
*   `dateFormat` (_string_) Date format to be used for a Date that is a dimension.
*   `defaultAction` (_string_) Default action for the dimension.
*   `description` (_string_) Description of the Dimension.
*   `field` (_string_) Field name of the Dimension (used in queries).
*   `fullyQualifiedName` (_string_) Fully qualified name of the dimension.
*   `imageTemplate` (_string_) Image template.
*   `isMultiValue` (_boolean_)
    
    Indicates whether the derived dimension is multi-value ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_) Label for the Dimension.
*   `linkTemplate` (_string_) Template for formatting a Link.
*   `linkTemplateEnabled` (_boolean_) Whether the Dimension has link templates enabled.
*   `linkTooltip` (_string_) Tooltip to be displayed for links.
*   `members` (_array of XmdDimensionMemberInput_)
    
    Any member overrides for specific values of the dataset fields. For example, for the "Country" field, change the label of the "USA" to "United States." And change the color for this value in a chart to blue.
    
    When you change the label, the new label only appears in the user interface. You can’t use the label in queries, like a query filter. For this, the best practice is to modify the field values when you create the dataset.
    
    _Available in: v36.0_
    
*   `origin` (_string_) Origin of this dimension.
*   `recordDisplayFields` (_array of string_) Ordered list of Dimensions and Measures. Represents the default order to show them in the UI.
*   `recordIdField` (_string_) Record Id for this dimension.
*   `recordOrganizationIdField` (_string_) Record Organization Id for this dimension.
*   `salesforceActions` (_array of XmdDimensionSalesforceActionInput_)
    
    The actions that appear in the action menu. You can only add actions that are defined in the page layouts for the corresponding Salesforce object. If left blank, Analytics shows all actions.
    
    _Available in: v36.0_
    
*   `salesforceActionsEnabled` (_boolean_) Whether the Dimension has salesforce actions enabled.
*   `showInExplorer` (_boolean_) Whether the Dimension should be shown in the Explorer.

### XmdMeasureInput

The extended metadata (Xmd) for a measure in an Analytics dataset.

*   `conditionalFormatting` (_object_) Conditional formatting for a Measure.
    
    Additional properties: `ConditionalFormattingPropertyInput`.
    
*   `currencySettings` (_XmdCurrencySettingsInput_)
*   `dateFormat` (_string_) Date format to be used for a Date that is a measure.
*   `description` (_string_) Description of the Measure.
*   `field` (_string_) Field name of the Measure (used in queries).
*   `format` (_XmdMeasureFormatInput_, required)
    
    The format details for the measure.
    
    _Available in: v36.0_
    
*   `fullyQualifiedName` (_string_) Fully qualified name of the Measure.
*   `label` (_string_) Label for the Measure.
*   `origin` (_string_) Origin of the Measure.
*   `showInExplorer` (_boolean_) Whether the Measure should be shown in the Explorer.

### XmdOrganizationInput

The extended metadata (Xmd) for an organization in an Analytics dataset.

*   `id` (_string (Id)_, required)
    
    The ID of the org.
    
    _Available in: v36.0_
    
*   `instanceUrl` (_string_, required)
    
    The org’s My Domain login URL in the format `https://{MyDomainName}.my.salesforce.com` .
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The display name for the Salesforce org. Can be up to 40 characters.
    
    _Available in: v36.0_
    

### DependencyCollection

A collection of Analytics asset dependencies.

*   `dependencies` (_array of Dependency_)
    
    The list of dependencies for an asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalreSize` (_integer_)
    
    The total count of the dependencies.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_) Gets the total count of the dependencies irrespective of the size of dependencies list.

### FeaturedAssetsInput

A feaatured assets for an Analytics app.

*   `assets` (_array of TypedAssetReferenceInput_, required)
    
    The list of default featured assets
    
    _Available in: v39.0_
    

### TemplateOptionsInput

The template options used to upgrade a templated Analytics app.

*   `appAction` (_string_, required)
    
    ConnectWaveTemplateAppActionEnum
    
    The upgrade action to perform on the templated application.
    
    _Available in: v37.0_
    
    _Filter group: Medium_
    
      
    Allowed values: `AutoUpgrade`, `Create`, `DecoupleApp`, `Overlay`, `RefreshData`, `Upgrade`.
*   `disableApex` (_boolean_)
    
    Indicates whether any Apex integration hooks should be disabled ( `true` ) or not ( `false` ).
    
    _Available in: v37.0_
    
*   `dynamicOptions` (_object_)
    
    A map of dynamic and beta options for app creation or upgrade. Valid values are:
    
    *   `productionType`: valid values include
    *   `ATF_3_0`
    *   `Classic`
    *   `runtimeLogEntryLevel`: valid values include
    *   `Fine`
    *   `Finer`
    *   `Finest`
    *   `Info`
    *   `Severe`
    *   `Warning`
    
    _Available in: v54.0_
    
    Additional properties: `object`.
    

### AppLog

The app log for app creation and updates.

*   `message` (_string_)
    
    A log message entry.
    
    _Available in: v49.0_
    

### FeaturedAssets

The featured assets.

*   `assets` (_array of TypedAssetReference_)
    
    The list of featured assets.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### TemplateOptions

The template options used on the last action performed on a templated Analytics app.

*   `appAction` (_string_)
    
    ConnectWaveTemplateAppActionEnum
    
    The last template action performed on the templated application.
    
    _Available in: v37.0_
    
    _Filter group: Medium_
    
      
    Allowed values: `AutoUpgrade`, `Create`, `DecoupleApp`, `Overlay`, `RefreshData`, `Upgrade`.
*   `appActionDate` (_string (date)_)
    
    The date and time the last action was performed.
    
    _Available in: v37.0_
    
    _Filter group: Medium_
    
*   `appActionUser` (_WaveUser_)
    
    The user that performed the last action.
    
    _Available in: v37.0_
    
    _Filter group: Medium_
    
*   `dynamicOptions` (_object_)
    
    A map of dynamic template options that can change from release to release.
    
    _Available in: v54.0_
    
    _Filter group: Medium_
    
    Additional properties: `object`.
    

### ScheduledItem1

Representation for a scheduled item.

Discriminator: `frequency` selects the concrete type.

*   `frequency` (_ConnectScheduleFrequencyTypeEnum_)
*   `nextScheduledRun` (_string (date-time)_) The next scheduled runtime.
*   `time` (_ScheduledTime1_)

### ScheduledItem

The base schedule for a data refresh.

Inherited by DailyScheduledItemInput and WeeklyScheduledItemInput

*   `frequency` (_string_, required)
    
    Frequency on which this schedule is run. Valid values are:
    
    *   `Daily` (Run once per day)
    *   `Monthly` (Run on one or more specific numeric days per month)
    *   `MonthlyRelative` (Run on one or more relative days for month)
    *   `Weekly` (Run on one or more days each week)
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Daily`, `Monthly`, `MonthlyRelative`, `Weekly`.
*   `nextScheduledRun` (_string (date)_, required)
    
    The next scheduled time for this schedule
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `time` (_ScheduledTime_, required)
    
    The scheduled run time.
    
    _Available in: v57.0_
    

### AnalyticsAppSetting

Representation for Analytics App Setting

*   `value` (_string_) The value for this history record.

### AnalyticsAppSettingInput

Input representation for an analytics app setting.

*   `value` (_string_) The Analytics App Setting value.

### StateInput

Input representation for State

### State

State representation

### WaveAnalyticsLimit

An Analytics limit.

*   `current` (_number (double)_)
    
    The total current used amount.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    ConnectAnalyticsLimitIntervalEnum
    
    The interval in which the limit is applied.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Daily`, `Hourly`, `Monthly`, `None`, `Weekly`.
*   `licenseAttributes` (_LicenseAttributes_)
    
    The Analytics license type and other properties.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `max` (_integer (int64)_)
    
    The maximum count that Analytics allows.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `threshold` (_integer (int64)_)
    
    The threshold value to issue a warning before reaching the `max` .
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectAnalyticsLimitTypeEnum
    
    The limit type. Valid values are
    
    *   `BatchTransformationHours` (Maximum dataflow runtime per month)
    *   `DatasetQueries` (Maximum queries on datasets for all users)
    *   `DatasetRowCount` (Maximum row of all datasets combined)
    *   `MaxDailyRowsDataCloudOutputCon` (Maximum rows for Data 360 output per rolling 24-hour period)
    *   `MaxDailyRowsHighOutputCon` (Maximum rows for all high volume tier output connectors per rolling 24-hour period)
    *   `MaxDailyRowsLowOutputCon` (Maximum rows for all low volume tier output connectors per rolling 24-hour period)
    *   `MaxDailyRowsMedOutputCon` (Maximum rows for all medium volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeHighOutputCon` (Maximum data size for all high volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeLowOutputCon` (Maximum data size for all low volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeMedOutputCon` (Maximum data size for all medium volume tier output connectors per rolling 24-hour period)
    *   `MaxDailySizeVirtualPrivateCloudCon` (Maximum cumulative bytes of data sent through connections using a virtual private cloud in a rolling 24-hour period)
    *   `MaxDailyUploadVolume` (Maximum cumulative bytes of data files uploaded to Salesforce in a rolling 24-hour period)
    *   `MaxDailyWorkflowExecutions` (Maximum number of dataflow and recipe runs in a rolling 24-hour period)
    *   `MaxRecipeOutRowsPerMonth` (Maximum number of rows output by all recipes to all datasets in a month)
    *   `MaxReplicatedObjects` (Maximum number of connected objects)
    *   `OutputLocalConnectorVolume` (Maximum cumulative bytes of data files written to Salesforce in a rolling 24-hour period)
    *   `StagedDatasetRowCount` (Maximum rows for staged datasets)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `BatchTransformationHours`, `DatasetQueries`, `DatasetRowCount`, `MaxDailyRowsDataCloudOutputCon`, `MaxDailyRowsHighOutputCon`, `MaxDailyRowsLowOutputCon`, `MaxDailyRowsMedOutputCon`, `MaxDailySizeHighOutputCon`, `MaxDailySizeLowOutputCon`, `MaxDailySizeMedOutputCon`, `MaxDailySizeVirtualPrivateCloudCon`, `MaxDailyUploadVolume`, `MaxDailyWorkflowExecutions`, `MaxRecipeOutRowsPerMonth`, `MaxReplicatedObjects`, `OutputLocalConnectorVolume`, `StagedDatasetRowCount`.

### LicenseAttributesInput

The Analytics license attributes.

*   `type` (_string_)
    
    ConnectAnalyticsLicenseTypeEnum
    
    The Analytics license type. Valid values are:
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cdp`, `DataPipelineQuery`, `EinsteinAnalytics`, `IntelligentApps`, `MulesoftDataPath`, `Sonic`.

### QueryMetadataInput

A Object to hold query metadata

*   `originalQueryHash` (_string_) Hash of original query, before bindings are inserted, and independent of dataset version
*   `queryId` (_integer_) Query Id used to track performance
*   `querySequenceId` (_integer_) Query Sequence Id used to track performance
*   `uiSessionId` (_string_) Session Id for a query
*   `uiTabId` (_string_) ID of the tab in UI in which the query is fired

### AdvancedPropertyValue

An advanced property name and value pair.

*   `name` (_string_)
    
    The name of the advanced property.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The value of the advanced property.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    

### OutputSource

The output source for an Analytics replicated dataset, also known as a connected object.

*   `inputRows` (_integer_)
    
    The number of input rows for the sync out operation.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `isSyncOut` (_boolean_)
    
    Indicates whether this object represents a sync out connection ( `true` ) or a recipe output connection ( `false` ).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `name` (_string_) The name of the output source.
*   `nextScheduledDate` (_string (date)_)
    
    The next scheduled run time for the output source.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `outputRows` (_integer_)
    
    The number of output rows for the sync out operation.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### ConnectWaveConnectionModeEnum

The connection mode for data sync. For faster extracts, use `Incremental` or `PeriodicFull` .

_Available in: v46.0_

Type: `string`.

Allowed values: `Full`, `Incremental`, `PeriodicFull`.

### ReplicatedFieldInput

A field for an Analytics replicated dataset, also known as a connected object.

*   `defaultValue` (_object_)
    
    An optional default value.
    
    _Available in: v37.0_
    
*   `description` (_string_)
    
    A long-form description of the field.
    
    _Available in: v37.0_
    
*   `fieldType` (_string_)
    
    ConnectWaveFieldTypeEnum
    
    The type of the field.
    
    When [Analytics custom time zone support](https://help.salesforce.com/articleView?id=analytics.bi_integrate_timezone_handling.htm&type=5) is enabled, use `DateTime` or `DateOnly` instead of `Date`.
    
    Required if the field is new.
    
    _Available in: v37.0_
    
      
    Allowed values: `Date`, `DateOnly`, `DateTime`, `Numeric`, `Text`.
*   `format` (_string_)
    
    For dates, the format string is used to parse the input value; for other field types, the format string is used for display.
    
    _Available in: v37.0_
    
*   `label` (_string_)
    
    A user-friendly label for the field.
    
    _Available in: v37.0_
    
*   `multiValue` (_boolean_)
    
    Indicates whether the field is a multivalue field ( `true` ) or not ( `false` ). The default is `false` .
    
    _Available in: v37.0_
    
*   `multiValueSeparator` (_string_)
    
    The value separator, used only if the field is a multivalue field.
    
    _Available in: v37.0_
    
*   `name` (_string_, required)
    
    The field developer name.
    
    _Available in: v37.0_
    
*   `precision` (_integer_)
    
    The numeric precision or text length depending on field type.
    
    _Available in: v37.0_
    
*   `scale` (_integer_)
    
    The numeric scale.
    
    _Available in: v37.0_
    
*   `skipped` (_boolean_, required)
    
    Indicates whether the field should be skipped on replication ( `true` ) or not ( `false` ). The default is `false` . If set to `true` , this field is ignored when syncing. The field metadata isn’t deleted, however, so the field can be 'unskipped' and made active later.
    
    _Available in: v37.0_
    
*   `systemField` (_boolean_)
    
    Indicates whether the field is a system field ( `true` ) or not ( `false` ). The default is false. System fields aren’t queryable.
    
    _Available in: v37.0_
    
*   `uniqueId` (_boolean_)
    
    Indicates whether the field is a unique ID for the data set ( `true` ) or not ( `false` ). The default is `false` . There can only be one unique ID for any dataset.
    
    _Available in: v37.0_
    

### DatasetVersionReference

The dataset version the coverage information applies to.

*   `dataset` (_AssetReference1_)
    
    A reference to the dataset.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the dataset version.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### DatasetSource

The source object used to create a dataset.

*   `object` (_ObjectCoverage_)
    
    The source object for a dataset.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `securityFields` (_array of string_)
    
    The dataset fields relevant to security for the object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### UnsupportedRecordCollection

The collection of specific records that unsupported for sharing inheritance.

*   `count` (_integer_)
    
    The count of records not covered by sharing inheritance. This value may not match the length of the values collection.
    
    _Available in: v50.0_
    
*   `values` (_array of UnsupportedRecord_)
    
    The collection of specific records that are unsupported for sharing inheritance. The collection length may be shorter than the count due to limiting for the API.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### NotificationActionInput

A notification action for an Analytics subscription.

*   `configuration` (_BaseNotificationActionConfigurationInput_)
    
    The action configuration. Valid values are:
    
    *   PostToSlackNotificationActionConfigurationInput
    *   SendToEmailNotificationActionConfigurationInput
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    NotificationActionType
    
    The notification action type.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `PostToSlack`, `SendEmail`.

### SubscriptionScheduleInput

Subscription schedule on which to execute some type of job

*   `details` (_ScheduleDetailsInput_)
*   `frequency` (_ConnectWaveScheduleFrequencyTypeEnum_)

### SubscriptionSourceInput

Input representation for subscription source

*   `details` (_SourceDetailsInput_)
*   `type` (_ConnectSubscriptionSourceTypeEnum_)

### NotificationAction

A notification action for an Analytics subscription.

*   `configuration` (_BaseNotificationActionConfiguration_)
    
    The action configuration. Valid values are:
    
    *   PostToSlackNotificationActionConfiguration
    *   SendToEmailNotificationActionConfiguration
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    NotificationActionType
    
    The notification action type.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `PostToSlack`, `SendEmail`.

### SubscriptionSchedule

An Analytics subscription schedule.

*   `details` (_ScheduleDetails_)
    
    The schedule details, including time and frequency details. Valid values are:
    
    *   SubscriptionDailySchedule
    *   SubscriptionWeeklySchedule
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `frequency` (_string_)
    
    ConnectWaveScheduleFrequencyTypeEnum
    
    The frequency on which this schedule is run. Valid values are:
    
    *   `Daily` (Run once per day)
    *   `EventDriven` (Create Event Driven schedule)
    *   `Hourly` (Run on one or more hours each day)
    *   `Minutely` (Run subhourly each day)
    *   `Monthly` (Run on one or more specific numeric days per month)
    *   `MonthlyRelative` (Run on one or more relative days for month)
    *   `None` (Not scheduled to run)
    *   `Weekly` (Run on one or more days each week)
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Daily`, `EventDriven`, `Hourly`, `Minutely`, `Monthly`, `MonthlyRelative`, `None`, `Weekly`.

### DashboardSnapshotItem

An Analytics dashboard snapshot item.

*   `destinationLink` (_LinkAssetDestination_)
    
    The destination link for the item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `driftState` (_string_)
    
    ConnectDashboardSnapshotDriftState
    
    The drift state of the snapshot item. Valid values are:
    
    *   `Clean` (Indicates the snapshot is clean)
    *   `Dirty` (Indicates the snapshot has drifted and is dirty)
    *   `IgnoreQueryDrift` (Indicates the snapshot is dirty, but user has ignored it)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clean`, `Dirty`, `IgnoreQueryDrift`.
*   `id` (_string_)
    
    The id of the item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) Id of the widget in the Dashboard snapshot
*   `lastRunInfo` (_DashboardSnapshotItemLastRun_)
    
    The last run of the item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `parameters` (_VisualParameters_)
    
    The visual parameters of the item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `snapshotDashboardId` (_string_)
    
    The id of the snapshot dashboard.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sortOrder` (_integer_) Sort order of the watchlist Item
*   `sourceDashboard` (_DashboardSnapshotItemSourceDashboard_)
    
    The source dashboard of the item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `stepId` (_string_)
    
    The id of the step in the snapshot dashboard.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SubscriptionSource

The base Analytics subscription source.

Inherited by CollectionSubscriptionSource, DashboardSubscriptionSource, and WidgetSubscriptionSource.

*   `asset` (_AssetReference1_)
    
    The collection asset for the subscription.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `savedView` (_AssetReference1_)
    
    The dashboard saved view for the subscription.
    
    _Available in: 54s.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectSubscriptionSourceTypeEnum
    
    The source type for the subscription.
    
    _Available in: v52.0_
    
      
    Allowed values: `Collection`, `Dashboard`, `Widget`.

### GridLayoutPageInput

Input for a page in a grid layout.

*   `label` (_string_)
    
    The display label for the page.
    
    _Available in: v41.0_
    
*   `name` (_string_, required)
    
    The unique id for a page within a layout.
    
    _Available in: v41.0_
    
*   `navigationHidden` (_boolean_)
    
    Indicates whether the page is hidden in the navigation widget ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `widgets` (_array of GridLayoutWidgetInput_, required)
    
    The list of widgets within the page.
    
    _Available in: v36.0_
    

### GridLayoutStyleInput

Input for overall styling of all grid layouts in a dashboard.

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    Background color for the layout.
    
    _Available in: v37.0_
    
*   `cellSpacingX` (_integer_)
    
    Horizontal spacing between grid cells.
    
    _Available in: v37.0_
    
*   `cellSpacingY` (_integer_)
    
    Vertical spacing between grid cells.
    
    _Available in: v37.0_
    
*   `decorative` (_boolean_) If the image is decorative
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types. Valid values are
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    Gutter color of the layout.
    
    _Available in: v39.0_
    
*   `image` (_AssetReferenceInput_, required)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `tooltip` (_string_)
    
    The tooltip for the image.
    
    _Available in: v42.0_
    
*   `widgetStyle` (_GridLayoutWidgetStyleInput_)
    
    Default styling for widgets across all layouts.
    
    _Available in: v36.0_
    

### GridLayoutWidgetStyleInput

Input for styling of a widget within a grid layout.

*   `backgroundColor` (_string_, required)
    
    The background color for the widget. This is a 6 character hex string. For example: #012345.
    
    _Available in: v36.0_
    
*   `borderColor` (_string_, required)
    
    The color of the widget border. This is a 6 character hex string. For example: #012345.
    
    _Available in: v36.0_
    
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_, required)
    
    The edges of the border to be drawn.
    
    _Available in: v36.0_
    
*   `borderRadius` (_integer_)
    
    The border radius of the widget.
    
    _Available in: v36.0_
    
*   `borderWidth` (_integer_, required)
    
    The width of the widget's border.
    
    _Available in: v36.0_
    
*   `bottomPadding` (_integer_)
    
    The amount of padding on the bottom of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
*   `leftPadding` (_integer_)
    
    The amount of padding on the left of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
*   `rightPadding` (_integer_)
    
    The amount of padding on the right of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
*   `tooltipStyle` (_TooltipStyleInput_)
    
    The style for the dashboard tooltips.
    
    _Available in: v63.0_
    
*   `topPadding` (_integer_)
    
    The amount of padding on the top of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    

### ConnectDashboardSnapshotDriftState

The drift state of the snapshot item. Valid values are:

*   `Clean` (Indicates the snapshot is clean)
*   `Dirty` (Indicates the snapshot has drifted and is dirty)
*   `IgnoreQueryDrift` (Indicates the snapshot is dirty, but user has ignored it)

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Clean`, `Dirty`, `IgnoreQueryDrift`.

### VisualParametersInput

Visual Parameters Input Representation

*   `shouldIncrease` (_boolean_) If the metric being watched should increase in value

### TemplateCustomAttributes

The custom attributes or metadata for an Analytics template.

*   `label` (_string_, nullable)
    
    The label for the custom attribute metadata.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `values` (_array of string_)
    
    The list of values for the custom attribute metadata.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    

### TemplateRelease

The release information for an Analytics template.

*   `notesUrl` (_string (url)_, nullable)
    
    The URL to the release notes for this template
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `templateVersion` (_string_, nullable)
    
    The version of this template.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### VideoInfo

Information for describing a particular video.

*   `id` (_string_)
    
    The platform-specific ID of the video content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The title of the video.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `linkType` (_string_)
    
    ConnectTemplateVideoLinkTypeEnum
    
    The video platform.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Vidyard`, `YouTube`.
*   `purpose` (_string_)
    
    ConnectTemplateVideoPurposeEnum
    
    The video purpose.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Onboarding`, `Walkthrough`.
*   `showPlaylist` (_boolean_)
    
    Indicates whether the video platform displays a playlist or not.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### UiLayoutDefinition

The top-level layout definition for a template configuration wizard.

*   `appDetails` (_AppDetails_)
*   `displayMessages` (_array of DisplayMessage_) A list of display messages for the layout.
*   `navigationPanel` (_NavigationPanel_)
*   `pages` (_array of PageLayout_) A list of page layouts for the layout.

### UiDefinition

The UI definition for an Analytics template.

*   `displayMessages` (_array of DisplayMessage_)
    
    The display messages for this template configuration.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `pages` (_array of Page_)
    
    The page collection for this template configuration.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### TemplateLintItem

Representation for individual linting task

*   `image` (_AssetReference1_)
    
    The icon associated with the validation task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `label` (_string_, nullable)
    
    The label for the task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `message` (_string_, nullable)
    
    The message for the task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `readinessStatus` (_string_)
    
    TemplateReadinessStatusEnum
    
    The status for the task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Complete`, `Failed`, `Warning`.
*   `tags` (_array of string_, nullable)
    
    A list of tags describing the purpose of the validation.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `type` (_string_, nullable)
    
    A task specific type, associated with the readiness check type.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### TemplateReadinessItem

An individual validation task for an Analytics template.

TemplateReadinessItem inherits properties from the abstract AbstractLintItem. These base properties appear in TemplateReadinessItem alongside the properties defined explicitly in the following table.

*   `image` (_AssetReference1_)
    
    The icon associated with the validation task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `label` (_string_, nullable)
    
    The label for the task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `message` (_string_, nullable)
    
    The message for the task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `readinessStatus` (_string_)
    
    TemplateReadinessStatusEnum
    
    The status for the task.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Complete`, `Failed`, `Warning`.
*   `tags` (_array of string_, nullable)
    
    A list of tags describing the purpose of the validation.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `type` (_string_, nullable)
    
    A task specific type, associated with the readiness check type.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### ConnectWaveTrendReportStatusEnum

Trending status when a report is trended for the first time.

Type: `string`.

Allowed values: `Cancelled`, `Failure`, `InProgress`, `Success`.

### WatchlistSnapshot

An Analytics watchlist snapshot collection.

*   `actions` (_array of NotificationAction_)
    
    The list of actions taken when the subscription is executed.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `active` (_boolean_)
    
    Indicates whether the subscription is active ( `true` ) or not ( `false` ).
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `assetBundle` (_object_)
    
    WaveAssetBundle
    
    The asset bundle associated with the subscription.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    See the [GET /wave/dashboards/{dashboardIdOrApiName}/bundle](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dashboard-Resources/operation/getDashboardBundle) operation for the full schema. This field is shown empty in this operation's Response samples but is populated in actual API responses.
    
*   `createdDate` (_string (date)_)
    
    The date the subscription was created.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the subscription.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The date the subscription was last modified on.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `schedule` (_SubscriptionSchedule_)
    
    The schedule for the subscription notifications.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `snapshotItems` (_array of DashboardSnapshotItem_)
    
    The list of watchlist items available to the current user.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `source` (_SubscriptionSource_)
    
    The subscription source including type, label, and record ID.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### WatchlistItemMetadataInput

Input representation for watch widget Item.

*   `destinationLink` (_object_, required)
    
    The link destination of the widget subscription.
    
    _Available in: v47.0_
    
*   `driftState` (_ConnectDashboardSnapshotDriftState_)
*   `id` (_string_) Id of the watchlist item
*   `parameters` (_VisualParametersInput_)
*   `sortOrder` (_integer_) Sort order of the watchlist Item
*   `sourceDashboardId` (_string_) Source Dashboard Id of the Watchlist Item
*   `state` (_DashboardStateInput_, required)
    
    The state of the widget subscription.
    
    _Available in: v47.0_
    
*   `title` (_string_, required)
    
    The title of the widget subscription.
    
    _Available in: v47.0_
    
*   `xmd` (_XmdInput_, required)
    
    The asset Xmd of the widget subscription.
    
    _Available in: v47.0_
    

### DashboardSnapshotItemDataRow

An Analytics dashboard snapshot item data row.

*   `snapshotDate` (_number (double)_)
    
    The calculated value of the dashboard snapshot item.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `snapshotDateLabel` (_string_)
    
    The timestamp when the dashboard snapshot item value was calculated in yyyy-mm-dd format.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `snapshotValue` (_number (double)_) calculated value of the dashboard snapshot item

### DashboardSnapshotItemLastRun

The Analytics dashboard snapshot item last run information.

*   `lastRunDate` (_string (date)_)
    
    The timestamp when the dashboard snapshot item was run.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastRunStatus` (_string_)
    
    ConnectDashboardSnapshotItemLastRunStatusEnum
    
    The status of the dashboard snapshot item run.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `DashboardBundleFailedToLoad`, `FailedToParseValue`, `FailedToPersistData`, `GenericException`, `QueryExecutionFailed`, `Success`.

### DataCloudFieldExtendedMetadata

The extended metadata (Xmd) for a field in a Data 360 object.

*   `developerName` (_string_)
    
    The developer name for the data object field.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `id` (_string_)
    
    The ID for the data object field.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `keyQualifier` (_string_)
    
    The API name of the key qualifier field for the data object. This value is null if not applicable.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `label` (_string_)
    
    The label for the data object field.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `rollupable` (_boolean_)
    
    Indicates whether the data object field can be rolled up (`true`) or not (`false`). This property applies only to calculated insight objects (CIO).
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `type` (_string_)
    
    The type of the data object field.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `values` (_array of DataCloudFieldValue_)
    
    The list of customizations for the data object field values.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    

### DataCloudFieldExtendedMetadataInput

The extended metadata (Xmd) for a field in a Data 360 object.

*   `developerName` (_string_, required)
    
    The developer name for the data object field.
    
    _Available in: v68.0_
    
*   `label` (_string_, required)
    
    The label for the data object field.
    
    _Available in: v68.0_
    
*   `values` (_array of DataCloudFieldValueInput_, required)
    
    The list of customizations for the data object field values.
    
    _Available in: v67.0_
    

### ImageAssetReference

A image asset for Analytics.

*   `description` (_string_)
    
    The image description.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `platformId` (_string_)
    
    The Slack platform ID.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `version` (_string_)
    
    The version of the source dashboard.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### JobEvent

An audit events for a job, like recipe start or dataflow cancelled.

*   `createdBy` (_WaveUser_)
    
    The user that created the event.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The date and time an event was created.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `eventType` (_string_)
    
    DataPlatformAuditTypeEnum
    
    The type of of audit event. Valid values are:
    
    *   `JobCancelled` (Job was canceled by a user)
    *   `JobRunEventBased` (Job was run on an event-based schedule)
    *   `JobRunManual` (Job was run manually)
    *   `JobRunTimeBased` (Job was run on an time-based schedule)
    *   `JobScheduleModified` (Job schedule was modified)
    *   `JobScheduled` (Job was scheduled)
    *   `JobUnscheduled` (Job was unscheduled)
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `JobCancelled`, `JobRunEventBased`, `JobRunManual`, `JobRunTimeBased`, `JobScheduleModified`, `JobScheduled`, `JobUnscheduled`.

### TimeZone

The time zone in which something should happen, usually in relation to an Analytics schedule.

*   `gmtOffset` (_number (double)_)
    
    The signed offset, in hours, from GMT.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name of this time zone.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `zoneId` (_string_)
    
    The id of this time zone.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### ConnectWaveDayOfWeekEnum

Wave day of week

Type: `string`.

Allowed values: `Friday`, `Monday`, `Saturday`, `Sunday`, `Thursday`, `Tuesday`, `Wednesday`.

### XmdDateField

The extended metadata (Xmd) for the formatting of date fields.

*   `day` (_string_)
    
    The day of the month.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `epochDay` (_string_)
    
    The number of days that have elapsed since January 1, 1970 (midnight UTC).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `epochSecond` (_string_)
    
    The number of seconds that have elapsed since January 1, 1970 (midnight UTC). Corresponds to \_sec\_epoch in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fiscalMonth` (_string_)
    
    The month number in fiscal year. Corresponds to \_Month\_Fiscal in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fiscalQuarter` (_string_)
    
    The quarter number in fiscal year. Corresponds to \_Quarter\_Fiscal in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fiscalWeek` (_string_)
    
    The week number in fiscal year. Corresponds to \_Week\_Fiscal in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fiscalYear` (_string_)
    
    The Fiscal year. Corresponds to \_Year\_Fiscal in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fullField` (_string_)
    
    The full-field field.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `hour` (_string_)
    
    The number of hours. If the date contains no hours, value is '0.' Corresponds to \_Hour in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `minute` (_string_)
    
    The number of minutes. If the date contains no minutes, value is '0.' Corresponds to \_Minute in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `month` (_string_)
    
    The month number in calendar year. Corresponds to \_Month is datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `quarter` (_string_)
    
    The quarter number in calendar year. Corresponds to \_Quarter in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `second` (_string_)
    
    The number of seconds. If the date contains no seconds, value is '0.' Corresponds to \_Second in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `week` (_string_)
    
    The week number in calendar year. Corresponds to \_Week in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `year` (_string_)
    
    The calendar year. Corresponds to \_Year in datasets.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ConditionalFormattingProperty

The extended metadata (Xmd) for a property in the conditional formatting for an Analytics dataset dimension or measure.

*   `parameters` (_object_)
    
    The parameters for different formatting types.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `referenceField` (_string_)
    
    The reference field the conditional formatting is based on, if any.
    
    _Available in: v42.0_
    
*   `type` (_string_)
    
    ConnectWaveConditionalFormattingTypeEnum
    
    The conditional formatting type.
    
    _Available in: v42.0_
    
      
    Allowed values: `Categories`, `Gradient`, `Multiple`, `Raw`, `Single`, `Static`.

### XmdDimensionCustomAction

The extended metadata (Xmd) for a custom action on an Analytics dataset dimension.

*   `enabled` (_boolean_)
    
    Indicates whether the action is enabled for a specific dimension.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `icon` (_string_)
    
    The icon for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `method` (_string_)
    
    The method for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `target` (_string_)
    
    The target for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `url` (_string_)
    
    The URL for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### XmdDimensionMember

The extended metadata (Xmd) for a member linked to a dimension in an Analytics dataset.

*   `color` (_string_)
    
    The color for the member. For example, set to “Blue”.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the member. For example, set to “United States”.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `member` (_string_)
    
    The member value. For example, set to “USA”.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### XmdDimensionSalesforceAction

The extended metadata (Xmd) for a Saleforce Action for a dimension in an Analytics dataset.

*   `enabled` (_boolean_)
    
    Indicates whether the action is enabled for a specific dimension.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `icon` (_string_)
    
    The icon for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `method` (_string_)
    
    The method for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `target` (_string_)
    
    The target for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `url` (_string_)
    
    The URL for the custom action.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### XmdCurrencySettings

The extended metadata (Xmd) for currency settings of a currency field.

*   `conversionRateDateField` (_string_)
    
    The conversion rate date field used when the currency was converted..
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `currencies` (_object_)
    
    A map for the supported currencies.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
    Cycle break placeholder for currency-specific XMD measure.
    

### XmdMeasureFormat

The extended metadata (Xmd) for the format of a measure in an Analytics dataset.

*   `customFormat` (_string_)
    
    When customizing the display, you can add a prefix, suffix, grouping separator, decimal separator, and leading and trailing zeros. You can also configure the number of digits. You can include any characters in prefixes and suffixes, including minus signs or currency symbols. You can use the following symbols to specifying a format.
    
    *   0.  One digit. Use to add leading or trailing 0s. For example, if you apply custom format #,###.00 to 56375, the result is 56,375.00.
    *   #. Adds zero or one digit. Use to show digits when applicable. For example, if you apply custom format #,###.## to 56375.56, the result is 56,375.56.
    *   .(period). Symbol used as the decimal separator, like in the number 375.56. Analytics currently only supports the decimal symbol (.) as a decimal separator.
    *   ,(comma). Symbol used as the grouping separator, like in 56,375. Analytics currently only supports the comma symbol (,) as a grouping separator. Example: \["-$#,###.00$",1\]
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `decimalDigits` (_integer_) Number of digits to be displayed after the decimal place.
*   `delimiters` (_NumericSeparators_)
    
    The separators for the thousands and decimal places in the format.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `negativeParentheses` (_boolean_) displays negative numbers with parenthesis or not minus sign
*   `prefix` (_string_) Prefix to be placed before the field value.
*   `suffix` (_string_) Suffix to be places after the field value.
*   `unit` (_string_) Unit string for the measure. (eg. 'cm')
*   `unitMultiplier` (_number (double)_)
    
    The multiplier for the unit. The multiplier changes a field’s values by the same factor—like multiplying by 100 to convert decimals to percents. The multiplier must be a positive number.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AutoInstallAppConfigurationInput

Wave Auto Install App configuration input representation.

*   `appDescription` (_string_) The description for the Einstein Analytics app.
*   `appLabel` (_string_) The label for the Einstein Analytics app.
*   `appName` (_string_) The developer name for the Einstein Analytics app.
*   `autoShareWithLicensedUsers` (_boolean_) Should the template framework automatically share the app with licensed users? This only applies to embedded apps, where users that are assigned to AnalyticsViewOnlyEmbeddedApp psl will be auto-shared with the application if true.
*   `autoShareWithOriginator` (_boolean_) If true, the embedded app will be automatically shared with the person who initiated the auto-install request.
*   `dataRefreshSchedule` (_WeeklyScheduledItemInput_)
*   `deleteAppOnConstructionFailure` (_boolean_) If set to true, the application will be deleted if the request failed due to a construction failure. This will only be honored for WaveAppCreate requests. Application log will be reflected in the auto-install request log.
*   `dynamicOptions` (_object_) The map of dynamic options used to create/update the Einstein Analytics app.
    
    Additional properties: `object`.
    
*   `failOnDuplicateNames` (_boolean_) If true, app creation (or any asset within the app) fails if an app or asset exists with the same name/developer name.
*   `licenseAttributes` (_LicenseAttributesInput_)
*   `values` (_object_) The map of application template variable values used to create/update the Einstein Analytics app.
    
    Additional properties: `object`.
    

### AutoInstallAppConfiguration

Wave auto-install app configuration representation.

*   `appDescription` (_string_) The description of the analytics application.
*   `appLabel` (_string_) The label of the analytics application.
*   `appName` (_string_) The name of the analytics application.
*   `autoShareWithLicensedUsers` (_boolean_) Should the template framework automatically share the app with licensed users? This only applies to embedded apps, where users that are assigned to AnalyticsViewOnlyEmbeddedApp psl will be auto-shared with the application if true.
*   `autoShareWithOriginator` (_boolean_) If true, the embedded app will be automatically shared with the person who initiated the auto-install request.
*   `deleteAppOnConstructionFailure` (_boolean_) If set to true, the application will be deleted if the request failed due to a construction failure. This will only be performed for WaveAppCreate requests. Application log will be reflected in the auto-install request log.
*   `failOnDuplicateNames` (_boolean_) If true, app creation (or any asset within the app) fails if an app or asset exists with the same name/developer name.
*   `licenseAttributes` (_LicenseAttributes_)
*   `values` (_object_) The map of application template variable values used to create/update the Einstein Analytics app.
    
    Additional properties: `object`.
    

### ConnectWaveShareTypeEnum

The share type.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AllCspUsers`, `AllPrmUsers`, `CustomerPortalUser`, `Group`, `Organization`, `PartnerUser`, `PortalRole`, `PortalRoleAndSubordinates`, `Role`, `RoleAndSubordinates`, `RoleAndSubordinatesInternal`, `User`.

### CollectionPinTypeEnum

Enum for defining if collection is pinned for desktop, mobile or both.

Type: `string`.

Allowed values: `All`, `Desktop`, `Mobile`, `None`.

### DashboardDataSourceLinkInput

Link between datasources in a dashboard

*   `fields` (_array of DashboardDataSourceFieldInput_, required)
    
    The list of fields connected in the datasource link.
    
    _Available in: v39.0_
    
*   `label` (_string_, required)
    
    The label of the datasource link.
    
    _Available in: v39.0_
    
*   `name` (_string_, required)
    
    The name of the datasource link.
    
    _Available in: v39.0_
    

### DashboardDataSourceLinksInfoInput

Data source links info in a dashboard

*   `enableAutomaticLinking` (_boolean_)
    
    Indicates whether automatic linking is enabled for the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `excludeRelationships` (_array of DashboardDataSourceRelationshipInput_)
    
    The list of data source exclude relationships from faceting in the dashboard.
    
    _Available in: v57.0_
    
*   `links` (_array of DashboardDataSourceLinkInput_, required)
    
    The list of data source links for the dashboard.
    
    _Available in: v57.0_
    

### FilterItemInput

Filter Item Input representation

*   `cdpObject` (_string_, required)
    
    The Data 360 datasource the filter applies to.
    
    _Available in: v55.0_
    
*   `dataset` (_object_, required)
    
    AssetReferenceInput
    
    The datasource the filter applies to.
    
    _Available in: v41.0_
    
    Available Version 41.0
    
    Includes all fields of `AssetReferenceInput`.
    
*   `dataspace` (_string_) Data space name for data cloud object in global filter
*   `dependent` (_boolean_)
    
    Indicates whether the filter item is dependent ( `true` ) or not ( `false` ).
    
    _Available in: v45.0_
    
*   `fields` (_array of string_)
    
    The list of fields in filter.
    
    _Available in: v41.0_
    
*   `hidden` (_boolean_)
    
    Indicates whether the filter is hidden in view mode ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `label` (_string_)
    
    The label of the filter.
    
    _Available in: v41.0_
    
*   `locked` (_boolean_)
    
    Indicates whether the filter is locked ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `operator` (_string_, required)
    
    The operator for the filter.
    
    _Available in: v41.0_
    
*   `sobject` (_string_) Sobject datasource on which filter will be applied
*   `sObject` (_string_, required)
    
    The sObject datasource the filter applies to.
    
    _Available in: v55.0_
    
*   `value` (_string_, required)
    
    The value for the filter.
    
    _Available in: v41.0_
    

### LayoutInput

Layouts associated with the dashboard.

*   `device` (_string_)
    
    ConnectWaveLayoutDeviceTypeEnum
    
    The device rendering this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Applewatch`, `Default`, `External`, `Ipad`, `Iphone`.
*   `orientation` (_string_)
    
    ConnectWaveLayoutOrientationTypeEnum
    
    The layout orientation of this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Landscape`, `Portrait`.
*   `pages` (_array of LayoutPageInput_)
    
    The list of Layout​Page​Input​Representation objects available for the dashboard.
    
    _Available in: v36.0_
    
*   `version` (_number (double)_)
    
    The version of the layout representation for the dashboard.
    
    _Available in: v36.0_
    

### ParameterItemInput

Parameter item input representation

*   `defaultValue` (_object_, required)
    
    The default value of the parameter.
    
    _Available in: v58.0_
    
*   `description` (_string_)
    
    The description of the parameter.
    
    _Available in: v58.0_
    
*   `label` (_string_)
    
    The label of the parameter.
    
    _Available in: v58.0_
    
*   `name` (_string_, required)
    
    The name of the parameter.
    
    _Available in: v58.0_
    

### StepInput

Represents a single step used in building a dashboard.

One of: `AggregateFlexQueryStepInput`, `AggregateStepInput`, `ApexStepInput`, `CdpStepInput`, `DirectReportStepInput`, `EDStepInput`, `ForecastingStepInput`, `GrainStepInput`, `HierarchyStepInput`, `InputStepInput`, `LensStepInput`, `MultiStepInput`, `SaqlStepInput`, `SoqlStepInput`, `SqlStepInput`, `StaticFlexStepInput`, `StaticStepInput`, `WatchlistStepInput`.

*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### DashboardWidgetInput

Dashboard Widget Information

*   `parameters` (_WidgetParametersInput_)
    
    The valid widget parameters based on the type of widget. Parameter types include:
    
    *   `BoxWidgetParametersInputRepresentation`
    *   `CompareTableWidgetParametersInputRepresentation`
    *   `ComponentWidgetParametersInputRepresentation`
    *   `ContainerWidgetParametersInputRepresentation`
    *   `DateSelectorWidgetParametersInputRepresentation`
    *   `FilterPanelWidgetParametersInputRepresentation`
    *   `GlobalFiltersWidgetParametersInputRepresentation`
    *   `ImageWidgetParametersInputRepresentation`
    *   `InheritWidgetParametersInputRepresentation`
    *   `InputWidgetParametersInputRepresentation`
    *   `LinkWidgetParametersInputRepresentation`
    *   `ListSelectorWidgetParametersInputRepresentation`
    *   `NavigationWidgetParametersInputRepresentation`
    *   `NumberWidgetParametersInputRepresentation`
    *   `PillBoxWidgetParametersInputRepresentation`
    *   `RangeSelectorWidgetParametersInputRepresentation`
    *   `RepeaterWidgetParametersInputRepresentation`
    *   `TableWidgetParametersInputRepresentation`
    *   `TextWidgetParametersInputRepresentation`
    *   `UrlWidgetParametersInputRepresentation`
    *   `ValuesTableWidgetParametersInputRepresentation`
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    
*   `position` (_WidgetPositionInput_)
    
    The position information of the widget on a dashboard.
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    
*   `type` (_string_)
    
    ConnectWaveWidgetTypeEnum
    
    The type of the widget.
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    
      
    Allowed values: `Box`, `Chart`, `CompareTable`, `Component`, `Container`, `DateSelector`, `FilterPanel`, `GlobalFilters`, `Image`, `Inherit`, `Input`, `Link`, `ListSelector`, `Navigation`, `Number`, `PillBox`, `RangeSelector`, `Repeater`, `Table`, `Text`, `Url`, `ValuesTable`.

### DashboardDataSourceLink

Datasource links in a dashboard

*   `fields` (_array of DashboardDataSourceField_)
    
    The list of fields connected in the data source link.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the data source link.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the data source link.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### DashboardDataSourceLinksInfo

Datasource links information in a dashboard

*   `enableAutomaticLinking` (_boolean_)
    
    Indicates whether automatic linking is enabled for the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `excludeRelationships` (_array of DashboardDataSourceRelationship_)
    
    The list of data source exclude relationships from faceting in the dashboard.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `links` (_array of DashboardDataSourceLink_)
    
    The list of data source links for the dashboard.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### FilterItem

Filter item representation for a data source

*   `cdpObject` (_string_)
    
    The Data 360 datasource in the `filters` section.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `dataset` (_object_)
    
    AssetReference
    
    The datasource to apply the filter to.
    
    _Available in: v41.0_
    
    Available Version 41.0
    
    _Filter group: Small_
    
    Includes all fields of `AssetReference`.
    
*   `dataspace` (_string_) Data space name for data cloud object in global filter
*   `dependent` (_boolean_) Field to denote if filter is depedent or not
*   `fields` (_array of string_)
    
    The list of fields in filter.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `hidden` (_boolean_)
    
    Indicates whether the filter is hidden in view mode ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the filter.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `locked` (_boolean_)
    
    Indicates whether the filter is locked ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `operator` (_string_)
    
    The operator for the filter.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sobject` (_string_) Sobject datasource on which filter will be applied
*   `sObject` (_string_)
    
    The sObject datasource the filter applies to.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The value for the filter.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### GridLayout

A named grid layout.

*   `maxWidth` (_integer_)
    
    Add the ability for users to specify the maximum width that their dashboard can flex to.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of this layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numColumns` (_integer_)
    
    Add the number of columns for a dashboard grid layout that is customizable.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `pages` (_array of GridLayoutPage_)
    
    The list of pages of widgets within the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `rowHeight` (_string_)
    
    ConnectWaveRowHeightEnum
    
    Specifies the grid cell row height.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fine`, `Normal`.
*   `selectors` (_array of string_)
    
    The list of selectors this layout applies to.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `style` (_GridLayoutStyle_)
    
    The styling for the layout.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `version` (_number (double)_)
    
    Version of this layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `widgetStyle` (_GridLayoutWidgetStyle_)
    
    DEPRECATED The default styling for widgets within the layout.
    
    _Available in: v36.0_
    
    —37.0
    
    _Filter group: Small_
    

### Layout

The base layout for an Analytics template wizard page.

*   `center` (_Panel_)
    
    The center and only panel in the single column layout.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `device` (_string_)
    
    ConnectWaveLayoutDeviceTypeEnum
    
    The device rendering this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Applewatch`, `Default`, `External`, `Ipad`, `Iphone`.
*   `header` (_Header_)
    
    The header information for the page.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `left` (_Panel_)
    
    The left panel in the layout.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `module` (_string_)
    
    A name of the custom LWC module.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `orientation` (_string_)
    
    ConnectWaveLayoutOrientationTypeEnum
    
    The layout orientation of this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Landscape`, `Portrait`.
*   `pages` (_array of LayoutPage_)
    
    The list of layout pages available for the dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `properties` (_object_)
    
    A map of properties to pass to the custom LWC.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `right` (_Panel_)
    
    The right panel in the layout.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The layout type. Valid values are:
    
    *   `Component`
    *   `SingleColumn`
    *   `TwoColumn`
    
    _Available in: v52.0_
    
*   `variables` (_array of CustomComponentLayoutVariable_)
    
    A list of the variables for the custom LWC to use.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `version` (_number (double)_)
    
    The version of the layout for the dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ParameterItem

Parameter item representation in a dashboard/component

*   `defaultValue` (_object_)
    
    The default value of the parameter.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    The description of the parameter.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the parameter.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the parameter.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### Step

Represents a single step used in building a dashboard.

One of: `AggregateFlexStep`, `AggregateStep`, `ApexStep`, `CdpStep`, `DirectReportStep`, `EDStep`, `ForecastingStep`, `GrainStep`, `HierarchyStep`, `InputStep`, `LensStep`, `MultiQueryStep`, `SaqlStep`, `SoqlStep`, `SqlStep`, `StaticFlexStep`, `StaticStep`, `WatchlistStep`.

*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### DashboardWidget

Information about a widget on a dashboard.

*   `parameters` (_WidgetParameters_)
    
    The valid widget parameters based on the type of widget. Parameter types include:
    
    *   BoxWidgetParametersRepresentation
    *   CompareTableWidgetParametersRepresentation
    *   ComponentWidgetParametersRepresentation
    *   ContainerWidgetParametersRepresentation
    *   DateSelectorWidgetParametersRepresentation
    *   FilterPanelWidgetParametersRepresentation
    *   GlobalFiltersWidgetParametersRepresentation
    *   ImageWidgetParametersRepresentation
    *   InheritWidgetParametersRepresentation
    *   InputWidgetParametersRepresentation
    *   LinkWidgetParametersRepresentation
    *   ListSelectorWidgetParametersRepresentation
    *   NavigationWidgetParametersRepresentation
    *   `NumberWidgetParametersRepresentation`
    *   PillBoxWidgetParametersRepresentation
    *   RangeSelectorWidgetParametersRepresentation
    *   RepeaterWidgetParametersRepresentation
    *   TableWidgetParametersRepresentation
    *   TextWidgetParametersRepresentation
    *   UrlWidgetParametersRepresentation
    *   ValuesTableWidgetParametersRepresentation
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `position` (_WidgetPosition_)
    
    The position information for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveWidgetTypeEnum
    
    The type of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Box`, `Chart`, `CompareTable`, `Component`, `Container`, `DateSelector`, `FilterPanel`, `GlobalFilters`, `Image`, `Inherit`, `Input`, `Link`, `ListSelector`, `Navigation`, `Number`, `PillBox`, `RangeSelector`, `Repeater`, `Table`, `Text`, `Url`, `ValuesTable`.

### GridLayoutWidgetStyle

Styling for a widget within a grid layout.

*   `backgroundColor` (_string_)
    
    The background color for the widget. This is a 6 character hex string. For example: #012345.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `borderColor` (_string_)
    
    The color of the widget's border. This is a 6 character hex string. For example: #012345.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_)
    
    The edges of the border to be drawn.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `borderRadius` (_object_)
    
    The border radius of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `borderWidth` (_object_)
    
    The width of the widget's border.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `bottomPadding` (_integer_)
    
    The amount of padding on the bottom of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `leftPadding` (_integer_)
    
    The amount of padding on the left of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `rightPadding` (_integer_)
    
    The amount of padding on the right of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `tooltipStyle` (_TooltipStyle_)
    
    The style for the dashboard tooltips.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `topPadding` (_integer_)
    
    The amount of padding on the top of the widget when rendered on mobile clients.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DatasetShard

An instantiated version of a Wave Dataset Shard

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataflowJobUrl` (_string (url)_) The URL of the job creating this shard asynchronously
*   `datasetExport` (_AssetReference1_)
*   `datasetVersion` (_AssetReference1_)
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `expirationDate` (_string (date-time)_) The date that the dataset shard expires
*   `files` (_array of WaveFileMetadata_) Information about the data files that make up the Dataset Shard
*   `filesUrl` (_string (url)_) The URL of the files resource for this DatasetShard
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `shardStatus` (_ConnectWaveShardStatusTypeEnum_)
*   `totalSizeInKB` (_integer_) The size in kilobytes of the dataset shard
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `DatasetShard`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### RecipeConfigurationFiscalOffset

Recipe fiscal configuration data.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `configurationType` (_RecipeConfigurationTypeEnum_)
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `firstDayOfWeek` (_integer_) Recipe first day of week (calendar and fiscal).
*   `fiscalType` (_RecipeConfigurationFiscalTypeEnum_)
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isDefault` (_boolean_) Is default recipe configuration.
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `monthOffset` (_integer_) Recipe fiscal month offset.
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `RecipeFiscalOffsetConfiguration`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `yearBasedOn` (_RecipeConfigurationFiscalOffsetYearBasedOnEnum_)

### UserCoverage

Output representation of the user coverage GET request

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `coverageJob` (_AssetReference1_)
*   `coveragePercentage` (_number (double)_) User coverage percentage
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `object` (_AssetReference1_)
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `UserCoverage`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `userCountCoverageUnknown` (_integer_) Number of users not whose coverage was indeterminable because of some error
*   `userCountCovered` (_integer_) Number of users covered by Sharing Inheritance for the given object
*   `userCountNotCovered` (_integer_) Number of users not covered by Sharing Inheritance for the given object
*   `usersNotCovered` (_array of UserCoverageDetail_) A list of objects containing user ids and reasons for users that are not covered

### CoverageJob

The output of a user coverage request.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error or warning message that occurred during the job run.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `object` (_AssetReference1_)
    
    The object name for the job.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    CoverageJobStatusEnum
    
    The status of the job.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `UserCoverageJob`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `userCoverage` (_string (url)_)
    
    The user coverage calculated by this job.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    

### Dag

A dag.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dag` (_object_) The source dag
    
    Additional properties: `object`.
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `status` (_ConnectRecipeStatusEnum_)
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `dag`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### Recipe

A Data Prep recipe.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `conversionDetails` (_array of RecipeConversionDetail_) The upconversion details when converting dataflow to R3
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataflowLastUpdate` (_string (date-time)_) Last dataflow update.
*   `dataset` (_AssetReference1_)
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileUrl` (_string (url)_) URL to get the recipe's file content.
*   `format` (_ConnectRecipeFormatTypeEnum_)
*   `historiesUrl` (_string (url)_) The URL for the version histories associated with the recipe.
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `licenseAttributes` (_LicenseAttributes_)
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date-time)_) The next scheduled run of this recipe.
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `publishingTarget` (_ConnectRecipePublishingTargetEnum_)
*   `recipeDefinition` (_RecipeDefinition_)
*   `rowLevelSecurityPredicate` (_string_) The security predicate of the target dataset
*   `schedule` (_string_) The schedule cron expression current dataflow.
*   `scheduleAttributes` (_Schedule_)
*   `scheduleType` (_ConnectRecipeScheduleTypeEnum_)
*   `sourceDataflow` (_string (Id)_) dataflow from which the current recipe was upconverted to or was reverted from.
*   `sourceRecipe` (_string (Id)_) Recipe from which the current recipe was upconverted to or was reverted from.
*   `status` (_ConnectRecipeStatusEnum_)
*   `targetDataflowId` (_string_) Target Dataflow ID.
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `recipe`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `validationDetails` (_array of RecipeValidationDetail_) The validation details for the recipe 3.0

### RecipeModel

A Data Prep Recipe Model.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `compressedLengthInBytes` (_integer_) Length of compressed model content
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastAccessedDate` (_string (date)_, nullable)
    
    The last time the asset was accessed, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_WaveUser_)
    
    The user who last updated the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_, nullable)
    
    The last time the asset was modified, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `lengthInBytes` (_integer_) Length of model content
*   `modelType` (_RecipeModelType_)
*   `modelUrl` (_string (url)_) URL to get the model's file content
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nodeName` (_string_) Nodename of the node this model belongs to
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `recipe` (_AssetReference1_)
*   `signature` (_string_) Hash Signature of the model configuration
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `recipeModel`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AssetHistorySummary

Representation to summarize the asset history

*   `total` (_integer_) The total count of AssetActionHistorySummary entries by type
*   `type` (_string_) The type of changed asset

### DashboardSavedViewDataSourceStateInput

The data source state for an Analytics dashboard saved view.

*   `dataspace` (_string_)
    
    The name of datasapce that the Data 360 object is assigned to.
    
    _Available in: v62.0_
    
*   `fields` (_array of string_, required)
    
    A list of dataset fields.
    
    _Available in: v42.0_
    
*   `filter` (_DashboardSavedViewFilterInput_, required)
    
    The filter values.
    
    _Available in: v42.0_
    
*   `type` (_string_, required)
    
    ConnectWaveDashboardSavedViewDatasetStateType
    
    The type of dataset state.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Global`.

### ComponentSavedViewInput

The saved view for an Analytics component.

*   `pageId` (_string_)
    
    The id of the component page the saved view persists.
    
    _Available in: v51.0_
    
*   `state` (_ComponentSavedViewStateInput_)
    
    The state of the component saved view, including selections and filters applied directly to the component.
    
    _Available in: v51.0_
    

### DashboardSavedViewStepStateInput

The step state for an Analytics dashboard saved view.

*   `metadata` (_DashboardSavedViewStepMetadataInput_, required)
    
    The step metadata.
    
    _Available in: v42.0_
    
*   `values` (_array of any_, required)
    
    The list of step values.
    
    _Available in: v42.0_
    

### DashboardSavedViewDataSourceState

A data source state for the saved view of an Analytics dashboard.

*   `dataspace` (_string_)
    
    The name of datasapce that the Data 360 object is assigned to.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `fields` (_array of string_)
    
    The dataset fields with filter or selection values.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `filter` (_DashboardSavedViewFilter_)
    
    The filter values.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardSavedViewDatasetStateType
    
    The type of dataset state.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Global`.

### ComponentSavedView

A state for the saved view of an Analytics component.

*   `pageId` (_string_)
    
    The ID of the component page for the saved view.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `state` (_ComponentSavedViewState_)
    
    The state for the saved view of the component.
    
    _Available in: v51.0_
    
    _Filter group: Big_
    

### DashboardSavedViewStepState

A step state for the saved view of an Analytics dashboard.

*   `metadata` (_DashboardSavedViewStepMetadata_)
    
    The step metadata.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `values` (_array of any_)
    
    The list of step values.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### AdvancedProperty

An advanced property is a replication property for a data connector source object.

*   `dataType` (_string_)
    
    ConnectWaveConnPropertyTypeEnum
    
    The field type of the advanced property.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Numeric`, `Select`, `Text`.
*   `defaultValue` (_object_)
    
    The default value of the advanced property.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    The description of the advanced property.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `isRequired` (_boolean_)
    
    Indicates whether the property is required ( `true` ) or not ( `false` ).
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the advanced property.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the advanced property.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    

### ConnectionProperty

A property used to connect to an Analytics data connector.

*   `conditions` (_array of PropertyCondition_)
    
    A list of conditions for the connection property.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `dataType` (_string_)
    
    ConnectWaveConnPropertyTypeEnum
    
    The field type of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Numeric`, `Select`, `Text`.
*   `defaultValue` (_object_)
    
    The default value of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isEncrypted` (_boolean_)
    
    Indicates whether the connection property is encrypted ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isRequired` (_boolean_)
    
    Indicates whether the connection property is required ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `maxLength` (_integer_)
    
    The maximum length of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the connection property.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `options` (_array of PropertyOption_)
    
    A list of select options for the connection property.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    

### ConnectWaveDataConnectorHandlerEnum

Connector handler for EA Connector

Type: `string`.

Allowed values: `Base`, `Infa`, `Legacy`.

### ReplicatedField

A field for an Analytics replicated dataset, also known as a connected object.

*   `accessDeniedReason` (_string_)
    
    The message describing why a field is inaccessible.
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `accessible` (_boolean_)
    
    Indicates whether this field is accessible ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
    _Filter group: Small_
    
*   `defaultValue` (_object_)
    
    An optional default value
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    An optional description of the field
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fieldType` (_string_)
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `replicatedField`.
*   `format` (_string_)
    
    For date field types, the format is used to parse the input value. For other field types, the format string is used for display.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the field.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `multiValue` (_boolean_)
    
    Indicates if the field is a multivalue field ( `true` ) or not ( `false` ). The default is false.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `multiValueSeparator` (_string_)
    
    Required only for fields where `multiValue` is true. This is the value separator for multivalues.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The field developer name.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `precision` (_integer_)
    
    The numeric precision or text length depending on the field type.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `scale` (_integer_)
    
    The numeric scale for numeric field types only.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `skipped` (_boolean_)
    
    If set to `true` , this field isn’t synced, but the field metadata can still be stored and retrieved.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `systemField` (_boolean_)
    
    Indicates if the field is a system field ( `true` ) or not ( `false` ). The default is false. System fields are not queryable.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `uniqueId` (_boolean_)
    
    Indicates whether the field is a unique ID for the data set ( `true` ) or not ( `false` ). The default is false. There can only be one unique ID for any data set.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### SourceField

A field for a source object.

Includes all fields of `AbstractField`.

*   `accessDeniedReason` (_string_)
    
    If this source field is inaccessible, this property contains a message describing the reason.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `accessible` (_boolean_)
    
    If this property is present and `false` , the source field is inaccessible and can’t be synced. Check the `accessDeniedReason` property for more information.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fieldType` (_string_)  
    Allowed values: `sourceField`.

### DataflowNode

A node in an dataflow job.

*   `columnCount` (_integer (int64)_)
    
    The count of columns.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `endDate` (_string (date)_)
    
    The end time for the node execution.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `errorMessage` (_string_)
    
    The error message for this dataflow job.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the node source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the node source.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `outputRowCount` (_integer (int64)_)
    
    The count of rows output by the node.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `outputSizeInBytes` (_integer (int64)_)
    
    The size of the node output.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `rowCount` (_integer (int64)_)
    
    The count of rows.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `sizeInBytes` (_integer (int64)_)
    
    The size of the node.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `startDate` (_string (date)_)
    
    The start time for the node execution.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ConnectWaveDataflowJobStatusEnum
    
    The status of the job runnsing the node.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `Failure`, `Preprocessing`, `Queued`, `Running`, `Success`, `Warning`.

### AbstractDataflowNode

A Wave dataflow node.

Discriminator: `action` selects the concrete type. Mapping: `append` → `Append`, `augment` → `Augment`, `computeExpression` → `ComputeExpression`, `computeRelative` → `ComputeRelative`, `dataset` → `FetchDataset`, `delta` → `Delta`, `digest` → `Digest`, `dim2mea` → `Dim2Mea`, `export` → `Export`, `filter` → `Filter`, `flatten` → `Flatten`, `prediction` → `Prediction`, `register` → `Register`, `sliceDataset` → `SliceDataset`, `sobjectDigest` → `SfdcDigest`, `update` → `Update`.

One of: `Append`, `Augment`, `ComputeExpression`, `ComputeRelative`, `FetchDataset`, `Delta`, `Digest`, `Dim2Mea`, `Export`, `Filter`, `Flatten`, `Prediction`, `Register`, `SliceDataset`, `SfdcDigest`, `Update`.

*   `action` (_string_) Node action
*   `sources` (_array of string_) Node sources

### AbstractDataflowNodeInput

Wave Dataflow node input representation

Discriminator: `action` selects the concrete type. Mapping: `append` → `Append`, `augment` → `Augment`, `computeExpression` → `ComputeExpression`, `computeRelative` → `ComputeRelative`, `dataset` → `FetchDataset`, `delta` → `Delta`, `digest` → `Digest`, `dim2mea` → `Dim2Mea`, `export` → `Export`, `filter` → `Filter`, `flatten` → `Flatten`, `prediction` → `Prediction`, `register` → `Register`, `sliceDataset` → `SliceDataset`, `sobjectDigest` → `SfdcDigest`, `update` → `Update`.

One of: `Append`, `Augment`, `ComputeExpression`, `ComputeRelative`, `FetchDataset`, `Delta`, `Digest`, `Dim2Mea`, `Export`, `Filter`, `Flatten`, `Prediction`, `Register`, `SliceDataset`, `SfdcDigest`, `Update`.

*   `sources` (_array of string_) Dataflow node sources.

### XmdDateFieldsInput

Wave XMD Date Fields input representation

*   `day` (_string_) day field.
*   `epochDay` (_string_) epochDay field.
*   `epochSecond` (_string_) epochSecond field.
*   `fiscalMonth` (_string_) fiscalMonth field.
*   `fiscalQuarter` (_string_) fiscalQuarter field.
*   `fiscalWeek` (_string_) fiscalWeek field.
*   `fiscalYear` (_string_) fiscalYear field.
*   `fullField` (_string_) fullField field.
*   `hour` (_string_) hour field.
*   `minute` (_string_) minute field.
*   `month` (_string_) month field.
*   `quarter` (_string_) quarter field.
*   `second` (_string_) second field.
*   `week` (_string_) week field.
*   `year` (_string_) year field.

### ConditionalFormattingPropertyInput

A property for conditional formatting of Xmd dimensions and measures.

*   `parameters` (_object_, required)
    
    The parameters for different types of formatting.
    
    _Available in: v42.0_
    
*   `referenceField` (_string_)
    
    The reference field to base the formatting on.
    
    _Available in: v42.0_
    
*   `type` (_string_, required)
    
    ConnectWaveConditionalFormattingTypeEnum
    
    The conditional formatting type.
    
    _Available in: v42.0_
    
      
    Allowed values: `Categories`, `Gradient`, `Multiple`, `Raw`, `Single`, `Static`.

### XmdDerivedDimensionCustomActionInput

Wave XMD Derived Dimension Custom Action input representation

*   `enabled` (_boolean_)
    
    Indicates whether the action is enabled for a specific dimension.
    
    _Available in: v36.0_
    
*   `icon` (_string_) icon for the action.
*   `method` (_string_) method for the action.
*   `name` (_string_)
    
    The name of the action.
    
    _Available in: v36.0_
    
*   `target` (_string_) target for the action.
*   `tooltip` (_string_) tooltip for the action.
*   `url` (_string_) Url for the action.

### XmdDerivedDimensionMemberInput

The extended metadata (Xmd) for a member of a derived dimension in an Analytics dataset.

*   `color` (_string_)
    
    The color for the member. For example, set to “Blue”.
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The label for the member. For example, set to “United States”.
    
    _Available in: v36.0_
    
*   `member` (_string_)
    
    The member value. For example, set to “USA”.
    
    _Available in: v36.0_
    

### XmdDerivedDimensionSalesforceActionInput

The extended metadata (Xmd) for a Saleforce Action for a derived dimension in an Analytics dataset.

*   `enabled` (_boolean_, required)
    
    Indicates whether the action is enabled for a specific dimension.
    
    _Available in: v36.0_
    
*   `icon` (_string_) icon for the action.
*   `method` (_string_) method for the action.
*   `name` (_string_, required)
    
    The name of the action.
    
    _Available in: v36.0_
    
*   `target` (_string_) target for the action.
*   `tooltip` (_string_) tooltip for the action.
*   `url` (_string_) Url for the action.

### XmdCurrencySettingsInput

The extended metadata (Xmd) for currency settings of a currency field.

*   `currencies` (_object_, required)
    
    A map for the supported currencies.
    
    _Available in: v57.0_
    
    Additional properties: `object`.
    
    Cycle break placeholder for currency-specific XMD measure input.
    

### XmdDerivedMeasureFormatInput

The extended metadata (Xmd) for the format of a derived measure in an Analytics dataset.

*   `customFormat` (_string_)
    
    When customizing the display, you can add a prefix, suffix, grouping separator, decimal separator, and leading and trailing zeros. You can also configure the number of digits. You can include any characters in prefixes and suffixes, including minus signs or currency symbols. You can use the following symbols to specifying a format.
    
    *   0.  One digit. Use to add leading or trailing 0s. For example, if you apply custom format #,###.00 to 56375, the result is 56,375.00.
    *   #. Adds zero or one digit. Use to show digits when applicable. For example, if you apply custom format #,###.## to 56375.56, the result is 56,375.56.
    *   .(period). Symbol used as the decimal separator, like in the number 375.56. Analytics currently only supports the decimal symbol (.) as a decimal separator.
    *   ,(comma). Symbol used as the grouping separator, like in 56,375. Analytics currently only supports the comma symbol (,) as a grouping separator. Example: \["-$#,###.00$",1\]
    
    _Available in: v38.0_
    
*   `decimalDigits` (_integer_) Number of digits to be displayed after the decimal place.
*   `delimiters` (_NumericSeparatorsInput_)
*   `negativeParentheses` (_boolean_) displays negative numbers with parenthesis or not minus sign
*   `prefix` (_string_) Prefix to be placed before the field value.
*   `suffix` (_string_) Suffix to be placed after the field value.
*   `unit` (_string_) Unit string for the measure. (eg. 'cm')
*   `unitMultiplier` (_number (double)_)
    
    The multiplier for the unit. The multiplier changes a field’s values by the same factor—like multiplying by 100 to convert decimals to percents. The multiplier must be a positive number.
    
    _Available in: v36.0_
    

### XmdDimensionCustomActionInput

Wave XMD Dimension Custom Action input representation

*   `enabled` (_boolean_)
    
    Indicates whether the action is enabled for a specific dimension.
    
    _Available in: v36.0_
    
*   `icon` (_string_) icon for the action.
*   `method` (_string_) method for the action.
*   `name` (_string_)
    
    The name of the action.
    
    _Available in: v36.0_
    
*   `target` (_string_) target for the action.
*   `tooltip` (_string_) tooltip for the action.
*   `url` (_string_) Url for the action.

### XmdDimensionMemberInput

The extended metadata (Xmd) for a member linked to a dimension in an Analytics dataset.

*   `color` (_string_)
    
    The color for the member. For example, set to “Blue”.
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The label for the member. For example, set to “United States”.
    
    _Available in: v36.0_
    
*   `member` (_string_)
    
    The member value. For example, set to “USA”.
    
    _Available in: v36.0_
    

### XmdDimensionSalesforceActionInput

The extended metadata (Xmd) for a Saleforce Action for a dimension in an Analytics dataset.

*   `enabled` (_boolean_, required)
    
    Indicates whether the action is enabled for a specific dimension.
    
    _Available in: v36.0_
    
*   `icon` (_string_) icon for the action.
*   `method` (_string_) method for the action.
*   `name` (_string_, required)
    
    The name of the action.
    
    _Available in: v36.0_
    
*   `target` (_string_) target for the action.
*   `tooltip` (_string_) tooltip for the action.
*   `url` (_string_) Url for the action.

### XmdMeasureFormatInput

The extended metadata (Xmd) for the format of a measure in an Analytics dataset.

*   `customFormat` (_string_)
    
    When customizing the display, you can add a prefix, suffix, grouping separator, decimal separator, and leading and trailing zeros. You can also configure the number of digits. You can include any characters in prefixes and suffixes, including minus signs or currency symbols. You can use the following symbols to specifying a format.
    
    *   0.  One digit. Use to add leading or trailing 0s. For example, if you apply custom format #,###.00 to 56375, the result is 56,375.00.
    *   #. Adds zero or one digit. Use to show digits when applicable. For example, if you apply custom format #,###.## to 56375.56, the result is 56,375.56.
    *   .(period). Symbol used as the decimal separator, like in the number 375.56. Analytics currently only supports the decimal symbol (.) as a decimal separator.
    *   ,(comma). Symbol used as the grouping separator, like in 56,375. Analytics currently only supports the comma symbol (,) as a grouping separator. Example: \["-$#,###.00$",1\]
    
    _Available in: v38.0_
    
*   `decimalDigits` (_integer_) Number of digits to be displayed after the decimal place.
*   `delimiters` (_NumericSeparatorsInput_)
*   `negativeParentheses` (_boolean_) displays negative numbers with parenthesis or not minus sign
*   `prefix` (_string_) Prefix to be placed before the field value.
*   `suffix` (_string_) Suffix to be placed after the field value.
*   `unit` (_string_) Unit string for the measure. (eg. 'cm')
*   `unitMultiplier` (_number (double)_)
    
    The multiplier for the unit. The multiplier changes a field’s values by the same factor—like multiplying by 100 to convert decimals to percents. The multiplier must be a positive number.
    
    _Available in: v36.0_
    

### TypedAssetReferenceInput

A typed Analytics asset reference.

*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `id` (_string_)
    
    The 18 character ID of the asset.
    
    (Id or Name must be provided)
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    Only required in orgs with namespace defined
    
    _Available in: v37.0_
    
*   `platformId` (_string_)
    
    The Slack platform ID.
    
    _Available in: v53.0_
    
*   `type` (_string_, required)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.

### TypedAssetReference

A typed Analytics asset reference.

*   `description` (_string_)
    
    The image description.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `platformId` (_string_)
    
    The Slack platform ID.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `version` (_string_)
    
    The version of the source dashboard.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### ConnectScheduleFrequencyTypeEnum

Json Xform schedule frequency type

Type: `string`.

Allowed values: `Daily`, `Hourly`, `Monthly`, `MonthlyRelative`, `Weekly`.

### ScheduledTime1

Representation for a scheduled time of day.

*   `hour` (_integer_) Hour of day.
*   `minute` (_integer_) Minute of hour.
*   `timezone` (_ScheduledTimezone_)

### ScheduledTime

The base schedule for a data refresh.

*   `hour` (_integer_, required)
    
    The hour at which this schedule is run (0-23).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `minute` (_integer_, required)
    
    The minute at which this schedule is run (0-59).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `timeZone` (_string_, required)
    
    bi\_requests\_scheduled\_timezone\_input
    
    The time zone of the hour at which the schedule is run.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### UnsupportedRecord

The sharing usage of object instances based on Analytics limits.

*   `descriptorCount` (_integer_)
    
    The number of descriptors for the record id.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The record id.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### BaseNotificationActionConfigurationInput

Configuration of an action taken when a subscription is executed.

### ScheduleDetailsInput

The base Analytics schedule details.

Inherited by SubscriptionDailyScheduleInput and SubscriptionWeeklyScheduleInput.

*   `daysOfWeek` (_object_)
    
    SubscriptionScheduleDayOfWeek
    
    The days of the week for schedule frequency.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Includes all fields of `SubscriptionScheduleDayOfWeek`.
    
*   `time` (_integer_, required)
    
    The time at which this schedule is run.
    
    _Available in: v47.0_
    

### SourceDetailsInput

Abstract input representation for subscription source detail

### BaseNotificationActionConfiguration

Notification action.

### ScheduleDetails

The base Analytics schedule details, inherited by SubscriptionDailySchedule and SubscriptionWeeklySchedule.

*   `daysOfWeek` (_array of SubscriptionScheduleDayOfWeek_)
    
    The days of the week for schedule frequency.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `time` (_integer_)
    
    The time at which this schedule is run.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### LinkAssetDestination

Link to an asset.

*   `actionName` (_string_)
    
    The name of the action.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `field` (_string_)
    
    The field name for the action.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the asset referenced by the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace of the asset referenced by the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `pageName` (_string_)
    
    The page name for the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `savedViewId` (_string_)
    
    The dashboard saved view id for the link.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step to invoke the action on.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `tooltipMode` (_string_)
    
    TooltipModeEnum
    
    The tooltip mode. The status of the readiness task.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Custom`, `Default`, `None`.
*   `url` (_string_)
    
    The URL of the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `widgetId` (_string_)
    
    The dashboard widget id for the link.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### VisualParameters

Visual Parameters Input Representation

*   `shouldIncrease` (_boolean_) If the metric being watched should increase in value

### DashboardSnapshotItemSourceDashboard

The dashboard source for a dashboard snapshot item.

*   `description` (_string_)
    
    The image description.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The asset label.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `platformId` (_string_)
    
    The Slack platform ID.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `version` (_string_)
    
    The version of the source dashboard.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### GridLayoutWidgetInput

Input for a widget in a grid layout page.

*   `backgroundImage` (_string_)
    
    The background image for the widget.
    
    _Available in: v36.0_
    
*   `colspan` (_integer_, required)
    
    The number of grid layout columns this widget spans.
    
    _Available in: v36.0_
    
*   `column` (_integer_, required)
    
    The column where this widget is located.
    
    _Available in: v36.0_
    
*   `name` (_string_, required)
    
    The name of the widget.
    
    _Available in: v36.0_
    
*   `row` (_integer_, required)
    
    The row where this widget is located.
    
    _Available in: v36.0_
    
*   `rowspan` (_integer_, required)
    
    The number of grid layout rows this widget spans.
    
    _Available in: v36.0_
    
*   `widgetStyle` (_GridLayoutWidgetStyleInput_, required)
    
    The style of the widget.
    
    _Available in: v36.0_
    

### InteractionInput

Represents an interaction that is defined in widget.

*   `actions` (_array of InteractionActionInput_, required)
    
    A list of the actions for the interaction. Valid actions types are:
    
    *   InteractionClearActionInputRepresentation
    *   InteractionFlowActionInputRepresentation
    *   InteractionNavigateActionInputRepresentation
    *   InteractionResetActionInputRepresentation
    
    _Available in: v57.0_
    
*   `event` (_string_, required)
    
    ConnectWaveInteractionEventTypeEnum
    
    The event type for the interaction.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Click`, `Select`.

### WidgetOnboardingInput

Represents an onboarding content for a Widget.

*   `title` (_string_)
    
    The title of the onboarding content.
    
    _Available in: v46.0_
    
*   `uRL` (_string_) The URL used to display custom onboarding content
*   `url` (_string_, required)
    
    The URL of the onboarding content.
    
    _Available in: v46.0_
    

### ConnectWaveBorderEdgeTypeEnum

Border edges of a widget in a dashboard

Type: `string`.

Allowed values: `All`, `Bottom`, `Left`, `Right`, `Top`.

### TooltipStyleInput

Input for styling of a tooltip in a widget within a grid layout.

*   `backgroundColor` (_string_)
    
    The background color of the tooltip.
    
    _Available in: v63.0_
    
*   `labelColor` (_string_)
    
    The label color of the tooltip.
    
    _Available in: v63.0_
    
*   `valueColor` (_string_)
    
    The value color of the tooltip.
    
    _Available in: v63.0_
    

### AppDetails

The definition for the app details page of the template configuration wizard.

*   `guidancePanel` (_GuidancePanel_)
*   `navigation` (_PageNavigationInfo_)

### DisplayMessage

The definition for a display message in the template configuration wizard.

*   `location` (_string_, nullable) The name of the page where the text content is displayed.
*   `text` (_string_, nullable) The text content to display.

### NavigationPanel

The definition for the navigation panel in the template configuration wizard.

*   `title` (_string_) The title for the navigation panel.

### PageLayout

The definition for a page in the template configuration wizard.

Discriminator: `type` selects the concrete type.

*   `backgroundImage` (_ImageReference_)
*   `condition` (_string_, nullable) A conditional expression in which the page should be shown in the wizard flow or not. Values should be client-side EL notation (e.g. {{Variables.selectedOption}}).
*   `guidancePanel` (_GuidancePanel_)
*   `helpUrl` (_string_, nullable) A URL to the help content for the page.
*   `navigation` (_PageNavigationInfo_)
*   `title` (_string_) The title for the page.
*   `type` (_PageTypeEnum_)

### Page

A UI page for an Analytics template.

*   `condition` (_string_, nullable)
    
    The optional condition to determine if the page is visible or not. Values are client-side EL notation (such as `{{Variables.selectedOption}}` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `helpUrl` (_string_, nullable)
    
    A URL to this page's help webpage.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title for the page.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `variables` (_array of PageVariable_)
    
    The collection of variables for this template configuration.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `vfPage` (_AssetReference1_)
    
    The Visualforce page to be used as the wizard user interface instead of the standard wizard interface.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    

### DataCloudFieldValue

A customized display value for a data object field.

*   `color` (_string_)
    
    The hexadecimal color code for the field value.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `label` (_string_)
    
    The custom display text for the field value.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    
*   `value` (_string_)
    
    The raw data value for the field.
    
    _Available in: v68.0_
    
    _Filter group: Big_
    

### DataCloudFieldValueInput

A customized display value for a data object field.

*   `color` (_string_, required)
    
    The hexadecimal color code for the field value.
    
    _Available in: v68.0_
    
*   `label` (_string_, required)
    
    The custom display text for the field value.
    
    _Available in: v68.0_
    
*   `value` (_string_, required)
    
    The raw data value for the field.
    
    _Available in: v68.0_
    

### NumericSeparators

The numeric separators for thousands and decimals, used in formatting.

*   `decimal` (_string_)
    
    The decimal separator. Default is the `.(period)` symbol, but it can be customized via the custom format.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `thousands` (_string_)
    
    The thousands separator. Default is the `,(comma)` symbol, but it can be customized via the custom format.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### WeeklyScheduledItemInput

Input representation for a daily scheduled time

*   `daysOfWeek` (_array of ConnectJsonXformDayOfWeekEnum_) Sets the days of week for this scheduled item.
*   `frequency` (_ConnectScheduleFrequencyTypeEnum_)
*   `time` (_ScheduledTimeInput_)

### DashboardDataSourceFieldInput

Dashboard field input representation used as part of datasource links

*   `dataSourceName` (_string_, required)
    
    The developer name of the data source.
    
    _Available in: v39.0_
    
*   `dataSourceNamespace` (_string_)
    
    The namespace that qualifies the dataset asset name.
    
    _Available in: v39.0_
    
*   `dataSourceType` (_string_, required)
    
    ConnectWaveDataSourceTypeEnum
    
    The type of datasource.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.
*   `dataspace` (_string_)
    
    The name of datasapce that the Data 360 object is assigned to.
    
    _Available in: v62.0_
    
*   `fieldName` (_string_, required)
    
    The name of the field in data source.
    
    _Available in: v39.0_
    

### DashboardDataSourceRelationshipInput

Dashboard datasource relationships

*   `fromDataSource` (_string_, required)
    
    The fully qualified name of the "from" data source.
    
    _Available in: v57.0_
    
*   `fromDataSourceType` (_string_, required)
    
    ConnectWaveDataSourceTypeEnum
    
    The type of the "from" data source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.
*   `toDataSource` (_string_, required)
    
    The fully qualified name of the "to" data source.
    
    _Available in: v57.0_
    
*   `toDataSourceType` (_string_, required)
    
    ConnectWaveDataSourceTypeEnum
    
    The type of the "to" data source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.

### LayoutPageInput

Page information for a Dashboard Layout.

*   `rows` (_array of string_)
    
    The rows associated with the layout page.
    
    _Available in: v36.0_
    

### ConnectWaveDashboardStepTypeEnum

The type of dashboard step.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### StepVisualizationParametersInput

Represents a Visualization for a given Step in a Dashboard.

*   `options` (_LensVisualizationOptionsInput_)
    
    The visualization option associated with this step.
    
    _Available in: v36.0_
    
*   `parameters` (_object_)
    
    The valid widget parameters based on its type.
    
    _Available in: v40.0_
    
*   `type` (_string_)
    
    ConnectWaveWidgetTypeEnum
    
    The type of the widget.
    
    _Available in: v40.0_
    
      
    Allowed values: `Box`, `Chart`, `CompareTable`, `Component`, `Container`, `DateSelector`, `FilterPanel`, `GlobalFilters`, `Image`, `Inherit`, `Input`, `Link`, `ListSelector`, `Navigation`, `Number`, `PillBox`, `RangeSelector`, `Repeater`, `Table`, `Text`, `Url`, `ValuesTable`.
*   `visualizationType` (_string_)
    
    ConnectWaveVisualizationTypeEnum
    
    The type of visualization.
    
    _Available in: v36.0_
    
      
    Allowed values: `Bullet`, `CalendarHeatMap`, `Combo`, `ComparisonTable`, `Flatgauge`, `Funnel`, `Gantt`, `Gauge`, `HeatMap`, `HorizontalBar`, `HorizontalDot`, `Line`, `Matrix`, `Origami`, `ParallelCoordinates`, `Pie`, `PivotTable`, `Polargauge`, `Pyramid`, `Rating`, `Sankey`, `Scatter`, `StackWaterfall`, `StackedHorizontalBar`, `StackedPyramid`, `StackedVerticalBar`, `Time`, `TimeBar`, `TimeCombo`, `TreeMap`, `ValuesTable`, `VerticalBar`, `VerticalDot`, `Waterfall`.

### AggregateFlexQueryStepInput

Aggregate Flex step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the steps broadcasts facets ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
*   `columns` (_array of ColumnInput_)
    
    The list of columns of the comparison table.
    
    _Available in: v36.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data.
    
    _Available in: v48.0_
    
*   `datasets` (_array of AssetReferenceInput_, required)
    
    Asset​Reference​Input​Representation \[\]
    
    The list of datasets used by the step.
    
    _Available in: v39.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `dimensions` (_array of string_)
    
    The list of dimensions of the static step.
    
    _Available in: v36.0_
    
*   `globalQuery` (_QueryInput_)
    
    The SAQL used to create the step.
    
    _Available in: v36.0_
    
*   `isFacet` (_boolean_)
    
    Indicates whether the step is faceted ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether the step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_QueryInput_, required)
    
    Query​Input \[\]
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet source configuration for the step.
    
    _Available in: v36.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_, required)
    
    The name of the sObject used for the SOQL query.
    
    _Available in: v47.0_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### AggregateStepInput

Aggregate step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the steps broadcasts facets ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
*   `columns` (_array of ColumnInput_)
    
    The list of columns of the comparison table.
    
    _Available in: v36.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data.
    
    _Available in: v48.0_
    
*   `datasets` (_array of AssetReferenceInput_, required)
    
    Asset​Reference​Input​Representation \[\]
    
    The list of datasets used by the step.
    
    _Available in: v39.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `dimensions` (_array of string_)
    
    The list of dimensions of the static step.
    
    _Available in: v36.0_
    
*   `globalQuery` (_QueryInput_)
    
    The SAQL used to create the step.
    
    _Available in: v36.0_
    
*   `isFacet` (_boolean_, required)
    
    Indicates whether the step is faceted ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether the step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_QueryInput_, required)
    
    Query​Input \[\]
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet source configuration for the step.
    
    _Available in: v36.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for the SOQL query.
    
    _Available in: v47.0_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### ApexStepInput

Apex step.

*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_ApexStepQueryInput_, required)
    
    The query for the step
    
    _Available in: v41.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### CdpStepInput

CDP step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the step broadcasts faceting ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data
    
    _Available in: v51.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `groups` (_object_)
    
    The subset of columns that define a semantic for the step.
    
    _Available in: v39.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `numbers` (_object_)
    
    The number-based columns for the step.
    
    _Available in: v39.0_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_, required)
    
    The receive facet source configuration
    
    _Available in: v54.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `strings` (_object_)
    
    The string-based columns for the step.
    
    _Available in: v39.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
*   `values` (_object_, required)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### DirectReportStepInput

Report step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_DirectReportStepQueryInput_, required)
    
    The query to run for this step.
    
    _Available in: v53.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet configuration.
    
    _Available in: v56.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### EDStepInput

Einstein Discovery (ED) Step.

*   `includeWarnings` (_boolean_) The story associated with the ED step.
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_EDStepQueryInput_)
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `story` (_AssetReferenceInput_)
*   `storyId` (_string_) The id of the story associated with the ED step.
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### ForecastingStepInput

Forecasting Step.

*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_ForecastingStepQuery_, required)
    
    The query to run for this step.
    
    _Available in: v59.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### GrainStepInput

Represents a Grain Query step used in building a dashboard.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the steps broadcasts facets ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
*   `columns` (_array of ColumnInput_)
    
    The list of columns of the comparison table.
    
    _Available in: v36.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data.
    
    _Available in: v48.0_
    
*   `datasets` (_array of AssetReferenceInput_, required)
    
    Asset​Reference​Input​Representation \[\]
    
    The list of datasets used by the step.
    
    _Available in: v39.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `dimensions` (_array of string_)
    
    The list of dimensions of the static step.
    
    _Available in: v36.0_
    
*   `globalQuery` (_QueryInput_)
    
    The SAQL used to create the step.
    
    _Available in: v36.0_
    
*   `isFacet` (_boolean_, required)
    
    Indicates whether the step is faceted ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether the step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_QueryInput_, required)
    
    Query​Input \[\]
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet source configuration for the step.
    
    _Available in: v36.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for the SOQL query.
    
    _Available in: v47.0_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### HierarchyStepInput

Hierarchy Step

*   `filterField` (_string_, required)
    
    The filter field to pass to the role hierarchy evaluation.
    
    _Available in: v55.0_
    
*   `hierarchyType` (_string_, required)
    
    HierarchyTypeEnum
    
    The type of hierarchy used to facet.
    
    _Available in: v55.0_
    
      
    Allowed values: `ForecastHierarchy`, `RoleHierarchy`.
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_HierarchyStepQueryInput_, required)
    
    The query parameters to pass to the role hierarchy evaluation.
    
    _Available in: v55.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### InputStepInput

Input Step.

*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_, required)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_array of InputStepValuesInput_, required)
    
    The list of values for the step.
    
    _Available in: v56.0_
    
*   `valueType` (_string_, required)
    
    ConnectWaveInputWidgetValueFormatEnum
    
    The value type of the step.
    
    _Available in: v56.0_
    
      
    Allowed values: `Date`, `Number`, `Text`.
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### LensStepInput

Lens step.

*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `source` (_AssetReferenceInput_, required)
    
    The lens source for this step.
    
    _Available in: v50.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### MultiStepInput

Represents a Multi Query step used in building a dashboard.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the steps broadcasts facets ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
*   `columns` (_array of ColumnInput_)
    
    The list of columns of the comparison table.
    
    _Available in: v36.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data.
    
    _Available in: v48.0_
    
*   `datasets` (_array of AssetReferenceInput_, required)
    
    Asset​Reference​Input​Representation \[\]
    
    The list of datasets used by the step.
    
    _Available in: v39.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `dimensions` (_array of string_)
    
    The list of dimensions of the static step.
    
    _Available in: v36.0_
    
*   `globalQuery` (_QueryInput_)
    
    The SAQL used to create the step.
    
    _Available in: v36.0_
    
*   `isFacet` (_boolean_)
    
    Indicates whether the step is faceted ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether the step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_QueryInput_)
    
    Query​Input \[\]
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet source configuration for the step.
    
    _Available in: v36.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for the SOQL query.
    
    _Available in: v47.0_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_array of string_)
    
    The list of values for the step.
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### SaqlStepInput

SAQL step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the step broadcasts faceting ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data
    
    _Available in: v51.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `groups` (_object_)
    
    The subset of columns that define a semantic for the step.
    
    _Available in: v39.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `numbers` (_object_)
    
    The number-based columns for the step.
    
    _Available in: v39.0_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_, required)
    
    The receive facet source configuration
    
    _Available in: v48.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `strings` (_object_)
    
    The string-based columns for the step.
    
    _Available in: v39.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
*   `values` (_object_, required)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### SoqlStepInput

SOQL step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the step broadcasts faceting ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data
    
    _Available in: v51.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `groups` (_object_)
    
    The subset of columns that define a semantic for the step.
    
    _Available in: v39.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `numbers` (_object_)
    
    The number-based columns for the step.
    
    _Available in: v39.0_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet source configuration.
    
    _Available in: v55.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `strings` (_object_)
    
    The string-based columns for the step.
    
    _Available in: v39.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### SqlStepInput

SQL step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the step broadcasts faceting ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `connectionName` (_string_, required)
    
    The name of the connection used for querying external data
    
    _Available in: v51.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `groups` (_object_)
    
    The subset of columns that define a semantic for the step.
    
    _Available in: v39.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `numbers` (_object_)
    
    The number-based columns for the step.
    
    _Available in: v39.0_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet configuration.
    
    _Available in: v52.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `strings` (_object_)
    
    The string-based columns for the step.
    
    _Available in: v39.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    Additional properties: `DynamicValueInput`.
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### StaticFlexStepInput

Static Flex Step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the step broadcasts faceting ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `columns` (_object_)
    
    A map of metadata values for the columns.
    
    _Available in: v41.0_
    
    Additional properties: `StaticFlexStepColumnInput`.
    
*   `datasets` (_array of AssetReferenceInput_)
    
    DEPRECATED The list of all the datasets used for the step.
    
    _Available in: v36.0–40.0_
    
*   `dimensions` (_array of string_)
    
    DEPRECATED The list of the dimensions for the step.
    
    _Available in: v36.0–40.0_
    
*   `groups` (_object_)
    
    The subset of columns that define a semantic for the step.
    
    _Available in: v39.0_
    
*   `isFacet` (_boolean_)
    
    DEPRECATED Indicates whether the step is faceted ( `true` ) or not ( `false` ).
    
    _Available in: v36.0–40.0_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v38.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `numbers` (_object_)
    
    The number-based columns for the step.
    
    _Available in: v39.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `strings` (_object_)
    
    The string-based columns for the step.
    
    _Available in: v39.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_array of string_)
    
    The list of values of this step.
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### StaticStepInput

Represents a Static step used in building a dashboard.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the steps broadcasts facets ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
*   `columns` (_array of ColumnInput_)
    
    The list of columns of the comparison table.
    
    _Available in: v36.0_
    
*   `connectionName` (_string_)
    
    The name of the connection used for querying external data.
    
    _Available in: v48.0_
    
*   `datasets` (_array of AssetReferenceInput_, required)
    
    Asset​Reference​Input​Representation \[\]
    
    The list of datasets used by the step.
    
    _Available in: v39.0_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
*   `dimensions` (_array of string_)
    
    The list of dimensions of the static step.
    
    _Available in: v36.0_
    
*   `globalQuery` (_QueryInput_)
    
    The SAQL used to create the step.
    
    _Available in: v36.0_
    
*   `isFacet` (_boolean_)
    
    Indicates whether the step is faceted ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether the step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `query` (_QueryInput_)
    
    Query​Input \[\]
    
    The query for the step.
    
    _Available in: v39.0_
    
*   `receiveFacetSource` (_ReceiveFacetSourceInput_)
    
    The receive facet source configuration for the step.
    
    _Available in: v36.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for the SOQL query.
    
    _Available in: v47.0_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `values` (_array of string_)
    
    The list of values for the step.
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### WatchlistStepInput

Watchlist step.

*   `groups` (_object_)
    
    The subset of columns that define a semantic for the step.
    
    _Available in: v39.0_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label of the step.
    
    _Available in: v39.0_
    
*   `numbers` (_object_)
    
    The number-based columns for the step.
    
    _Available in: v39.0_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `start` (_string_)
    
    The start value of the step.
    
    _Available in: v36.0_
    
*   `strings` (_object_)
    
    The string-based columns for the step.
    
    _Available in: v39.0_
    
*   `type` (_ConnectWaveDashboardStepTypeEnum_)
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether the step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `visualizationParameters` (_StepVisualizationParametersInput_)
    
    The visualization parameters for the step.
    
    _Available in: v36.0_
    

### WidgetParametersInput

Different applicable parameters a widget can have

One of: `GridLayoutStyleInput`, `BoxWidgetParametersInput`, `CompareTableWidgetParametersInput`, `ComponentWidgetParametersInput`, `ContainerWidgetParametersInput`, `DateSelectorWidgetParametersInput`, `FilterPanelWidgetParametersInput`, `GlobalFiltersWidgetParametersInput`, `ImageParametersInput`, `ImageWidgetParametersInput`, `InheritWidgetParametersInput`, `InputWidgetParametersInput`, `LinkWidgetParametersInput`, `ListSelectorWidgetParametersInput`, `NavigationWidgetParametersInput`, `NumberWidgetParametersInput`, `PillBoxWidgetParametersInput`, `RangeSelectorWidgetParametersInput`, `RepeaterWidgetParametersInput`, `TabStyleParametersInput`, `TableWidgetParametersInput`, `TextWidgetParametersInput`, `UrlWidgetParametersInput`, `ValuesTableWidgetParametersInput`.

*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    

### WidgetPositionInput

The position of the widget on a dashboard

*   `h` (_string_)
    
    The height of the widget.
    
    _Available in: v36.0_
    
*   `w` (_string_)
    
    The width of the widget.
    
    _Available in: v36.0_
    
*   `x` (_integer_)
    
    The X index of widget.
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    
*   `y` (_integer_)
    
    The Y index of widget.
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    
*   `zIndex` (_integer_)
    
    The Z index of widget.
    
    _Available in: v36.0_
    

### DashboardDataSourceField

Datasource field in a link

*   `dataSourceName` (_string_)
    
    The datasource developer name.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `dataSourceNamespace` (_string_)
    
    The namespace that qualifies the dataset name
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `dataSourceType` (_string_)
    
    ConnectWaveDataSourceTypeEnum
    
    The type of datasource.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.
*   `dataspace` (_string_)
    
    The name of datasapce that the Data 360 object is assigned to.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `fieldName` (_string_)
    
    The name of field in the datasource.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### DashboardDataSourceRelationship

Datasource relationship

*   `fromDataSource` (_string_)
    
    The fully qualified name of the "from" data source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `fromDataSourceType` (_string_)
    
    ConnectWaveDataSourceTypeEnum
    
    The type of the "from" data source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.
*   `toDataSource` (_string_)
    
    The fully qualified name of the "to" data source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `toDataSourceType` (_string_)
    
    ConnectWaveDataSourceTypeEnum
    
    The type of the "to" data source.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.

### GridLayoutPage

A page of a grid layout.

*   `label` (_string_)
    
    The display label for the page.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The unique id for a page within a layout.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `navigationHidden` (_boolean_)
    
    Indicates whether the page is hidden in the navigation widget ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `widgets` (_array of GridLayoutWidget_)
    
    Widgets within the page.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### GridLayoutStyle

Styling for the grid layout.

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    The background color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingX` (_integer_)
    
    The horizontal spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingY` (_integer_)
    
    The vertical spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `decorative` (_boolean_)
    
    Indicates whether the image is decorative ( `true` ) or not ( `false` ).
    
    _Available in: v67.0_
    
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    The gutter color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `image` (_AssetReference1_)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the image widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### Panel

A panel in a column layout for an Analytics template wizard page.

*   `items` (_array of PanelItem_)
    
    A list of items for the panel. Valid values are:
    
    *   ImageItem
    *   TextItem
    *   VariableItem
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### Header

The header for an Analytics template wizard page.

*   `description` (_string_)
    
    The detail description for the page.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `text` (_string_)
    
    The title for the header.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### LayoutPage

Represents the Page layout for a given page on a dashboard.

*   `rows` (_array of string_)
    
    The rows associated with a layout page.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### CustomComponentLayoutVariable

A variable for the custom component layout to pass to the LWC.

*   `name` (_string_)
    
    A name of the variable.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_)
    
    An optional visibility expression for this variable.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    

### AggregateFlexStep

An aggregate step used in the flex dashboard builder.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
    _Filter group: Small_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `connectionName` (_string_)
    
    The name of the connection used for steps powered by external data.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference1_)
    
    The list of datasets used by this step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_Query_)
    
    The queries to run for this step.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet configurations.
    
    _Available in: v41.0–47.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for a SOQL query.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_) If true, the step takes external filters
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### AggregateStep

An aggregate step used in the dashboard builder.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
    _Filter group: Small_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `connectionName` (_string_)
    
    The name of the connection used for steps powered by external data.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference1_)
    
    The list of datasets used by this step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_Query_)
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet configurations.
    
    _Available in: v41.0–47.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for a SOQL query.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_) If true, the step takes external filters
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ApexStep

Step that fetches data from Apex controllers.

*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_ApexStepQuery_)
    
    The queries to run for this step.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### CdpStep

Output representation for a dashboard CDP step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `columns` (_object_)
    
    The metadata about the columns used in values.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Additional properties: `StaticFlexStepColumn`.
    
*   `connectionName` (_string_)
    
    The name of the connection for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The columns that are also groups.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numbers` (_object_)
    
    The number columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet source configuration
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `strings` (_object_)
    
    The string columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step is faceted to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### DirectReportStep

A report step for dashboards.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_DirectReportStepQuery_)
    
    The query to run for this step.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet configuration.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v5.0_
    
    _Filter group: Small_
    

### EDStep

An Einstein Discovery step in a dashboard build process.

*   `includeWarnings` (_boolean_) Warnings detected in this step.
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_EDStepQuery_)
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `story` (_AssetReference1_)
*   `storyId` (_string_) Id of the Story used by this step.
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### ForecastingStep

A Forecasting step used by the sales cloud team.

*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_ForecastingStepQuery_)
    
    The query to run for this step.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### GrainStep

An aggregate step used in the dashboard builder.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `cdpObject` (_string_)
    
    The name of the Data 360 object used for the query.
    
    _Available in: v54.0–57.0_
    
    _Filter group: Small_
    
*   `cdpObjects` (_array of string_)
    
    A list of the Data 360 object names used for the query.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `connectionName` (_string_)
    
    The name of the connection used for steps powered by external data.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference1_)
    
    The list of datasets used by this step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_Query_)
    
    The queries to run for this step.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet configurations.
    
    _Available in: v41.0–47.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sobject` (_string_)
    
    The name of the sObject used for a SOQL query.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_) If true, the step takes external filters
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### HierarchyStep

An RoleHierarchy step used by the sales cloud team.

*   `filterField` (_string_)
    
    The filter field to pass to the role hierarchy evaluation.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `hierarchyType` (_string_)
    
    HierarchyTypeEnum
    
    The type of hierarchy used to facet.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ForecastHierarchy`, `RoleHierarchy`.
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_HierarchyStepQuery_)
    
    The query parameters to pass to the role hierarchy evaluation.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### InputStep

A input step in a dashboard build process.

*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `values` (_array of InputStepValuesInput_)
    
    The list of values for the step.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `valueType` (_string_)
    
    ConnectWaveInputWidgetValueFormatEnum
    
    The value type of the step.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`, `Number`, `Text`.

### LensStep

Output representation for a Lens step.

*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `source` (_AssetReference1_)
    
    The lens source for this step.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### MultiQueryStep

A set of queries step in a dashboard build process.

*   `columns` (_array of Column_)
    
    The list of queries to run for this step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference1_)
    
    The list of datasets used by this step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `globalQuery` (_Query_)
    
    The query override for all columns.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### SaqlStep

Output representation for a dashboard SAQL step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `columns` (_object_)
    
    The metadata about the columns used in values.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Additional properties: `StaticFlexStepColumn`.
    
*   `connectionName` (_string_)
    
    The name of the connection for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The columns that are also groups.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numbers` (_object_)
    
    The number columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The SAQL query for the step.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet source configuration
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `strings` (_object_)
    
    The string columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step is faceted to the global step.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    

### SoqlStep

A set of queries step in a dashboard build process.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether the step broadcasts faceting ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `columns` (_object_)
    
    The metadata about the columns used in values.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Additional properties: `StaticFlexStepColumn`.
    
*   `connectionName` (_string_)
    
    The name of the connection for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The columns that are also groups.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numbers` (_object_)
    
    The number columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet source configuration.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `strings` (_object_)
    
    The string columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for step visualization.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### SqlStep

Output representation for a dashboard SQL step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `columns` (_object_)
    
    The metadata about the columns used in values.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Additional properties: `StaticFlexStepColumn`.
    
*   `connectionName` (_string_)
    
    The name of the connection for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The columns that are also groups.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numbers` (_object_)
    
    The number columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet configuration.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `strings` (_object_)
    
    The string columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step is tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### StaticFlexStep

A static step in a dashboard build process.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `columns` (_object_)
    
    The metadata about the columns used in values.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Additional properties: `StaticFlexStepColumn`.
    
*   `connectionName` (_string_)
    
    The name of the connection for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The columns that are also groups.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numbers` (_object_)
    
    The number columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet source configuration
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `strings` (_object_)
    
    The string columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `values` (_array of string_) List of values of this step.
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    

### StaticStep

A static step in a dashboard build process.

*   `datasets` (_array of AssetReference1_)
    
    The list of datasets used by this step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dimensions` (_array of string_)
    
    A list of dimensions for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faceted to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step gets tied to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `values` (_array of string_) List of values of this step.
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### WatchlistStep

Output representation for a Watchlist step.

*   `broadcastFacet` (_boolean_)
    
    Indicates whether this step broadcasts faceting filters to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `columns` (_object_)
    
    The metadata about the columns used in values.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Additional properties: `StaticFlexStepColumn`.
    
*   `connectionName` (_string_)
    
    The name of the connection for the step.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_)
    
    The dataspace name for Data 360 objects.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The columns that are also groups.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isFacet` (_boolean_)
    
    Indicates whether this step is faceted to other steps on the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `isGlobal` (_boolean_)
    
    Indicates whether this step is a global filter which can be faced to other steps or widgets in the dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `itemId` (_string_) watchlist item id
*   `label` (_string_)
    
    The display label for the step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numbers` (_object_)
    
    The number columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The query for the step.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `receiveFacetSource` (_ReceiveFacetSource_)
    
    The receive facet source configuration
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `selectMode` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `sortable` (_boolean_)
    
    Indicates whether this step supports quick sorting in preview mode ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `start` (_string_)
    
    The start value for the step.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `strings` (_object_)
    
    The string columns.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStepTypeEnum
    
    The type of dashboard step.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.
*   `useExternalFilters` (_boolean_)
    
    Indicates whether this step uses external filters ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `useGlobal` (_boolean_)
    
    Indicates whether this step is faceted to the global step ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `useLegacyCdpQueryApi` (_boolean_)
    
    Indicates whether this step uses the legacy Data 360 Query API ( `true` ) or not ( `false` ).
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    A map of dynamic data values.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    
*   `visualizationParameters` (_StepVisualizationParameters_)
    
    The parameters for the step visualization.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### WidgetParameters

Different applicable parameters a widget can have.

One of: `GridLayoutStyle`, `BoxWidgetParameters`, `CompareTableWidgetParameters`, `ComponentWidgetParameters`, `ContainerWidgetParameters`, `DateSelectorWidgetParameters`, `FilterPanelWidgetParameters`, `GlobalFiltersWidgetParameters`, `ImageParameters`, `ImageWidgetParameters`, `InheritWidgetParameters`, `InputWidgetParameters`, `LinkWidgetParameters`, `ListSelectorWidgetParameters`, `NavigationWidgetParameters`, `NumberWidgetParameters`, `PillBoxWidgetParameters`, `RangeSelectorWidgetParameters`, `RepeaterWidgetParameters`, `TableWidgetParameters`, `TextWidgetParameters`, `UrlWidgetParameters`, `ValuesTableWidgetParameters`.

*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    

### WidgetPosition

Represents the position of a widget on a dashboard.

*   `h` (_string_)
    
    The height of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `w` (_string_)
    
    The width of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `x` (_integer_)
    
    The x-index of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `y` (_integer_)
    
    The y-index of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `zIndex` (_integer_)
    
    The z-index of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### TooltipStyle

Styling for tooltip of a widget within a grid layout.

*   `backgroundColor` (_string_)
    
    The background color of the tooltip.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `labelColor` (_string_)
    
    The label color of the tooltip.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
*   `valueColor` (_string_)
    
    The value color of the tooltip.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    

### ConnectWaveShardStatusTypeEnum

Different processing states for Dataset Shard.

Type: `string`.

Allowed values: `Completed`, `Failed`, `InProgress`, `New`.

### RecipeConfigurationTypeEnum

Different configuration types of a Recipe.

Type: `string`.

Allowed values: `Fiscal`.

### RecipeConfigurationFiscalTypeEnum

Different fiscal configuration types of a Recipe.

Type: `string`.

Allowed values: `Offset`.

### RecipeConfigurationFiscalOffsetYearBasedOnEnum

Different fiscal offset year based on configurations

Type: `string`.

Allowed values: `End`, `Start`.

### UserCoverageDetail

Output representation of the sharing inheritance coverage for a given user

*   `descriptorCount` (_integer_) Number of descriptors for the record id
*   `id` (_string_) The 18-character user id
*   `name` (_string_) The name associated with the 18-character user id
*   `reason` (_string_) The reason for the user's coverage status

### ConnectRecipeStatusEnum

Recipe status enumerated values.

Type: `string`.

Allowed values: `Cancelled`, `Failure`, `New`, `Queued`, `Running`, `Success`, `Warning`.

### RecipeConversionDetail

recipe conversion details during upconversion

*   `conversionDetailId` (_integer_) Conversion Detail Id
*   `message` (_string_) Message
*   `nodeName` (_string_) Node name
*   `severity` (_ConnectRecipeConversionSeverityEnum_)

### ConnectRecipeFormatTypeEnum

Format of the current recipe definition

Type: `string`.

Allowed values: `R2`, `R3`.

### ConnectRecipePublishingTargetEnum

Target system or format to publish the recipe to.

Type: `string`.

Allowed values: `DataPool`, `Dataset`, `IoT`.

### RecipeDefinition

Representation of 3.0 Recipe Definition

*   `name` (_string_) Recipe name
*   `nodes` (_object_) Recipe nodes
    
    Additional properties: `RecipeNode`.
    
*   `runMode` (_RecipeRunMode_)
*   `ui` (_any_) Recipe ui metadata
*   `version` (_string_) Recipe version

### ConnectRecipeScheduleTypeEnum

Schedule type of the current recipe definition

Type: `string`.

Allowed values: `EventDriven`, `TimeDriven`.

### RecipeValidationDetail

Validation detail on recipe graph or recipe node

*   `message` (_string_) Message
*   `nodeName` (_string_) Node name
*   `nodeType` (_string_) Node type
*   `severity` (_ConnectRecipeValidationSeverityEnum_)
*   `validationAction` (_string_) Validation action
*   `validationCode` (_integer_) Validation code

### RecipeModelType

Recipe ML Model Types

Type: `string`.

Allowed values: `MeansClustering`.

### DashboardSavedViewFilterInput

A filter for an Analytics dashboard saved view.

*   `operator` (_string_, required)
    
    The filter operator.
    
    _Available in: v42.0_
    
*   `values` (_array of any_, required)
    
    The list of filter values.
    
    _Available in: v42.0_
    

### ComponentSavedViewStateInput

The state for an Analytics component saved view.

*   `cdpObjects` (_object_, required)
    
    Map of fully qualified cdpObject names to cdpObject state.
    
    _Available in: v55.0_
    
    Additional properties: `DashboardSavedViewDataSourceStateInput`.
    
*   `datasets` (_object_, required)
    
    Map of fully qualified dataset names to dataset state.
    
    _Available in: v51.0_
    
    Additional properties: `DashboardSavedViewDataSourceStateInput`.
    
*   `sObjects` (_object_, required)
    
    Map of fully qualified sObject names to sObject state.
    
    _Available in: v55.0_
    
    Additional properties: `DashboardSavedViewDataSourceStateInput`.
    
*   `steps` (_object_, required)
    
    Map of step ids to step state.
    
    _Available in: v51.0_
    
    Additional properties: `DashboardSavedViewStepStateInput`.
    

### DashboardSavedViewStepMetadataInput

The step metadata for an Analytics dashboard saved view.

*   `groups` (_array of string_, required)
    
    The list of groups step metadata.
    
    _Available in: v42.0_
    

### DashboardSavedViewFilter

A filter for the saved view of an Analytics dashboard.

*   `operator` (_string_)
    
    The filter operator.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `values` (_array of any_)
    
    The list of filter values.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ComponentSavedViewState

A state for the saved view of an Analytics component.

*   `cdpObjects` (_object_)
    
    Map of the fully qualified cdpObject names to cdpObject state.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewDataSourceState`.
    
*   `datasets` (_object_)
    
    Map of the fully qualified dataset names to dataset state.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewDataSourceState`.
    
*   `sObjects` (_object_)
    
    Map of the fully qualified sObject names to sObject state.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewDataSourceState`.
    
*   `steps` (_object_)
    
    Map of the step ids to step state.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardSavedViewStepState`.
    

### DashboardSavedViewStepMetadata

The step metadata for the saved view of an Analytics dashboard.

*   `groups` (_array of string_)
    
    The list of groups step metadata.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### PropertyCondition

A condition where the connection property is visible.

*   `key` (_string_)
    
    The name of the select option.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the select option.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `propKey` (_string_) The name of the connection property with a condition.
*   `value` (_string_)
    
    The values of the select option.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `values` (_array of string_) The values that the connection property must take on.

### PropertyOption

A value option for `Select` connection properties.

*   `key` (_string_) The key of the select option.
*   `label` (_string_) The label of the select option.
*   `propKey` (_string_)
    
    A name of the connection property with a condition.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `value` (_string_) The value of the select option.
*   `values` (_array of string_)
    
    A list of values for the connection property.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    

### Append

Append node representation

*   `action` (_string_, required) Node action  
    Allowed values: `append`.
*   `parameters` (_AppendParam_)
*   `sources` (_array of string_) Node sources

### Augment

Augment node representation

*   `action` (_string_, required) Node action  
    Allowed values: `augment`.
*   `parameters` (_AugmentParam_)
*   `sources` (_array of string_) Node sources

### ComputeExpression

ComputeExpression node representation

*   `action` (_string_, required) Node action  
    Allowed values: `computeExpression`.
*   `parameters` (_ComputeExpressionParam_)
*   `sources` (_array of string_) Node sources

### ComputeRelative

ComputeRelative node representation

*   `action` (_string_, required) Node action  
    Allowed values: `computeRelative`.
*   `parameters` (_ComputeRelativeParam_)
*   `sources` (_array of string_) Node sources

### FetchDataset

Dataset/Edgemart node representation

*   `action` (_string_, required) Node action  
    Allowed values: `dataset`.
*   `parameters` (_FetchDatasetParam_)
*   `sources` (_array of string_) Node sources

### Delta

Delta node representation

*   `action` (_string_, required) Node action  
    Allowed values: `delta`.
*   `parameters` (_DeltaParam_)
*   `sources` (_array of string_) Node sources

### Digest

Digest node representation

*   `action` (_string_, required) Node action  
    Allowed values: `digest`.
*   `parameters` (_DigestParams_)
*   `sources` (_array of string_) Node sources

### Dim2Mea

Dim2Mea node representation

*   `action` (_string_, required) Node action  
    Allowed values: `dim2mea`.
*   `parameters` (_Dim2MeaParam_)
*   `sources` (_array of string_) Node sources

### Export

Export node representation

*   `action` (_string_, required) Node action  
    Allowed values: `export`.
*   `parameters` (_ExportParam_)
*   `sources` (_array of string_) Node sources

### Filter

Filter node representation

*   `action` (_string_, required) Node action  
    Allowed values: `filter`.
*   `parameters` (_FilterParam_)
    
    The filter panel parameters.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sources` (_array of string_) Node sources

### Flatten

Flatten node representation

*   `action` (_string_, required) Node action  
    Allowed values: `flatten`.
*   `parameters` (_FlattenParam_)
*   `sources` (_array of string_) Node sources

### Prediction

Prediction node representation

*   `action` (_string_, required) Node action  
    Allowed values: `prediction`.
*   `parameters` (_PredictionParam_)
*   `sources` (_array of string_) Node sources

### Register

Register node representation

*   `action` (_string_, required) Node action  
    Allowed values: `register`.
*   `parameters` (_RegisterParam_)
*   `sources` (_array of string_) Node sources

### SliceDataset

SliceDataset node representation

*   `action` (_string_, required) Node action  
    Allowed values: `sliceDataset`.
*   `parameters` (_SliceDatasetParam_)
*   `sources` (_array of string_) Node sources

### SfdcDigest

SfdcDigest node representation

*   `action` (_string_, required) Node action  
    Allowed values: `sobjectDigest`.
*   `parameters` (_SfdcDigestParams_)
*   `sources` (_array of string_) Node sources

### Update

Update node representation

*   `action` (_string_, required) Node action  
    Allowed values: `update`.
*   `parameters` (_UpdateParam_)
*   `sources` (_array of string_) Node sources

### NumericSeparatorsInput

Wave XMD measure format number input representation with numeric separators

*   `decimal` (_string_) Decimal separator
*   `thousands` (_string_) Thousands separator

### ScheduledTimezone

Information about a time zone.

*   `gmtOffset` (_number (double)_) The signed offset, in hours, from GMT.
*   `name` (_string_) The display name of this time zone.
*   `zoneId` (_string_) The zone ID of this time zone.

### SubscriptionScheduleDayOfWeek

schedule details for a weekly frequency.

Type: `string`.

Allowed values: `Fri`, `Mon`, `Sat`, `Sun`, `Thu`, `Tue`, `Wed`.

### InteractionActionInput

Represents an interaction action that is defined in widget.

One of: `InteractionClearActionInput`, `InteractionFlowActionInput`, `InteractionLegacyActionInput`, `InteractionNavigateActionInput`, `InteractionResetActionInput`, `InteractionSortActionInput`.

*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### GuidancePanel

The definition for a guidance panel on a template configuration wizard page.

*   `backgroundImage` (_ImageReference_)
*   `items` (_array of PanelItem1_) A list of items to display in the guidance panel.
*   `title` (_string_) The title for the guidance panel.

### PageNavigationInfo

The definition for a page to display in the navigation panel.

*   `label` (_string_) The label for the page in the navigation panel.
*   `parentLabel` (_string_) The label for the parent node of this page in the navigation panel.

### ImageReference

The definition for an image reference on a template configuration wizard page.

*   `id` (_string (Id)_) The 18 character ID of the static resource.
*   `label` (_string_) The label of the static resource.
*   `name` (_string_) The developer name of the static resource.
*   `namespace` (_string_) The namespace of the static resource.
*   `url` (_string (url)_) The URL to the static resource.

### PageTypeEnum

The page type for a template configuration flow page.

Type: `string`.

Allowed values: `Configuration`, `Validation`.

### PageVariable

An Analytics variable to display on a UI page.

*   `name` (_string_)
    
    The name of a variable.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_, nullable)
    
    The visibility expression for this variable
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ConnectJsonXformDayOfWeekEnum

Scheduled day of week

Type: `string`.

Allowed values: `Friday`, `Monday`, `Saturday`, `Sunday`, `Thursday`, `Tuesday`, `Wednesday`.

### ScheduledTimeInput

Input representation for a scheduled time

*   `hour` (_integer_) The hour of day.
*   `minute` (_integer_) The minute of hour.
*   `timezone` (_ScheduledTimezoneInput_)

### LensVisualizationOptionsInput

Input description of attachment information.

*   `columnTotals` (_boolean_)
    
    Indicates whether to display column totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `fit` (_boolean_)
    
    Indicates whether to scale the position and size of data shape so that it’s proportional to its percentage of its category ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `hideHeaderColumn` (_boolean_)
    
    Indicates whether to display header column ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `legend` (_boolean_)
    
    Indicates whether to show legend ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `legendHideHeader` (_boolean_)
    
    Indicates whether to hide the legend ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `legendWidth` (_integer_)
    
    The width of the legend.
    
    _Available in: v36.0_
    
*   `maxColumnWidth` (_integer_)
    
    The maximum width of the header column.
    
    _Available in: v36.0_
    
*   `minColumnWidth` (_integer_)
    
    The minimum width of the header column.
    
    _Available in: v36.0_
    
*   `miniBars` (_integer_)
    
    The width of the miniBars, if present.
    
    _Available in: v36.0_
    
*   `multiMetrics` (_boolean_)
    
    Indicates whether multiple measures are projected on the same chart, side by side ( `true` ) , or if every measure is in its own chart ( `false` ).
    
    _Available in: v36.0_
    
*   `normalize` (_boolean_)
    
    Indicates whether to scale the position and size of data shape so that it’s proportional to its percentage of its category ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `rowTotals` (_boolean_)
    
    Indicates whether to display row totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `splitAxis` (_boolean_)
    
    Indicates whether each measure is projected on one axis or if all measures share an axis ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `sqrt` (_boolean_)
    
    Indicates whether the axis is sqrt scale ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `subtotals` (_boolean_)
    
    Indicates whether to display subtotals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v48.0_
    
*   `totals` (_boolean_)
    
    Indicates whether to display totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `trellis` (_boolean_)
    
    Indicates whether the last group is treated as a trellis dimension ( `true` ) or not ( `false` ). Every distinct value of the dimension is a chart.
    
    _Available in: v36.0_
    

### ColumnInput

Column detail of the comparison table lens type

*   `format` (_string_)
    
    ConnectWaveColumnFormatEnum
    
    The column format value.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CurrencyCents`, `CurrencyDollars`, `Number`, `Percentage`.
*   `header` (_string_)
    
    The header text of this column.
    
    _Available in: v36.0_
    
*   `hidden` (_boolean_)
    
    Indicates whether the column is hidden ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `query` (_QueryInput_)
    
    The SAQL used to create the comparison table.
    
    _Available in: v36.0_
    
*   `showBars` (_boolean_)
    
    Indicates whether to show bars for the column ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `sort` (_string_)
    
    ConnectWaveColumnSortEnum
    
    The column sort order.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Ascending`, `Descending`, `InnerAscending`, `InnerDescending`, `None`.

### QueryInput

SAQL and Compact Form Query.

*   `aggregateFilters` (_object_)
    
    The compact form aggregate filters for the query.
    
    _Available in: v48.0_
    
*   `columnGroups` (_object_)
    
    The column groups for the query.
    
    _Available in: v56.0_
    
*   `columnTotals` (_object_)
    
    The column totals for the query.
    
    _Available in: v56.0_
    
*   `limit` (_object_)
    
    The query limit.
    
    _Available in: v48.0_
    
*   `orders` (_object_)
    
    The query orders.
    
    _Available in: v48.0_
    
*   `query` (_string_)
    
    The SAQL query.
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    
*   `rowTotals` (_object_)
    
    The row totals for the query.
    
    _Available in: v56.0_
    
*   `sourceFilters` (_object_)
    
    The map of compact form source filters for the query.
    
    _Available in: v48.0_
    
    Additional properties: `CompactFormFilterInput`.
    
*   `sources` (_array of CompactFormSourceInput_)
    
    The list of compact form sources for the query.
    
    _Available in: v48.0_
    
*   `timezone` (_string_)
    
    The timezone for the query request.
    
    _Available in: v43.0_
    
*   `version` (_number (double)_)
    
    Version to which this query language construct belongs.
    
    Optional for PATCH, required for POST
    
    _Available in: v36.0_
    

### ReceiveFacetSourceInput

Receive Facet Representation

*   `mode` (_string_, required)
    
    ConnectWaveDashboardStepReceiveFacetModeTypeEnum
    
    The type of receive facet mode.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Exclude`, `Include`, `None`.
*   `steps` (_array of string_, required)
    
    A list of steps that the current step receives or omits faceting from.
    
    _Available in: v48.0_
    

### DynamicValueInput

Dynamic Value Input Representation

*   `compact` (_boolean_, required)
    
    Indicates whether the resolved value is compact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `field` (_string_, required)
    
    The column used to resolve the value.
    
    _Available in: v49.0_
    
*   `noResultsLabel` (_string_, required)
    
    The text to display when no results are found.
    
    _Available in: v55.0_
    
*   `sourceType` (_string_, required)
    
    ConnectWaveDynamicDataSourceType
    
    The interaction type for the value.
    
    _Available in: v49.0_
    
      
    Allowed values: `Result`, `Selection`.
*   `step` (_string_, required)
    
    The step id for the value.
    
    _Available in: v49.0_
    

### ApexStepQueryInput

Apex step query.

*   `body` (_object_, required)
    
    The body for the Apex request.
    
    _Available in: v41.0_
    
    Additional properties: `object`.
    
*   `path` (_string_, required)
    
    The path to the Apex controller.
    
    _Available in: v41.0_
    

### DirectReportStepQueryInput

Report step query.

*   `metadata` (_object_, required)
    
    The metadata for the query.
    
    _Available in: v53.0_
    
*   `mode` (_string_, required)
    
    DirectReportModeEnum
    
    The query mode.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `Details`, `Summary`.
*   `reportId` (_string_, required)
    
    The ID for the query report.
    
    _Available in: v53.0_
    

### EDStepQueryInput

EDStep Query metadata.

*   `filters` (_array of EDStepFilterInput_) The filters for the query.
*   `insight` (_EDStepInsightInput_)

### ForecastingStepQuery

Forecasting Step Query Representation.

*   `forecastTypeId` (_string_, required)
    
    The forecast type for the query.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `startDate` (_object_, required)
    
    The start date for the query.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `territoryId` (_string_, required)
    
    The territory ID for the query.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `userId` (_string_, required)
    
    The user ID for the query.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    

### HierarchyStepQueryInput

Hierarchy Step Query.

*   `limit` (_integer_, required)
    
    The maximum amount of results to return for this step.
    
    _Available in: v55.0_
    

### InputStepValuesInput

Input step values representation.

*   `max` (_string_, required)
    
    The max column in values.
    
    _Available in: v56.0_
    
*   `min` (_string_, required)
    
    The min column in values.
    
    _Available in: v56.0_
    

### StaticFlexStepColumnInput

Static flex step.

*   `aggregateFunction` (_string_)
    
    The aggregate function for the step.
    
    _Available in: v47.0_
    
*   `dataset` (_AssetReferenceInput_, required)
    
    The dataset for the step.
    
    _Available in: v47.0_
    
*   `field` (_string_, required)
    
    The aggregate field for the step.
    
    _Available in: v47.0_
    
*   `type` (_string_, required)
    
    ConnectWaveDashboardStaticStepColumnTypeEnum
    
    The column type.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `Grouping`, `Number`, `String`.

### BoxWidgetParametersInput

Valid Box Widget Parameters.

*   `backgroundColor` (_string_)
    
    The background color to be used for the widget.
    
    _Available in: v36.0_
    
*   `borderColor` (_string_)
    
    The border color to be used for the widget.
    
    _Available in: v36.0_
    
*   `imageUrl` (_string_)
    
    The documentId of the image to be used for the widget.
    
    _Available in: v36.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `stretch` (_boolean_)
    
    Indicates whether to stretch the widget ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    

### CompareTableWidgetParametersInput

Valid Compare Table Parameters.

*   `exploreLink` (_boolean_)
    
    Indicates whether to display the explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `maxColumnWidth` (_integer_)
    
    The maximum width of the header column.
    
    _Available in: v36.0_
    
*   `minColumnWidth` (_integer_)
    
    The minimum width of the header column.
    
    _Available in: v36.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_)
    
    The step name for the widget.
    
    _Available in: v36.0_
    
*   `totals` (_boolean_)
    
    Indicates whether the totals column is displayed ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    

### ComponentWidgetParametersInput

Component widget parameters

*   `attributes` (_object_, required)
    
    The map of this component's attribute values.
    
    _Available in: v51.0_
    
    Additional properties: `object`.
    
*   `dynamicAttributes` (_object_)
    
    The map of this component's dynamic attribute values.
    
    _Available in: v59.0_
    
    Additional properties: `object`.
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `pageName` (_string_, required)
    
    The default page of this widget.
    
    _Available in: v50.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `shareState` (_boolean_, required)
    
    Indicates whether this component widget shares state with the parent dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `source` (_TypedAssetReferenceInput_, required)
    
    The source asset for the component widget.
    
    _Available in: v46.0_
    
*   `step` (_string_, required)
    
    The attached step for this component widget.
    
    _Available in: v51.0_
    

### ContainerWidgetParametersInput

Container Widget Parameters

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    Background color for the layout.
    
    _Available in: v37.0_
    
*   `cellSpacingX` (_integer_)
    
    Horizontal spacing between grid cells.
    
    _Available in: v37.0_
    
*   `cellSpacingY` (_integer_)
    
    Vertical spacing between grid cells.
    
    _Available in: v37.0_
    
*   `decorative` (_boolean_) If the image is decorative
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types. Valid values are
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    Gutter color of the layout.
    
    _Available in: v39.0_
    
*   `image` (_AssetReferenceInput_, required)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `tooltip` (_string_)
    
    The tooltip for the image.
    
    _Available in: v42.0_
    
*   `widgetStyle` (_GridLayoutWidgetStyleInput_)
    
    Default styling for widgets across all layouts.
    
    _Available in: v36.0_
    

### DateSelectorWidgetParametersInput

Valid Date Selector Widget Params

*   `absoluteModeEnabled` (_boolean_)
    
    Indicates whether absolute mode is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `calendarTypeSwitchingAllowed` (_boolean_)
    
    Indicates whether the widget can switch calendar types ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `compact` (_boolean_)
    
    Indicates whether the list selector is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) custom list of presets for the filter presets stored as an array
*   `customFilterPresets[]` (_string_)
    
    CustomFilterPresetTypeEnum
    
    The list of custom preset filters. Valid values are:
    
    *   `AllTime`
    *   `CurrentFiscalQuarter`
    *   `CurrentFiscalQuarterToDate`
    *   `CurrentFiscalYear`
    *   `CurrentFiscalYearToDate`
    *   `CurrentMonth`
    *   `CurrentMonthToDate`
    *   `CurrentQuarter`
    *   `CurrentQuarterToDate`
    *   `CurrentWeek`
    *   `CurrentYear`
    *   `CurrentYearToDate`
    *   `Last180Days`
    *   `Last30Days`
    *   `Last7Days`
    *   `Last90Days`
    *   `Next180Days`
    *   `Next30Days`
    *   `Next7Days`
    *   `Next90Days`
    *   `NextFiscalQuarter`
    *   `NextFiscalYear`
    *   `NextMonth`
    *   `NextQuarter`
    *   `NextWeek`
    *   `NextYear`
    *   `PreviousFiscalQuarter`
    *   `PreviousFiscalQuarterToDate`
    *   `PreviousFiscalYear`
    *   `PreviousFiscalYearToDate`
    *   `PreviousFiscalMonth`
    *   `PreviousFiscalMonthToDate`
    *   `PreviousQuarter`
    *   `PreviousQuarterToDate`
    *   `PreviousWeek`
    *   `PreviousYear`
    *   `PreviousYearToDate`
    
    _Available in: v54.0_
    
      
    Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.
*   `defaultAbsoluteMode` (_boolean_)
    
    DEPRECATED Indicates whether default date mode is absolute ( `true` ) or not ( `false` ).
    
    _Available in: v39.0–42.0_
    
*   `defaultFiscalMode` (_boolean_)
    
    Indicates whether the fiscal mode is default ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `displayMode` (_string_, required)
    
    ConnectWaveSelectorDisplayModeEnum
    
    The display mode for dashboard selector widgets.
    
    _Available in: v46.0_
    
      
    Allowed values: `Combo`, `Filter`.
*   `displayTemplate` (_string_)
    
    The display template for widget level projection.
    
    _Available in: v39.0_
    
*   `expanded` (_boolean_)
    
    Indicates whether the date selector is expanded ( `true` ) or not ( `false` )
    
    _Available in: v36.0_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the list selector has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `filterStyle` (_FilterStyleInput_)
    
    The styling properties for filter widgets.
    
    _Available in: v46.0_
    
*   `instant` (_boolean_)
    
    Indicates whether the list selector is instant ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
*   `measureField` (_string_)
    
    The measure field this widget is applied on.
    
    _Available in: v36.0_
    
*   `modeSwitchingAllowed` (_boolean_)
    
    DEPRECATED Indicates whether the widget can switch between two date modes ( `true` ) or not ( `false` ).
    
    _Available in: v39.0–42.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `presetsEnabled` (_boolean_)
    
    Indicates whether presets are expanded ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `relativeModeEnabled` (_boolean_)
    
    Indicates whether relative mode is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_, required)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    

### FilterPanelWidgetParametersInput

Filter Panel widget parameters input representation

*   `filterItemOptions` (_FilterItemOptionsInput_)
    
    The filter item options.
    
    _Available in: v41.0_
    
*   `filters` (_array of FilterItemReferenceInput_, required)
    
    The list of filter references mapped to `filters` section.
    
    _Available in: v41.0_
    
*   `itemsPerRow` (_integer_)
    
    The number of filter items per row in the filter panel.
    
    _Available in: v41.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `showAllFilters` (_boolean_)
    
    Indicates whether all filters are displayed ( `true` ) or just one ( `false` ).
    
    _Available in: v41.0_
    
*   `showInViewMode` (_boolean_)
    
    Indicates whether the filter panel is displayed in view mode ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `title` (_FilterPanelTitleInput_)
    
    Indicates whether the filter panel is displayed in view mode ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    

### GlobalFiltersWidgetParametersInput

Valid GlobalFilters Widget Parameters

*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_)
    
    The step name tied to the widget.
    
    _Available in: v36.0_
    

### ImageParametersInput

Valid Image Parameters

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    Background color for the layout.
    
    _Available in: v37.0_
    
*   `cellSpacingX` (_integer_)
    
    Horizontal spacing between grid cells.
    
    _Available in: v37.0_
    
*   `cellSpacingY` (_integer_)
    
    Vertical spacing between grid cells.
    
    _Available in: v37.0_
    
*   `decorative` (_boolean_) If the image is decorative
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types. Valid values are
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    Gutter color of the layout.
    
    _Available in: v39.0_
    
*   `image` (_AssetReferenceInput_, required)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `tooltip` (_string_)
    
    The tooltip for the image.
    
    _Available in: v42.0_
    
*   `widgetStyle` (_GridLayoutWidgetStyleInput_)
    
    Default styling for widgets across all layouts.
    
    _Available in: v36.0_
    

### ImageWidgetParametersInput

Valid Image Widget Parameters

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    Background color for the layout.
    
    _Available in: v37.0_
    
*   `cellSpacingX` (_integer_)
    
    Horizontal spacing between grid cells.
    
    _Available in: v37.0_
    
*   `cellSpacingY` (_integer_)
    
    Vertical spacing between grid cells.
    
    _Available in: v37.0_
    
*   `decorative` (_boolean_) If the image is decorative
*   `documentId` (_string_, required)
    
    The document id of the image.
    
    _Available in: v37.0_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types. Valid values are
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    Gutter color of the layout.
    
    _Available in: v39.0_
    
*   `image` (_AssetReferenceInput_, required)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `tooltip` (_string_)
    
    The tooltip for the image.
    
    _Available in: v42.0_
    
*   `widgetStyle` (_GridLayoutWidgetStyleInput_)
    
    Default styling for widgets across all layouts.
    
    _Available in: v36.0_
    

### InheritWidgetParametersInput

Inherit widget parameters

*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_, required)
    
    The step name for this widget.
    
    _Available in: v50.0_
    

### InputWidgetParametersInput

Input widget parameters input representation

*   `activeValueColor` (_string_, required)
    
    The active color value for this widget.
    
    _Available in: v56.0_
    
*   `currentValueColor` (_string_, required)
    
    The current color value for this widget.
    
    _Available in: v56.0_
    
*   `displayFormat` (_string_, required)
    
    ConnectWaveInputWidgetDisplayFormatEnum
    
    The display format of the input value.
    
    _Available in: v56.0_
    
      
    Allowed values: `Currency`, `None`, `Percent`.
*   `handleColor` (_string_, required)
    
    The handle color for this widget.
    
    _Available in: v56.0_
    
*   `increments` (_object_, required)
    
    The increments for this widget.
    
    _Available in: v56.0_
    
*   `inputBackgroundColor` (_string_, required)
    
    The background color for this widget.
    
    _Available in: v56.0_
    
*   `inputBorderColor` (_string_, required)
    
    The border color for this widget.
    
    _Available in: v56.0_
    
*   `inputType` (_string_, required)
    
    ConnectWaveInputWidgetInputTypeEnum
    
    The input type of the widget.
    
    _Available in: v56.0_
    
      
    Allowed values: `Slider`, `Typein`.
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `showCurrentValue` (_boolean_, required)
    
    Indicates whether to show the current value of the widget ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
*   `showValuesRange` (_boolean_, required)
    
    Indicates whether to show the value range of the widget ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
*   `step` (_string_, required)
    
    The step name for this widget.
    
    _Available in: v56.0_
    
*   `title` (_string_, required)
    
    The title for this widget.
    
    _Available in: v56.0_
    
*   `titleAlignment` (_string_, required)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The title alignment of the widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `titleColor` (_string_, required)
    
    The title color for this widget.
    
    _Available in: v56.0_
    
*   `titleFontSize` (_object_, required)
    
    The title font size for this widget.
    
    _Available in: v56.0_
    
*   `trackColor` (_string_, required)
    
    The track color for this widget.
    
    _Available in: v56.0_
    
*   `valuesRangeColor` (_string_, required)
    
    The value range color for this widget.
    
    _Available in: v56.0_
    

### LinkWidgetParametersInput

Link widget parameters.

*   `destination` (_string_)
    
    The destination of the link.
    
    _Available in: v36.0_
    
*   `destinationLink` (_object_, required)
    
    The destination of the link.
    
    _Available in: v39.0_
    
*   `destinationType` (_string_, required)
    
    ConnectWaveLinkWidgetDestTypeEnum
    
    The type of asset the link refers to.
    
    _Available in: v36.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `MassAction`, `Page`, `Url`.
*   `fontSize` (_integer_)
    
    The font size to be used for the widget.
    
    _Available in: v36.0_
    
*   `includeState` (_boolean_)
    
    Indicates whether the state is included ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `text` (_string_)
    
    The value of the text for the widget.
    
    _Available in: v36.0_
    
*   `textAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `textColor` (_string_)
    
    The color of the text for the widget.
    
    _Available in: v36.0_
    
*   `visualizationType` (_string_)
    
    ConnectWaveVisualizationTypeEnum
    
    The visualization type used for this widget.
    
    _Available in: v36.0_
    
      
    Allowed values: `Bullet`, `CalendarHeatMap`, `Combo`, `ComparisonTable`, `Flatgauge`, `Funnel`, `Gantt`, `Gauge`, `HeatMap`, `HorizontalBar`, `HorizontalDot`, `Line`, `Matrix`, `Origami`, `ParallelCoordinates`, `Pie`, `PivotTable`, `Polargauge`, `Pyramid`, `Rating`, `Sankey`, `Scatter`, `StackWaterfall`, `StackedHorizontalBar`, `StackedPyramid`, `StackedVerticalBar`, `Time`, `TimeBar`, `TimeCombo`, `TreeMap`, `ValuesTable`, `VerticalBar`, `VerticalDot`, `Waterfall`.

### ListSelectorWidgetParametersInput

Valid List Selector Widget Parameters

*   `absoluteModeEnabled` (_boolean_)
    
    Indicates whether absolute mode is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `calendarTypeSwitchingAllowed` (_boolean_)
    
    Indicates whether the widget can switch calendar types ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `compact` (_boolean_)
    
    Indicates whether the list selector is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) custom list of presets for the filter presets stored as an array
*   `customFilterPresets[]` (_string_)
    
    CustomFilterPresetTypeEnum
    
    The list of custom preset filters. Valid values are:
    
    *   `AllTime`
    *   `CurrentFiscalQuarter`
    *   `CurrentFiscalQuarterToDate`
    *   `CurrentFiscalYear`
    *   `CurrentFiscalYearToDate`
    *   `CurrentMonth`
    *   `CurrentMonthToDate`
    *   `CurrentQuarter`
    *   `CurrentQuarterToDate`
    *   `CurrentWeek`
    *   `CurrentYear`
    *   `CurrentYearToDate`
    *   `Last180Days`
    *   `Last30Days`
    *   `Last7Days`
    *   `Last90Days`
    *   `Next180Days`
    *   `Next30Days`
    *   `Next7Days`
    *   `Next90Days`
    *   `NextFiscalQuarter`
    *   `NextFiscalYear`
    *   `NextMonth`
    *   `NextQuarter`
    *   `NextWeek`
    *   `NextYear`
    *   `PreviousFiscalQuarter`
    *   `PreviousFiscalQuarterToDate`
    *   `PreviousFiscalYear`
    *   `PreviousFiscalYearToDate`
    *   `PreviousFiscalMonth`
    *   `PreviousFiscalMonthToDate`
    *   `PreviousQuarter`
    *   `PreviousQuarterToDate`
    *   `PreviousWeek`
    *   `PreviousYear`
    *   `PreviousYearToDate`
    
    _Available in: v54.0_
    
      
    Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.
*   `defaultAbsoluteMode` (_boolean_)
    
    DEPRECATED Indicates whether default date mode is absolute ( `true` ) or not ( `false` ).
    
    _Available in: v39.0–42.0_
    
*   `defaultFiscalMode` (_boolean_)
    
    Indicates whether the fiscal mode is default ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `displayMode` (_string_, required)
    
    ConnectWaveSelectorDisplayModeEnum
    
    The display mode for dashboard selector widgets.
    
    _Available in: v46.0_
    
      
    Allowed values: `Combo`, `Filter`.
*   `displayTemplate` (_string_)
    
    The display template for widget level projection.
    
    _Available in: v39.0_
    
*   `expanded` (_boolean_)
    
    Value indicating whether the list selector is expanded ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the list selector has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `filterStyle` (_FilterStyleInput_)
    
    The styling properties for filter widgets.
    
    _Available in: v46.0_
    
*   `instant` (_boolean_)
    
    Indicates whether the list selector is instant ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
*   `measureField` (_string_)
    
    The measure field this widget is applied on.
    
    _Available in: v36.0_
    
*   `modeSwitchingAllowed` (_boolean_)
    
    DEPRECATED Indicates whether the widget can switch between two date modes ( `true` ) or not ( `false` ).
    
    _Available in: v39.0–42.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `presetsEnabled` (_boolean_)
    
    Indicates whether presets are expanded ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `relativeModeEnabled` (_boolean_)
    
    Indicates whether relative mode is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_, required)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    

### NavigationWidgetParametersInput

Navigation widget parameters input representation

*   `fontSize` (_integer_)
    
    The value indicating the default font size for all the text in the navigation.
    
    _Available in: v43.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectedTab` (_TabStyleParametersInput_, required)
    
    The selected tab styles for the widget.
    
    _Available in: v43.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `tabCount` (_integer_)
    
    The number of tabs to show in the widget.
    
    _Available in: v43.0_
    
*   `textColor` (_string_)
    
    The color value for the default tab text in the widget.
    
    _Available in: v43.0_
    

### NumberWidgetParametersInput

Valid Number Widget Parameters

*   `compact` (_boolean_)
    
    Indicates whether the widget is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `destinationLink` (_object_)
    
    The destination link for the widget.
    
    _Available in: v47.0_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `fontSize` (_object_)
    
    The font size of the text.
    
    _Available in: v36.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
*   `measureField` (_string_)
    
    The measure field this number is calculated upon.
    
    _Available in: v36.0_
    
*   `noResultsLabel` (_string_)
    
    The text to display when no results are found.
    
    _Available in: v45.0_
    
*   `numberBold` (_object_)
    
    The font weight of the number.
    
    _Available in: v62.0_
    
*   `numberColor` (_string_)
    
    The color of the number inside the widget.
    
    _Available in: v36.0_
    
*   `numberItalic` (_object_)
    
    The font style of the number.
    
    _Available in: v62.0_
    
*   `numberSize` (_object_)
    
    The size of the number.
    
    _Available in: v36.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_)
    
    The step name tied to the widget.
    
    _Available in: v36.0_
    
*   `textAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `textColor` (_string_)
    
    The color of the text inside the widget.
    
    _Available in: v36.0_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    
*   `titleBold` (_object_)
    
    The font weight of the title.
    
    _Available in: v62.0_
    
*   `titleColor` (_string_)
    
    The color of the title for the widget.
    
    _Available in: v36.0_
    
*   `titleItalic` (_object_)
    
    The font style of the title.
    
    _Available in: v62.0_
    
*   `titleSize` (_object_)
    
    The size of the title text.
    
    _Available in: v36.0_
    
*   `tooltip` (_TooltipInput_)
    
    The tooltip for the widget.
    
    _Available in: v51.0_
    

### PillBoxWidgetParametersInput

Valid Pill Box Widget parameters

*   `compact` (_boolean_)
    
    Indicates whether the widget is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `displayTemplate` (_string_)
    
    The display template for widget level projection.
    
    _Available in: v39.0_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `fontSize` (_integer_) Font size for Items text
*   `interactions` (_array of InteractionInput_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
*   `measureField` (_string_)
    
    The measure field the widget is constructed upon.
    
    _Available in: v36.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `selectedTab` (_TabStyleParametersInput_)
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_)
    
    The step name tied to the widget.
    
    _Available in: v36.0_
    
*   `textColor` (_string_) Text color for all Items
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    

### RangeSelectorWidgetParametersInput

Valid Range Selector Widget Params

*   `absoluteModeEnabled` (_boolean_)
    
    Indicates whether absolute mode is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `calendarTypeSwitchingAllowed` (_boolean_)
    
    Indicates whether the widget can switch calendar types ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `compact` (_boolean_)
    
    Indicates whether the list selector is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) custom list of presets for the filter presets stored as an array
*   `customFilterPresets[]` (_string_)
    
    CustomFilterPresetTypeEnum
    
    The list of custom preset filters. Valid values are:
    
    *   `AllTime`
    *   `CurrentFiscalQuarter`
    *   `CurrentFiscalQuarterToDate`
    *   `CurrentFiscalYear`
    *   `CurrentFiscalYearToDate`
    *   `CurrentMonth`
    *   `CurrentMonthToDate`
    *   `CurrentQuarter`
    *   `CurrentQuarterToDate`
    *   `CurrentWeek`
    *   `CurrentYear`
    *   `CurrentYearToDate`
    *   `Last180Days`
    *   `Last30Days`
    *   `Last7Days`
    *   `Last90Days`
    *   `Next180Days`
    *   `Next30Days`
    *   `Next7Days`
    *   `Next90Days`
    *   `NextFiscalQuarter`
    *   `NextFiscalYear`
    *   `NextMonth`
    *   `NextQuarter`
    *   `NextWeek`
    *   `NextYear`
    *   `PreviousFiscalQuarter`
    *   `PreviousFiscalQuarterToDate`
    *   `PreviousFiscalYear`
    *   `PreviousFiscalYearToDate`
    *   `PreviousFiscalMonth`
    *   `PreviousFiscalMonthToDate`
    *   `PreviousQuarter`
    *   `PreviousQuarterToDate`
    *   `PreviousWeek`
    *   `PreviousYear`
    *   `PreviousYearToDate`
    
    _Available in: v54.0_
    
      
    Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.
*   `defaultAbsoluteMode` (_boolean_)
    
    DEPRECATED Indicates whether default date mode is absolute ( `true` ) or not ( `false` ).
    
    _Available in: v39.0–42.0_
    
*   `defaultFiscalMode` (_boolean_)
    
    Indicates whether the fiscal mode is default ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `displayMode` (_string_, required)
    
    ConnectWaveSelectorDisplayModeEnum
    
    The display mode for dashboard selector widgets.
    
    _Available in: v46.0_
    
      
    Allowed values: `Combo`, `Filter`.
*   `displayTemplate` (_string_)
    
    The display template for widget level projection.
    
    _Available in: v39.0_
    
*   `expanded` (_boolean_)
    
    Indicates whether the date selector is expanded ( `true` ) or not ( `false` )
    
    _Available in: v36.0_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the list selector has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `filterStyle` (_FilterStyleInput_)
    
    The styling properties for filter widgets.
    
    _Available in: v46.0_
    
*   `instant` (_boolean_)
    
    Indicates whether the list selector is instant ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
*   `measureField` (_string_)
    
    The measure field this widget is applied on.
    
    _Available in: v36.0_
    
*   `modeSwitchingAllowed` (_boolean_)
    
    DEPRECATED Indicates whether the widget can switch between two date modes ( `true` ) or not ( `false` ).
    
    _Available in: v39.0–42.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `presetsEnabled` (_boolean_)
    
    Indicates whether presets are expanded ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `relativeModeEnabled` (_boolean_)
    
    Indicates whether relative mode is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_, required)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    

### RepeaterWidgetParametersInput

Repeater widget parameters

*   `cardProperties` (_RepeaterWidgetCardPropertiesInput_, required)
    
    The properties for a card for the widget.
    
    _Available in: v53.0_
    
*   `cellProperties` (_object_, required)
    
    A map of repeater header cell properties for the widget.
    
    _Available in: v64.0_
    
    Additional properties: `RepeaterWidgetCellPropertiesInput`.
    
*   `exploreLink` (_boolean_)
    
    Indicates whether to display the explorer link ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `headerCellProperties` (_object_) Widgets in the header.
    
    Additional properties: `RepeaterWidgetCellPropertiesInput`.
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
*   `itemsPerRow` (_object_, required)
    
    The number of cards per row of the widget.
    
    _Available in: v53.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `showHeader` (_boolean_)
    
    Indicates whether to display the header ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `sortableColumns` (_object_)
    
    The sortable columns for the widget.
    
    _Available in: v59.0_
    
*   `step` (_string_, required)
    
    The step name associated to the widget.
    
    _Available in: v53.0_
    

### TabStyleParametersInput

Tab Sytle input representation

*   `backgroundColor` (_string_)
    
    The background color for the tab.
    
    _Available in: v43.0_
    
*   `borderColor` (_string_)
    
    The border color for the tab.
    
    _Available in: v43.0_
    
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_)
    
    The edges of the border to be drawn.
    
    _Available in: v43.0_
    
*   `borderWidth` (_integer_)
    
    The border width for the tab.
    
    _Available in: v43.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `textColor` (_string_)
    
    The text color for the selected tab.
    
    _Available in: v43.0_
    

### TableWidgetParametersInput

Valid Table Parameters.

*   `assistiveText` (_string_)
    
    The assistive text for the widget.
    
    _Available in: v64.0_
    
*   `borderColor` (_string_)
    
    The outer border color for the widget.
    
    _Available in: v41.0_
    
*   `borderWidth` (_integer_)
    
    The outer border width for the widget.
    
    _Available in: v41.0_
    
*   `cell` (_TableWidgetCellParametersInput_)
    
    The cell properties for the widget.
    
    _Available in: v41.0_
    
*   `collapsible` (_boolean_)
    
    Indicates whether the table is collapsible ( `true` ) or not ( `false` ).
    
    _Available in: v50.0_
    
*   `columnProperties` (_object_)
    
    The column properties for the widget.
    
    _Available in: v42.0_
    
    Additional properties: `ColumnPropertiesInput`.
    
*   `columns` (_object_, required)
    
    The list of columns for the widget.
    
    _Available in: v41.0_
    
*   `columnSubtotals` (_boolean_)
    
    Indicates whether to display column subtotals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
*   `columnTotals` (_boolean_)
    
    Indicates whether to display column totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `customBulkActions` (_array of CustomBulkActionInput_)
    
    The list of custom bulk actions for the widget.
    
    _Available in: v42.0_
    
*   `enableAllDataFetch` (_boolean_)
    
    Indicates whether all data is loaded ( `true` ) or data loading is paginated ( `false` ).
    
    _Available in: v59.0_
    
*   `evenRowColor` (_string_)
    
    The even row color for the widget.
    
    _Available in: v41.0_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v38.0_
    
*   `fixedColumnWidth` (_integer_)
    
    The fixed column width for the widget.
    
    _Available in: v40.0_
    
*   `header` (_TableWidgetCellParametersInput_, required)
    
    The header properties for the widget.
    
    _Available in: v41.0_
    
*   `headerProperties` (_object_)
    
    The header properties for the table columns in the widget.
    
    _Available in: v64.0_
    
    Additional properties: `HeaderPropertiesInput`.
    
*   `innerMajorBorderColor` (_string_)
    
    The inner major border color for the widget.
    
    _Available in: v41.0_
    
*   `innerMinorBorderColor` (_string_)
    
    The inner minor border color for the widget.
    
    _Available in: v41.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
*   `maxColumnWidth` (_integer_)
    
    The maximum column width for the widget.
    
    _Available in: v40.0_
    
*   `minColumnWidth` (_integer_)
    
    The minimum column width for the widget.
    
    _Available in: v40.0_
    
*   `mode` (_string_)
    
    ConnectWaveTableModeEnum
    
    The table mode for the widget.
    
    _Available in: v40.0_
    
      
    Allowed values: `FitToContainer`, `Fixed`, `Variable`.
*   `numberOfFrozenColumns` (_integer_)
    
    The number of frozen columns for the widget.
    
    _Available in: v50.0_
    
*   `numberOfLines` (_integer_)
    
    The number of lines of text per row for the widget.
    
    _Available in: v41.0_
    
*   `oddRowColor` (_string_)
    
    The odd row color for the widget.
    
    _Available in: v41.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `pivoted` (_boolean_)
    
    Indicates whether to display the widget as pivot ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
*   `repeatGroupingRowValues` (_boolean_)
    
    Indicates whether to repeat row values ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `rowTotals` (_boolean_)
    
    Indicates whether to display row totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `showRowIndexColumn` (_boolean_)
    
    Indicates whether to show the row index column for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
*   `step` (_string_, required)
    
    The step name associated to the widget.
    
    _Available in: v38.0_
    
*   `subtotals` (_boolean_)
    
    Indicates whether to show the subtotals row for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v47.0_
    
*   `totals` (_boolean_)
    
    Indicates whether to show the totals row for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v40.0_
    
*   `verticalPadding` (_integer_)
    
    The cell vertical padding value for the widget.
    
    _Available in: v41.0_
    

### TextWidgetParametersInput

Valid Text Widget Parameters

*   `conditionalFormattingSource` (_TextWidgetConditionalFormattingSourceInput_)
    
    The conditional formatting source for the widget.
    
    _Available in: v57.0_
    
*   `content` (_DynamicDataInput_, required)
    
    The dynamic value of the text in the widget.
    
    _Available in: v49.0_
    
*   `fontSize` (_object_)
    
    The font size of the text.
    
    _Available in: v36.0_
    
*   `interactions` (_array of InteractionInput_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `text` (_string_)
    
    DEPRECATED The text for the widget.
    
    _Available in: v36.0–48.0_
    
*   `textAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `textColor` (_string_)
    
    The color of the text.
    
    _Available in: v36.0_
    
*   `textOverflow` (_string_)
    
    ConnectWaveTextOverflowEnum
    
    The overflow of the text.
    
    _Available in: v60.0_
    
      
    Allowed values: `Truncate`, `Wrap`.
*   `tooltip` (_string_)
    
    The tooltip for the widget.
    
    _Available in: v42.0_
    

### UrlWidgetParametersInput

Valid URL Widget parameters

*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `type` (_string_)
    
    ConnectWaveUrlWidgetType
    
    The type of URL for the widget.
    
    _Available in: v36.0_
    
      
    Allowed values: `YouTube`.
*   `url` (_string_)
    
    The connect URL for the widget.
    
    _Available in: v36.0_
    
*   `videoSize` (_string_)
    
    The size of the video at which this URL points.
    
    _Available in: v36.0_
    

### ValuesTableWidgetParametersInput

Valid Values Table Widget Parameters

*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `hideHeaderColumn` (_boolean_)
    
    Indicating whether the header column is visible for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
*   `maxColumnWidth` (_integer_)
    
    The maximum width of the header column.
    
    _Available in: v36.0_
    
*   `minColumnWidth` (_integer_)
    
    The minimum width of the header column.
    
    _Available in: v36.0_
    
*   `onboarding` (_array of WidgetOnboardingInput_)
    
    The list of onboarding content for the widget.
    
    _Available in: v46.0_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
*   `step` (_string_)
    
    The step name tied to the widget.
    
    _Available in: v36.0_
    
*   `totals` (_boolean_)
    
    Indicates whether the totals column is displayed ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    

### GridLayoutWidget

A widget in a grid layout.

*   `backgroundImage` (_string_)
    
    The background image for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `colspan` (_integer_)
    
    The number of grid layout columns this widget spans.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `column` (_integer_)
    
    The column where this widget is located.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `row` (_integer_)
    
    The row where this widget is located.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `rowspan` (_integer_)
    
    The number of grid layout rows this widget spans.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `widgetStyle` (_GridLayoutWidgetStyle_)
    
    The style of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### Interaction

Represent the output interaction parameters

*   `actions` (_array of InteractionAction_)
    
    A list of the actions for the interaction. Valid actions types are:
    
    *   InteractionClearActionRepresentation
    *   InteractionFlowActionRepresentation
    *   InteractionNavigateActionRepresentation
    *   InteractionResetActionRepresentation
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `event` (_string_)
    
    ConnectWaveInteractionEventTypeEnum
    
    The event type for the interaction.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Click`, `Select`.

### WidgetOnboarding

Onboarding content for a widget.

*   `title` (_string_)
    
    The title of the onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `url` (_string_)
    
    The URL of the onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### PanelItem

An item on a panel in a column layout for an Analytics template wizard page.

*   `description` (_string_)
    
    The description for the group.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `icon` (_string_)
    
    The icon for the link.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `image` (_AssetReference_)
    
    The asset reference for the image.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `item` (_array of PanelItem_)
    
    A list of items in the group.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the variable.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the variable.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `text` (_string_)
    
    The text for the link.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `tiles` (_object_)
    
    A map of the checkbox tile details for the `CheckboxTiles` variant.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    
*   `title` (_string_)
    
    The title for the group.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The panel item type. Valid values are:
    
    *   `GroupBox`
    *   `Image`
    *   `LinkBox`
    *   `Text`
    *   `Variable`
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `url` (_string_)
    
    The URL for the link.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `variant` (_string_)
    
    The optional text variant. The valid values are: `SubHeader` .
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `visibility` (_string_)
    
    The visibility expression for the panel.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### Query

A query written in SAQL or compact form.

*   `aggregateFilters` (_object_)
    
    The query aggregate filters.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `columnGroups` (_object_)
    
    The query column groups.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `columnTotals` (_object_)
    
    The query column totals.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `limit` (_object_)
    
    The query limit.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `orders` (_object_)
    
    The query orders.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `query` (_string_)
    
    The SAQL query text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `rowTotals` (_object_)
    
    The query row totals.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `sourceFilters` (_object_)
    
    The query source filters.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
    Additional properties: `CompactFormFilter`.
    
*   `sources` (_array of CompactFormSource_)
    
    The query sources.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `version` (_number (double)_)
    
    The version of this query.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ReceiveFacetSource

Receive Facet Source metadata

*   `mode` (_string_)
    
    ConnectWaveDashboardStepReceiveFacetModeTypeEnum
    
    The type of receive facet mode.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Exclude`, `Include`, `None`.
*   `steps` (_array of string_)
    
    A list of steps that the current step receives or omits faceting from.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### DynamicValue

Dynamic Value Representation

*   `compact` (_boolean_)
    
    Indicates whether the resolved value is compact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `field` (_string_)
    
    The column used to resolve the value.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `noResultsLabel` (_string_)
    
    The text to display when no results are found.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `sourcecType` (_string_)
    
    ConnectWaveDynamicDataSourceType
    
    The interaction type for the value.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Result`, `Selection`.
*   `sourceType` (_ConnectWaveDynamicDataSourceType_)
*   `step` (_string_)
    
    The step id for the value.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    

### StepVisualizationParameters

Parameters for visualization of a step in a dashboard build process.

*   `options` (_LensVisualizationOptions_)
    
    The configuration options for different lens visualizations. Valid values are:
    
    *   BarLensVisualizationOptions
    *   ComparisonTableLensVisualizationOptions
    *   DotLensVisualizationOptions
    *   HeatMapLensVisualizationOptions
    *   MatrixLensVisualizationOptions
    *   ParallelCoordsLensVisualizationOptions
    *   PieLensVisualizationOptions
    *   PivotTableLensVisualizationOptions
    *   ScatterLensVisualizationOptions
    *   StackedBarLensVisualizationOptions
    *   TableLensVisualizationOptions
    *   TimeLensVisualizationOptions
    *   ValuesTableLensVisualizationOptions
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `parameters` (_object_)
    
    Valid widget parameters based on its type.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveWidgetTypeEnum
    
    The type of the widget.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Box`, `Chart`, `CompareTable`, `Component`, `Container`, `DateSelector`, `FilterPanel`, `GlobalFilters`, `Image`, `Inherit`, `Input`, `Link`, `ListSelector`, `Navigation`, `Number`, `PillBox`, `RangeSelector`, `Repeater`, `Table`, `Text`, `Url`, `ValuesTable`.
*   `visualizationType` (_string_)
    
    The type of visualization. Valid values are:
    
    *   `Bullet`
    *   `CalendarHeatMap`
    *   `Combo`
    *   `ComparisonTable`
    *   `Flatgauge`
    *   `Gantt`
    *   `Gauge`
    *   `HeatMap`
    *   `HorizontalBar`
    *   `HorizontalDot`
    *   `Line`
    *   `Matrix`
    *   `ParallelCoordinates`
    *   `Pie`
    *   `PivotTable`
    *   `Polargauge`
    *   `Pyramid`
    *   `Rating`
    *   `Scatter`
    *   `StackWaterfall`
    *   `StackedHorizontalBar`
    *   `StackedVerticalBar`
    *   `Time`
    *   `TimeBar`
    *   `TimeCombo`
    *   `ValuesTable`
    *   `VerticalBar`
    *   `VerticalDot`
    *   `Waterfall`
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ApexStepQuery

Step that fetches data from Apex controllers.

*   `body` (_object_)
    
    The body for the Apex request.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `path` (_string_)
    
    The path to the Apex controller.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### StaticFlexStepColumn

Static Flex Step Column metadata

*   `aggregateFunction` (_string_)
    
    The aggregate function for the column.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `dataset` (_AssetReference1_)
    
    The dataset used in the column.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `field` (_string_)
    
    The aggregate field for the column.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveDashboardStaticStepColumnTypeEnum
    
    The column type.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `Grouping`, `Number`, `String`.

### DirectReportStepQuery

Report Step Query Representation.

*   `metadata` (_object_)
    
    The metadata for the query.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `mode` (_string_)
    
    DirectReportModeEnum
    
    The query mode.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Aggregate`, `Details`, `Summary`.
*   `reportId` (_string_)
    
    The ID for the query report.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### EDStepQuery

ED Step Query Representation.

*   `filters` (_array of EDStepFilter_) Query filters
*   `insight` (_EDStepInsight_)

### HierarchyStepQuery

Hierarchy Step Query Representation.

*   `limit` (_integer_)
    
    The maximum amount of results to return for this step.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### Column

A column in a comparison table lens.

*   `format` (_string_)
    
    ConnectWaveColumnFormatEnum
    
    The column format value.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CurrencyCents`, `CurrencyDollars`, `Number`, `Percentage`.
*   `header` (_string_)
    
    The header text of this column.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `hidden` (_boolean_)
    
    Indicates whether the column is hidden ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `query` (_Query_)
    
    The SAQL used to create the comparison table.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `showBars` (_boolean_)
    
    Indicates whether to show bars for the column ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `sort` (_string_)
    
    ConnectWaveColumnSortEnum
    
    The column sort order.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Ascending`, `Descending`, `InnerAscending`, `InnerDescending`, `None`.

### BoxWidgetParameters

Valid box widget parameters.

*   `backgroundColor` (_string_)
    
    The background color of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `borderColor` (_string_)
    
    The border color of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `imageUrl` (_string_)
    
    A 15-character or 18-character Salesforce document ID.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `stretch` (_boolean_)
    
    Indicates whether to stretch the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### CompareTableWidgetParameters

Valid compare table parameters.

*   `exploreLink` (_boolean_)
    
    Indicates whether exploreLink is on ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `maxColumnWidth` (_integer_)
    
    The maximum width of the header column.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `minColumnWidth` (_integer_)
    
    The minimum width of the header column.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name tied to this widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `totals` (_boolean_)
    
    Indicates whether to use totals.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ComponentWidgetParameters

Component widget parameters

*   `attributes` (_object_)
    
    The map of this component's attribute values.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `dynamicAttributes` (_object_)
    
    The map of this component's dynamic attribute values.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `pageName` (_string_)
    
    The default page of this widget.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `shareState` (_boolean_)
    
    Indicates whether this component widget shares state with the parent dashboard ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `source` (_TypedAssetReference_)
    
    The component definition for this component widget.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The attached step for this component widget.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### ContainerWidgetParameters

Valid container widget parameters.

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    The background color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingX` (_integer_)
    
    The horizontal spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingY` (_integer_)
    
    The vertical spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `decorative` (_boolean_)
    
    Indicates whether the image is decorative ( `true` ) or not ( `false` ).
    
    _Available in: v67.0_
    
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    The gutter color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `image` (_AssetReference1_)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the image widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### DateSelectorWidgetParameters

Valid Date Selector widget parameters.

*   `absoluteModeEnabled` (_boolean_)
    
    Indicates whether the widget has absolute mode enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `calendarTypeSwitchingAllowed` (_boolean_)
    
    Indicates whether widget can switch calendar types ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `compact` (_boolean_)
    
    Indicates whether the list selector is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) Custom preset filter list. The entries are stored as an array
*   `customFilterPresets[]` (_string_)
    
    CustomFilterPresetTypeEnum
    
    The list of custom preset filters. Valid values are:
    
    *   `AllTime`
    *   `CurrentFiscalQuarter`
    *   `CurrentFiscalQuarterToDate`
    *   `CurrentFiscalYear`
    *   `CurrentFiscalYearToDate`
    *   `CurrentMonth`
    *   `CurrentMonthToDate`
    *   `CurrentQuarter`
    *   `CurrentQuarterToDate`
    *   `CurrentWeek`
    *   `CurrentYear`
    *   `CurrentYearToDate`
    *   `Last180Days`
    *   `Last30Days`
    *   `Last7Days`
    *   `Last90Days`
    *   `Next180Days`
    *   `Next30Days`
    *   `Next7Days`
    *   `Next90Days`
    *   `NextFiscalQuarter`
    *   `NextFiscalYear`
    *   `NextMonth`
    *   `NextQuarter`
    *   `NextWeek`
    *   `NextYear`
    *   `PreviousFiscalQuarter`
    *   `PreviousFiscalQuarterToDate`
    *   `PreviousFiscalYear`
    *   `PreviousFiscalYearToDate`
    *   `PreviousFiscalMonth`
    *   `PreviousFiscalMonthToDate`
    *   `PreviousQuarter`
    *   `PreviousQuarterToDate`
    *   `PreviousWeek`
    *   `PreviousYear`
    *   `PreviousYearToDate`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.
*   `defaultFiscalMode` (_boolean_)
    
    Indicates whether there is a default calendar type ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `displayMode` (_string_)
    
    ConnectWaveSelectorDisplayModeEnum
    
    The display mode for dashboard selector widgets.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Combo`, `Filter`.
*   `displayTemplate` (_string_)
    
    Display template for widget level projection.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `expanded` (_boolean_)
    
    Indicates whether the selector widget is expanded ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the list selector has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `filterStyle` (_FilterStyle_)
    
    The styling properties for filter widgets.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `instant` (_boolean_)
    
    Indicates whether the list selector is instant ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `measureField` (_string_)
    
    The measure field associated with this widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `presetsEnabled` (_boolean_)
    
    Indicates whether the widget has presets enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `relativeModeEnabled` (_boolean_)
    
    Indicates whether the widget has relative mode enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### FilterPanelWidgetParameters

Filter Panel widget parameters representation

*   `filterItemOptions` (_FilterItemOptions_)
    
    The filter items options.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `filters` (_array of FilterItemReference_)
    
    The list of filter references mapped to the `filters` section.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `itemsPerRow` (_integer_)
    
    The number of filter items per row in a filter panel.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `showAllFilters` (_integer_)
    
    Indicates whether to display all the filters or just one filter.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `showInViewMode` (_boolean_)
    
    Indicates whether the filter panel is displayed in view mode ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `title` (_FilterPanelTitle_)
    
    The filter panel title text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### GlobalFiltersWidgetParameters

Valid GlobalFilters widget parameters.

*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_) Step name tied to this widget.

### ImageParameters

Valid image parameters.

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    The background color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingX` (_integer_)
    
    The horizontal spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingY` (_integer_)
    
    The vertical spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `decorative` (_boolean_)
    
    Indicates whether the image is decorative ( `true` ) or not ( `false` ).
    
    _Available in: v67.0_
    
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    The gutter color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `image` (_AssetReference1_)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the image widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ImageWidgetParameters

Valid image widget parameters.

*   `alignmentX` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `alignmentY` (_string_)
    
    ConnectWaveVerticalAlignmentEnum
    
    The vertical alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bottom`, `Center`, `Top`.
*   `altText` (_string_)
    
    The alternate text for the image.
    
    _Available in: v55.0_
    
*   `backgroundColor` (_string_)
    
    The background color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingX` (_integer_)
    
    The horizontal spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `cellSpacingY` (_integer_)
    
    The vertical spacing between grid cells.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `decorative` (_boolean_)
    
    Indicates whether the image is decorative ( `true` ) or not ( `false` ).
    
    _Available in: v67.0_
    
*   `documentId` (_string_)
    
    The document id of the image.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
*   `fit` (_string_)
    
    ConnectWaveImageFitTypeEnum
    
    The image alignment types.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.
*   `gutterColor` (_string_)
    
    The gutter color for the layout.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `image` (_AssetReference1_)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the image widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### InheritWidgetParameters

Inherit widget parameters.

*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name for this widget.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### InputWidgetParameters

Input widget parameters

*   `activeValueColor` (_string_)
    
    The active color value for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `currentValueColor` (_string_)
    
    The current color value for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `displayFormat` (_string_)
    
    ConnectWaveInputWidgetDisplayFormatEnum
    
    The display format of the input value.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Currency`, `None`, `Percent`.
*   `handleColor` (_string_)
    
    The handle color for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `increments` (_object_)
    
    The increments for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `inputBackgroundColor` (_string_)
    
    The background color for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `inputBorderColor` (_string_)
    
    The border color for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `inputType` (_string_)
    
    ConnectWaveInputWidgetInputTypeEnum
    
    The input type of the widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Slider`, `Typein`.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `showCurrentValue` (_boolean_)
    
    Indicates whether to show the current value of the widget ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `showValuesRange` (_boolean_)
    
    Indicates whether to show the value range of the widget ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `titleAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The title alignment of the widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `titleColor` (_string_)
    
    The title color for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `titleFontSize` (_object_)
    
    The title font size for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `trackColor` (_string_)
    
    The track color for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `valuesRangeColor` (_string_)
    
    The value range color for this widget.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### LinkWidgetParameters

Valid link widget parameters

*   `destination` (_string_)
    
    The destination of the link.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `destinationLink` (_LinkDestination_)
    
    The destination reference of this link. Valid values are:
    
    *   LinkAssetDestinationRepresentation
    *   LinkPageDestinationRepresentation
    *   LinkUrlDestinationRepresentation
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveLinkWidgetDestTypeEnum
    
    The type of asset the link refers to.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `MassAction`, `Page`, `Url`.
*   `fontSize` (_integer_)
    
    The font size for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `includeState` (_boolean_)
    
    Indicates whether to include the state.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `text` (_string_)
    
    The text value for the link.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `textAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `textColor` (_string_)
    
    The text color for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visualizationType` (_string_)
    
    The visualization type used for this widget. Valid values are:
    
    *   `Bullet`
    *   `CalendarHeatMap`
    *   `Combo`
    *   `ComparisonTable`
    *   `Flatgauge`
    *   `Gantt`
    *   `Gauge`
    *   `HeatMap`
    *   `HorizontalBar`
    *   `HorizontalDot`
    *   `Line`
    *   `Matrix`
    *   `ParallelCoordinates`
    *   `Pie`
    *   `PivotTable`
    *   `Polargauge`
    *   `Pyramid`
    *   `Rating`
    *   `Scatter`
    *   `StackWaterfall`
    *   `StackedHorizontalBar`
    *   `StackedVerticalBar`
    *   `Time`
    *   `TimeBar`
    *   `TimeCombo`
    *   `ValuesTable`
    *   `VerticalBar`
    *   `VerticalDot`
    *   `Waterfall`
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ListSelectorWidgetParameters

Valid list selector widget parameters.

*   `absoluteModeEnabled` (_boolean_)
    
    Indicates whether the widget has absolute mode enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `calendarTypeSwitchingAllowed` (_boolean_)
    
    Indicates whether widget can switch calendar types ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `compact` (_boolean_)
    
    Indicates whether the list selector is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) Custom preset filter list. The entries are stored as an array
*   `customFilterPresets[]` (_string_)
    
    CustomFilterPresetTypeEnum
    
    The list of custom preset filters. Valid values are:
    
    *   `AllTime`
    *   `CurrentFiscalQuarter`
    *   `CurrentFiscalQuarterToDate`
    *   `CurrentFiscalYear`
    *   `CurrentFiscalYearToDate`
    *   `CurrentMonth`
    *   `CurrentMonthToDate`
    *   `CurrentQuarter`
    *   `CurrentQuarterToDate`
    *   `CurrentWeek`
    *   `CurrentYear`
    *   `CurrentYearToDate`
    *   `Last180Days`
    *   `Last30Days`
    *   `Last7Days`
    *   `Last90Days`
    *   `Next180Days`
    *   `Next30Days`
    *   `Next7Days`
    *   `Next90Days`
    *   `NextFiscalQuarter`
    *   `NextFiscalYear`
    *   `NextMonth`
    *   `NextQuarter`
    *   `NextWeek`
    *   `NextYear`
    *   `PreviousFiscalQuarter`
    *   `PreviousFiscalQuarterToDate`
    *   `PreviousFiscalYear`
    *   `PreviousFiscalYearToDate`
    *   `PreviousFiscalMonth`
    *   `PreviousFiscalMonthToDate`
    *   `PreviousQuarter`
    *   `PreviousQuarterToDate`
    *   `PreviousWeek`
    *   `PreviousYear`
    *   `PreviousYearToDate`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.
*   `defaultFiscalMode` (_boolean_)
    
    Indicates whether there is a default calendar type ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `displayMode` (_string_)
    
    ConnectWaveSelectorDisplayModeEnum
    
    The display mode for dashboard selector widgets.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Combo`, `Filter`.
*   `displayTemplate` (_string_)
    
    Display template for widget level projection.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `expanded` (_boolean_)
    
    Indicates whether the list selector is expanded ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the list selector has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `filterStyle` (_FilterStyle_)
    
    The styling properties for filter widgets.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `instant` (_boolean_)
    
    Indicates whether the list selector is instant ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `measureField` (_string_)
    
    The measure field associated with this widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `presetsEnabled` (_boolean_)
    
    Indicates whether the widget has presets enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `relativeModeEnabled` (_boolean_)
    
    Indicates whether the widget has relative mode enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### NavigationWidgetParameters

Navigation widget parameters

*   `fontSize` (_integer_)
    
    The value indicating the default font size for all the text in the navigation.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectedTab` (_TabStyleParameters_)
    
    The selected tab styles for the widget.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `tabCount` (_integer_)
    
    The number of tabs to show in the widget.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `textColor` (_string_)
    
    The color value for the default tab text in the widget.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    

### NumberWidgetParameters

Valid number widget parameters.

*   `compact` (_boolean_)
    
    Indicates whether the widget is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `destinationLink` (_LinkDestination_)
    
    The destination reference of the link.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fontSize` (_string_)
    
    The font size of the widget text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `measureField` (_string_)
    
    The measure field associated with the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `noResultsLabel` (_string_)
    
    The text to display when no results are found.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `numberBold` (_object_)
    
    The font weight of the number.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `numberColor` (_string_)
    
    The color of the number inside the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `numberItalic` (_object_)
    
    The font style of the number.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `numberSize` (_object_)
    
    The size of the number inside the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `textAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `textColor` (_string_)
    
    The color of the text inside the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `titleBold` (_object_)
    
    The font weight of the title.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `titleColor` (_string_)
    
    The title color of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `titleItalic` (_object_)
    
    The font style of the title.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `titleSize` (_string_)
    
    The title size of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `tooltip` (_Tooltip_)
    
    The tooltip for the widget.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### PillBoxWidgetParameters

Valid pill box widget parameters.

*   `compact` (_boolean_)
    
    Indicates whether the widget is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `displayTemplate` (_string_)
    
    The display template for widget level projection.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fontSize` (_string_)
    
    The default font size for all items in the widget.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `measureField` (_string_)
    
    The measure field associated with the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `selectedTab` (_TabStyleParameters_)
    
    The selected tab styles for the widget.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `textColor` (_string_)
    
    The color of the default text in the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### RangeSelectorWidgetParameters

Valid Range Selector widget parameters.

*   `absoluteModeEnabled` (_boolean_)
    
    Indicates whether the widget has absolute mode enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `calendarTypeSwitchingAllowed` (_boolean_)
    
    Indicates whether widget can switch calendar types ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `compact` (_boolean_)
    
    Indicates whether the list selector is compact ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) Custom preset filter list. The entries are stored as an array
*   `customFilterPresets[]` (_string_)
    
    CustomFilterPresetTypeEnum
    
    The list of custom preset filters. Valid values are:
    
    *   `AllTime`
    *   `CurrentFiscalQuarter`
    *   `CurrentFiscalQuarterToDate`
    *   `CurrentFiscalYear`
    *   `CurrentFiscalYearToDate`
    *   `CurrentMonth`
    *   `CurrentMonthToDate`
    *   `CurrentQuarter`
    *   `CurrentQuarterToDate`
    *   `CurrentWeek`
    *   `CurrentYear`
    *   `CurrentYearToDate`
    *   `Last180Days`
    *   `Last30Days`
    *   `Last7Days`
    *   `Last90Days`
    *   `Next180Days`
    *   `Next30Days`
    *   `Next7Days`
    *   `Next90Days`
    *   `NextFiscalQuarter`
    *   `NextFiscalYear`
    *   `NextMonth`
    *   `NextQuarter`
    *   `NextWeek`
    *   `NextYear`
    *   `PreviousFiscalQuarter`
    *   `PreviousFiscalQuarterToDate`
    *   `PreviousFiscalYear`
    *   `PreviousFiscalYearToDate`
    *   `PreviousFiscalMonth`
    *   `PreviousFiscalMonthToDate`
    *   `PreviousQuarter`
    *   `PreviousQuarterToDate`
    *   `PreviousWeek`
    *   `PreviousYear`
    *   `PreviousYearToDate`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.
*   `defaultFiscalMode` (_boolean_)
    
    Indicates whether there is a default calendar type ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `displayMode` (_string_)
    
    ConnectWaveSelectorDisplayModeEnum
    
    The display mode for dashboard selector widgets.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Combo`, `Filter`.
*   `displayTemplate` (_string_)
    
    Display template for widget level projection.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `expanded` (_boolean_)
    
    Indicates whether the selector widget is expanded ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the list selector has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `filterStyle` (_FilterStyle_)
    
    The styling properties for filter widgets.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `instant` (_boolean_)
    
    Indicates whether the list selector is instant ( `true` ) or not ( `false` ).
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of interactions for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `measureField` (_string_)
    
    The measure field associated with this widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `presetsEnabled` (_boolean_)
    
    Indicates whether the widget has presets enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `relativeModeEnabled` (_boolean_)
    
    Indicates whether the widget has relative mode enabled ( `true` ) or not ( `false` ).
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `title` (_string_)
    
    The title of the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### RepeaterWidgetParameters

Repeater widget parameters

*   `cardProperties` (_RepeaterWidgetCardProperties_)
    
    The properties for a card for the widget.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `cellProperties` (_object_)
    
    A map of repeater cell properties for the widget.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
    Additional properties: `RepeaterWidgetCellProperties`.
    
*   `exploreLink` (_boolean_)
    
    Indicates whether to display the explorer link ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `headerCellProperties` (_object_)
    
    A map of repeater header cell properties for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Additional properties: `RepeaterWidgetCellProperties`.
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `itemsPerRow` (_object_)
    
    The number of cards per row of the widget.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `showHeader` (_boolean_)
    
    Indicates whether to display the header ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `sortableColumns` (_object_)
    
    The sortable columns for the widget.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### TableWidgetParameters

Valid table parameters.

*   `assistiveText` (_string_)
    
    The assistive text for the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `borderColor` (_string_)
    
    The outer border color for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `borderWidth` (_integer_)
    
    The outer border width for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `cell` (_TableWidgetCellParameters_)
    
    The cell properties for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `collapsible` (_boolean_)
    
    Indicates whether the table is collapsible ( `true` ) or not ( `false` ).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `columnProperties` (_object_)
    
    The column properties for the widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `ColumnProperties`.
    
*   `columns` (_object_)
    
    The columns for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `columnSubtotals` (_boolean_)
    
    Indicates whether to display column subtotals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `columnTotals` (_boolean_)
    
    Indicates whether to display column totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `customBulkActions` (_array of CustomBulkAction_)
    
    The custom bulk actions for the widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `enableAllDataFetch` (_boolean_)
    
    Indicates whether all data is loaded ( `true` ) or data loading is paginated ( `false` ).
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `evenRowColor` (_string_)
    
    The even row color for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `exploreLink` (_boolean_)
    
    Indicates whether the widget has an explore link ( `true` ) or not ( `false` ).
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `fixedColumnWidth` (_integer_)
    
    The fixed column width for the widget.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `header` (_TableWidgetCellParameters_)
    
    The header properties for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `headerProperties` (_object_)
    
    The header properties for the table columns in the widget.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Additional properties: `HeaderProperties`.
    
*   `innerMajorBorderColor` (_string_)
    
    The inner major border color for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `innerMinorBorderColor` (_string_)
    
    The inner minor border color for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `maxColumnWidth` (_integer_)
    
    The maximum column width for the widget.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `minColumnWidth` (_integer_)
    
    The minimum column width for the widget.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `mode` (_string_)
    
    ConnectWaveTableModeEnum
    
    The table mode for the widget.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FitToContainer`, `Fixed`, `Variable`.
*   `numberOfFrozenColumns` (_integer_)
    
    The number of frozen columns for the widget.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `numberOfLines` (_integer_)
    
    The number of lines of text per row for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `oddRowColor` (_string_)
    
    The odd row color for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `pivoted` (_boolean_)
    
    Indicates whether to display the widget as pivot ( `true` ) or not ( `false` ).
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `repeatGroupingRowValues` (_boolean_)
    
    Indicates whether to repeat row values ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `rowTotals` (_boolean_)
    
    Indicates whether to display row totals in the table ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `showRowIndexColumn` (_boolean_)
    
    Indicates whether to show the row index column for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step name associated to the widget.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `subtotals` (_boolean_)
    
    Indicates whether to show the subtotals row for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `totals` (_boolean_)
    
    Indicates whether to show the totals row for the widget ( `true` ) or not ( `false` ).
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `verticalPadding` (_integer_)
    
    The cell vertical padding value for the widget.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### TextWidgetParameters

Valid text widget parameters.

*   `conditionalFormattingSource` (_TextWidgetConditionalFormattingSource_)
    
    The conditional formatting source for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `content` (_DynamicData_)
    
    The dynamic value of the text in the widget.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `fontSize` (_object_)
    
    The font size of the text in the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `interactions` (_array of Interaction_)
    
    A list of the interaction parameters for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_)
    
    Indicates whether to persist the actions menu ( `true` ) or not ( `false` ).
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `text` (_string_)
    
    DEPRECATED The value of the text in the widget.
    
    _Available in: v36.0–48.0_
    
    _Filter group: Small_
    
*   `textAlignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `textColor` (_string_)
    
    The color of the text in the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `textOverflow` (_string_)
    
    ConnectWaveTextOverflowEnum
    
    The overflow of the text.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Truncate`, `Wrap`.
*   `tooltip` (_string_)
    
    The tooltip for the widget.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### UrlWidgetParameters

Valid url widget parameters.

*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveUrlWidgetType
    
    The type of URL for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `YouTube`.
*   `url` (_string (url)_)
    
    The URL for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `videoSize` (_string_)
    
    The size of the video the URL loads for the widget.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### ValuesTableWidgetParameters

Valid values table widget parameters.

*   `exploreLink` (_boolean_) Value indicating whether the explore link should be shown or not.
*   `hideHeaderColumn` (_boolean_) Boolean value indicating whether to hide or show the header column for this widget.
*   `maxColumnWidth` (_integer_) Maximum width of the header column.
*   `minColumnWidth` (_integer_) Minimum width of the header column.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `step` (_string_) The step name tied to this widget.
*   `totals` (_boolean_) Value indicating whether the totals column needs to be displayed or not.

### ConnectRecipeConversionSeverityEnum

Two upconversion severities

Type: `string`.

Allowed values: `UserInfo`, `Warning`.

### RecipeNode

The base node for a recipe.

Discriminator: `action` selects the concrete type. Mapping: `Aggregate` → `AggregateNode`, `Append` → `AppendV2Node`, `Bucket` → `BucketNode`, `BucketV2` → `BucketV2Node`, `clustering` → `ClusterNode`, `ComputeRelative` → `ComputeRelativeNode`, `DetectSentiment` → `DetectSentimentNode`, `Export` → `ExportNode`, `Extension` → `ExtensionNode`, `extractGrains` → `ExtractNode`, `Filter` → `FilterNode`, `Flatten` → `FlattenNode`, `formatDate` → `FormatDateNode`, `Formula` → `FormulaNode`, `Join` → `JoinNode`, `Load` → `LoadNode`, `optimizedAppendOutput` → `OptimizedAppendNode`, `optimizedUpdateOutput` → `OptimizedUpdateNode`, `OutputD360` → `OutputD360Node`, `OutputExternal` → `OutputExternalNode`, `predictValues` → `PredictValuesNode`, `Recommendation` → `RecommendationNode`, `Save` → `SaveNode`, `Schema` → `SchemaNode`, `smartDataDiscoveryPredict` → `DiscoveryNode`, `Split` → `SplitNode`, `SqlFilter` → `SqlFilterNode`, `TimeSeries` → `TimeSeriesV2Node`, `TypeCast` → `TypeCastNode`, `Update` → `UpdateNode`, `UpdateDataCloudObject` → `UpdateDataCloudObjectNode`, `writeDataCloudObject` → `OutputDataCloudNode`.

One of: `AggregateNode`, `AppendV2Node`, `BucketNode`, `BucketV2Node`, `ClusterNode`, `ComputeRelativeNode`, `DetectSentimentNode`, `ExportNode`, `ExtensionNode`, `ExtractNode`, `FilterNode`, `FlattenNode`, `FormatDateNode`, `FormulaNode`, `JoinNode`, `LoadNode`, `OptimizedAppendNode`, `OptimizedUpdateNode`, `OutputD360Node`, `OutputExternalNode`, `PredictValuesNode`, `RecommendationNode`, `SaveNode`, `SchemaNode`, `DiscoveryNode`, `SplitNode`, `SqlFilterNode`, `TimeSeriesV2Node`, `TypeCastNode`, `UpdateNode`, `UpdateDataCloudObjectNode`, `OutputDataCloudNode`.

*   `action` (_object_)
    
    RecipeNodeAction
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeNodeAction`.
    
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### RecipeRunMode

Recipe run mode types

Type: `string`.

Allowed values: `Full`, `Incremental`, `Streaming`.

### ConnectRecipeValidationSeverityEnum

There are three recipe validation severities which is Warning, Error, Fatal

Type: `string`.

Allowed values: `Error`, `Fatal`, `Warning`.

### AppendParam

Append parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `enableDisjointedSchemaMerge` (_boolean_) Enable disjointed schema merge
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### AugmentParam

Augment parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `leftKey` (_array of string_) Key column in the left dataset used to augment the datasets
*   `operation` (_string_) Indicates what the transformation does if it matches multiple rows in the right dataset with a row in the left
*   `relationship` (_string_) Relationship between the left and right datasets.
*   `rightKey` (_array of string_) Key column in the right dataset used to augment the datasets.
*   `rightSelect` (_array of string_) An array of column names from the right dataset that you want to include in the output dataset.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### ComputeExpressionParam

ComputeExpression parameters representation

*   `computedFields` (_array of AddedField_) Attributes and expression used to generate derived fields in the dataset.
*   `dateSyntax` (_string_) Node date syntax version
*   `mergeWithSource` (_boolean_) Indicates whether the input fields are included with the derived fields in the resulting dataset.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### ComputeRelativeParam

ComputeRelative parameters representation

*   `computedFields` (_array of AddedField_) A list of definitions for derived fields
*   `dateSyntax` (_string_) Node date syntax version
*   `orderBy` (_array of OrderBy_) Field used to sort the records within each partition and the sort order
*   `partitionBy` (_array of string_) API name of the field used to partition the records in the dataset
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### FetchDatasetParam

Dataset/Edgemart parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `name` (_string_) API name of the dataset from which you want to extract data.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### DeltaParam

Delta parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `dimension` (_string_) Dimension column in the dataset used to sort records when calculating the delta values
*   `epoch` (_string_) Epoch date column in the dataset used to sort records within each dimension when calculating delta values
*   `inputMeasure` (_string_) Measure column on which you want to calculate the delta
*   `outputMeasure` (_string_) Name of the output column that contains the delta value
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### DigestParams

Digest parameters representation

*   `connectionName` (_string_) Connection name used for digest node
*   `dateSyntax` (_string_) Node date syntax version
*   `fields` (_array of AddedField_) Fields
*   `filterConditions` (_array of FilterConditions_) Filter conditions
*   `fullRefreshToken` (_string_) Performs a one-time full extraction to synchronize the data in the dataset with data in the Salesforce object.
*   `incremental` (_boolean_) Performs an incremental extraction, which extracts only changes to the Salesforce object since the last dataflow run.
*   `object` (_string_) Object to digest
*   `passthroughFilter` (_string_) A SOQL WHERE clause used to filter records extracted from the specified Salesforce object.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### Dim2MeaParam

Dim2Mea parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `dimension` (_string_) Dimension column in the dataset from which you want to create the measure.
*   `measure` (_string_) Name of the output measure.
*   `measureDefault` (_string_) Default value for the measure if the transformation is unable to create a measure from a dimension.
*   `measureType` (_string_) Type of measure. Valid value: 'long'
*   `multiplier` (_integer_) Multiplier - must be power of 10
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### ExportParam

Export parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `target` (_string_) Indicates where the exported dataset will be used.
*   `timezone` (_string_) Node timezone context
*   `userId` (_string_) Determines who can access the exported data.

### FilterParam

Filter parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `filter` (_string_)
    
    The filter expression that specifies which records to include.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `saqlFilter` (_string_)
    
    The SAQL expression that specifies which records to include.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `timezone` (_string_) Node timezone context

### FlattenParam

Flatten parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `includeSelfId` (_boolean_) Flag to see if flatten has to include self id
*   `multiField` (_AddedField_)
*   `parentField` (_string_) Name of the input field that identifies the direct parent of each node in the hierarchy.
*   `pathField` (_AddedField_)
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `selfField` (_string_) Name of the input field that identifies each node in the hierarchy.
*   `timezone` (_string_) Node timezone context

### PredictionParam

Prediction parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `predictionColumnLabel` (_string_) Label of the column in the dataset that holds the scores.
*   `predictionColumnName` (_string_) Name of the column in the dataset that holds the scores.
*   `predictionDefinitionName` (_string_) Name of the model that is used for generating the scores.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### RegisterParam

SfdcRegister parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `label` (_string_) Display name/Label of the registered dataset.
*   `name` (_string_) Alias of dataset to register
*   `rowLevelSecurityFilter` (_string_) The predicate used to apply row-level security on the dataset when the dataset is first created.
*   `rowLevelSharingSource` (_string_) The entity used to apply row-level security on the dataset when the dataset is first created.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### SliceDatasetParam

SliceDataset parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `fields` (_array of AddedField_) Fields to either select or drop from resulting dataset.
*   `mode` (_ConnectWaveEltNodeSliceDatasetModeEnum_)
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### SfdcDigestParams

SfdcDigest parameters representation

*   `connectionName` (_string_) Connection name used for digest node
*   `dateSyntax` (_string_) Node date syntax version
*   `fields` (_array of AddedField_) Fields
*   `filterConditions` (_array of FilterConditions_) Filter conditions
*   `fullRefreshToken` (_string_) Performs a one-time full extraction to synchronize the data in the dataset with data in the Salesforce object.
*   `incremental` (_boolean_) Performs an incremental extraction, which extracts only changes to the Salesforce object since the last dataflow run.
*   `object` (_string_) Object to digest
*   `passthroughFilter` (_string_) A SOQL WHERE clause used to filter records extracted from the specified Salesforce object.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### UpdateParam

Update parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `leftKey` (_array of string_) Key column in the left dataset used to match records in the other dataset.
*   `rightKey` (_array of string_) Key column in the right dataset used to match records in the other dataset.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context
*   `updateColumns` (_object_) An array of corresponding columns between the left and right datasets.
    
    Additional properties: `string`.
    

### InteractionClearActionInput

Represents clear interaction action that is defined in widget.

*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_, required)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_, required)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionFlowActionInput

Represents flow interaction action that is defined in widget.

*   `attributes` (_object_, required)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_, required)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionLegacyActionInput

Represents legacy interaction action that is defined in widget.

*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionNavigateActionInput

Represents navigate interaction action that is defined in widget.

*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_, required)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_, required)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_, required)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionResetActionInput

Represents an interaction action that is defined in widget.

*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_, required)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionSortActionInput

Represents sort interaction action that is defined in widget.

*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name.
*   `destinationLink` (_object_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id.
*   `type` (_string_, required)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### PanelItem1

The base definition of a panel item for a template configuration wizard page.

Discriminator: `type` selects the concrete type.

*   `type` (_PanelItemTypeEnum_)
*   `visibility` (_string_, nullable) The visibility expression for the item.

### ScheduledTimezoneInput

Input representation for a scheduled timezone

*   `zoneId` (_string_) The valid timezone id for this scheduled timezone.

### CompactFormFilterInput

Compact Form Filter Input Representation

*   `booleanFilterLogic` (_string_)
    
    The boolean filter logic.
    
    _Available in: v49.0_
    
*   `filters` (_object_, required)
    
    The compact form filters.
    
    _Available in: v48.0_
    

### CompactFormSourceInput

Compact form source.

*   `cogroupType` (_string_, required)
    
    ConnectWaveCompactFormCogroupTypeEnum
    
    The compact form source cogroup type. Valid values are:
    
    *   Anti
    *   Inner
    *   Left
    *   Outer
    *   Right
    *   Semi
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Full`, `Inner`, `Left`, `Right`.
*   `columns` (_array of CompactFormColumnInput_, required)
    
    The list of compact form source columns.
    
    _Available in: v48.0_
    
*   `filters` (_object_, required)
    
    The compact form source column filters.
    
    _Available in: v48.0_
    
*   `groups` (_object_, required)
    
    The compact form source groups.
    
    _Available in: v48.0_
    
*   `joins` (_array of CompactFormJoinInput_) Compact form source joins.
*   `name` (_string_, required)
    
    The compact form source name.
    
    _Available in: v52.0_
    

### EDStepFilterInput

EDStep Filter metadata

*   `columns` (_any_) The columns to be used in the filter.
*   `property` (_EDStepPropertyInput_)
*   `values` (_any_) The values to be used with the fields in the filter.

### EDStepInsightInput

EDStep Insight metadata.

*   `insightType` (_ConnectEDInsightTypeEnum_)
*   `narrativeType` (_ConnectEDNarrativeTypeEnum_)
*   `numInsights` (_integer_) The number of insights that are to be returned.

### CustomFilterPresetTypeEnum

Custom filter preset types used in the data picker widget

Type: `string`.

Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.

### FilterStyleInput

Filter Style Input representation

*   `titleColor` (_string_, required)
    
    The color of the displayed title.
    
    _Available in: v46.0_
    
*   `valueColor` (_string_, required)
    
    The color for the displayed value.
    
    _Available in: v46.0_
    

### FilterItemOptionsInput

Filter Item Options Input representation

*   `backgroundColor` (_string_)
    
    The background color of the filter items.
    
    _Available in: v41.0_
    
*   `borderColor` (_string_)
    
    The border color of the filter items.
    
    _Available in: v41.0_
    
*   `borderRadius` (_integer_)
    
    The border radius of the filter items.
    
    _Available in: v41.0_
    
*   `borderWidth` (_integer_)
    
    The border width of the filter items.
    
    _Available in: v41.0_
    
*   `propertyColor` (_string_)
    
    The property color of the filter items.
    
    _Available in: v41.0_
    
*   `valueColor` (_string_)
    
    The value color of the filter items.
    
    _Available in: v41.0_
    

### FilterItemReferenceInput

Filter Input representation

*   `cdpObject` (_string_, required)
    
    The Data 360 datasource in the `filters` section.
    
    _Available in: v55.0_
    
*   `dataset` (_AssetReferenceInput_, required)
    
    The dataset in the `filters` section.
    
    _Available in: v46.0_
    
*   `dataspace` (_string_)
    
    The name of datasapce for the Data 360 datasource in the `filters` section.
    
    _Available in: v62.0_
    
*   `field` (_string_, required)
    
    The field in the `filters` section.
    
    _Available in: v46.0_
    
*   `sobject` (_string_) Maps to sobject in filter section
*   `sObject` (_string_, required)
    
    The sObject in the `filters` section.
    
    _Available in: v55.0_
    

### FilterPanelTitleInput

Filter Panel title input representation

*   `separatorColor` (_string_)
    
    The filter panel's title separator color.
    
    _Available in: v41.0_
    
*   `text` (_TextInput_, required)
    
    The filter panel's title text.
    
    _Available in: v41.0_
    
*   `visible` (_boolean_)
    
    Indicates whether the filter panel's title is visible ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    

### TooltipInput

Tooltip for a widget

*   `content` (_TooltipContentInput_, required)
    
    The content for the tooltip.
    
    _Available in: v51.0_
    
*   `customizeTooltip` (_boolean_, required)
    
    Indicates whether the tooltip is customized ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `showTitleTooltip` (_boolean_) Value indicating whether title tooltip is shown or not.
*   `showTooltipTitle` (_boolean_)
    
    Indicates whether the tooltip title is visible ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    

### RepeaterWidgetCardPropertiesInput

Repeater widget Card properties Input representation

*   `cellSpacingX` (_integer_, required)
    
    The horizontal spacing between grid cells.
    
    _Available in: v53.0_
    
*   `cellSpacingY` (_integer_, required)
    
    The vertical spacing between grid cells.
    
    _Available in: v53.0_
    
*   `numColumns` (_integer_, required)
    
    The number of columns for a repeater grid.
    
    _Available in: v53.0_
    
*   `rowHeight` (_string_, required)
    
    ConnectWaveRowHeightEnum
    
    Specifies the grid cell row height.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fine`, `Normal`.
*   `selectedStyles` (_CardSelectionStyleParametersInput_, required)
    
    The styling for the selected repeater card of the widget
    
    _Available in: v54.0_
    
*   `styles` (_GridLayoutWidgetStyleInput_, required)
    
    The styling for the card of the widget
    
    _Available in: v53.0_
    

### RepeaterWidgetCellPropertiesInput

Repeater Widget Cell Properties

*   `parameters` (_object_, required)
    
    The parameters of the cell, based on it's type.
    
    _Available in: v53.0_
    
*   `position` (_GridLayoutWidgetInput_, required)
    
    The cell position, dimension, and styles.
    
    _Available in: v53.0_
    
*   `type` (_string_, required)
    
    ConnectWaveRepeaterCellTypeEnum
    
    The cell type. Valid values are:
    
    *   `Image` (CellPropertiesImageParametersInputRepresentation)
    *   `Number (CellPropertiesNumberParametersInputRepresentation)`
    *   `Text (CellPropertiesTextParametersInputRepresentation)`
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Chart`, `Image`, `Number`, `Text`.

### TableWidgetCellParametersInput

Valid Table Cell Parameters.

*   `alignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The horizontal alignment for the table cell.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `backgroundColor` (_string_)
    
    The background color of the cell.
    
    _Available in: v41.0_
    
*   `fontColor` (_string_)
    
    The color for the cell text font.
    
    _Available in: v41.0_
    
*   `fontSize` (_integer_)
    
    The size for the cell text font.
    
    _Available in: v41.0_
    
*   `italic` (_boolean_)
    
    Indicates whether the cell font style is italic ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
*   `textWrap` (_boolean_)
    
    Indicates whether text wrapping is allowed ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `underline` (_boolean_)
    
    Indicates whether the cell font style is underlined ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    

### ColumnPropertiesInput

Column Properties

*   `parameters` (_object_, required)
    
    The valid column parameters based on its type.
    
    _Available in: v42.0_
    
*   `type` (_string_, required)
    
    ConnectWaveColumnRenderTypeEnum
    
    The render types of a column. Valid values are:
    
    *   `Bar` (ColumnParametersBarInputRepresentation)
    *   `Image` (ColumnParametersImageInputRepresentation)
    *   `Text` (ColumnParametersTextInputRepresentation)
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bar`, `Image`, `Text`.

### CustomBulkActionInput

Represents a Custom bulk action on a Dashboard.

*   `label` (_string_)
    
    Label for the custom action
    
    _Available in: v39.0_
    
*   `visualforce` (_AssetReferenceInput_)
    
    Visualforce page to invoke for the custom action
    
    _Available in: v39.0_
    

### HeaderPropertiesInput

Valid Header Properties Parameters.

*   `tooltip` (_TableColumnHeaderTooltipInput_, required)
    
    The tooltip for the table column header.
    
    _Available in: v64.0_
    

### TextWidgetConditionalFormattingSourceInput

Text Widget Conditional Formatting Source Input Representation

*   `field` (_string_, required)
    
    The field used to retrieve the conditional formatting for the widget.
    
    _Available in: v57.0_
    
*   `scope` (_string_, required)
    
    The scope of the conditional formatting rules for the widget
    
    _Available in: v57.0_
    
*   `step` (_string_, required)
    
    The step used to retrieve the conditional formatting rules for the widget
    
    _Available in: v57.0_
    

### DynamicDataInput

Dynamic Data Input Representation

*   `displayTemplate` (_string_, required)
    
    The dynamic expression to resolve.
    
    _Available in: v49.0_
    
*   `richTextContent` (_array of RichTextContentBlockInput_, required)
    
    List of rich text content blocks.
    
    _Available in: v52.0_
    
*   `values` (_object_, required)
    
    Map to contain the data for the dynamic values.
    
    _Available in: v49.0_
    
    Additional properties: `DynamicValueInput`.
    

### InteractionAction

Represent the output interaction action parameters

One of: `InteractionClearAction`, `InteractionFlowAction`, `InteractionNavigateAction`, `InteractionResetAction`, `InteractionSortAction`.

*   `action` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v57.0–59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.
*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name
*   `destinationLink` (_LinkDestination_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id
*   `type` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### CompactFormFilter

Compact Form Filter Representation

*   `booleanFilterLogic` (_string_)
    
    The boolean filter logic.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `filters` (_object_)
    
    The list of filters.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### CompactFormSource

Compact Form Source Representation

*   `cogroupType` (_string_)
    
    ConnectWaveCompactFormCogroupTypeEnum
    
    The compact form source cogroup type. Valid values are:
    
    *   Anti
    *   Inner
    *   Left
    *   Outer
    *   Right
    *   Semi
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Full`, `Inner`, `Left`, `Right`.
*   `columns` (_array of CompactFormColumn_)
    
    The compact form source columns.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `filters` (_object_)
    
    The compact form source column filters.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `groups` (_object_)
    
    The compact form source groups.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `joins` (_array of CompactFormJoin_) Compact form source joins
*   `name` (_string_)
    
    The compact form source name.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### ConnectWaveDynamicDataSourceType

The interaction type for the value.

_Available in: v49.0_

Type: `string`.

Allowed values: `Result`, `Selection`.

### LensVisualizationOptions

Different valid config options for a lens visualization.

### EDStepFilter

ED Step Filter Representation.

*   `columns` (_any_) Columns for filtering
*   `property` (_EDStepProperty_)
*   `values` (_any_) Values for filtering

### EDStepInsight

ED Step Insight Representation.

*   `insightType` (_ConnectEDInsightTypeEnum_)
*   `narrativeType` (_ConnectEDNarrativeTypeEnum_)
*   `numInsights` (_integer_) The number of insights that this step will return.

### FilterStyle

Filter style representation

*   `titleColor` (_string_)
    
    The color of the displayed title.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `valueColor` (_string_)
    
    The color for the displayed value.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### FilterItemOptions

Filter Item Options representation

*   `backgroundColor` (_string_)
    
    The background color of the filter items.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `borderColor` (_string_)
    
    The border color of the filter items.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `borderRadius` (_integer_)
    
    The border radius of the filter items.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `borderWidth` (_integer_)
    
    The border width of the filter items.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `propertyColor` (_string_)
    
    The property color of the filter items.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `valueColor` (_string_)
    
    The value color of the filter items.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### FilterItemReference

Filter representation

*   `cdpObject` (_string_)
    
    The Data 360 datasource in the `filters` section.
    
    _Available in: v55.0_
    
*   `dataset` (_AssetReference1_)
    
    The dataset in the `filters` section.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `dataspace` (_string_) Maps to dataspace in filter section
*   `field` (_string_)
    
    The field in the `filters` section.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `sobject` (_string_) Maps to sobject in filter section
*   `sObject` (_string_)
    
    The sObject in the `filters` section.
    
    _Available in: v55.0_
    

### FilterPanelTitle

Filter Panel title representation

*   `separatorColor` (_string_)
    
    The filter panel's title separator color.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `text` (_Text_)
    
    The filter panel's title text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `visible` (_boolean_)
    
    Indicates whether the filter panel's title is visible ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### LinkDestination

Abstract link destination.

*   `actionName` (_string_)
    
    The name of the action.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `field` (_string_)
    
    The field name for the action.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the asset referenced by the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace of the asset referenced by the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `pageName` (_string_)
    
    The page name for the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `savedViewId` (_string_)
    
    The dashboard saved view id for the link.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step to invoke the action on.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `tooltip` (_string_)
    
    The tooltip for the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `tooltipMode` (_string_)
    
    TooltipModeEnum
    
    The tooltip mode. The status of the readiness task.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Custom`, `Default`, `None`.
*   `url` (_string_)
    
    The URL of the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `widgetId` (_string_)
    
    The dashboard widget id for the link.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### TabStyleParameters

Tab style used to style the tab by navigation widget

*   `backgroundColor` (_string_)
    
    The background color for the tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `borderColor` (_string_)
    
    The border color for the tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_)
    
    The edges of the border to be drawn.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `borderWidth` (_integer_)
    
    The border width for the tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `textColor` (_string_)
    
    The text color for the selected tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    

### Tooltip

Tooltip for a widget

*   `content` (_TooltipContent_)
    
    The content for the tooltip.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `customizeTooltip` (_boolean_)
    
    Indicates whether the tooltip is customized ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `showTitleTooltip` (_boolean_) Value indicating whether title tooltip is shown or not.
*   `showTooltipTitle` (_boolean_)
    
    Indicates whether the tooltip title is visible ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### RepeaterWidgetCardProperties

Repeater Widget CardProperties Representation

*   `cellSpacingX` (_integer_)
    
    The horizontal spacing between grid cells.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `cellSpacingY` (_integer_)
    
    The vertical spacing between grid cells.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `numColumns` (_integer_)
    
    The number of columns for a repeater grid.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `rowHeight` (_string_)
    
    ConnectWaveRowHeightEnum
    
    Specifies the grid cell row height.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fine`, `Normal`.
*   `selectedStyles` (_CardSelectionStyleParameters_)
    
    The styling for the selected repeater card of the widget
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `styles` (_GridLayoutWidgetStyle_)
    
    The styling for the repeater card of the widget
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### RepeaterWidgetCellProperties

Repeater Widget Cell Properties Representation

*   `parameters` (_object_)
    
    The parameters of the cell, based on it's type.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `position` (_GridLayoutWidget_)
    
    The cell position, dimension, and styles.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveRepeaterCellTypeEnum
    
    The cell type. Valid values are:
    
    *   `Image` (CellPropertiesImageParametersRepresentation)
    *   `Number (CellPropertiesNumberParametersRepresentation)`
    *   `Text (CellPropertiesTextParametersRepresentation)`
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Chart`, `Image`, `Number`, `Text`.

### TableWidgetCellParameters

Valid table cell parameters.

*   `alignment` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The horizontal alignment for the table cell.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `backgroundColor` (_string_)
    
    The background color of the cell.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `fontColor` (_string_)
    
    The color for the cell text font.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `fontSize` (_integer_)
    
    The size for the cell text font.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `italic` (_boolean_)
    
    Indicates whether the cell font style is italic ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `textWrap` (_boolean_)
    
    Indicates whether text wrapping is allowed ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `underline` (_boolean_)
    
    Indicates whether the cell font style is underlined ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### ColumnProperties

Table widget column properties.

*   `parameters` (_object_)
    
    The valid column parameters based on its type.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveColumnRenderTypeEnum
    
    The render types of a column. Valid values are:
    
    *   `Bar` (ColumnParametersBarRepresentation)
    *   `Image` (ColumnParametersImageRepresentation)
    *   `Text` (ColumnParametersTextRepresentation)
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Bar`, `Image`, `Text`.

### CustomBulkAction

Represents a Custom bulk action in the Wave Dashboard Designer.

*   `label` (_string_)
    
    The label for the custom action.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    
*   `visualforce` (_AssetReference1_)
    
    The VisualForce page to invoke for the custom action.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### HeaderProperties

Table widget column header properties.

*   `tooltip` (_TableColumnHeaderTooltip_)
    
    The tooltip for the table column header.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    

### TextWidgetConditionalFormattingSource

Text Widget Conditional Formatting Source Representation

*   `field` (_string_)
    
    The field used to retrieve the conditional formatting for the widget.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `scope` (_string_)
    
    The scope of the conditional formatting rules for the widget
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `step` (_string_)
    
    The step used to retrieve the conditional formatting rules for the widget
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### DynamicData

Dynamic Data Representation

*   `displayTemplate` (_string_)
    
    The dynamic expression to resolve.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `richTextContent` (_array of RichTextContentBlock_)
    
    List of rich text content blocks.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `values` (_object_)
    
    Map to contain the data for the dynamic values.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
    Additional properties: `DynamicValue`.
    

### RecipeNodeAction

Different node types of a Recipe.

Type: `string`.

Allowed values: `Aggregate`, `Append`, `Append_V2`, `Bucket`, `BucketV2`, `Clustering`, `ComputeRelative`, `DateFormatConversion`, `DetectSentiment`, `DiscoveryPredict`, `Export`, `Extension`, `Extract`, `Filter`, `Flatten`, `Formula`, `Join`, `Load`, `OptimizedAppendOutput`, `OptimizedUpdateOutput`, `OutputD360`, `OutputExternal`, `PredictMissingValues`, `Recommendation`, `Save`, `Schema`, `Split`, `SqlFilter`, `TimeSeries`, `TimeSeriesV2`, `TypeCast`, `Update`, `UpdateDataCloudObject`, `WriteDataCloudObject`.

### SchemaParameters

The parameters for a schema node in a recipe.

*   `fields` (_array of SchemaField_)
    
    The schema fields for the node.
    
    _Available in: v51.0_
    
*   `slice` (_SchemaSlice_)
    
    The schema slice definition for the node.
    
    _Available in: v51.0_
    

### AggregateNode

An aggregate data node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Aggregate`.
*   `parameters` (_AggregateParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### AppendV2Node

A version 2 append node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Append`.
*   `parameters` (_AppendParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### BucketNode

A bucket node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Bucket`.
*   `parameters` (_BucketParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### BucketV2Node

A version 2 bucket node in a recipe, with improved functionality.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `BucketV2`.
*   `parameters` (_BucketV2Parameters_) The parameters for the V2 bucket node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### ClusterNode

A cluster node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `clustering`.
*   `parameters` (_ClusterParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### ComputeRelativeNode

A compute relative node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `ComputeRelative`.
*   `parameters` (_ComputeRelativeParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### DetectSentimentNode

A detect sentiment node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `DetectSentiment`.
*   `parameters` (_DetectSentimentParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### ExportNode

An export node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Export`.
*   `parameters` (_ExportParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### ExtensionNode

An extension node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Extension`.
*   `parameters` (_ExtensionParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### ExtractNode

An extract grain node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `extractGrains`.
*   `parameters` (_ExtractParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### FilterNode

A filter node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Filter`.
*   `parameters` (_FilterParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### FlattenNode

A flatten node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Flatten`.
*   `parameters` (_FlattenParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### FormatDateNode

A date format conversion node in a recipe.

Inherits properties from Recipe Node.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `formatDate`.
*   `parameters` (_FormatDateParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### FormulaNode

A formula node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Formula`.
*   `parameters` (_FormulaParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### JoinNode

A join node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Join`.
*   `parameters` (_JoinParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### LoadNode

A load node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Load`.
*   `parameters` (_LoadParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### OptimizedAppendNode

An optimized append node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `optimizedAppendOutput`.
*   `parameters` (_OptimizedAppendParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### OptimizedUpdateNode

An optimized update node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `optimizedUpdateOutput`.
*   `parameters` (_OptimizedUpdateParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### OutputD360Node

An output D360 node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `OutputD360`.
*   `parameters` (_OutputD360Parameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### OutputExternalNode

An output external node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `OutputExternal`.
*   `parameters` (_OutputExternalParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### PredictValuesNode

A predict missing values node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `predictValues`.
*   `parameters` (_PredictValuesParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### RecommendationNode

A recommendation node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Recommendation`.
*   `parameters` (_RecommendationParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### SaveNode

A save data node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Save`.
*   `parameters` (_SaveParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### SchemaNode

A schema node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Schema`.
*   `parameters` (_SchemaParameters_)
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### DiscoveryNode

An Einstein Discovery predict node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `smartDataDiscoveryPredict`.
*   `parameters` (_DiscoveryParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### SplitNode

A split node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Split`.
*   `parameters` (_SplitParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### SqlFilterNode

A SQL filter node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `SqlFilter`.
*   `parameters` (_SqlFilterParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### TimeSeriesV2Node

A time series version 2 node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `TimeSeries`.
*   `parameters` (_TimeSeriesV2Parameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### TypeCastNode

A typecast node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `TypeCast`.
*   `parameters` (_TypeCastParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### UpdateNode

An update node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `Update`.
*   `parameters` (_UpdateParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### UpdateDataCloudObjectNode

A Data 360 object update node in a recipe.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `UpdateDataCloudObject`.
*   `parameters` (_UpdateDataCloudObjectParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### OutputDataCloudNode

An output node in a recipe to write to Data 360.

*   `action` (_string_) _Available in: v51.0_  
    Allowed values: `writeDataCloudObject`.
*   `parameters` (_OutputDataCloudParameters_) The parameters for the node.
*   `schema` (_SchemaParameters_)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_)
    
    The input node ids.
    
    _Available in: v51.0_
    

### AddedField

Added field representation

*   `dateSyntax` (_string_) Processing syntax for a DateTime field.
*   `defaultValue` (_string_) Default value
*   `description` (_string_) Field description.
*   `expression` (_Expression_)
*   `firstDayOfWeek` (_integer_) For date fields only. The first day of the week for the calendar year and, if applicable, fiscal year.
*   `fiscalMonthOffset` (_integer_) For date fields only. The difference, in months, between the first month of the fiscal year and the first month of the calendar year (January).
*   `format` (_string_) Format of the derived date field.
*   `isMultiValue` (_boolean_) For text fields only. Indicates whether the specified field has multiple values.
*   `isSystemField` (_boolean_) Indicates whether this field is a system field to be excluded from query results.
*   `isYearEndFiscalYear` (_boolean_) For date fields only. Indicates whether the fiscal year is the year in which the fiscal year ends or begins.
*   `label` (_string_) The display name of the generated field that appears in the Wave user interface.
*   `multiValueSeparator` (_string_) For text fields only. Character used to separate multiple values in the specified field when isMultiValue equals true.
*   `name` (_string_) Field name
*   `precision` (_integer_) The maximum number of digits in a numeric value, or the length of a text value.
*   `saqlExpression` (_string_) SAQL expression used to calculate the value for the derived field.
*   `scale` (_integer_) The number of digits to the right of the decimal point in a numeric value.
*   `timezone` (_string_) Timezone for a DateTime field.
*   `type` (_ConnectWaveFieldTypeEnum_)

### OrderBy

OrderBy representation

*   `direction` (_string_) direction of the ordering: dsc or asc
*   `name` (_string_) name of the field used for ordering

### FilterConditions

Filter conditions representation

*   `conditions` (_array of FilterConditions_) Conditions
*   `field` (_string_) Field
*   `isQuoted` (_boolean_) Is value quoted
*   `list` (_array of string_) List of values
*   `operator` (_string_) Operator
*   `value` (_string_) Value

### ConnectWaveEltNodeSliceDatasetModeEnum

Specifies the mode for a sliceDataset action.

Type: `string`.

Allowed values: `Drop`, `Select`.

### PanelItemTypeEnum

The item types for a panel on a template configuration flow page.

Type: `string`.

Allowed values: `Component`, `GroupBox`, `Image`, `LinkBox`, `Text`, `Variable`.

### CompactFormColumnInput

Compact form column.

*   `field` (_object_, required)
    
    The compact form column field
    
    _Available in: v48.0_
    
*   `formula` (_string_, required)
    
    The formula for the compact form column.
    
    _Available in: v48.0_
    
*   `name` (_string_, required)
    
    The name of the compact form column.
    
    _Available in: v48.0_
    

### CompactFormJoinInput

Compact form join.

*   `source` (_CompactFormJoinObjectInput_)
*   `target` (_CompactFormJoinObjectInput_)
*   `type` (_ConnectWaveCompactFormJoinTypeEnum_)

### EDStepPropertyInput

Property data used for filters.

*   `day` (_any_) The Day for the property.
*   `dayOfWeek` (_any_) The dayOfWeek setting for the property.
*   `endValue` (_any_) The EndValue setting for the property.
*   `field` (_string_) The field for the property.
*   `fiscal` (_any_) The fiscal setting for the property.
*   `month` (_any_) The Month for the property.
*   `quarter` (_any_) The quarter setting for the property.
*   `rawValue` (_string_) The raw value for the property.
*   `startValue` (_any_) The StartValue setting for the property.
*   `type` (_string_) The field type for the property.
*   `value` (_string_) The value for the property.
*   `week` (_any_) The Week for the property.
*   `year` (_any_) The Year for the property.

### ConnectEDInsightTypeEnum

Different insight types of an Einstein Discovery step.

Type: `string`.

Allowed values: `Descriptive`, `Summary`.

### ConnectEDNarrativeTypeEnum

Different narrative types of an Einstein Discovery Step.

Type: `string`.

Allowed values: `Negative`, `Positive`.

### TextInput

General text input representation

*   `align` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `color` (_string_)
    
    The color of the text.
    
    _Available in: v41.0_
    
*   `fontSize` (_integer_)
    
    The font size of the text.
    
    _Available in: v41.0_
    
*   `label` (_string_, required)
    
    The label for the text.
    
    _Available in: v41.0_
    

### TooltipContentInput

Tooltip content for a widget

*   `body` (_TooltipVisualizationInput_, required)
    
    The visualization for the tooltip.
    
    _Available in: v51.0–52.0_
    
*   `description` (_DynamicDataInput_, required)
    
    The text content for the tooltip.
    
    _Available in: v51.0_
    
*   `widget` (_TooltipWidgetInput_, required)
    
    The widget displayed in the tooltip.
    
    _Available in: v53.0_
    

### CardSelectionStyleParametersInput

Repeater widget card selection sytle input representation

*   `backgroundColor` (_string_)
    
    The background color of selected card. Must be a 6 digit hex string.
    
    _Available in: v54.0_
    
*   `borderColor` (_string_)
    
    The border color of selected card. Must be a 6 digit hex string.
    
    _Available in: v54.0_
    
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_, required)
    
    The edges of the border to be drawn.
    
    _Available in: v54.0_
    
*   `borderRadius` (_integer_)
    
    The border radius of selected card.
    
    _Available in: v54.0_
    
*   `borderWidth` (_integer_)
    
    The border width of selected card.
    
    _Available in: v54.0_
    

### TableColumnHeaderTooltipInput

Valid Table Column Header Tooltip Parameters.

*   `mode` (_TooltipModeEnum_)
*   `sort` (_string_, required)
    
    TooltipModeEnum
    
    The tooltip mode.
    
    _Available in: v64.0_
    
      
    Allowed values: `Custom`, `Default`, `None`.
*   `text` (_string_, required)
    
    The text for the tooltip.
    
    _Available in: v64.0_
    

### RichTextContentBlockInput

RichText Content Block Input Representation

*   `attributes` (_object_, required)
    
    Map of text attribute names and values.
    
    _Available in: v52.0_
    
    Additional properties: `object`.
    
*   `insert` (_string_, required)
    
    The text block content
    
    _Available in: v52.0_
    

### InteractionClearAction

Represent the output of clear interaction action parameters

*   `action` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v57.0–59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.
*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name
*   `destinationLink` (_LinkDestination_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id
*   `type` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionFlowAction

Represent the output of flow interaction action parameters

*   `action` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v57.0–59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.
*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name
*   `destinationLink` (_LinkDestination_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id
*   `type` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionNavigateAction

Represent the output of parameters specific to navigate action type

*   `action` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v57.0–59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.
*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name
*   `destinationLink` (_LinkDestination_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id
*   `type` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionResetAction

Represent the output of reset interaction action parameters

*   `action` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v57.0–59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.
*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name
*   `destinationLink` (_LinkDestination_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id
*   `type` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### InteractionSortAction

Represent the output of sort interaction action parameters

*   `action` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v57.0–59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.
*   `attributes` (_object_)
    
    A map of interaction attributes.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `clearType` (_string_)
    
    ConnectWaveInteractionClearTypeEnum
    
    The clear type for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ClearAll`, `ClearExclude`, `ClearInclude`.
*   `columnName` (_string_) Column Name
*   `destinationLink` (_LinkDestination_)
    
    The destination link for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `destinationType` (_string_)
    
    ConnectWaveInteractionDestinationTypeEnum
    
    The destination type for the action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `Page`, `Url`.
*   `goBack` (_boolean_)
    
    Indicates whether to navigate back on deselection ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `lensIds` (_array of string_)
    
    A list of lens IDs for the interaction.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The API name of the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `resetType` (_string_)
    
    ConnectWaveInteractionResetTypeEnum
    
    The reset type for the action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `ResetFilters`.
*   `stepId` (_string_) Step Id
*   `type` (_string_)
    
    ConnectWaveInteractionActionTypeEnum
    
    The action type for the interaction.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### CompactFormColumn

Compact Form Column Representation

*   `field` (_object_)
    
    The compact form column field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `formula` (_string_)
    
    The compact form column formula.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the compact form column.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### CompactFormJoin

A compact form join for q query.

*   `source` (_CompactFormJoinObject_)
    
    The source object for compact form join.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `target` (_CompactFormJoinObject_)
    
    The target object for compact form join.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    ConnectWaveCompactFormJoinTypeEnum
    
    The join type of the compact form.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Anti`, `Inner`, `Left`, `Outer`, `Right`, `Semi`.

### EDStepProperty

ED Step Property Representation.

*   `day` (_any_) Day for property
*   `dayOfWeek` (_any_) dayOfWeek for property
*   `endValue` (_any_) EndValue for property
*   `field` (_string_) Field for property
*   `fiscal` (_any_) Fiscal for property
*   `month` (_any_) Month for property
*   `quarter` (_any_) Quarter for property
*   `rawValue` (_string_) rawValue for property
*   `startValue` (_any_) StartValue for property
*   `type` (_string_) Type for property
*   `value` (_string_) Value for property
*   `year` (_any_) Year for property

### Text

General Text Representation

*   `align` (_string_)
    
    ConnectWaveHorizontalAlignmentEnum
    
    The alignment of the text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Center`, `Left`, `Right`.
*   `color` (_string_)
    
    The color of the text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `fontSize` (_integer_)
    
    The font size of the text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the text.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### TooltipContent

Tooltip content for a widget

*   `body` (_TooltipVisualization_)
    
    The visualization for the tooltip.
    
    _Available in: v51.0–52.0_
    
    _Filter group: Small_
    
*   `description` (_DynamicData_)
    
    The text content for the tooltip.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `widget` (_TooltipWidget_)
    
    The widget displayed in the tooltip.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### CardSelectionStyleParameters

Repeater widget card selection style used to style the selected cards in Repeater widget

*   `backgroundColor` (_string_)
    
    The background color of selected card. Must be a 6 digit hex string.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `borderColor` (_string_)
    
    The border color of selected card. Must be a 6 digit hex string.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_)
    
    The edges of the border to be drawn.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `borderRadius` (_integer_)
    
    The border radius of selected card.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `borderWidth` (_integer_)
    
    The border width of selected card.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### TableColumnHeaderTooltip

Table widget column header tooltip.

*   `mode` (_TooltipModeEnum_)
*   `sort` (_string_)
    
    TooltipModeEnum
    
    The tooltip mode.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Custom`, `Default`, `None`.
*   `text` (_string_)
    
    The text for the tooltip.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    

### RichTextContentBlock

RichText Content Block Representation

*   `attributes` (_object_)
    
    Map of text attribute names and values.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `insert` (_string_)
    
    The text block content
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### SchemaField

Representation of Schema Node Field

*   `errorValue` (_string_)
    
    Value to output on error
    
    _Available in: v52.0_
    
*   `name` (_string_)
    
    Field name
    
    _Available in: v49.0_
    
*   `newProperties` (_SchemaFieldNewProperties_) _Available in: v49.0_

### SchemaSlice

Representation of Schema Node Slice

*   `fields` (_array of string_)
    
    Fields to select/drop
    
    _Available in: v51.0_
    
*   `ignoreMissingFields` (_boolean_)
    
    Whether or not to ignore missing fields
    
    _Available in: v51.0_
    
*   `mode` (_string_)
    
    Select or drop fields
    
    _Available in: v51.0_
    

### AggregateParameters

The parameters for an aggregate data node in a recipe.

*   `aggregations` (_array of Aggregate_)
    
    The list of aggregations for the node.
    
    _Available in: v51.0_
    
*   `groupings` (_array of string_)
    
    The list of groupings for the node.
    
    _Available in: v51.0_
    
*   `nodeType` (_object_)
    
    RecipeAggregateNodeEnum
    
    _Available in: v53.0_
    
    Includes all fields of `RecipeAggregateNodeEnum`.
    
*   `parentField` (_string_)
    
    The parent field for the node
    
    _Available in: v53.0_
    
*   `percentageField` (_string_)
    
    The percentage field for the node
    
    _Available in: v53.0_
    
*   `pivot_v2` (_PivotV2_)
    
    The pivot v2 data for the node.
    
    _Available in: v54.0_
    
*   `pivots` (_array of Pivot_)
    
    The list of pivots for the node.
    
    _Available in: v51.0_
    
*   `selfField` (_string_)
    
    The self field for the node
    
    _Available in: v53.0_
    

### AppendParameters

The parameters for an append node in a recipe.

*   `allowImplicitDisjointSchema` (_boolean_)
    
    Indicates whether disjoint schema merge is allowed when automatically mapping fields ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `fieldMappings` (_array of AppendMapping_)
    
    The list of mappings for the node.
    
    _Available in: v51.0_
    

### BucketParameters

The parameters for a bucket node in a recipe.

*   `fields` (_array of BucketField_)
    
    The list of fields for the node.
    
    _Available in: v49.0_
    

### BucketV2Parameters

A paramters for a version 2 bucket node in a recipe.

*   `algorithm` (_AbstractBucketAlgorithm_)
    
    The bucket algorithm. Valid bucket algorithms are:
    
    *   TypographicCluster
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `buckets` (_array of BucketV2_)
    
    A list of the buckets for the node.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `defaultBucket` (_any_)
    
    A default bucket for the node.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `multiValueResult` (_boolean_)
    
    Indicates whether the bucket result is multi-value ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `nullBucket` (_any_)
    
    A null bucket for the node.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `passthroughEnabled` (_boolean_)
    
    Indicates whether pass through is enabled for the bucket ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `sourceField` (_string_)
    
    The source field for the bucket.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `targetField` (_TargetField_)
    
    The target field for the bucket.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    

### ClusterParameters

The parameters for a cluster node in a recipe.

*   `clusterCount` (_integer_)
    
    The cluster count.
    
    _Available in: v49.0_
    
*   `findOptimalClusters` (_boolean_)
    
    Indicates whether to find the optimal clusters ( `true` ) or ( `not` ).
    
    _Available in: v53.0_
    
*   `produceScaledColumns` (_boolean_)
    
    Indicates whether to produce scaled columns ( `true` ) or ( `not` ).
    
    _Available in: v53.0_
    
*   `scaling` (_object_)
    
    MeasureScalingTypeEnum
    
    _Available in: v53.0_
    
    Includes all fields of `MeasureScalingTypeEnum`.
    
*   `sourceFields` (_array of string_)
    
    The source fields.
    
    _Available in: v51.0_
    
*   `targetField` (_RecipeNameLabel_)
    
    The target field.
    
    _Available in: v51.0_
    
*   `targetScaledFields` (_array of RecipeNameLabel_)
    
    A list of target scaled fields.
    
    _Available in: v53.0_
    

### ComputeRelativeParameters

The parameters for a compute relative node in a recipe.

*   `expressionType` (_object_)
    
    RecipeFormulaExpressionType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeFormulaExpressionType`.
    
*   `fields` (_array of SqlFormulaField_)
    
    The list of formula fields. Valid values are:
    
    *   SQL Formula Date Field
    *   SQL Formula Multivalue Field
    *   SQL Formula Numeric Field
    *   SQL Formula Text Field
    
    _Available in: v51.0_
    
*   `orderBy` (_array of ComputeRelativeSortParameters_)
    
    The list of sort fields.
    
    _Available in: v51.0_
    
*   `partitionBy` (_array of string_)
    
    The list of partition by values.
    
    _Available in: v51.0_
    

### DetectSentimentParameters

The parameters for a detect sentiment node in a recipe.

*   `outputType` (_object_)
    
    DetectSentimentOutputTypeEnum
    
    _Available in: v54.0_
    
    Includes all fields of `DetectSentimentOutputTypeEnum`.
    
*   `sentimentScore` (_object_)
    
    SentimentScoreTypeEnum
    
    _Available in: v54.0_
    
    Includes all fields of `SentimentScoreTypeEnum`.
    
*   `sourceField` (_string_)
    
    The source field.
    
    _Available in: v51.0_
    
*   `targetField` (_RecipeNameLabel_)
    
    The target field.
    
    _Available in: v51.0_
    
*   `targetSentimentScoreFields` (_object_)
    
    The collection of target confidence fields.
    
    _Available in: v54.0_
    
    Additional properties: `object`.
    
    Additional properties: `RecipeNameLabel`.
    

### ExportParameters

The parameters for an export node in a recipe.

*   `csvHeaderRowValueType` (_object_)
    
    RecipeExportCsvHeaderRowValueType
    
    _Available in: v53.0_
    
    Includes all fields of `RecipeExportCsvHeaderRowValueType`.
    
*   `fields` (_array of string_)
    
    The list of fields to select.
    
    _Available in: v51.0_
    
*   `format` (_object_)
    
    RecipeExportFormat
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeExportFormat`.
    
*   `limitsPerPart` (_ExportLimits_)
    
    The limits to export.
    
    _Available in: v51.0_
    
*   `userId` (_string_)
    
    The user ID with access to the exported data.
    
    _Available in: v51.0_
    

### ExtensionParameters

The parameters for an extension node in a recipe.

*   `args` (_object_)
    
    A map of extension arguments, defined by the extension definition
    
    _Available in: v56.0_
    
    Additional properties: `object`.
    
*   `name` (_string_)
    
    The name of the extension.
    
    _Available in: v56.0_
    
*   `namespace` (_string_)
    
    The namespace of the extension.
    
    _Available in: v56.0_
    
*   `version` (_number (double)_)
    
    The version of the extension.
    
    _Available in: v56.0_
    

### ExtractParameters

The parameters for an extract grain node in a recipe.

*   `dateConfigurationName` (_string_)
    
    The date configuration name.
    
    _Available in: v55.0_
    
*   `grainExtractions` (_array of ExtractParameter_)
    
    The date fields to extract grains for.
    
    _Available in: v51.0_
    

### FilterParameters

The parameters for a filter node in a recipe.

*   `filterBooleanLogic` (_string_)
    
    The filter boolean logic.
    
    _Available in: v52.0_
    
*   `filterExpressions` (_array of FilterExpression_)
    
    The list of filter expressions.
    
    _Available in: v51.0_
    

### FlattenParameters

The parameters for a flatten node in a recipe.

*   `includeSelfId` (_boolean_)
    
    Indicates whether to include the self-ID ( `true` ) or not ( `false` )..
    
    _Available in: v51.0_
    
*   `multiField` (_FlattenField_)
    
    The multi field.
    
    _Available in: v51.0_
    
*   `parentField` (_string_)
    
    The parent field.
    
    _Available in: v51.0_
    
*   `pathField` (_FlattenField_)
    
    The path field.
    
    _Available in: v51.0_
    
*   `selfField` (_string_)
    
    The self-field.
    
    _Available in: v51.0_
    

### FormatDateParameters

The parameters for a date format conversion node in a recipe.

*   `sourceField` (_string_)
    
    The source field.
    
    _Available in: v51.0_
    
*   `sourceFormats` (_array of FormatDatePattern_)
    
    The list of source date formats.
    
    _Available in: v51.0_
    
*   `targetField` (_RecipeNameLabel_)
    
    The target field.
    
    _Available in: v51.0_
    
*   `targetFormat` (_FormatDatePattern_)
    
    The target date format.
    
    _Available in: v51.0_
    

### FormulaParameters

The parameters for a formula node in a recipe.

Discriminator: `expressionType` selects the concrete type. Mapping: `FORMULA` → `LegacyFormulaParameters`, `Sql` → `SqlFormulaParameters`.

One of: `LegacyFormulaParameters`, `SqlFormulaParameters`.

*   `expressionType` (_object_)
    
    RecipeFormulaExpressionType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeFormulaExpressionType`.
    
*   `fields` (_array of LegacyFormulaField_) Fields

### JoinParameters

The parameters for a join node in a recipe.

*   `joinType` (_object_)
    
    RecipeJoinType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeJoinType`.
    
*   `leftKeys` (_array of string_)
    
    The list of left keys.
    
    _Available in: v51.0_
    
*   `leftQualifier` (_string_)
    
    The left qualifier.
    
    _Available in: v51.0_
    
*   `rightKeys` (_array of string_)
    
    The list of right keys.
    
    _Available in: v51.0_
    
*   `rightQualifier` (_string_)
    
    The right qualifier.
    
    _Available in: v51.0_
    

### LoadParameters

The parameters for a load node in a recipe.

*   `dataset` (_LoadDataset_)
    
    The dataset to load. Valid values are:
    
    *   Load Analytics Dataset
    *   Load Connected Dataset
    *   Load Data Lake Object
    *   Load Data Model Object
    
    _Available in: v51.0_
    
*   `fields` (_array of string_)
    
    The list of fields to load.
    
    _Available in: v51.0_
    
*   `preserveCurrencyFields` (_array of string_)
    
    The list of fields to preserve currency for.
    
    _Available in: v65.0_
    
*   `purgeCache` (_boolean_)
    
    Indicates whether to purge the cache ( `true` ) or not ( `false` ).
    
    _Available in: v57.0_
    
*   `runMode` (_object_)
    
    InputRunModeEnum
    
    _Available in: v57.0_
    
    Includes all fields of `InputRunModeEnum`.
    
*   `sampleDetails` (_SampleParameters_)
    
    The sample parameters for the dataset load.
    
    _Available in: v55.0_
    
*   `sampleSize` (_integer_)
    
    The number of rows to load.
    
    _Available in: v51.0_
    

### OptimizedAppendParameters

The parameters for an optimized append node in a recipe.

*   `allowImplicitDisjointSchema` (_boolean_)
    
    Indicates whether disjoint schema merge is allowed ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `dataset` (_LoadAnalyticsDataset_)
    
    The base dataset to append.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `dateConfigurationName` (_string_)
    
    The name of the date configuration.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    

### OptimizedUpdateParameters

The parameters for an optimized update node in a recipe.

*   `allowImplicitDisjointSchema` (_boolean_)
    
    Indicates whether disjoint schema merge is allowed ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `dataset` (_LoadAnalyticsDataset_)
    
    The base dataset to update.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `dateConfigurationName` (_string_)
    
    The name of the date configuration.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `operation` (_object_)
    
    OperationEnum
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Includes all fields of `OperationEnum`.
    
*   `primaryKey` (_string_)
    
    The name of the primary key field.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    

### OutputD360Parameters

The parameters for an output D360 node in a recipe.

*   `fieldsMappings` (_array of OutputD360FieldsMapping_) Field mappings
*   `name` (_string_)
    
    The name of the D360 object.
    
    _Available in: v56.0_
    
*   `streaming` (_StreamingParameters_)
    
    The streaming parameters.
    
    _Available in: v57.0_
    
*   `type` (_object_)
    
    RecipeD360OutputTypeEnum
    
    _Available in: v56.0_
    
    Includes all fields of `RecipeD360OutputTypeEnum`.
    

### OutputExternalParameters

The parameters for an output external node in a recipe.

*   `connectionName` (_string_)
    
    The connection name.
    
    _Available in: v51.0_
    
*   `externalIdFieldName` (_string_)
    
    The field name for the external ID.
    
    _Available in: v51.0_
    
*   `fieldsMapping` (_array of OutputExternalFieldMapping_)
    
    The list of field mappings.
    
    _Available in: v51.0_
    
*   `hyperFileName` (_string_)
    
    The name of hyper file.
    
    _Available in: v54.0_
    
*   `namedCredential` (_object_)
    
    A map of key/value pairs of a named credential for a virtual private connection (VPC).
    
    _Available in: v65.0_
    
    Additional properties: `string`.
    
*   `object` (_string_)
    
    The object name.
    
    _Available in: v51.0_
    
*   `operation` (_object_)
    
    RecipeOutputExternalOperation
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeOutputExternalOperation`.
    

### PredictValuesParameters

The parameters for a predict values node in a recipe.

*   `fields` (_array of PredictValuesField_)
    
    The list of fields.
    
    _Available in: v51.0_
    

### RecommendationParameters

The parameters for a recommendation node in a recipe.

*   `custIdField` (_string_)
    
    The customer ID field.
    
    _Available in: v53.0_
    
*   `excludePreviousRecommendations` (_boolean_)
    
    Indicates whether to exclude previous recommendations ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
*   `productIdField` (_string_)
    
    The product ID field.
    
    _Available in: v53.0_
    
*   `productRecommendations` (_integer_)
    
    The product recommendations field.
    
    _Available in: v53.0_
    
*   `ratingField` (_string_)
    
    The rating field.
    
    _Available in: v53.0_
    
*   `targetField` (_RecipeNameLabel_)
    
    The target field.
    
    _Available in: v53.0_
    
*   `targetRankField` (_RecipeNameLabel_)
    
    The target rank field.
    
    _Available in: v53.0_
    
*   `targetRatingField` (_RecipeNameLabel_)
    
    The target rating field.
    
    _Available in: v53.0_
    
*   `useImplicitRatings` (_boolean_)
    
    Indicates whether to use implicit ratings ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    

### SaveParameters

The parameters for a save node in a recipe.

*   `dataset` (_SaveDataset_)
    
    The dataset to save.
    
    _Available in: v51.0_
    
*   `dateConfigurationName` (_string_)
    
    The date configuration name.
    
    _Available in: v55.0_
    
*   `fields` (_array of string_)
    
    The list of fields to save.
    
    _Available in: v51.0_
    
*   `measuresToCurrencies` (_array of MeasureToCurrency_)
    
    A list of the measures to currencies.
    
    _Available in: v56.0_
    

### DiscoveryParameters

The parameters for an Einstein Discovery predict node in a recipe.

*   `columnMapping` (_object_)
    
    The map of column mappings.
    
    _Available in: v51.0_
    
    Additional properties: `string`.
    
*   `multiClassFields` (_array of DiscoveryContributor_)
    
    The list of multiclass fields.
    
    _Available in: v56.0_
    
*   `predictionFactorFields` (_array of DiscoveryContributor_)
    
    The list of prediction factor fields.
    
    _Available in: v51.0_
    
*   `predictionField` (_RecipeNameLabel_)
    
    The prediction field.
    
    _Available in: v51.0_
    
*   `predictSource` (_DiscoverySource_)
    
    The prediction source.
    
    _Available in: v51.0_
    
*   `prescriptionFields` (_array of DiscoveryContributor_)
    
    The list of prescription fields.
    
    _Available in: v51.0_
    

### SplitParameters

The parameters for a split node in a recipe.

*   `delimiter` (_string_)
    
    The split delimiter.
    
    _Available in: v51.0_
    
*   `sourceField` (_string_)
    
    The source field.
    
    _Available in: v51.0_
    
*   `targetFields` (_array of RecipeNameLabel_)
    
    The list of target fields.
    
    _Available in: v51.0_
    

### SqlFilterParameters

The parameters for a SQL filter node in a recipe.

*   `sqlFilterExpression` (_string_)
    
    The SQL filter expression.
    
    _Available in: v53.0_
    

### TimeSeriesV2Parameters

The parameters for a time series version 2 node in a recipe.

*   `algorithm` (_object_)
    
    TimeSeriesV2ForecastAlgorithmEnum
    
    _Available in: v54.0_
    
    Includes all fields of `TimeSeriesV2ForecastAlgorithmEnum`.
    
*   `algorithmParameters` (_TimeSeriesV2AlgorithmParameters_)
    
    The parameters for the algorithm.
    
    _Available in: v54.0_
    
*   `confidenceInterval` (_object_)
    
    RecipeTimeSeriesConfidenceIntervalType
    
    _Available in: v54.0_
    
    Includes all fields of `RecipeTimeSeriesConfidenceIntervalType`.
    
*   `forecastDateField` (_string_)
    
    The forecast date field.
    
    _Available in: v54.0_
    
*   `forecastDatesBy` (_object_)
    
    RecipeGroupDatesByV2
    
    _Available in: v54.0_
    
    Includes all fields of `RecipeGroupDatesByV2`.
    
*   `forecastFields` (_array of TimeSeriesV2ForecastInfo_)
    
    The list of forecast fields.
    
    _Available in: v54.0_
    
*   `forecastLength` (_integer_)
    
    The forecast length.
    
    _Available in: v54.0_
    
*   `forecastLengthType` (_object_)
    
    TimeSeriesV2ForecastLengthTypeEnum
    
    _Available in: v54.0_
    
    Includes all fields of `TimeSeriesV2ForecastLengthTypeEnum`.
    
*   `groupingFields` (_array of ExtractParameter_)
    
    The list of partition groupings.
    
    _Available in: v54.0_
    
*   `partialDataHandling` (_object_)
    
    TimeSeriesV2PartialDataHandlingEnum
    
    _Available in: v54.0_
    
    Includes all fields of `TimeSeriesV2PartialDataHandlingEnum`.
    
*   `targetDateField` (_RecipeNameLabel_)
    
    The target date field.
    
    _Available in: v54.0_
    

### TypeCastParameters

The parameters for a typecast node in a recipe.

*   `fields` (_array of SchemaField_) The list of fields to typecast.

### UpdateParameters

The parameters for an update node in a recipe.

*   `leftKeys` (_array of string_)
    
    The list of left keys.
    
    _Available in: v54.0_
    
*   `rightKeys` (_array of string_)
    
    The list of right keys.
    
    _Available in: v54.0_
    
*   `updateColumns` (_object_)
    
    The map of columns to update.
    
    _Available in: v54.0_
    
    Additional properties: `string`.
    

### UpdateDataCloudObjectParameters

The parameters for an update data cloud object node in a recipe.

*   `connectorType` (_object_)
    
    ConnectWaveDataConnectorTypeEnum
    
    _Available in: v66.0_
    
    Includes all fields of `ConnectWaveDataConnectorTypeEnum`.
    
*   `fieldsMappings` (_array of OutputDataCloudFieldsMapping_) Field mappings
*   `name` (_string_)
    
    The name of the Data 360 object to update.
    
    _Available in: v66.0_
    
*   `operation` (_object_)
    
    OperationEnum
    
    _Available in: v66.0_
    
    Includes all fields of `OperationEnum`.
    
*   `primaryKey` (_string_)
    
    The name of the primary key field.
    
    _Available in: v66.0_
    
*   `type` (_object_)
    
    RecipeDataCloudOutputTypeEnum
    
    _Available in: v66.0_
    
    Includes all fields of `RecipeDataCloudOutputTypeEnum`.
    

### OutputDataCloudParameters

The parameters for an output Data 360 node in a recipe.

*   `category` (_DataObjectCategory_)
    
    The data category for the data lake object (DLO).
    
    _Available in: v60.0_
    
*   `connectorType` (_object_)
    
    ConnectWaveDataConnectorTypeEnum
    
    _Available in: v60.0_
    
    Includes all fields of `ConnectWaveDataConnectorTypeEnum`.
    
*   `convertSecurityPredicate` (_boolean_)
    
    Indicates whether to convert the Analytics security predicate to a Data 360 governance policy ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
*   `dataspaces` (_array of AssetReference1_)
    
    A list of dataspaces to use in Data 360.
    
    _Available in: v65.0_
    
*   `dmoName` (_string_)
    
    The name of the data model object (DMO).
    
    _Available in: v67.0_
    
*   `eventTimeField` (_string_)
    
    The event time field.
    
    _Available in: v66.0_
    
*   `fieldsMappings` (_array of OutputDataCloudFieldsMapping_) Field mappings
*   `label` (_string_)
    
    The label of the Data 360 object.
    
    _Available in: v62.0_
    
*   `name` (_string_)
    
    The name of the Data 360 object.
    
    _Available in: v60.0_
    
*   `primaryKey` (_string_)
    
    The name of the primary key field for the Data 360 object.
    
    _Available in: v60.0_
    
*   `sdmName` (_string_) SDM name
*   `type` (_object_)
    
    RecipeDataCloudOutputTypeEnum
    
    _Available in: v60.0_
    
    Includes all fields of `RecipeDataCloudOutputTypeEnum`.
    

### Expression

Expression representation

*   `dateSyntax` (_string_) Processing syntax for a DateTime field
*   `defaultValue` (_string_) The default value if one can’t be calculated
*   `offset` (_string_) The function used in the expression
*   `saqlExpression` (_string_) SAQL expression used to calculate the value for the derived field
*   `scale` (_integer_) The number of digits to the right of the decimal point in a numeric value
*   `sourceField` (_string_) API name of the input field from the sfdcDigest transformation that is used in the expresssion
*   `timezone` (_string_) DateTime field's Timezone
*   `type` (_ConnectWaveExpressionTypeEnum_)

### ConnectWaveFieldTypeEnum

The type of the field.

When [Analytics custom time zone support](https://help.salesforce.com/articleView?id=analytics.bi_integrate_timezone_handling.htm&type=5) is enabled, use `DateTime` or `DateOnly` instead of `Date`.

Required if the field is new.

_Available in: v37.0_

Type: `string`.

Allowed values: `Date`, `DateOnly`, `DateTime`, `Numeric`, `Text`.

### CompactFormJoinObjectInput

Compact form join object.

*   `alias` (_string_) Compact form join object alias.
*   `fields` (_array of string_) Compact form join object fields.
*   `name` (_string_) Compact form join object name.

### ConnectWaveCompactFormJoinTypeEnum

The join type of the compact form.

_Available in: v58.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Anti`, `Inner`, `Left`, `Outer`, `Right`, `Semi`.

### TooltipVisualizationInput

Visualization content for the tooltip

*   `height` (_object_, required)
    
    The height for the tooltip.
    
    _Available in: v51.0_
    
*   `source` (_TypedAssetReferenceInput_, required)
    
    The source for the tooltip visualization.
    
    _Available in: v51.0_
    
*   `width` (_object_, required)
    
    The width for the tooltip.
    
    _Available in: v51.0_
    

### TooltipWidgetInput

Widget displayed in the tooltip

*   `height` (_object_, required)
    
    The height of the widget in the tooltip.
    
    _Available in: v53.0_
    
*   `name` (_string_, required)
    
    The name of the widget in the tooltip.
    
    _Available in: v53.0_
    
*   `width` (_object_, required)
    
    The width of the widget in the tooltip.
    
    _Available in: v53.0_
    

### TooltipModeEnum

Tooltip Modes

Type: `string`.

Allowed values: `Custom`, `Default`, `None`.

### CompactFormJoinObject

A compact form join object for q query.

*   `alias` (_string_)
    
    The alias for the compact form join object.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `fields` (_array of string_)
    
    A list of join field for the compact form join object.
    
    _Available in: v59.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name for the compact form join object.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### TooltipVisualization

Visualization content for a tooltip

*   `height` (_object_)
    
    The height for the tooltip.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `source` (_TypedAssetReference_)
    
    The source for the tooltip visualization.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `width` (_object_)
    
    The width for the tooltip.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### TooltipWidget

Widget displayed in the tooltip

*   `height` (_object_)
    
    The height of the widget in the tooltip.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the widget in the tooltip.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `width` (_object_)
    
    The width of the widget in the tooltip.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### SchemaFieldNewProperties

Representation of Schema Node New Field Properties

*   `label` (_string_)
    
    Field label
    
    _Available in: v49.0_
    
*   `name` (_string_)
    
    Field name
    
    _Available in: v49.0_
    
*   `typeProperties` (_SchemaFieldTypeProperties_) _Available in: v49.0_

### Aggregate

Aggregate.

*   `action` (_object_)
    
    RecipeAggregateType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeAggregateType`.
    
*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
*   `source` (_string_)
    
    Source
    
    _Available in: v51.0_
    

### RecipeAggregateNodeEnum

Types of Aggregate Node Types

Type: `string`.

Allowed values: `Hierarchical`, `Standard`.

### PivotV2

Pivot v2 representation

*   `pivotFieldsInfo` (_object_)
    
    Pivot Fields Info
    
    _Available in: v54.0_
    
    Additional properties: `array of RecipeNameLabel`.
    
*   `sourceFields` (_array of string_)
    
    Source Fields
    
    _Available in: v54.0_
    
*   `valueCombinations` (_array of array of string_)
    
    Value Combinations
    
    _Available in: v54.0_
    

### Pivot

Pivot.

*   `source` (_string_)
    
    Source
    
    _Available in: v51.0_
    
*   `values` (_array of string_)
    
    Values
    
    _Available in: v51.0_
    

### AppendMapping

Field Mapping for Append

*   `bottom` (_string_)
    
    Bottom Dataset Field
    
    _Available in: v51.0_
    
*   `top` (_string_)
    
    Top Dataset Field
    
    _Available in: v51.0_
    

### BucketField

Bucket node field.

*   `bucketsSetup` (_BucketSetup_) _Available in: v49.0_
*   `label` (_string_)
    
    Label
    
    _Available in: v49.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v49.0_
    
*   `type` (_object_)
    
    RecipeDataType
    
    _Available in: v49.0_
    
    Includes all fields of `RecipeDataType`.
    

### AbstractBucketAlgorithm

Bucket algorithm

*   `distanceThreshold` (_integer_) Edit distance
*   `ignoreCase` (_boolean_) Ignore case
*   `type` (_object_)
    
    RecipeBucketAlgorithmType
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecipeBucketAlgorithmType`.
    

### BucketV2

A V2 bucket

*   `booleanLogic` (_string_)
    
    Optional boolean logic applied to the bucket terms
    
    _Available in: v64.0_
    
*   `terms` (_array of BucketTerm_)
    
    Terms used to create the bucket condition
    
    _Available in: v64.0_
    
*   `value` (_any_)
    
    The bucket value
    
    _Available in: v64.0_
    

### TargetField

A target field.

*   `label` (_string_)
    
    Label
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `type` (_object_)
    
    RecipeDataType
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecipeDataType`.
    

### MeasureScalingTypeEnum

Types of Measure Scaling

Type: `string`.

Allowed values: `MinMaxScaling`.

### RecipeNameLabel

Name Label Rep

*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    

### RecipeFormulaExpressionType

Moana Flow formula expression type

Type: `string`.

Allowed values: `Legacy`, `Sql`.

### SqlFormulaField

Sql Formula Field

Discriminator: `type` selects the concrete type. Mapping: `NUMBER` → `SqlFormulaNumericField`, `Text` → `SqlFormulaTextField`.

One of: `SqlFormulaNumericField`, `SqlFormulaTextField`.

*   `defaultValue` (_string_)
    
    Default Value
    
    _Available in: v51.0_
    
*   `format` (_string_) Precision
*   `formulaExpression` (_string_)
    
    Formula Expression
    
    _Available in: v51.0_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
*   `precision` (_integer_) Precision
*   `scale` (_integer_) Scale
*   `type` (_object_)
    
    RecipeDataType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### ComputeRelativeSortParameters

The sort direction parameters for a compute relative node in a recipe.

*   `direction` (_object_)
    
    RecipeSortOrderEnum
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeSortOrderEnum`.
    
*   `fieldName` (_string_)
    
    The field name.
    
    _Available in: v51.0_
    

### DetectSentimentOutputTypeEnum

Output types produced for Detect Sentiment

Type: `string`.

Allowed values: `Dimension`, `Measure`.

### SentimentScoreTypeEnum

Sentiment score options for Detect Sentiment

Type: `string`.

Allowed values: `All`, `None`.

### RecipeExportCsvHeaderRowValueType

Moana Flow Export CSV Header Row Value Type

Type: `string`.

Allowed values: `FullyQualifiedName`, `Label`.

### RecipeExportFormat

Moana Flow Export Format Type

Type: `string`.

Allowed values: `Csv`.

### ExportLimits

Representation of Export Nodes Limits

*   `maxFileSizeInBytes` (_integer_)
    
    Export max file size per partition in bytes
    
    _Available in: v51.0_
    
*   `maxRowCount` (_integer_)
    
    Export max row count per partition
    
    _Available in: v51.0_
    

### ExtractParameter

Extract Grain Parameter.

*   `source` (_string_)
    
    Source field
    
    _Available in: v51.0_
    
*   `targets` (_array of ExtractField_)
    
    Grain fields
    
    _Available in: v51.0_
    

### FilterExpression

Filter Expression for Filters

*   `field` (_string_)
    
    Field to filter on
    
    _Available in: v51.0_
    
*   `operands` (_array of any_)
    
    Filter Expression Operands
    
    _Available in: v51.0_
    
*   `operator` (_string_)
    
    Operator use in filter
    
    _Available in: v51.0_
    
*   `type` (_object_)
    
    RecipeDataType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### FlattenField

Flatten node field.

*   `isSystemField` (_boolean_)
    
    Is system field
    
    _Available in: v51.0_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    

### FormatDatePattern

Format date pattern

*   `construction` (_array of string_)
    
    Construction
    
    _Available in: v51.0_
    
*   `groups` (_array of string_)
    
    Groups
    
    _Available in: v51.0_
    
*   `regex` (_string_)
    
    Regular expression
    
    _Available in: v51.0_
    

### LegacyFormulaField

Base Formula Field

*   `formulaExpression` (_string_) Formula expression
*   `label` (_string_) Field label
*   `name` (_string_) Field name

### LegacyFormulaParameters

Legacy formula node.

*   `expressionType` (_string_) _Available in: v51.0_  
    Allowed values: `FORMULA`.
*   `fields` (_array of LegacyFormulaField_) Fields

### SqlFormulaParameters

SQL formula node.

*   `expressionType` (_string_) _Available in: v51.0_  
    Allowed values: `Sql`.
*   `fields` (_array of SqlFormulaField_) Fields

### RecipeJoinType

Recipe Join Type

Type: `string`.

Allowed values: `Cross`, `Inner`, `LeftOuter`, `Lookup`, `MultiValueLookup`, `Outer`, `RightOuter`.

### LoadDataset

Representation of Load Nodes Dataset

Discriminator: `type` selects the concrete type. Mapping: `analyticsDataset` → `LoadAnalyticsDataset`, `connectedDataset` → `LoadConnectedDataset`, `DataLakeObject` → `LoadDataLakeObject`, `DataModelObject` → `LoadDataModelObject`.

One of: `LoadAnalyticsDataset`, `LoadConnectedDataset`, `LoadDataLakeObject`, `LoadDataModelObject`.

*   `connectionName` (_string_) Connection Name
*   `filter` (_FilterParameters_)
*   `label` (_string_)
    
    Dataset Label
    
    _Available in: v51.0_
    
*   `mode` (_ConnectionModeEnum_)
*   `name` (_string_) Dataset Name
*   `sourceObjectName` (_string_) Source Object Name
*   `type` (_object_)
    
    RecipeDatasetType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDatasetType`.
    

### InputRunModeEnum

Recipe Input Run Mode

Type: `string`.

Allowed values: `Full`, `Incremental`, `Streaming`.

### SampleParameters

The sample parameters for loading data.

*   `filters` (_FilterParameters_)
    
    The sample filters.
    
    _Available in: v55.0_
    
*   `sortBy` (_array of string_)
    
    A list of fields to sort sample.
    
    _Available in: v55.0_
    
*   `sortDirection` (_object_)
    
    RecipeSortOrderEnum
    
    _Available in: v55.0_
    
    Includes all fields of `RecipeSortOrderEnum`.
    
*   `type` (_SampleType_)
*   `uniqueSampleFieldName` (_string_)
    
    The field name for a unique sample.
    
    _Available in: v55.0_
    

### LoadAnalyticsDataset

Representation of Load Node Analytics Dataset

*   `connectionName` (_string_) Connection Name
*   `filter` (_FilterParameters_)
*   `label` (_string_)
    
    Dataset Label
    
    _Available in: v51.0_
    
*   `mode` (_ConnectionModeEnum_)
*   `name` (_string_) Dataset Name
*   `sourceObjectName` (_string_) Source Object Name
*   `type` (_string_) _Available in: v51.0_  
    Allowed values: `analyticsDataset`.

### OperationEnum

Operation type for optimized update node

Type: `string`.

Allowed values: `Append`, `Delete`, `Upsert`.

### OutputD360FieldsMapping

D360 output node field mapping

*   `sourceField` (_string_)
    
    Source field name
    
    _Available in: v56.0_
    
*   `targetField` (_string_)
    
    Target field name
    
    _Available in: v56.0_
    

### StreamingParameters

The streaming parameters for data output.

*   `outputMode` (_object_)
    
    OutputModeEnum
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Includes all fields of `OutputModeEnum`.
    
*   `triggerIntervalSec` (_integer_)
    
    The trigger interval in seconds.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `triggerType` (_object_)
    
    TriggerTypeEnum
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Includes all fields of `TriggerTypeEnum`.
    

### RecipeD360OutputTypeEnum

D360 Output types

Type: `string`.

Allowed values: `DataLakeObject`.

### OutputExternalFieldMapping

Output external field mapping

*   `sourceField` (_string_)
    
    Source field name
    
    _Available in: v51.0_
    
*   `targetField` (_string_)
    
    Target field name
    
    _Available in: v51.0_
    

### RecipeOutputExternalOperation

Recipe OutputExternal operation type

Type: `string`.

Allowed values: `Empty`, `Insert`, `Update`, `Upsert`.

### PredictValuesField

Predict values field.

*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
*   `predictionSetup` (_PredictValuesSetup_) _Available in: v51.0_

### SaveDataset

Representation of Save Nodes Dataset

*   `folderName` (_string_)
    
    Dataset App
    
    _Available in: v51.0_
    
*   `isStaged` (_boolean_)
    
    Staged data flag
    
    _Available in: v53.0_
    
*   `label` (_string_)
    
    Dataset Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Dataset Name
    
    _Available in: v51.0_
    
*   `rowLevelSecurityFilter` (_string_)
    
    Dataset Predicate
    
    _Available in: v51.0_
    
*   `rowLevelSharingSource` (_string_)
    
    Dataset sharing SObject
    
    _Available in: v51.0_
    
*   `type` (_string_)
    
    Dataset Type
    
    _Available in: v51.0_
    

### MeasureToCurrency

Representation of Measure To Currency

*   `conversionRateDateField` (_string_)
    
    Conversion Rate Date Field
    
    _Available in: v56.0_
    
*   `measureField` (_string_)
    
    Measure Field
    
    _Available in: v56.0_
    

### DiscoveryContributor

Discovery contributor.

*   `field` (_RecipeNameLabel_) _Available in: v51.0_
*   `impact` (_RecipeNameLabel_) _Available in: v51.0_

### DiscoverySource

Discovery Source

*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
*   `type` (_string_)
    
    Type
    
    _Available in: v51.0_
    

### TimeSeriesV2ForecastAlgorithmEnum

Recipe Time Series V2 Forecast Algorithm

Type: `string`.

Allowed values: `HoltWinters`.

### TimeSeriesV2AlgorithmParameters

The algorithm parameters for a time series version 2 node in a recipe.

*   `model` (_object_)
    
    RecipeTimeSeriesModel
    
    _Available in: v54.0_
    
    Includes all fields of `RecipeTimeSeriesModel`.
    
*   `seasonality` (_integer_)
    
    The seasonality value.
    
    _Available in: v54.0_
    

### RecipeTimeSeriesConfidenceIntervalType

Moana Flow Recipe Time series confidence intervals

Type: `string`.

Allowed values: `Eighty`, `NinetyFive`, `None`.

### RecipeGroupDatesByV2

Moana Flow Recipe Group Dates By

Type: `string`.

Allowed values: `FiscalYear`, `FiscalYearMonth`, `FiscalYearQuarter`, `FiscalYearWeek`, `Year`, `YearMonth`, `YearMonthDay`, `YearQuarter`, `YearWeek`.

### TimeSeriesV2ForecastInfo

Forecast Field information

*   `aggregate` (_Aggregate_) _Available in: v54.0_
*   `confidenceIntervalFields` (_TimeSeriesOutputConfidenceIntervalHighLow_) _Available in: v54.0_
*   `forecastField` (_RecipeNameLabel_) _Available in: v54.0_

### TimeSeriesV2ForecastLengthTypeEnum

Recipe Time Series V2 Forecast Length Type

Type: `string`.

Allowed values: `Rolling`.

### TimeSeriesV2PartialDataHandlingEnum

Recipe Time Series V2 Partial Data Handling

Type: `string`.

Allowed values: `IgnoreLast`, `None`.

### OutputDataCloudFieldsMapping

Write to Data Cloud output node field mapping

*   `dataType` (_object_)
    
    RecipeDataType
    
    _Available in: v60.0_
    
    Includes all fields of `RecipeDataType`.
    
*   `sourceField` (_string_)
    
    Source field name
    
    _Available in: v56.0_
    
*   `targetField` (_string_)
    
    Target field name
    
    _Available in: v56.0_
    

### RecipeDataCloudOutputTypeEnum

Write to Data Cloud output types

Type: `string`.

Allowed values: `DataLakeObject`, `DataModelObject`.

### DataObjectCategory

Data Object Category output Representation

*   `categoryName` (_string_)
    
    Category Name
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v60.0_
    
    _Filter group: Small_
    

### ConnectWaveExpressionTypeEnum

Valid expression field types

Type: `string`.

Allowed values: `Date`, `DateOnly`, `DateTime`, `Numeric`, `Text`.

### SchemaFieldTypeProperties

Representation of Schema Node Field type

*   `format` (_string_)
    
    Field format
    
    _Available in: v51.0_
    
*   `length` (_integer_)
    
    Field length
    
    _Available in: v51.0_
    
*   `precision` (_integer_)
    
    Field precision
    
    _Available in: v51.0_
    
*   `scale` (_integer_)
    
    Field scale
    
    _Available in: v51.0_
    
*   `symbols` (_SchemaFieldFormatSymbols_) _Available in: v51.0_
*   `type` (_object_)
    
    RecipeDataType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### RecipeAggregateType

Recipe Aggregation Type

Type: `string`.

Allowed values: `Avg`, `Count`, `Maximum`, `Median`, `Minimum`, `StdDev`, `StdDevP`, `Sum`, `Unique`, `Var`, `VarP`.

### BucketSetup

Bucket setup

*   `algorithm` (_AbstractBucketAlgorithm_) _Available in: v52.0_
*   `buckets` (_array of Bucket_)
    
    Buckets
    
    _Available in: v51.0_
    
*   `defaultBucketValue` (_string_)
    
    Default Bucket Value
    
    _Available in: v51.0_
    
*   `isPassthroughEnabled` (_boolean_) Is Passthrough Enabled
*   `nullBucketValue` (_string_)
    
    Null Bucket Value
    
    _Available in: v51.0_
    
*   `sourceField` (_BucketSourceField_) _Available in: v51.0_

### RecipeDataType

Moana Flow column data types

Type: `string`.

Allowed values: `DateOnly`, `DateTime`, `Multivalue`, `Number`, `Text`.

### RecipeBucketAlgorithmType

Recipe Bucket Algorithm Type

Type: `string`.

Allowed values: `TypographicClustering`.

### BucketTerm

Bucket term

*   `operands` (_array of any_)
    
    The operands (arguments) to apply
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `operator` (_string_)
    
    Operator
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `opType` (_object_)
    
    RecipeDataType
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecipeDataType`.
    

### SqlFormulaNumericField

SQL Numeric Formula Field

*   `defaultValue` (_string_)
    
    Default Value
    
    _Available in: v51.0_
    
*   `format` (_string_) Precision
*   `formulaExpression` (_string_)
    
    Formula Expression
    
    _Available in: v51.0_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
*   `precision` (_integer_) Precision
*   `scale` (_integer_) Scale
*   `type` (_string_) _Available in: v51.0_  
    Allowed values: `NUMBER`.

### SqlFormulaTextField

SQL Text Formula Field

*   `defaultValue` (_string_)
    
    Default Value
    
    _Available in: v51.0_
    
*   `format` (_string_) Precision
*   `formulaExpression` (_string_)
    
    Formula Expression
    
    _Available in: v51.0_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
*   `precision` (_integer_) Precision
*   `scale` (_integer_) Scale
*   `type` (_string_) _Available in: v51.0_  
    Allowed values: `Text`.

### RecipeSortOrderEnum

Recipe Sort Order Enum

Type: `string`.

Allowed values: `Ascending`, `Descending`.

### ExtractField

Extract Grain Field.

*   `grainType` (_object_)
    
    RecipeDateGrain
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDateGrain`.
    
*   `label` (_string_)
    
    Extract field label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Extract field name
    
    _Available in: v51.0_
    

### ConnectionModeEnum

Connection modes for accessing connected datasets.

Type: `string`.

Allowed values: `AUTO`, `DIRECT`, `SYNCED`.

### RecipeDatasetType

Recipe dataset type

Type: `string`.

Allowed values: `Analytics`, `Connected`, `DataLakeObject`, `DataModelObject`.

### LoadConnectedDataset

Representation of Load Node Connected Dataset

*   `connectionName` (_string_) Connection Name
*   `filter` (_FilterParameters_)
*   `label` (_string_)
    
    Dataset Label
    
    _Available in: v51.0_
    
*   `mode` (_ConnectionModeEnum_)
*   `name` (_string_) Dataset Name
*   `sourceObjectName` (_string_) Source Object Name
*   `type` (_string_) _Available in: v51.0_  
    Allowed values: `connectedDataset`.

### LoadDataLakeObject

Representation of Load Node Data Lake Objects

Includes all fields of `LoadDataset`.

*   `name` (_string_) Data Lake Object name
*   `type` (_string_)  
    Allowed values: `DataLakeObject`.

### LoadDataModelObject

Representation of Load Node Data Model Objects

Includes all fields of `LoadDataset`.

*   `name` (_string_) Data Model Object name
*   `type` (_string_)  
    Allowed values: `DataModelObject`.

### SampleType

Recipe Sampling Types

Type: `string`.

Allowed values: `Custom`, `Random`, `TopN`, `Unique`.

### OutputModeEnum

Recipe Output Mode

Type: `string`.

Allowed values: `Append`, `Complete`, `Update`.

### TriggerTypeEnum

Recipe Trigger Type

Type: `string`.

Allowed values: `Fixed`.

### PredictValuesSetup

Predict value setup .

*   `modelInputFields` (_array of PredictValuesInputField_)
    
    Model input fields
    
    _Available in: v51.0_
    
*   `sourceField` (_PredictValuesInputField_) _Available in: v51.0_

### RecipeTimeSeriesModel

Moana Flow Recipe Time series models

Type: `string`.

Allowed values: `Additive`, `Auto`, `Multiplicative`.

### TimeSeriesOutputConfidenceIntervalHighLow

Confidence Interval name and Labels

*   `high` (_RecipeNameLabel_) _Available in: v52.0_
*   `low` (_RecipeNameLabel_) _Available in: v52.0_

### SchemaFieldFormatSymbols

Representation of Schema Node Fieldformat symbols

*   `currencySymbol` (_string_)
    
    Field currency symbol
    
    _Available in: v51.0_
    
*   `decimalSymbol` (_string_)
    
    Field decimal symbol
    
    _Available in: v51.0_
    
*   `groupingSymbol` (_string_)
    
    Field grouping symbol
    
    _Available in: v51.0_
    

### Bucket

Abstract bucket

*   `rangeEnd` (_BucketDateArgument_)
*   `rangeStart` (_BucketDateArgument_)
*   `sourceValues` (_array of string_) Source Values
*   `value` (_string_)
    
    Value
    
    _Available in: v49.0_
    
    _Filter group: Small_
    

### BucketSourceField

Measure bucket field Rep

*   `name` (_string_)
    
    Name
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `type` (_object_)
    
    RecipeDataType
    
    _Available in: v49.0_
    
    Includes all fields of `RecipeDataType`.
    

### RecipeDateGrain

Moana Flow Date Grain Type

Type: `string`.

Allowed values: `Day`, `DayEpoch`, `FiscalMonth`, `FiscalQuarter`, `FiscalWeek`, `FiscalYear`, `Hour`, `Minute`, `Month`, `Quarter`, `Second`, `SecondEpoch`, `Week`, `Year`.

### PredictValuesInputField

Predict value input field.

*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    

### BucketDateArgument

Date bucket argument Rep

*   `argument` (_number (int64)_) Date Grain Argument for Range
*   `type` (_RecipeBucketGrain_)

### RecipeBucketGrain

Moana Flow Bucket Date Grain Type

Type: `string`.

Allowed values: `AbsoluteDate`, `Days`, `FiscalQuarters`, `FiscalYears`, `Months`, `Quarters`, `Weeks`, `Years`.