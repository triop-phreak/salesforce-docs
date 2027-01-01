---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4ccd8305cf6dd404eede3ce146ffacd9b6d721f39cc9b833007a29ca36b9343
title: Data Prep Recipe REST API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/data-prep-recipe/references/generated-api-specs/data-prep-recipe.md
canonical_url: https://developer.salesforce.com/docs/platform/data-prep-recipe/references/data-prep-recipe
source_site: developer.salesforce.com
content_type: documentation
content_hash: f74fd0fbaba553fe864f56d1ac93a04006b2bce79d6d9effaebd3296b41b5a70
products:
  - CRM Analytics
---
Data Prep Recipe REST API Reference

# Data Prep Recipe REST API Reference

Use the Data Prep Recipe API to programmatically access and manage Data Prep recipes and recipe configurations. Get recipe files, manage notifications, and configure recipe settings.

For detailed usage examples, see [Manage, Schedule, and Run Recipes with REST APIs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_build_manage_recipes.htm).

**Version:** 68.0

## Servers

*   `https://{MyDomainName}.my.salesforce.com/services/data/v68.0` API server for your Salesforce org.
    *   ``MyDomainName (default None) Your org's My Domain name, which is used as a subdomain for the URLs that Salesforce uses to serve your org. For example, if your Lightning URL is `https://yourcompanyname.lightning.force.com`, then your My Domain name is `yourcompanyname`. Find your My Domain name and login URL on the My Domain page in Setup, or use the `getMyDomainName()` method in the Apex Domain class.``

## Tags

### Recipes List Resources

Returns a collection of Data Prep recipes.

_Available in: v38.0_

**Note**: Recipes require the recipe editor UI for creation and aren’t supported using POST via this API endpoint.

#### Available in Postman

To view and test a working example of this resource, see [getRecipeCollection](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-a6ecbe75-38d5-455b-9b28-505ad8d28819?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the [CRM Analytics Rest API Quickstart](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/crma_rest_api_quick_start.htm).

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getRecipes()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-recipes.html)

### Recipe Resources

Returns, updates, or deletes a Data Prep recipe.

With API version 49.0 and higher, the `format` request parameter is required for recipes created in the Data Prep format. For recipes created in the Data Prep Classic format, the `format` request parameter isn’t needed. If you want to up-convert the Data Prep Classic recipe format to the Data Prep recipe format, use the `format` request parameter set to `R3`.

_Available in: v38.0_

#### Available in Postman

To view and test a working example of this resource, see [getRecipe](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-51418077-f2ba-4cfc-ba89-67003b67327e?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the [CRM Analytics Rest API Quickstart](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/crma_rest_api_quick_start.htm).

#### Available Components

*   LWC — [`lightning/analyticsWaveApi deleteRecipe()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-delete-recipe.html)
*   LWC — [`lightning/analyticsWaveApi getRecipe()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-recipe.html)
*   LWC — [`lightning/analyticsWaveApi updateRecipe()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-recipe.html)

#### Run a Recipe

To run a Data Prep recipe, use the [Dataflow Jobs Resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflowjobs.htm) API. For examples of how to start and stop recipes, see [Start and Stop a Dataflow Job or Recipe](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_run_schedule_sync_data.htm#start_stop_dataflows).

#### Schedule a Recipe

To schedule a recipe, use the [Schedule Resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_schedule.htm) API. For examples of how to schedule recipes, see [Schedule Dataflows, Recipes, and Data Syncs](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_run_schedule_sync_data.htm#schedule_data_assets).

### Recipe File Resources

Returns a Data Prep recipe's file content as JSON.

_Available in: v38.0_

### Recipe Notification Resources

Returns a Data Prep recipe job notification, creates, or updates a Data Prep recipe job notification.

_Available in: v49.0_

#### Available in Postman

To view and test a working example of this resource, see [getRecipeNotification](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/request/12721794-ea72c293-5c81-4712-a523-aa68ace4d1f8?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, [CRM Analytics Rest API Quickstart](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/crma_rest_api_quick_start.htm).

#### Available Components

*   LWC — [`lightning/analyticsWaveApi getRecipeNotification()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-recipe-notification.html)

### Recipe Configurations List Resources

Returns or updates a collection of Data Prep recipe configurations and creates a recipe configuration.

_Available in: v54.0_

### Recipe Configuration Resources

Returns, updates, or deletes a Data Prep recipe configuration.

_Available in: v54.0_

## Operations

### GET getRecipeConfigurationCollection

`GET /wave/recipe-configurations`

Operation ID: `getRecipeConfigurationCollection`. Tags: Recipe Configurations List Resources.

A listing of Recipe configurations.

Returns a collection of Data Prep recipe configurations.

_Available in: v54.0_

#### Responses

*   **200** _Recipe Configuration Collection_ A collection of data prep recipe configurations.
    
    Media type: `application/json`. Schema: `RecipeConfigurationCollection`.
    

### POST postRecipeConfigurationCollection

`POST /wave/recipe-configurations`

Operation ID: `postRecipeConfigurationCollection`. Tags: Recipe Configurations List Resources.

A listing of Recipe configurations.

Creates a Data Prep recipe configuration.

_Available in: v54.0_

#### Request body

Recipe Configuration Input

Media type: `application/json`. Schema: `RecipeConfigurationInput`.

#### Responses

*   **200** _Recipe Configuration_ The data prep recipe configuration data.
    
    Media type: `application/json`. Schema: `RecipeConfiguration`.
    

### PATCH patchRecipeConfigurationCollection

`PATCH /wave/recipe-configurations`

Operation ID: `patchRecipeConfigurationCollection`. Tags: Recipe Configurations List Resources.

A listing of Recipe configurations.

Updates a collection of Data Prep recipe configurations.

_Available in: v54.0_

#### Request body

Recipe Configuration Collection Input

Media type: `application/json`. Schema: `RecipeConfigurationCollectionInput`.

#### Responses

*   **200** _Recipe Configuration Collection_ A collection of data prep recipe configurations.
    
    Media type: `application/json`. Schema: `RecipeConfigurationCollection`.
    

### GET getRecipeConfiguration

`GET /wave/recipe-configurations/{id}`

Operation ID: `getRecipeConfiguration`. Tags: Recipe Configuration Resources.

Recipe configuration data.

Returns a Data Prep recipe configuration.

_Available in: v54.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(7y8)\\w\*.

#### Responses

*   **200** _Recipe Configuration_ The data prep recipe configuration data.
    
    Media type: `application/json`. Schema: `RecipeConfiguration`.
    

### DELETE deleteRecipeConfiguration

`DELETE /wave/recipe-configurations/{id}`

Operation ID: `deleteRecipeConfiguration`. Tags: Recipe Configuration Resources.

Recipe configuration data.

Deletes the specified Data Prep recipe configuration.

_Available in: v54.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(7y8)\\w\*.

#### Responses

*   **200** Success

### PATCH patchRecipeConfiguration

`PATCH /wave/recipe-configurations/{id}`

Operation ID: `patchRecipeConfiguration`. Tags: Recipe Configuration Resources.

Recipe configuration data.

Updates the specified Data Prep recipe configuration.

_Available in: v54.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(7y8)\\w\*.

#### Request body

Recipe Configuration Input

Media type: `application/json`. Schema: `RecipeConfigurationInput`.

#### Responses

*   **200** _Recipe Configuration_ The data prep recipe configuration data.
    
    Media type: `application/json`. Schema: `RecipeConfiguration`.
    

### GET getRecipeCollection

`GET /wave/recipes`

Operation ID: `getRecipeCollection`. Tags: Recipes List Resources.

A listing of Data Prep recipes.

Returns a collection of Data Prep recipes.

_Available in: v38.0_

**Note:** Create recipes in the recipe editor UI. POST requests to this endpoint aren’t supported.

The following GET request uses the `q` parameter to search for recipes:

```http
GET /wave/recipes?q=MyRecipe
```

#### Parameters

*   `folderId` (query, string (Id))
    
    Returns a collection filtered by recipes belonging to the specified folder ID.
    
    _Available in: v61.0_
    
*   `format` (query, ConnectRecipeFormatTypeEnum)
    
    Returns a collection filtered by the format of the current recipe definition. Valid values are:
    
    *   `R2` (Data Prep Classic)
    *   `R3` (Data Prep)
    
    _Available in: v48.0_
    
*   `lastModifiedAfter` (query, string)
    
    Returns a collection filtered by recipes with a last modified date after the given value.
    
    _Available in: v55.0_
    
*   `lastModifiedBefore` (query, string)
    
    Returns a collection filtered by recipes with a last modified date before the given value.
    
    _Available in: v55.0_
    
*   `licenseType` (query, ConnectAnalyticsLicenseTypeEnum)
    
    Filters the collection by the Analytics license type. Valid values are
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `MulesoftDataPath` (Mulesoft Data Works)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v52.0_
    
*   `nextScheduledAfter` (query, string)
    
    Returns a collection filtered by recipes with a scheduled run after the given value.
    
    _Available in: v55.0_
    
*   `nextScheduledBefore` (query, string)
    
    Returns a collection filtered by recipes with a scheduled run before the given value.
    
    _Available in: v55.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of the objects to be returned.
    
    _Available in: v38.0_
    
*   `pageSize` (query, integer (int32))
    
    Number of items to be returned in a single page. Minimum is 1, maximum is 200, and the default is 25.
    
    _Available in: v38.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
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
    *   `RefreshDate` (for assets like datasets)
    *   `RunDate` (for assets like reports)
    *   `Status`
    *   `Title`
    *   `Type`
    
    _Available in: v38.0_
    
*   `status` (query, array of ConnectRecipeStatusEnum)
    
    Returns a collection filtered by the statuses of the recipe. Valid values are:
    
    *   `Cancelled`
    *   `Failure`
    *   `New` (Never run or has no recent run)
    *   `Queued`
    *   `Running`
    *   `Success`
    *   `Warning`
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Recipe Collection_ A collection of data prep recipes.
    
    Media type: `application/json`. Schema: `RecipeCollection`.
    

### GET getRecipe

`GET /wave/recipes/{id}`

Operation ID: `getRecipe`. Tags: Recipe Resources.

A Data Prep recipe.

Returns a Data Prep recipe.

_Available in: v38.0_

**Note:** In API version 49.0 and later, `format` is required for recipes created in the Data Prep format. It isn’t required for recipes created in the Data Prep Classic format. To retrieve a Classic recipe in the Data Prep format, set `format` to `R3`.

The following GET request returns a recipe in the Data Prep format:

```http
GET /wave/recipes/{id}?format=R3
```

To run a recipe, use [Start a Dataflow Job](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dataflow-Job-Resources/operation/postDataflowJobCollection). To schedule a recipe, use [Create a Schedule](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Schedule-Resource/operation/putSchedule). For examples, see [Run, Schedule, and Sync CRM Analytics Data](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data).

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.
*   `format` (query, ConnectRecipeFormatTypeEnum)
    
    Specifies the format of the returned recipe. Valid values are:
    
    *   `R2` (Data Prep Classic)
    *   `R3` (Data Prep)
    
    Required for Data Prep recipes, Optional for Data Prep Classic recipes.
    
    _Available in: v49.0_
    
*   `historyId` (query, string (Id))
    
    Use the history ID to request a specific recipe version.
    
    _Available in: v51.0_
    

#### Responses

*   **200** _Recipe_ A data prep recipe.
    
    Media type: `application/json`. Schema: `Recipe`.
    

### PUT putRecipe

`PUT /wave/recipes/{id}`

Operation ID: `putRecipe`. Tags: Recipe Resources.

A Data Prep recipe.

Reverts a Data Prep recipe to a previous historical version. Specify that version’s `historyId` in the request body.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.

#### Request body

Use the PUT API request to revert to a previous historical version.

Media type: `application/json`. Schema: `AssetRevertHistoryInput`.

_Example: example\_1_ Payload 1

Reverts the recipe to the historical version identified by `historyId`. The optional `historyLabel` labels the reverted version.

```
{
  "historyId": "0RmRM000000xxxxxxx",
  "historyLabel": "Rollback to known-good version"
}
```

#### Responses

*   **200** _Recipe_ A data prep recipe.
    
    Media type: `application/json`. Schema: `Recipe`.
    

### DELETE deleteRecipe

`DELETE /wave/recipes/{id}`

Operation ID: `deleteRecipe`. Tags: Recipe Resources.

A Data Prep recipe.

Deletes a Data Prep recipe.

_Available in: v38.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.

#### Responses

*   **200** Success

### PATCH patchRecipe

`PATCH /wave/recipes/{id}`

Operation ID: `patchRecipe`. Tags: Recipe Resources.

A Data Prep recipe.

Updates a Data Prep recipe.

_Available in: v38.0_

To change the recipe’s license type, set `recipeObject.licenseAttributes.type` in the request body.

**Note:** If a Data Prep Classic recipe is retrieved in the Data Prep format, a PATCH request using that representation permanently converts the recipe to the Data Prep format.

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.
*   `enableEditorValidation` (query, boolean)
    
    Indicates whether editor validation for the recipe is enabled (`true`) or not (`false`).
    
    _Available in: v53.0_
    
*   `validationContext` (query, string)
    
    The recipe validation context.
    
    _Available in: v53.0_
    
      
    Allowed values: `Default`, `Editor`.

#### Request body

Media type: `multipart/form-data`. Schema: `object`.

*   `recipeFile` (_string (binary)_)
    
    The recipe file.
    
    _Available in: v38.0_
    
*   `recipeObject` (_RecipeInput_)
    
    The recipe definition.
    
    _Available in: v38.0_
    
*   `enableEditorValidation` (_boolean_)
    
    Indicates whether editor validation for the recipe is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
*   `validationContext` (_string_)
    
    The recipe validation context. Valid values are:
    
    *   `Default`
    *   `Editor`
    
    _Available in: v53.0_
    

_Example: example\_1_ Payload 1

The following JSON shows how to update a recipe, specifically the license type for the recipe.

```
{
  "recipeObject": {
    "licenseAttributes": {
      "type": "Sonic"
    }
  }
}
```

#### Responses

*   **200** _Recipe_ A data prep recipe.
    
    Media type: `application/json`. Schema: `Recipe`.
    

### GET getRecipeFile

`GET /wave/recipes/{id}/file`

Operation ID: `getRecipeFile`. Tags: Recipe File Resources.

The recipe's file content.

Returns a Data Prep recipe’s JSON file contents as a binary stream.

_Available in: v38.0_

This endpoint is internal to the recipe UI and is available only for debugging and reference. Modifying this content isn’t supported. The JSON representation differs between recipe 2.0 and recipe 3.0.

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.

#### Responses

*   **200** _Streamed Representation_ A binary stream of the JSON contents of the specified file. This representation is different for recipe 2.0 and recipe 3.0.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    `Streamed Representation`. Returns a binary stream of the JSON contents of the specified file. This representation is different for recipe 2.0 and recipe 3.0.
    
    Type: `string (binary)`.
    

### GET getRecipeNotification

`GET /wave/recipes/{id}/notification`

Operation ID: `getRecipeNotification`. Tags: Recipe Notification Resources.

Create, update, and retrieve notification to be sent to the current user when a recipe job completes.

Returns a Data Prep recipe job notification.

_Available in: v49.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.

#### Responses

*   **200** _Recipe Notification_ A notification for a data prep recipe.
    
    Media type: `application/json`. Schema: `RecipeNotification`.
    

### PUT putRecipeNotification

`PUT /wave/recipes/{id}/notification`

Operation ID: `putRecipeNotification`. Tags: Recipe Notification Resources.

Create, update, and retrieve notification to be sent to the current user when a recipe job completes.

Creates or updates a Data Prep recipe job notification.

_Available in: v49.0_

#### Parameters

*   `id` (path, string (Id), required) The ID of the recipe.  
    Pattern: ^(05v)\\w\*.

#### Request body

Recipe Notification Input

Media type: `application/json`. Schema: `RecipeNotificationInput`.

_Example: example\_1_ Payload 1

The following JSON shows how to update an existing recipe notification.

```
{
  "longRunningAlertInMins": 60,
  "notificationLevel": "Warnings"
}
```

#### Responses

*   **200** _Recipe Notification_ A notification for a data prep recipe.
    
    Media type: `application/json`. Schema: `RecipeNotification`.
    

## Schemas

### RecipeConfigurationCollection

A collection of data prep recipe configurations.

*   `configurations` (_array of RecipeConfiguration_)
    
    A list of recipe configurations.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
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
    

### RecipeConfigurationInput

Input representation of a recipe configuration.

Discriminator: `configurationType` selects the concrete type. Mapping: `Fiscal` → `RecipeConfigurationFiscalOffsetInput`.

One of: `RecipeConfigurationFiscalOffsetInput`.

*   `configurationType` (_RecipeConfigurationTypeEnum_)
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
    

### RecipeConfiguration

The data prep recipe configuration data.

Discriminator: `configurationType` selects the concrete type. Mapping: `Fiscal` → `RecipeConfigurationFiscalOffset`.

One of: `RecipeConfigurationFiscalOffset`.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `configurationType` (_string_)
    
    RecipeConfigurationTypeEnum
    
    The recipe configuration type. Valid values are:
    
    *   `Fiscal` (Recipe Configuration Fiscal)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fiscal`.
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
    

### RecipeConfigurationCollectionInput

A collection of data prep recipe configurations.

*   `configurations` (_array of RecipeConfigurationInput_) List of recipe configurations.
*   `recipeConfigurations` (_array of RecipeConfigurationInput_, required)
    
    The list of recipe configurations to update.
    
    _Available in: v54.0_
    

### ConnectRecipeFormatTypeEnum

Specifies the format of the recipe. Valid values are:

*   `R2` (Data Prep Classic)
*   `R3` (Data Prep)

_Available in: v48.0_

Type: `string`.

Allowed values: `R2`, `R3`.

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

### ConnectWaveSortOrderTypeEnum

Type of sort order to be applied to a collection resource representation

Type: `string`.

Allowed values: `App`, `CreatedBy`, `CreatedById`, `CreatedDate`, `FolderName`, `LastArchivedBy`, `LastArchivedDate`, `LastModified`, `LastModifiedBy`, `LastModifiedById`, `LastModifiedDate`, `Location`, `Mru`, `Name`, `Outcome`, `Owner`, `RefreshDate`, `RunDate`, `Status`, `Title`, `Type`.

### ConnectRecipeStatusEnum

Recipe status enumerated values.

Type: `string`.

Allowed values: `Cancelled`, `Failure`, `New`, `Queued`, `Running`, `Success`, `Warning`.

### RecipeCollection

A collection of data prep recipes.

*   `nextPageUrl` (_string (url)_, nullable)
    
    The URL to retrieve the next page of contents in the collection.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `recipes` (_array of Recipe_)
    
    A list of recipes.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of the elements in the collection, including all pages.
    
    _Available in: v52.0_
    
    _Filter group: Medium_
    
*   `url` (_string (url)_)
    
    The URL to retrieve the collection.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### Recipe

A data prep recipe.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `conversionDetails` (_array of RecipeConversionDetail_)
    
    The list of upconversion details when converting the recipe to `R3` .
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `createdBy` (_WaveUser_)
    
    The user who created the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The time at which the asset was created, in ISO8601 date format.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dataflowLastUpdate` (_string (date)_)
    
    The date of the last recipe dataflow update.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `dataset` (_AssetReference_)
    
    The target dataset.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    Short description of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `fileUrl` (_string (url)_)
    
    The URL to get the recipe's JSON file content (see /wave/recipes/<recipeId>/file for more information).
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `format` (_string_)
    
    ConnectRecipeFormatTypeEnum
    
    Specifies the format of the returned recipe. Valid values are:
    
    *   `R2` (Data Prep Classic)
    *   `R3` (Data Prep)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `R2`, `R3`.
*   `historiesUrl` (_string (url)_)
    
    The URL for the version histories associated with the recipe.
    
    _Available in: v51.0_
    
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
    
*   `licenseAttributes` (_LicenseAttributes_)
*   `licenseType` (_object_)
    
    ConnectAnalyticsLicenseTypeEnum
    
    The Analytics license type. Valid values are
    
    *   `Cdp` (Data 360)
    *   `DataPipelineQuery` (Data Pipeline Query)
    *   `EinsteinAnalytics` (CRM Analytics)
    *   `IntelligentApps` (Intelligent Apps)
    *   `MulesoftDataPath` (Mulesoft Data Works)
    *   `Sonic` (Salesforce Data Pipeline)
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cdp`, `DataPipelineQuery`, `EinsteinAnalytics`, `IntelligentApps`, `MulesoftDataPath`, `Sonic`.
    
    Includes all fields of `ConnectAnalyticsLicenseTypeEnum`.
    
    Allowed values: `Cdp`, `DataPipelineQuery`, `EinsteinAnalytics`, `IntelligentApps`, `MulesoftDataPath`, `Sonic`.
    
*   `name` (_string_)
    
    The asset developer name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name. The default is the current organization's namespace, which is "empty namespace" for all organizations, except those developer edition orgs that have set a namespace.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `nextScheduledDate` (_string (date)_)
    
    The next scheduled run of this recipe.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `publishingTarget` (_string_)
    
    ConnectRecipePublishingTargetEnum
    
    The target format or system to publish the recipe to. Valid values are:
    
    *   `Dataset` (Publish to Dataset)
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
      
    Allowed values: `DataPool`, `Dataset`, `IoT`.
*   `recipeDefinition` (_RecipeDefinition_)
    
    The recipe definition for the Data Prep recipe only. This property isn’t supported for Data Prep Classic recipes.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `rowLevelSecurityPredicate` (_string_)
    
    The security predicate of the target dataset.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `schedule` (_string_)
    
    The schedule cron expression for the current dataflow.
    
    _Available in: v38.0_
    
    _Filter group: Small_
    
*   `scheduleAttributes` (_Schedule_)
    
    The schedule for the recipe.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `scheduleType` (_string_)
    
    ConnectRecipeScheduleTypeEnum
    
    The schedule type of the recipe.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `EventDriven`, `TimeDriven`.
*   `sourceDataflow` (_string (Id)_)
    
    The dataflow used to upconvert or revert the current recipe.
    
    _Available in: v51.0_
    
*   `sourceRecipe` (_string (Id)_)
    
    The recipe used to upconvert or revert the current recipe.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    ConnectRecipeStatusEnum
    
    The status of the recipe. Valid values are:
    
    *   `Cancelled`
    *   `Failure`
    *   `New` (Never run or has no recent run)
    *   `Queued`
    *   `Running`
    *   `Success`
    *   `Warning`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `Failure`, `New`, `Queued`, `Running`, `Success`, `Warning`.
*   `targetDataflowId` (_string_)
    
    The target dataflow ID.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `type` (_string_) _Available in: v36.0_  
    Allowed values: `recipe`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `validationDetails` (_array of RecipeValidationDetail_)
    
    The collection of validation details for a Data Prep recipe. This property isn’t supported for Data Prep Classic recipes.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AssetRevertHistoryInput

The Analytics asset history to use for a revert request.

*   `historyId` (_string_, required)
    
    The required source history id for this asset to revert to.
    
    _Available in: v42.0_
    
*   `historyLabel` (_string_)
    
    The history label to tag the revert change with.
    
    _Available in: v42.0_
    

### RecipeInput

A data prep recipe.

*   `conversionDetails` (_array of RecipeConversionDetailInput_)
    
    The list of conversion details when converting the recipe to `R3` that are saved.
    
    _Available in: v51.0_
    
*   `dataflowDefinition` (_string_)
    
    The recipe's definition.
    
    _Available in: v38.0_
    
*   `executionEngine` (_string_)
    
    ConnectRecipeExecutionEngineEnum
    
    The recipe's execution engine.
    
    _Available in: v41.0_
    
      
    Allowed values: `V1`, `V2`.
*   `fileContent` (_string_)
    
    The recipe's JSON file content (see /wave/recipes/<recipeId>/file for more information). This property is internal to the recipe UI and is available for debugging and reference purposes only. This property is valid only for Data Prep Classic recipes.
    
    Required for POST and PATCH
    
    _Available in: v38.0_
    
*   `folder` (_AssetReferenceInput_)
    
    The Analytics app the recipe is published in.
    
    Required when `dataflowDefinition` is present
    
    _Available in: v38.0_
    
*   `format` (_string_, required)
    
    ConnectRecipeFormatTypeEnum
    
    Specifies the format of the recipe. Valid values are:
    
    *   `R2` (Data Prep Classic)
    *   `R3` (Data Prep)
    
    _Available in: v48.0_
    
      
    Allowed values: `R2`, `R3`.
*   `historyLabel` (_string_)
    
    A history label to tag the version of the recipe.
    
    _Available in: v51.0_
    
*   `label` (_string_)
    
    A short label for the recipe.
    
    _Available in: v38.0_
    
*   `licenseAttributes` (_LicenseAttributesInput_)
    
    The recipe license type and other properties.
    
    _Available in: v51.0_
    
*   `name` (_string_) The name of the recipe.
*   `publishingTarget` (_string_)
    
    ConnectRecipePublishingTargetEnum
    
    The target format or system to publish the recipe to. Valid values are:
    
    *   `Dataset` (Publish to Dataset)
    
    _Available in: v42.0_
    
      
    Allowed values: `DataPool`, `Dataset`, `IoT`.
*   `recipeDefinition` (_RecipeDefinitionInput_)
    
    The recipe definition for the Data Prep recipe only. This property isn’t supported for Data Prep Classic recipes.
    
    _Available in: v49.0_
    
*   `rowLevelSecurityPredicate` (_string_)
    
    The security predicate of the target dataset.
    
    _Available in: v38.0_
    
*   `schedule` (_string_)
    
    The recipe's schedule dataflow run.
    
    _Available in: v38.0_
    
*   `sourceDataflow` (_AssetReferenceInput_)
    
    The source dataflow asset used to upconvert to the recipe to `R3` .
    
    _Available in: v51.0_
    

### RecipeNotification

A notification for a data prep recipe.

*   `longRunningAlertInMins` (_integer_)
    
    The number of minutes that a recipe can run before sending an alert.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `notificationLevel` (_string_)
    
    ConnectEmailNotificationLevelEnum
    
    Valid types of email notification levels.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.
*   `recipe` (_AssetReference_)
    
    The recipe this notification belongs to.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### RecipeNotificationInput

A notification for a data prep recipe.

*   `longRunningAlertInMins` (_integer_)
    
    The number of minutes that a recipe can run before sending an alert.
    
    _Available in: v49.0_
    
*   `notificationLevel` (_string_, required)
    
    ConnectEmailNotificationLevelEnum
    
    Valid types of email notification levels.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Always`, `Failures`, `Never`, `Warnings`.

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

### RecipeConfigurationTypeEnum

The recipe configuration fiscal type. Valid values are:

*   `Fiscal` (Recipe Configuration Fiscal Input)

_Available in: v54.0_

Type: `string`.

Allowed values: `Fiscal`.

### RecipeConfigurationFiscalOffsetInput

Recipe fiscal offset configuration input.

*   `configurationType` (_RecipeConfigurationTypeEnum_)
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `firstDayOfWeek` (_integer_) First day of week (calendar and fiscal).
*   `fiscalType` (_string_, required)  
    Allowed values: `Offset`.
*   `id` (_string_) ID.
*   `isDefault` (_boolean_) If true, this is the default fiscal configuration.
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `monthOffset` (_integer_) Month offset.
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `yearBasedOn` (_RecipeConfigurationFiscalOffsetYearBasedOnEnum_)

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
    

### RecipeConfigurationFiscalOffset

The data prep recipe fiscal offset configuration data.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `configurationType` (_string_)
    
    RecipeConfigurationTypeEnum
    
    The recipe configuration type. Valid values are:
    
    *   `Fiscal` (Recipe Configuration Fiscal)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fiscal`.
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
    
*   `firstDayOfWeek` (_integer_)
    
    The first day of week, calendar and fiscal.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `fiscalType` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Offset`.
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isDefault` (_boolean_)
    
    Indicates whether this recipe configuration is the default configuration ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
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
    
*   `monthOffset` (_string_)
    
    The month offset.
    
    _Available in: v54.0_
    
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
    Allowed values: `RecipeFiscalOffsetConfiguration`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `yearBasedOn` (_string_)
    
    RecipeConfigurationFiscalOffsetYearBasedOnEnum
    
    The fiscal offset year based on for the recipe configuration.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `End`, `Start`.

### RecipeConversionDetail

The details for the upconversion of a data prep recipe.

*   `conversionDetailId` (_integer_)
    
    The conversion detail ID.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The conversion detail message.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `nodeName` (_string_)
    
    The name of the node referenced in the conversion detail.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `severity` (_string_)
    
    ConnectRecipeConversionSeverityEnum
    
    The severity of the conversion detail.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `UserInfo`, `Warning`.

### AssetReference

Asset reference representation.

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

### RecipeDefinition

The definition for a data prep recipe. Available for `R3` recipes.

*   `name` (_string_)
    
    The recipe definition name.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `nodes` (_object_)
    
    The map of recipe nodes by name. Valid values are:
    
    *   Aggregate Node
    *   Append Node
    *   Append V2 Node
    *   Bucket Node
    *   Bucket V2 Node
    *   Cluster Node
    *   Compute Relative Node
    *   Detect Sentiment Node
    *   Discovery Node
    *   Export Node
    *   Extension Node
    *   Extract Node
    *   Filter Node
    *   Flatten Node
    *   Format Date Node
    *   Formula Node
    *   Join Node
    *   Load Node
    *   Optimized Append Node
    *   Optimized Update Node
    *   Output D360 Node
    *   Output Data Cloud Node
    *   Output External Node
    *   Predict Values Node
    *   Recommendation Node
    *   Save Node
    *   Schema Node
    *   Split Node
    *   SQL Filter Node
    *   Time Series Node
    *   Time Series V2 Node
    *   Typecast Node
    *   Update Node
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
    Additional properties: `RecipeNode`.
    
*   `runMode` (_string_)
    
    RecipeRunMode
    
    The recipe run mode.
    
    _Available in: v57.0_
    
      
    Allowed values: `Full`, `Incremental`, `Streaming`.
*   `ui` (_object_)
    
    The recipe definition UI metadata.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `version` (_string_)
    
    The recipe definition version.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    

### Schedule

A schedule on which to execute some type of Analytics asset job.

Inherited by DailySchedule, EmptySchedule, EventDrivenSchedule, HourlyScheduleInput, MinutelyScheduleInput, MonthlyRelativeScheduleInput, MonthlySpecificScheduleInput, and WeeklyScheduleInput

Discriminator: `frequency` selects the concrete type. Mapping: `Weekly` → `WeeklySchedule`, `none` → `EmptySchedule`, `MonthlyRelative` → `MonthlyRelativeSchedule`, `Monthly` → `MonthlySpecificSchedule`, `Minutely` → `MinutelySchedule`, `Hourly` → `HourlySchedule`, `EventDriven` → `EventDrivenSchedule`, `Daily` → `DailySchedule`.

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
    

### RecipeValidationDetail

The validation details for a data prep recipe.

*   `message` (_string_)
    
    The message for the validation detail.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `nodeName` (_string_)
    
    The name of the node referenced in the validation detail.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `nodeType` (_string_)
    
    The type of node referenced in the validation detail.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `severity` (_string_)
    
    ConnectRecipeValidationSeverityEnum
    
    The severity of the validation detail. Valid values are:
    
    *   `Error` - The recipe is non-runnable and can’t be saved.
    *   `Fatal` - The validation process is stopped. The recipe is non-runnable and can’t be saved.
    *   `Warning` - The recipe is non-runnable, but can be saved.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Fatal`, `Warning`.
*   `validationAction` (_string_)
    
    The validation action.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `validationCode` (_integer_)
    
    The validation code.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RecipeConversionDetailInput

The details for the upconversion of a data prep recipe.

*   `conversionDetailId` (_integer_, required)
    
    The conversion detail ID.
    
    _Available in: v52.0_
    
*   `message` (_string_, required)
    
    The conversion detail message.
    
    _Available in: v52.0_
    
*   `nodeName` (_string_, required)
    
    The name of the node referenced in the conversion detail.
    
    _Available in: v52.0_
    
*   `severity` (_string_)
    
    ConnectRecipeConversionSeverityEnum
    
    The severity of the conversion detail.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `UserInfo`, `Warning`.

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
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.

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

### RecipeDefinitionInput

The definition for a data prep recipe. Available for `R3` recipes.

*   `name` (_string_, required)
    
    The recipe definition name.
    
    _Available in: v49.0_
    
*   `nodes` (_object_, required)
    
    The map of recipe nodes by name. Valid values are:
    
    *   Aggregate Node
    *   Append Node Input
    *   Append V2 Node Input
    *   Bucket Node Input
    *   Bucket V@ Node Input
    *   Cluster Node Input
    *   Compute Relative Node Input
    *   Detect Sentiment Node Input
    *   Discovery Node Input
    *   Export Node Input
    *   Extension Node Input
    *   Extract Grain Node Input
    *   Filter Node Input
    *   Flatten Node Input
    *   Format Date Node Input
    *   Formula Node Input
    *   Join Node Input
    *   Load Node Input
    *   Optimized Append Node Input
    *   Optimized Update Node Input
    *   Output D360 Node Input
    *   Output Data Cloud Node Input
    *   Output External Node Input
    *   Predict Values Node Input
    *   Recommendation Node Input
    *   Save Node Input
    *   Schema Node Input
    *   Split Node Input
    *   SQL Filter Node Input
    *   Time Series Node Input
    *   Time Series V2 Node Input
    *   Typecast Node Input
    *   Update Node Input
    
    _Available in: v49.0_
    
    Additional properties: `RecipeNodeInput`.
    
*   `runMode` (_string_, required)
    
    RecipeRunMode
    
    The recipe run mode.
    
    _Available in: v57.0_
    
      
    Allowed values: `Full`, `Incremental`, `Streaming`.
*   `ui` (_object_, required)
    
    The recipe definition UI metadata.
    
    _Available in: v49.0_
    
*   `version` (_string_, required)
    
    The recipe definition version.
    
    _Available in: v49.0_
    

### AssetHistorySummary

Representation to summarize the asset history

*   `total` (_integer_) The total count of AssetActionHistorySummary entries by type
*   `type` (_string_) The type of changed asset

### RecipeConfigurationFiscalOffsetYearBasedOnEnum

Different fiscal offset year based on configurations

Type: `string`.

Allowed values: `End`, `Start`.

### RecipeNode

The base node for a recipe.

Discriminator: `action` selects the concrete type. Mapping: `writeDataCloudObject` → `OutputDataCloudNode`, `UpdateDataCloudObject` → `UpdateDataCloudObjectNode`, `Update` → `UpdateNode`, `TypeCast` → `TypeCastNode`, `TimeSeries` → `TimeSeriesV2Node`, `SqlFilter` → `SqlFilterNode`, `Split` → `SplitNode`, `smartDataDiscoveryPredict` → `DiscoveryNode`, `Schema` → `SchemaNode`, `Save` → `SaveNode`, `Recommendation` → `RecommendationNode`, `predictValues` → `PredictValuesNode`, `OutputExternal` → `OutputExternalNode`, `OutputD360` → `OutputD360Node`, `optimizedUpdateOutput` → `OptimizedUpdateNode`, `optimizedAppendOutput` → `OptimizedAppendNode`, `Load` → `LoadNode`, `Join` → `JoinNode`, `Formula` → `FormulaNode`, `formatDate` → `FormatDateNode`, `Flatten` → `FlattenNode`, `Filter` → `FilterNode`, `extractGrains` → `ExtractNode`, `Extension` → `ExtensionNode`, `Export` → `ExportNode`, `DetectSentiment` → `DetectSentimentNode`, `ComputeRelative` → `ComputeRelativeNode`, `clustering` → `ClusterNode`, `BucketV2` → `BucketV2Node`, `Bucket` → `BucketNode`, `Append` → `AppendV2Node`, `Aggregate` → `AggregateNode`.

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
    

### RecipeNodeInput

The base node for a recipe.

Discriminator: `action` selects the concrete type. Mapping: `WriteDataCloudObject` → `OutputDataCloudNodeInput`, `UpdateDataCloudObject` → `UpdateDataCloudObjectNodeInput`, `Update` → `UpdateNodeInput`, `TypeCast` → `TypecastNodeInput`, `TimeSeriesV2` → `TimeSeriesV2NodeInput`, `TimeSeries` → `TimeSeriesNodeInput`, `SqlFilter` → `SqlFilterNodeInput`, `Split` → `SplitNodeInput`, `Schema` → `SchemaNodeInput`, `Save` → `SaveNodeInput`, `Recommendation` → `RecommendationNodeInput`, `PredictMissingValues` → `PredictValuesNodeInput`, `OutputExternal` → `OutputExternalNodeInput`, `OutputD360` → `OutputD360NodeInput`, `OptimizedUpdateOutput` → `OptimizedUpdateNodeInput`, `OptimizedAppendOutput` → `OptimizedAppendNodeInput`, `Load` → `LoadNodeInput`, `Join` → `JoinNodeInput`, `Formula` → `FormulaNodeInput`, `Flatten` → `FlattenNodeInput`, `Filter` → `FilterNodeInput`, `Extract` → `ExtractGrainNodeInput`, `Extension` → `ExtensionNodeInput`, `Export` → `ExportNodeInput`, `DiscoveryPredict` → `DiscoveryNodeInput`, `DetectSentiment` → `DetectSentimentNodeInput`, `DateFormatConversion` → `FormatDateNodeInput`, `ComputeRelative` → `ComputeRelativeNodeInput`, `Clustering` → `ClusterNodeInput`, `Bucket V2` → `BucketV2NodeInput`, `Bucket` → `BucketNodeInput`, `Append_V2` → `AppendV2NodeInput`, `Append` → `AppendNodeInput`, `Aggregate` → `AggregateNodeInput`.

One of: `AggregateNodeInput`, `AppendNodeInput`, `AppendV2NodeInput`, `BucketNodeInput`, `BucketV2NodeInput`, `ClusterNodeInput`, `ComputeRelativeNodeInput`, `FormatDateNodeInput`, `DetectSentimentNodeInput`, `DiscoveryNodeInput`, `ExportNodeInput`, `ExtensionNodeInput`, `ExtractGrainNodeInput`, `FilterNodeInput`, `FlattenNodeInput`, `FormulaNodeInput`, `JoinNodeInput`, `LoadNodeInput`, `OptimizedAppendNodeInput`, `OptimizedUpdateNodeInput`, `OutputD360NodeInput`, `OutputExternalNodeInput`, `PredictValuesNodeInput`, `RecommendationNodeInput`, `SaveNodeInput`, `SchemaNodeInput`, `SplitNodeInput`, `SqlFilterNodeInput`, `TimeSeriesNodeInput`, `TimeSeriesV2NodeInput`, `TypecastNodeInput`, `UpdateNodeInput`, `UpdateDataCloudObjectNodeInput`, `OutputDataCloudNodeInput`.

*   `action` (_string_, required)
    
    RecipeNodeAction
    
    The recipe node action. Valid recipe actions are:
    
    *   `Aggregate`
    *   `Append`
    *   `Append_V2`
    *   `Bucket`
    *   `Bucket V2`
    *   `Clustering`
    *   `ComputeRelative`
    *   `DateFormatConversion`
    *   `DetectSentiment`
    *   `DiscoveryPredict`
    *   `Export`
    *   `Extension`
    *   `Extract`
    *   `Filter`
    *   `Flatten`
    *   `Formula`
    *   `Join`
    *   `Load`
    *   `OptimizedAppendOutput`
    *   `OptimizedUpdateOutput`
    *   `OutputD360`
    *   `OutputExternal`
    *   `PredictMissingValues`
    *   `Recommendation`
    *   `Save`
    *   `Schema`
    *   `Split`
    *   `SqlFilter`
    *   `TimeSeries`
    *   `TimeSeriesV2`
    *   `TypeCast`
    *   `Update`
    *   `UpdateDataCloudObject`
    *   `WriteDataCloudObject`
    
    _Available in: v51.0_
    
      
    Allowed values: `Aggregate`, `Append`, `Append_V2`, `Bucket`, `BucketV2`, `Clustering`, `ComputeRelative`, `DateFormatConversion`, `DetectSentiment`, `DiscoveryPredict`, `Export`, `Extension`, `Extract`, `Filter`, `Flatten`, `Formula`, `Join`, `Load`, `OptimizedAppendOutput`, `OptimizedUpdateOutput`, `OutputD360`, `OutputExternal`, `PredictMissingValues`, `Recommendation`, `Save`, `Schema`, `Split`, `SqlFilter`, `TimeSeries`, `TimeSeriesV2`, `TypeCast`, `Update`, `UpdateDataCloudObject`, `WriteDataCloudObject`.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### RecipeNodeAction

The recipe node action. Valid recipe actions are:

*   `Aggregate`
*   `Append`
*   `Append_V2`
*   `Bucket`
*   `Bucket V2`
*   `Clustering`
*   `ComputeRelative`
*   `DateFormatConversion`
*   `DetectSentiment`
*   `DiscoveryPredict`
*   `Export`
*   `Extension`
*   `Extract`
*   `Filter`
*   `Flatten`
*   `Formula`
*   `Join`
*   `Load`
*   `OptimizedAppendOutput`
*   `OptimizedUpdateOutput`
*   `OutputD360`
*   `OutputExternal`
*   `PredictMissingValues`
*   `Recommendation`
*   `Save`
*   `Schema`
*   `Split`
*   `SqlFilter`
*   `TimeSeries`
*   `TimeSeriesV2`
*   `TypeCast`
*   `Update`
*   `UpdateDataCloudObject`
*   `WriteDataCloudObject`

_Available in: v51.0_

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

### SchemaNodeInput

A schema node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Schema`.
*   `fields` (_array of SchemaParametersInput_, required)
    
    The schema fields for the node.
    
    _Available in: v51.0_
    
*   `parameters` (_SchemaParametersInput_)
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### AggregateNodeInput

An aggregate data node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Aggregate`.
*   `parameters` (_AggregateParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### AppendNodeInput

An append node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Append`.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### AppendV2NodeInput

A version 2 append node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Append_V2`.
*   `parameters` (_AppendParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### BucketNodeInput

A bucket node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Bucket`.
*   `parameters` (_BucketParametersInput_) The parameters for the bucket node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### BucketV2NodeInput

A version 2 bucket node in a recipe, with improved functionality.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Bucket V2`.
*   `parameters` (_BucketV2ParametersInput_) The parameters for the V2 bucket node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### ClusterNodeInput

A cluster node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Clustering`.
*   `parameters` (_ClusterParametersInput_) The parameters for the bucket node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### ComputeRelativeNodeInput

A compute relative node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `ComputeRelative`.
*   `parameters` (_ComputeRelativeParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### FormatDateNodeInput

A date format conversion node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `DateFormatConversion`.
*   `parameters` (_FormatDateParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### DetectSentimentNodeInput

A detect sentiment node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `DetectSentiment`.
*   `parameters` (_DetectSentimentParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### DiscoveryNodeInput

An Einstein Discovery prediction node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `DiscoveryPredict`.
*   `parameters` (_DiscoveryParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### ExportNodeInput

An export node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Export`.
*   `parameters` (_ExportParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### ExtensionNodeInput

An extension node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Extension`.
*   `parameters` (_ExtensionParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### ExtractGrainNodeInput

An extract grain node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Extract`.
*   `parameters` (_ExtractGrainParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### FilterNodeInput

A filter node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Filter`.
*   `parameters` (_FilterParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### FlattenNodeInput

A flatten node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Flatten`.
*   `parameters` (_FlattenParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### FormulaNodeInput

A formula node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Formula`.
*   `parameters` (_FormulaParametersInput_)
    
    The parameters for the node. Valid values are:
    
    *   LegacyFormulaParametersInput
    *   SqlFormulaParametersInput
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### JoinNodeInput

A join node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Join`.
*   `parameters` (_JoinParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### LoadNodeInput

A load node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Load`.
*   `parameters` (_LoadParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### OptimizedAppendNodeInput

An optimized append node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `OptimizedAppendOutput`.
*   `parameters` (_OptimizedAppendParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### OptimizedUpdateNodeInput

An optimized append node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `OptimizedUpdateOutput`.
*   `parameters` (_OptimizedUpdateParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### OutputD360NodeInput

An output D360 node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `OutputD360`.
*   `parameters` (_OutputD360ParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### OutputExternalNodeInput

An output external node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `OutputExternal`.
*   `parameters` (_OutputExternalParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### PredictValuesNodeInput

A predict missing values node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `PredictMissingValues`.
*   `parameters` (_PredictValuesParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### RecommendationNodeInput

A recommendation node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Recommendation`.
*   `parameters` (_RecommendationParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### SaveNodeInput

A save data node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Save`.
*   `parameters` (_SaveParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### SplitNodeInput

A split node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Split`.
*   `parameters` (_SplitParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### SqlFilterNodeInput

A SQL filter node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `SqlFilter`.
*   `parameters` (_SqlFilterParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### TimeSeriesNodeInput

A time series node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `TimeSeries`.
*   `parameters` (_TimeSeriesParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### TimeSeriesV2NodeInput

A time series version 2 node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `TimeSeriesV2`.
*   `parameters` (_TimeSeriesV2ParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### TypecastNodeInput

A typecast node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `TypeCast`.
*   `parameters` (_TypecastParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### UpdateNodeInput

An update node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `Update`.
*   `parameters` (_UpdateParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### UpdateDataCloudObjectNodeInput

A Data 360 object update node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `UpdateDataCloudObject`.
*   `parameters` (_UpdateDataCloudObjectParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

### OutputDataCloudNodeInput

An output Data 360 node in a recipe.

*   `action` (_string_, required) _Available in: v51.0_  
    Allowed values: `WriteDataCloudObject`.
*   `parameters` (_OutputDataCloudParametersInput_) The parameters for the node.
*   `schema` (_SchemaNodeInput_, required)
    
    The schema changes for the node.
    
    _Available in: v51.0_
    
*   `sources` (_array of string_, required)
    
    The source node ids.
    
    _Available in: v51.0_
    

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

Discriminator: `expressionType` selects the concrete type.

*   `expressionType` (_object_)
    
    RecipeFormulaExpressionType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeFormulaExpressionType`.
    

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
    
*   `dataspaces` (_array of AssetReference_)
    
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
    

### SchemaParametersInput

The parameters for a schema node in a recipe.

*   `fields` (_array of SchemaFieldParametersInput_, required)
    
    The schema fields for the node.
    
    _Available in: v51.0_
    
*   `slice` (_SchemaSliceInput_, required)
    
    The schema slice definition for the node.
    
    _Available in: v51.0_
    

### AggregateParametersInput

The parameters for an aggregate data node in a recipe.

*   `aggregations` (_array of AggregateInput_, required)
    
    The list of aggregations for the node.
    
    _Available in: v49.0_
    
*   `groupings` (_array of string_, required)
    
    The list of groupings for the node.
    
    _Available in: v49.0_
    
*   `nodeType` (_object_, required)
    
    RecipeAggregateNodeEnum
    
    _Available in: v49.0_
    
    Includes all fields of `RecipeAggregateNodeEnum`.
    
*   `parentField` (_string_, required)
    
    The parent field for the node
    
    _Available in: v53.0_
    
*   `percentageField` (_string_, required)
    
    The percentage field for the node
    
    _Available in: v53.0_
    
*   `pivot_v2` (_PivotV2Input_)
    
    The pivot v2 data for the node.
    
    _Available in: v54.0_
    
*   `pivots` (_array of PivotInput_, required)
    
    The list of pivots for the node.
    
    _Available in: v51.0_
    
*   `selfField` (_string_, required)
    
    The self field for the node
    
    _Available in: v53.0_
    

### AppendParametersInput

The parameters for an append node in a recipe.

*   `allowImplicitDisjointSchema` (_boolean_)
    
    Indicates whether disjoint schema merge is allowed when automatically mapping fields ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `fieldMappings` (_array of AppendMappingInput_, required)
    
    The list of mappings for the node.
    
    _Available in: v51.0_
    

### BucketParametersInput

The parameters for a bucket node in a recipe.

*   `fields` (_array of BucketFieldInput_)
    
    The list of fields for the node. Valid bucket fields are:
    
    *   BucketDateOnlyFieldInput
    *   BucketDateTimeFieldInput
    *   BucketDimensionFieldInput
    *   BucketMeasureFieldInput

### BucketV2ParametersInput

A paramters for a version 2 bucket node in a recipe.

*   `algorithm` (_AbstractBucketAlgorithmInput_, required)
    
    The bucket algorithm. Valid bucket algorithms are:
    
    *   TypographicClusterInput
    
    _Available in: v64.0_
    
*   `buckets` (_array of BucketV2Input_, required)
    
    A list of the buckets for the node.
    
    _Available in: v64.0_
    
*   `defaultBucket` (_any_, required)
    
    A default bucket for the node.
    
    _Available in: v64.0_
    
*   `multiValueResult` (_boolean_)
    
    Indicates whether the bucket result is multi-value ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `nullBucket` (_any_)
    
    A null bucket for the node.
    
    _Available in: v64.0_
    
*   `passthroughEnabled` (_boolean_)
    
    Indicates whether pass through is enabled for the bucket ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `sourceField` (_string_, required)
    
    The source field for the bucket.
    
    _Available in: v64.0_
    
*   `targetField` (_TargetFieldInput_, required)
    
    The target field for the bucket.
    
    _Available in: v64.0_
    

### ClusterParametersInput

The parameters for a cluster node in a recipe.

*   `clusterCount` (_integer_) The cluster count.
*   `findOptimalClusters` (_boolean_) Indicates whether to find the optimal clusters ( `true` ) or ( `not` ).
*   `produceScaledColumns` (_boolean_) Indicates whether to produce scaled columns ( `true` ) or ( `not` ).
*   `scaling` (_MeasureScalingTypeEnum_)
*   `sourceFields` (_array of string_) The source fields.
*   `targetField` (_RecipeNameLabelInput_) The target field.
*   `targetScaledFields` (_array of RecipeNameLabelInput_) A list of target scaled fields.

### ComputeRelativeParametersInput

The parameters for a compute relative node in a recipe.

*   `expressionType` (_object_)
    
    RecipeFormulaExpressionType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeFormulaExpressionType`.
    
*   `fields` (_array of SqlFormulaFieldInput_, required)
    
    The list of formula fields. Valid values are:
    
    *   SQL Formula Date Only Field Input
    *   SQL Formula Date Time Field Input
    *   SQL Formula Multivalue Field Input
    *   SQL Formula Numeric Field Input
    *   SQL Formula Text Field Input
    
    _Available in: v51.0_
    
*   `orderBy` (_array of ComputeRelativeSortParametersInput_)
    
    The list of sort fields.
    
    _Available in: v51.0_
    
*   `partitionBy` (_array of string_)
    
    The list of partition by values.
    
    _Available in: v51.0_
    

### FormatDateParametersInput

The parameters for a date format conversion node in a recipe.

*   `sourceField` (_string_, required)
    
    The source field.
    
    _Available in: v51.0_
    
*   `sourceFormats` (_array of FormatDatePatternInput_, required)
    
    The list of source date formats.
    
    _Available in: v51.0_
    
*   `targetField` (_RecipeNameLabelInput_, required)
    
    The target field.
    
    _Available in: v51.0_
    
*   `targetFormat` (_FormatDatePatternInput_, required)
    
    The target date format.
    
    _Available in: v51.0_
    

### DetectSentimentParametersInput

The parameters for a detect sentiment node in a recipe.

*   `outputType` (_object_, required)
    
    DetectSentimentOutputTypeEnum
    
    _Available in: v54.0_
    
    Includes all fields of `DetectSentimentOutputTypeEnum`.
    
*   `sentimentScore` (_object_, required)
    
    SentimentScoreTypeEnum
    
    _Available in: v54.0_
    
    Includes all fields of `SentimentScoreTypeEnum`.
    
*   `sourceField` (_string_, required)
    
    The source field.
    
    _Available in: v51.0_
    
*   `targetField` (_RecipeNameLabelInput_, required)
    
    The target field.
    
    _Available in: v51.0_
    
*   `targetSentimentScoreFields` (_object_, required)
    
    The collection of target confidence fields.
    
    _Available in: v54.0_
    
    Additional properties: `object`.
    
    Additional properties: `RecipeNameLabelInput`.
    

### DiscoveryParametersInput

The parameters for an Einstein Discovery prediction node in a recipe.

*   `columnMapping` (_object_, required)
    
    The map of column mappings.
    
    _Available in: v51.0_
    
    Additional properties: `string`.
    
*   `multiClassFields` (_array of DiscoveryContributorInput_, required)
    
    The list of multiclass fields.
    
    _Available in: v56.0_
    
*   `predictionFactorFields` (_array of DiscoveryContributorInput_, required)
    
    The list of prediction factor fields.
    
    _Available in: v51.0_
    
*   `predictionField` (_RecipeNameLabelInput_, required)
    
    The prediction field.
    
    _Available in: v51.0_
    
*   `predictSource` (_RecipeTypeNameInput_, required)
    
    The prediction source.
    
    _Available in: v51.0_
    
*   `prescriptionFields` (_array of DiscoveryContributorInput_, required)
    
    The list of prescription fields.
    
    _Available in: v51.0_
    

### ExportParametersInput

The parameters for an export node in a recipe.

*   `csvHeaderRowValueType` (_string_, required)
    
    The type of the recipe export CSV header row value. Valid values are:
    
    *   `FullyQualifiedName`
    *   `Label`
    
    _Available in: v53.0_
    
*   `fields` (_array of string_, required)
    
    The list of fields to export.
    
    _Available in: v51.0_
    
*   `format` (_string_, required)
    
    The format of the export.
    
    _Available in: v51.0_
    
*   `limitsPerPart` (_ExportLimitsInput_, required)
    
    The limits to export.
    
    _Available in: v51.0_
    
*   `userId` (_string_, required)
    
    The user ID with access to the exported data.
    
    _Available in: v51.0_
    

### ExtensionParametersInput

The parameters for an extension node in a recipe.

*   `args` (_object_, required)
    
    A map of extension arguments, defined by the extension definition
    
    _Available in: v56.0_
    
    Additional properties: `object`.
    
*   `name` (_string_, required)
    
    The name of the extension.
    
    _Available in: v56.0_
    
*   `namespace` (_string_, required)
    
    The namespace of the extension.
    
    _Available in: v56.0_
    
*   `version` (_number (double)_, required)
    
    The version of the extension.
    
    _Available in: v56.0_
    

### ExtractGrainParametersInput

The parameters for an extract grain node in a recipe.

*   `dateConfigurationName` (_string_, required)
    
    The date configuration name.
    
    _Available in: v55.0_
    
*   `grainExtractions` (_array of ExtractGrainParameterInput_, required)
    
    The date fields to extract grains for.
    
    _Available in: v51.0_
    

### FilterParametersInput

The parameters for a filter node in a recipe.

*   `filterBooleanLogic` (_string_)
    
    The filter boolean logic.
    
    _Available in: v52.0_
    
*   `filterExpressions` (_array of FilterExpressionInput_, required)
    
    The list of filter expressions.
    
    _Available in: v51.0_
    

### FlattenParametersInput

The parameters for a flatten node in a recipe.

*   `includeSelfId` (_boolean_, required)
    
    Indicates whether to include the self-ID ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `multiField` (_FlattenFieldInput_, required)
    
    The multi field.
    
    _Available in: v51.0_
    
*   `parentField` (_string_, required)
    
    The parent field.
    
    _Available in: v51.0_
    
*   `pathField` (_FlattenFieldInput_, required)
    
    The path field.
    
    _Available in: v51.0_
    
*   `selfField` (_string_, required)
    
    The self-field.
    
    _Available in: v51.0_
    

### FormulaParametersInput

The base parameters for a formula node in a recipe.

*   `expressionType` (_object_, required)
    
    RecipeFormulaExpressionType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeFormulaExpressionType`.
    

### JoinParametersInput

The parameters for a join node in a recipe.

*   `joinType` (_object_, required)
    
    RecipeJoinType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeJoinType`.
    
*   `leftKeys` (_array of string_, required)
    
    The list of left keys.
    
    _Available in: v51.0_
    
*   `leftQualifier` (_string_, required)
    
    The left qualifier.
    
    _Available in: v51.0_
    
*   `rightKeys` (_array of string_, required)
    
    The list of right keys.
    
    _Available in: v51.0_
    
*   `rightQualifier` (_string_, required)
    
    The right qualifier.
    
    _Available in: v51.0_
    

### LoadParametersInput

The parameters for a load node in a recipe.

*   `dataset` (_LoadDatasetInput_, required)
    
    The dataset to load. Valid values are:
    
    *   Load Analytics Dataset Input
    *   Load Connected Dataset Input
    *   Load Data Lake Object Input
    *   Load Data Model ObjectInput
    
    _Available in: v51.0_
    
*   `fields` (_array of string_, required)
    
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
    
*   `sampleDetails` (_SampleParametersInput_, required)
    
    The sample parameters for the dataset load.
    
    _Available in: v55.0_
    
*   `sampleSize` (_integer_, required)
    
    The number of rows to load.
    
    _Available in: v51.0_
    

### OptimizedAppendParametersInput

The parameters for an optimized append node in a recipe.

*   `allowImplicitDisjointSchema` (_boolean_, required)
    
    Indicates whether disjoint schema merge is allowed ( `true` ) or not ( `false` ).
    
    _Available in: v62.0_
    
*   `dataset` (_LoadAnalyticsDatasetInput_, required)
    
    The base dataset to append.
    
    _Available in: v62.0_
    
*   `dateConfigurationName` (_string_, required)
    
    The name of the date configuration.
    
    _Available in: v62.0_
    

### OptimizedUpdateParametersInput

The parameters for an optimized update node in a recipe.

*   `allowImplicitDisjointSchema` (_boolean_, required)
    
    Indicates whether disjoint schema merge is allowed ( `true` ) or not ( `false` ).
    
    _Available in: v64.0_
    
*   `dataset` (_LoadAnalyticsDatasetInput_, required)
    
    The base dataset to append.
    
    _Available in: v64.0_
    
*   `dateConfigurationName` (_string_, required)
    
    The name of the date configuration.
    
    _Available in: v64.0_
    
*   `operation` (_object_, required)
    
    OperationEnum
    
    _Available in: v64.0_
    
    Includes all fields of `OperationEnum`.
    
*   `primaryKey` (_string_, required)
    
    The name of the primary key field.
    
    _Available in: v67.0_
    

### OutputD360ParametersInput

The parameters for an output D360 node in a recipe.

*   `fieldsMappings` (_array of OutputD360FieldsMappingInput_) Field mappings
*   `name` (_string_, required)
    
    The name of the D360 object.
    
    _Available in: v56.0_
    
*   `streaming` (_StreamingParametersInput_, required)
    
    The streaming parameters.
    
    _Available in: v57.0_
    
*   `type` (_object_, required)
    
    RecipeD360OutputTypeEnum
    
    _Available in: v56.0_
    
    Includes all fields of `RecipeD360OutputTypeEnum`.
    

### OutputExternalParametersInput

The parameters for an output external node in a recipe.

*   `connectionName` (_string_, required)
    
    The connection name.
    
    _Available in: v51.0_
    
*   `externalIdFieldName` (_string_, required)
    
    The field name for the external ID.
    
    _Available in: v51.0_
    
*   `fieldsMapping` (_array of OutputExternalFieldMappingInput_, required)
    
    The list of field mappings.
    
    _Available in: v56.0_
    
*   `hyperFileName` (_string_, required)
    
    The name of hyper file.
    
    _Available in: v54.0_
    
*   `namedCredential` (_object_)
    
    A map of key/value pairs of a named credential for a virtual private connection (VPC).
    
    _Available in: v65.0_
    
    Additional properties: `string`.
    
*   `object` (_string_, required)
    
    The object name.
    
    _Available in: v51.0_
    
*   `operation` (_object_, required)
    
    RecipeOutputExternalOperation
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeOutputExternalOperation`.
    

### PredictValuesParametersInput

The parameters for a predict values node in a recipe.

*   `fields` (_array of PredictValuesFieldInput_, required)
    
    The list of fields.
    
    _Available in: v51.0_
    

### RecommendationParametersInput

The parameters for a recommendation node in a recipe.

*   `custIdField` (_string_, required)
    
    The customer ID field.
    
    _Available in: v53.0_
    
*   `excludePreviousRecommendations` (_boolean_, required)
    
    Indicates whether to exclude previous recommendations ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
*   `productIdField` (_string_, required)
    
    The product ID field.
    
    _Available in: v53.0_
    
*   `productRecommendations` (_integer_, required)
    
    The product recommendations field.
    
    _Available in: v53.0_
    
*   `ratingField` (_string_, required)
    
    The rating field.
    
    _Available in: v53.0_
    
*   `targetField` (_RecipeNameLabelInput_, required)
    
    The target field.
    
    _Available in: v53.0_
    
*   `targetRankField` (_RecipeNameLabelInput_, required)
    
    The target rank field.
    
    _Available in: v53.0_
    
*   `targetRatingField` (_RecipeNameLabelInput_, required)
    
    The target rating field.
    
    _Available in: v53.0_
    
*   `useImplicitRatings` (_boolean_, required)
    
    Indicates whether to use implicit ratings ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    

### SaveParametersInput

The parameters for a save node in a recipe.

*   `dataset` (_SaveDatasetInput_, required)
    
    The dataset to save.
    
    _Available in: v51.0_
    
*   `dateConfigurationName` (_string_, required)
    
    The date configuration name.
    
    _Available in: v55.0_
    
*   `fields` (_array of string_, required)
    
    The list of fields to save.
    
    _Available in: v51.0_
    
*   `measuresToCurrencies` (_array of MeasureToCurrencyInput_, required)
    
    A list of the measures to currencies.
    
    _Available in: v56.0_
    

### SplitParametersInput

The parameters for a split node in a recipe.

*   `delimiter` (_string_, required)
    
    The split delimiter.
    
    _Available in: v51.0_
    
*   `sourceField` (_string_, required)
    
    The source field.
    
    _Available in: v51.0_
    
*   `targetFields` (_array of RecipeNameLabelInput_, required)
    
    The list of target fields.
    
    _Available in: v51.0_
    

### SqlFilterParametersInput

The parameters for a SQL filter node in a recipe.

*   `sqlFilterExpression` (_string_, required)
    
    The SQL filter expression.
    
    _Available in: v53.0_
    

### TimeSeriesParametersInput

The parameters for a time series node in a recipe.

*   `confidenceInterval` (_object_, required)
    
    RecipeTimeSeriesConfidenceIntervalType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeTimeSeriesConfidenceIntervalType`.
    
*   `confidenceIntervalFields` (_object_, required)
    
    The confidence interval field name and labels.
    
    _Available in: v52.0_
    
    Additional properties: `TimeSeriesInputConfidenceIntervalHighLow`.
    
*   `dayField` (_string_, required)
    
    The day field.
    
    _Available in: v51.0_
    
*   `forecastFields` (_array of string_, required)
    
    The list of forecast fields.
    
    _Available in: v51.0_
    
*   `forecastLength` (_integer_, required)
    
    The forecast length.
    
    _Available in: v51.0_
    
*   `groupDatesBy` (_object_, required)
    
    RecipeGroupDatesBy
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeGroupDatesBy`.
    
*   `ignoreLastTimePeriod` (_boolean_, required)
    
    Indicates whether to ignore the last time period ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `model` (_object_, required)
    
    RecipeTimeSeriesModel
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeTimeSeriesModel`.
    
*   `seasonality` (_integer_, required)
    
    The seasonality.
    
    _Available in: v51.0_
    
*   `subYearField` (_string_, required)
    
    The sub year field.
    
    _Available in: v51.0_
    
*   `targetDateField` (_RecipeNameLabelInput_, required)
    
    The target date field.
    
    _Available in: v51.0_
    
*   `targetForecastFields` (_array of RecipeNameLabelInput_, required)
    
    The list of target forecast fields.
    
    _Available in: v51.0_
    
*   `yearField` (_string_, required)
    
    The year field.
    
    _Available in: v51.0_
    

### TimeSeriesV2ParametersInput

The parameters for a time series version 2 node in a recipe.

*   `algorithm` (_object_, required)
    
    TimeSeriesV2ForecastAlgorithmEnum
    
    _Available in: v54.0_
    
    Includes all fields of `TimeSeriesV2ForecastAlgorithmEnum`.
    
*   `algorithmParameters` (_TimeSeriesV2AlgorithmInput_, required)
    
    The parameters for the algorithm.
    
    _Available in: v54.0_
    
*   `confidenceInterval` (_object_, required)
    
    RecipeTimeSeriesConfidenceIntervalType
    
    _Available in: v54.0_
    
    Includes all fields of `RecipeTimeSeriesConfidenceIntervalType`.
    
*   `forecastDateField` (_string_, required)
    
    The forecast date field.
    
    _Available in: v54.0_
    
*   `forecastDatesBy` (_object_, required)
    
    RecipeGroupDatesByV2
    
    _Available in: v54.0_
    
    Includes all fields of `RecipeGroupDatesByV2`.
    
*   `forecastFields` (_array of TimeSeriesV2ForecastInfoInput_, required)
    
    The list of forecast fields.
    
    _Available in: v54.0_
    
*   `forecastLength` (_integer_, required)
    
    The forecast length.
    
    _Available in: v54.0_
    
*   `forecastLengthType` (_object_, required)
    
    TimeSeriesV2ForecastLengthTypeEnum
    
    _Available in: v54.0_
    
    Includes all fields of `TimeSeriesV2ForecastLengthTypeEnum`.
    
*   `groupingFields` (_array of ExtractGrainParameterInput_, required)
    
    The list of grouping fields.
    
    _Available in: v54.0_
    
*   `partialDataHandling` (_object_, required)
    
    TimeSeriesV2PartialDataHandlingEnum
    
    _Available in: v54.0_
    
    Includes all fields of `TimeSeriesV2PartialDataHandlingEnum`.
    
*   `targetDateField` (_RecipeNameLabelInput_, required)
    
    The target date field.
    
    _Available in: v54.0_
    

### TypecastParametersInput

The parameters for a typecast node in a recipe.

*   `fields` (_array of SchemaFieldParametersInput_, required)
    
    The list of fields to typecast.
    
    _Available in: v51.0_
    

### UpdateParametersInput

The parameters for an update node in a recipe.

*   `leftKeys` (_array of string_, required)
    
    The list of left keys.
    
    _Available in: v54.0_
    
*   `rightKeys` (_array of string_, required)
    
    The list of right keys.
    
    _Available in: v54.0_
    
*   `updateColumns` (_object_, required)
    
    The map of columns to update.
    
    _Available in: v54.0_
    
    Additional properties: `string`.
    

### UpdateDataCloudObjectParametersInput

The parameters for an update data cloud object node in a recipe.

*   `connectorType` (_object_, required)
    
    ConnectWaveDataConnectorTypeEnum
    
    _Available in: v66.0_
    
    Includes all fields of `ConnectWaveDataConnectorTypeEnum`.
    
*   `fieldsMappings` (_array of OutputDataCloudFieldsMappingInput_) Field mappings
*   `name` (_string_, required)
    
    The name of the Data 360 object to update.
    
    _Available in: v66.0_
    
*   `operation` (_object_, required)
    
    OperationEnum
    
    _Available in: v66.0_
    
    Includes all fields of `OperationEnum`.
    
*   `primaryKey` (_string_, required)
    
    The name of the primary key field.
    
    _Available in: v66.0_
    
*   `type` (_object_, required)
    
    RecipeDataCloudOutputTypeEnum
    
    _Available in: v66.0_
    
    Includes all fields of `RecipeDataCloudOutputTypeEnum`.
    

### OutputDataCloudParametersInput

The parameters for an output Data 360 node in a recipe.

*   `category` (_DataObjectCategoryInput_, required)
    
    The data category for the data lake object (DLO).
    
    _Available in: v60.0_
    
*   `connectorType` (_object_, required)
    
    ConnectWaveDataConnectorTypeEnum
    
    _Available in: v60.0_
    
    Includes all fields of `ConnectWaveDataConnectorTypeEnum`.
    
*   `convertSecurityPredicate` (_boolean_)
    
    Indicates whether to convert the Analytics security predicate to a Data 360 governance policy ( `true` ) or not ( `false` ).
    
    _Available in: v68.0_
    
*   `dataspaces` (_array of AssetReferenceInput_, required)
    
    A list of dataspaces to use in Data 360.
    
    _Available in: v60.0_
    
*   `description` (_string_) DLO object description
*   `dmoName` (_string_, required)
    
    The name of the data model object (DMO).
    
    _Available in: v67.0_
    
*   `eventTimeField` (_string_)
    
    The event time field.
    
    _Available in: v66.0_
    
*   `fieldsMappings` (_array of OutputDataCloudFieldsMappingInput_) Field mappings
*   `label` (_string_, required)
    
    The label of the Data 360 object.
    
    _Available in: v60.0_
    
*   `name` (_string_, required)
    
    The name of the Data 360 object.
    
    _Available in: v60.0_
    
*   `primaryKey` (_string_, required)
    
    The name of the primary key field for the Data 360 object.
    
    _Available in: v60.0_
    
*   `sdmName` (_string_) SDM name
*   `type` (_object_, required)
    
    RecipeDataCloudOutputTypeEnum
    
    _Available in: v60.0_
    
    Includes all fields of `RecipeDataCloudOutputTypeEnum`.
    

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

Discriminator: `type` selects the concrete type.

*   `defaultValue` (_string_)
    
    Default Value
    
    _Available in: v51.0_
    
*   `formulaExpression` (_string_)
    
    Formula Expression
    
    _Available in: v51.0_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_)
    
    Name
    
    _Available in: v51.0_
    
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
    

### RecipeJoinType

Recipe Join Type

Type: `string`.

Allowed values: `Cross`, `Inner`, `LeftOuter`, `Lookup`, `MultiValueLookup`, `Outer`, `RightOuter`.

### LoadDataset

Representation of Load Nodes Dataset

Discriminator: `type` selects the concrete type. Mapping: `analyticsDataset` → `LoadAnalyticsDataset`.

One of: `LoadAnalyticsDataset`.

*   `label` (_string_)
    
    Dataset Label
    
    _Available in: v51.0_
    
*   `name` (_string_) Dataset Name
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

*   `label` (_string_)
    
    Dataset Label
    
    _Available in: v51.0_
    
*   `name` (_string_) Dataset Name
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
    

### SchemaFieldParametersInput

The field parameters for a schema node in a recipe.

*   `errorValue` (_string_)
    
    The value to output on error.
    
    _Available in: v52.0_
    
*   `name` (_string_, required)
    
    The schema field name.
    
    _Available in: v51.0_
    
*   `newProperties` (_SchemaFieldPropertiesInput_, required)
    
    The schema field properties.
    
    _Available in: v51.0_
    

### SchemaSliceInput

The slice definition for a schema node in a recipe.

*   `fields` (_array of string_, required)
    
    The list of fields for `SELECT` or `DROP` .
    
    _Available in: v51.0_
    
*   `ignoreMissingFields` (_boolean_, required)
    
    Indicates whether the node action ignores missing fields ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `mode` (_string_, required)
    
    RecipeSliceMode
    
    The slice mode.
    
    _Available in: v51.0_
    
      
    Allowed values: `Drop`, `Select`.

### AggregateInput

Aggregate.

*   `action` (_object_, required)
    
    RecipeAggregateType
    
    _Available in: v49.0_
    
    Includes all fields of `RecipeAggregateType`.
    
*   `label` (_string_, required)
    
    Label
    
    _Available in: v49.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v49.0_
    
*   `source` (_string_, required)
    
    Source
    
    _Available in: v49.0_
    

### PivotV2Input

Pivot v2

*   `pivotFieldsInfo` (_object_, required)
    
    Pivot fields info
    
    _Available in: v54.0_
    
    Additional properties: `array of RecipeNameLabelInput`.
    
*   `sourceFields` (_array of string_, required)
    
    source fields
    
    _Available in: v54.0_
    
*   `valueCombinations` (_array of array of string_, required)
    
    Value Combinations
    
    _Available in: v54.0_
    

### PivotInput

Pivot.

*   `source` (_string_, required)
    
    Source
    
    _Available in: v51.0_
    
*   `values` (_array of string_, required)
    
    Values
    
    _Available in: v51.0_
    

### AppendMappingInput

Field Mapping for Append

*   `bottom` (_string_, required)
    
    Bottom Dataset Field
    
    _Available in: v51.0_
    
*   `top` (_string_, required)
    
    Top Dataset Field
    
    _Available in: v51.0_
    

### BucketFieldInput

Bucket node field.

*   `label` (_string_, required)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v51.0_
    
*   `type` (_object_, required)
    
    RecipeDataType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### AbstractBucketAlgorithmInput

Bucketing algorithm

*   `type` (_object_, required)
    
    RecipeBucketAlgorithmType
    
    _Available in: v52.0_
    
    Includes all fields of `RecipeBucketAlgorithmType`.
    

### BucketV2Input

Bucket V2 Input Representation

*   `booleanLogic` (_string_)
    
    Boolean Logic
    
    _Available in: v64.0_
    
*   `terms` (_array of BucketTermInput_)
    
    Terms
    
    _Available in: v64.0_
    
*   `value` (_any_, required)
    
    Value
    
    _Available in: v64.0_
    

### TargetFieldInput

Target Field Input Representation

*   `label` (_string_, required)
    
    Label
    
    _Available in: v64.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v64.0_
    
*   `type` (_object_, required)
    
    RecipeDataType
    
    _Available in: v64.0_
    
    Includes all fields of `RecipeDataType`.
    

### RecipeNameLabelInput

Name Label Rep

*   `label` (_string_, required)
    
    Label
    
    _Available in: v49.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v49.0_
    

### SqlFormulaFieldInput

Sql Formula Field

*   `formulaExpression` (_string_, required)
    
    Formula Expression
    
    _Available in: v51.0_
    
*   `label` (_string_, required)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v51.0_
    
*   `type` (_object_, required)
    
    RecipeDataType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### ComputeRelativeSortParametersInput

The sort parameters for a compute relative node in a recipe.

*   `direction` (_object_, required)
    
    RecipeSortOrderEnum
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeSortOrderEnum`.
    
*   `fieldName` (_string_, required)
    
    The field name.
    
    _Available in: v51.0_
    

### FormatDatePatternInput

Format date pattern

*   `construction` (_array of string_, required)
    
    Construction
    
    _Available in: v51.0_
    
*   `groups` (_array of string_, required)
    
    Groups
    
    _Available in: v51.0_
    
*   `regex` (_string_)
    
    Regular expression
    
    _Available in: v51.0_
    

### DiscoveryContributorInput

Discovery contributor.

*   `field` (_RecipeNameLabelInput_, required) _Available in: v51.0_
*   `impact` (_RecipeNameLabelInput_, required) _Available in: v51.0_

### RecipeTypeNameInput

Type Label Rep

*   `name` (_string_, required)
    
    Label
    
    _Available in: v49.0_
    
*   `type` (_string_, required)
    
    Type
    
    _Available in: v49.0_
    

### ExportLimitsInput

Represents limits to export

*   `maxFileSizeInBytes` (_integer_, required)
    
    Max File Size for the Export Partition
    
    _Available in: v51.0_
    
*   `maxRowCount` (_integer_, required)
    
    Max Row Count for the Export Partition
    
    _Available in: v51.0_
    

### ExtractGrainParameterInput

Extract Grain Parameter.

*   `source` (_string_, required)
    
    Source field
    
    _Available in: v51.0_
    
*   `targets` (_array of ExtractGrainFieldInput_, required)
    
    Grain fields
    
    _Available in: v51.0_
    

### FilterExpressionInput

Filter Expression for Filters

*   `field` (_string_, required)
    
    Field to filter on
    
    _Available in: v51.0_
    
*   `operands` (_array of any_, required)
    
    Filter Expression Operands
    
    _Available in: v51.0_
    
*   `operator` (_string_, required)
    
    Operator use in filter
    
    _Available in: v51.0_
    
*   `type` (_object_, required)
    
    RecipeDataType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### FlattenFieldInput

Flatten node field.

*   `isSystemField` (_boolean_, required)
    
    Is system field
    
    _Available in: v51.0_
    
*   `label` (_string_, required)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v51.0_
    

### LoadDatasetInput

Represents a dataset to load

Discriminator: `type` selects the concrete type. Mapping: `analyticsDataset` → `LoadAnalyticsDatasetInput`.

One of: `LoadAnalyticsDatasetInput`.

*   `label` (_string_) Label for the Dataset
*   `name` (_string_) Name of the Dataset
*   `type` (_object_, required)
    
    RecipeDatasetType
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDatasetType`.
    

### SampleParametersInput

The sample parameters for loading data.

*   `filters` (_FilterParametersInput_, required)
    
    The sample filters.
    
    _Available in: v55.0_
    
*   `sortBy` (_array of string_, required)
    
    A list of fields to sort sample.
    
    _Available in: v55.0_
    
*   `sortDirection` (_object_, required)
    
    RecipeSortOrderEnum
    
    _Available in: v55.0_
    
    Includes all fields of `RecipeSortOrderEnum`.
    
*   `type` (_SampleType_)
*   `uniqueSampleFieldName` (_string_, required)
    
    The field name for a unique sample.
    
    _Available in: v55.0_
    

### LoadAnalyticsDatasetInput

For EA datasets

*   `label` (_string_) Label for the Dataset
*   `name` (_string_, required) Name of the Dataset
*   `type` (_string_, required) _Available in: v51.0_  
    Allowed values: `analyticsDataset`.

### OutputD360FieldsMappingInput

D360 output node field mapping

*   `sourceField` (_string_, required)
    
    Source field name
    
    _Available in: v56.0_
    
*   `targetField` (_string_, required)
    
    Target field name
    
    _Available in: v56.0_
    

### StreamingParametersInput

The streaming parameters for loading data.

*   `outputMode` (_object_, required)
    
    OutputModeEnum
    
    _Available in: v57.0_
    
    Includes all fields of `OutputModeEnum`.
    
*   `triggerIntervalSec` (_integer_, required)
    
    The trigger interval in seconds.
    
    _Available in: v57.0_
    
*   `triggerType` (_object_, required)
    
    TriggerTypeEnum
    
    _Available in: v55.0_
    
    Includes all fields of `TriggerTypeEnum`.
    

### OutputExternalFieldMappingInput

Output external field mapping

*   `sourceField` (_string_) Source field name
*   `targetField` (_string_) Target field name

### PredictValuesFieldInput

Predict values field.

*   `label` (_string_, required)
    
    Label
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    Name
    
    _Available in: v51.0_
    
*   `predictionSetup` (_PredictValuesSetupInput_, required) _Available in: v51.0_

### SaveDatasetInput

Represents a dataset to save

*   `folderName` (_string_)
    
    Wave App/Folder
    
    _Available in: v51.0_
    
*   `isStaged` (_boolean_, required)
    
    Staged data flag
    
    _Available in: v53.0_
    
*   `label` (_string_, required)
    
    Label for the Dataset
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    Name of the Dataset
    
    _Available in: v51.0_
    
*   `rowLevelSecurityFilter` (_string_, required)
    
    Security predicate
    
    _Available in: v51.0_
    
*   `rowLevelSharingSource` (_string_, required)
    
    SObject security sharing source
    
    _Available in: v51.0_
    
*   `type` (_string_, required)
    
    Type for the Dataset
    
    _Available in: v51.0_
    

### MeasureToCurrencyInput

Measure to Currency Input Representation.

*   `conversionRateDateField` (_string_, required)
    
    Conversion Rate Date Field
    
    _Available in: v56.0_
    
*   `measureField` (_string_, required)
    
    Measure Field
    
    _Available in: v56.0_
    

### TimeSeriesInputConfidenceIntervalHighLow

Confidence Interval name and Labels

*   `high` (_RecipeNameLabelInput_) _Available in: v52.0_
*   `low` (_RecipeNameLabelInput_) _Available in: v52.0_

### RecipeGroupDatesBy

Moana Flow Recipe Group Dates By

Type: `string`.

Allowed values: `Year`, `YearMonth`, `YearMonthDay`, `YearQuarter`, `YearWeek`.

### RecipeTimeSeriesModel

Moana Flow Recipe Time series models

Type: `string`.

Allowed values: `Additive`, `Auto`, `Multiplicative`.

### TimeSeriesV2AlgorithmInput

Time series V2 algorithm parameters.

*   `model` (_object_, required)
    
    RecipeTimeSeriesModel
    
    _Available in: v54.0_
    
    Includes all fields of `RecipeTimeSeriesModel`.
    
*   `seasonality` (_integer_, required)
    
    Seasonality
    
    _Available in: v54.0_
    

### TimeSeriesV2ForecastInfoInput

The forecast info for a time series version 2 node in a recipe.

*   `aggregate` (_AggregateInput_, required)
    
    The aggregate data.
    
    _Available in: v54.0_
    
*   `confidenceIntervalFields` (_TimeSeriesInputConfidenceIntervalHighLow_, required)
    
    The confidence interval field name and labels.
    
    _Available in: v54.0_
    
*   `forecastField` (_RecipeNameLabelInput_)
    
    The aggregate data.
    
    _Available in: v54.0_
    

### OutputDataCloudFieldsMappingInput

Write to Data Cloud output node field mapping

*   `dataType` (_object_, required)
    
    RecipeDataType
    
    _Available in: v60.0_
    
    Includes all fields of `RecipeDataType`.
    
*   `sourceField` (_string_, required)
    
    Source field name
    
    _Available in: v60.0_
    
*   `targetField` (_string_, required)
    
    Target field name
    
    _Available in: v60.0_
    
*   `targetLabel` (_string_, required)
    
    Target Data Cloud object label
    
    _Available in: v60.0_
    

### DataObjectCategoryInput

Data Object Category input Representation

*   `categoryName` (_string_)
    
    Category Name
    
    _Available in: v60.0_
    
*   `label` (_string_)
    
    Label
    
    _Available in: v60.0_
    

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

The recipe node data type.

_Available in: v64.0_

_Filter group: Small_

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
    

### RecipeDatasetType

Recipe dataset type

Type: `string`.

Allowed values: `Analytics`, `Connected`, `DataLakeObject`, `DataModelObject`.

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

### TimeSeriesOutputConfidenceIntervalHighLow

Confidence Interval name and Labels

*   `high` (_RecipeNameLabel_) _Available in: v52.0_
*   `low` (_RecipeNameLabel_) _Available in: v52.0_

### SchemaFieldPropertiesInput

The field properties for a schema node in a recipe.

*   `label` (_string_, required)
    
    The new schema field property label.
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    The new schema field property name.
    
    _Available in: v51.0_
    
*   `typeProperties` (_SchemaFieldTypePropertiesInputRequest_, required)
    
    The new schema type property type values.
    
    _Available in: v51.0_
    

### BucketTermInput

Bucket Term Input Representation

*   `operands` (_array of any_, required)
    
    Operands
    
    _Available in: v64.0_
    
*   `operator` (_string_, required)
    
    Operator
    
    _Available in: v64.0_
    
*   `opType` (_object_, required)
    
    RecipeDataType
    
    _Available in: v64.0_
    
    Includes all fields of `RecipeDataType`.
    

### ExtractGrainFieldInput

Extract Grain Field.

*   `grainType` (_object_, required)
    
    RecipeDateGrain
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDateGrain`.
    
*   `label` (_string_, required)
    
    Extract field label
    
    _Available in: v51.0_
    
*   `name` (_string_, required)
    
    Extract field name
    
    _Available in: v51.0_
    

### PredictValuesSetupInput

Predict value setup .

*   `modelInputFields` (_array of PredictValuesInputFieldInput_, required)
    
    Model input fields
    
    _Available in: v51.0_
    
*   `sourceField` (_PredictValuesInputFieldInput_, required) _Available in: v51.0_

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
    

### SchemaFieldTypePropertiesInputRequest

The field type properties for a schema node in a recipe.

*   `format` (_string_)
    
    The DateTime format.
    
    _Available in: v51.0_
    
*   `length` (_integer_, required)
    
    The total length of the text.
    
    _Available in: v51.0_
    
*   `precision` (_integer_)
    
    The length of an arbitrary precision value.
    
    _Available in: v51.0_
    
*   `scale` (_integer_)
    
    The number of digits to the right of the decimal point.
    
    _Available in: v51.0_
    
*   `symbols` (_SchemaFieldFormatSymbolsInputRequest_)
    
    The number format.
    
    _Available in: v51.0_
    
*   `type` (_object_, required)
    
    RecipeDataType
    
    The recipe data type.
    
    _Available in: v51.0_
    
    Includes all fields of `RecipeDataType`.
    

### PredictValuesInputFieldInput

Predict value input field.

*   `name` (_string_, required)
    
    Name
    
    _Available in: v51.0_
    

### SchemaFieldFormatSymbolsInputRequest

The field format symbols for a schema node in a recipe.

*   `currencySymbol` (_string_)
    
    The currency symbol format.
    
    _Available in: v51.0_
    
*   `decimalSymbol` (_string_)
    
    The decimal symbol format.
    
    _Available in: v51.0_
    
*   `groupingSymbol` (_string_)
    
    The grouping symbol format.
    
    _Available in: v51.0_
    

### AbstractDataflowNode

A Wave dataflow node.

Discriminator: `action` selects the concrete type. Mapping: `update` → `Update`, `sobjectDigest` → `SfdcDigest`, `sliceDataset` → `SliceDataset`, `register` → `Register`, `prediction` → `Prediction`, `flatten` → `Flatten`, `filter` → `Filter`, `export` → `Export`, `dim2mea` → `Dim2Mea`, `digest` → `Digest`, `delta` → `Delta`, `dataset` → `FetchDataset`, `computeRelative` → `ComputeRelative`, `computeExpression` → `ComputeExpression`, `augment` → `Augment`, `append` → `Append`.

One of: `Append`, `Augment`, `ComputeExpression`, `ComputeRelative`, `FetchDataset`, `Delta`, `Digest`, `Dim2Mea`, `Export`, `Filter`, `Flatten`, `Prediction`, `Register`, `SliceDataset`, `SfdcDigest`, `Update`.

*   `action` (_string_, required) Node action
*   `sources` (_array of string_) Node sources

### AbstractDigestParams

A Wave dataflow digest node params.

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

### AbstractParam

A Wave dataflow node params.

*   `dateSyntax` (_string_) Node date syntax version
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### AbstractRecipePreview

This represents the base representation for all recipe preview API output.

*   `data` (_any_) JSON blob which contains a recipe output preview as expected by the Recipe 3.0 editor.
*   `id` (_string_) Client generated unique id to track the preview being generated.
*   `metadata` (_any_) JSON blob which contains metadata of recipe preview.
*   `nodeStatus` (_any_) JSON blob which contains the execution statuses of nodes of the preview graph.
*   `statistics` (_any_) JSON which contains the extended preview statistics. This includes distinct values count,frequent values, distribution, summary stats (for measures only), and date formats (for dimensions only).
*   `status` (_ConnectWavePreviewStatsStatusEnum_)
*   `validationDetails` (_array of RecipeValidationDetail_) Warnings when validating a recipe node.

### AbstractRecipeValidation

Errors and validation details when previewing a recipe.

*   `errorCategory` (_ConnectWavePreviewErrorCategoryEnum_)
*   `errorCode` (_integer_) Error code when previewing a recipe.
*   `errorMessage` (_string_) The error message
*   `newColumnsMetadataForNode` (_object_) New columns metadata for node
    
    Additional properties: `array of RecipeValidationColumnsMetadata`.
    
*   `validationDetails` (_array of RecipeValidationDetail_) Validation details for a recipe node during preview.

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
    
*   `folder` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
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

### Append

Append node representation

*   `action` (_string_, required) Node action  
    Allowed values: `append`.
*   `parameters` (_AppendParam_)
*   `sources` (_array of string_) Node sources

### AppendParam

Append parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `enableDisjointedSchemaMerge` (_boolean_) Enable disjointed schema merge
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### AppLog

The app log for app creation and updates.

*   `message` (_string_)
    
    A log message entry.
    
    _Available in: v49.0_
    

### AssetHistoryCollection

A collection of asset histories.

*   `configurations` (_array of RecipeConfiguration_)
    
    A list of recipe configurations.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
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
    

### AssetHistoryDetail

Detail metadata about a asset history.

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

### Augment

Augment node representation

*   `action` (_string_, required) Node action  
    Allowed values: `augment`.
*   `parameters` (_AugmentParam_)
*   `sources` (_array of string_) Node sources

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

### BaseAssetHistory

Metadata about an asset history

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

### BaseAssetInput

The base Analytics asset input.

Inherited by BaseDashboardInput, BaseLensInput, DataConnectorInput, DataflowInput, DatasetInput, and TemplateInput.

*   `configurationType` (_RecipeConfigurationTypeEnum_)
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `firstDayOfWeek` (_integer_) First day of week (calendar and fiscal).
*   `fiscalType` (_RecipeConfigurationFiscalTypeEnum_)
*   `id` (_string_) ID.
*   `isDefault` (_boolean_) If true, this is the default fiscal configuration.
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `monthOffset` (_integer_) Month offset.
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    
*   `yearBasedOn` (_RecipeConfigurationFiscalOffsetYearBasedOnEnum_)

### BaseAssetReference

The base Analytics asset.

Inherited by Asset Reference, Image Asset Reference, Slack Reference, and Typed Asset Reference.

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
    

### BaseAssetReferenceInput

The base Analytics asset.

Inherited by AssetReferenceInput, SlackReferenceInput, and TypedAssetReferenceInput.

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
    
*   `type` (_string_)
    
    ConnectWaveAssetTypeEnum
    
    The asset type.
    
    _Available in: v40.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.

### BaseCollection

The base Analytics collection.

Inherited by Watchlist.

*   `configurations` (_array of RecipeConfiguration_)
    
    A list of recipe configurations.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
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
    

### BaseTemplatedAsset

A base Analytics asset created from a template.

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
    
*   `datasets` (_array of AssetReference_)
    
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
    
*   `folder` (_AssetReference_)
    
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
    
*   `type` (_string_, required)
    
    ConnectWaveAssetTypeEnum
    
    The asset type. The default type is Dashboard.
    
    _Available in: v36.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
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
    

### BaseWaveAsset

The base Analytics asset.

Inherited by Analytics Asset, Base Templated Asset, Contextual Source Asset, Coverage Job, Dashboard Context Asset, Data Connector, Dataflow Job Node, Dataflow Job, Dataflow, Dataset, Dataset Version, Lens Source Asset, [Recipe Configuration](https://developer.salesforce.com/docs/atlas.en-us.api_recipes.meta/api_recipes/sforce_recipes_api_responses_recipe_configuration.htm), [Recipe](https://developer.salesforce.com/docs/atlas.en-us.api_recipes.meta/api_recipes/sforce_recipes_api_responses_recipe.htm), Replicated Dataset, Report Source Asset, Wave Collection Item, Wave Collection, and Wave Folder.

Discriminator: `type` selects the concrete type. Mapping: `WaveFolder` → `WaveFolder`, `UserCoverageJob` → `CoverageJob`, `UserCoverage` → `UserCoverage`, `replicatedDataset` → `ReplicatedDataset`, `recipeModel` → `RecipeModel`, `RecipeFiscalOffsetConfiguration` → `RecipeConfigurationFiscalOffset`, `recipe` → `Recipe`, `Lens` → `Lens`, `DatasetVersion` → `DatasetVersion`, `DatasetShard` → `DatasetShard`, `Dataset` → `Dataset`, `DataflowJobNode` → `DataflowJobNode`, `DataflowJob` → `DataflowJob`, `Dataflow` → `Dataflow`, `dataConnector` → `DataConnector`, `Dashboard` → `Dashboard`, `dag` → `Dag`, `CollectionItem` → `WaveCollectionItem`, `Collection` → `WaveCollection`, `AnalyticsAsset` → `AnalyticsAsset`.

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
    
*   `type` (_string_, required)
    
    ConnectWaveAssetTypeEnum
    
    The asset type. The default type is Dashboard.
    
    _Available in: v36.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### BoxWidgetParameters

Valid box widget parameters.

*   `backgroundColor` (_string_) The background color to be used for the box widget.
*   `borderColor` (_string_) The border color to be used for the box widget.
*   `imageUrl` (_string_) The DocumentId of the image to be used for the box widget.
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
    
*   `stretch` (_boolean_) Value indicating whether to strech the box widget or not.

### CardSelectionStyleParameters

Repeater widget card selection style used to style the selected cards in Repeater widget

*   `backgroundColor` (_string_) Background color for the selected card. Will be a 6 character hex string. For example: #012345.
*   `borderColor` (_string_) Color of the card's border. Will be a 6 character hex string. For example: #012345.
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_) Edges of the border to be drawn.
*   `borderRadius` (_any_) Border radius of the selected card.
*   `borderWidth` (_any_) Width of the selected card's border.

### CollectionCreatedByTypeEnum

Enum for defining the type of user who created the collection management rules, e.g. user or admin

Type: `string`.

Allowed values: `Admin`, `None`, `User`.

### CollectionItemAssetTypeEnum

Invalid asset type

Type: `string`.

Allowed values: `Component`, `Dashboard`, `DashboardSavedView`, `Lens`, `LightningDashboard`, `Report`, `TableauDashboard`, `TableauWorkbook`.

### CollectionPin

Wave collection pin representation.

*   `id` (_string (Id)_) id of collection pin rule
*   `pinnedFor` (_string (Id)_) id of user or group for collection is pinned.
*   `type` (_CollectionPinTypeEnum_)

### CollectionPinTypeEnum

Enum for defining if collection is pinned for desktop, mobile or both.

Type: `string`.

Allowed values: `All`, `Desktop`, `Mobile`, `None`.

### CollectionTypeEnum

Type of a collection

Type: `string`.

Allowed values: `FieldServiceIntelligence`, `Static`.

### ColumnProperties

Table widget column properties.

*   `parameters` (_any_) Valid column parameters based on its type.
*   `type` (_ConnectWaveColumnRenderTypeEnum_)

### CompareTableWidgetParameters

Valid compare table parameters.

*   `exploreLink` (_boolean_) Value indicating whether to display exploreLink or not.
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
    
*   `step` (_string_) Step name tied to this widget.
*   `totals` (_boolean_) Value indicating whether the totals column should be displayed or not.

### ComponentWidgetParameters

Component widget parameters

*   `attributes` (_object_) Values of the components' attributes.
    
    Additional properties: `object`.
    
*   `dynamicAttributes` (_object_) Values of the component's dynamic attributes.
    
    Additional properties: `object`.
    
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `pageName` (_string_) Default page of the component.
*   `selectModeOverride` (_string_)
    
    ConnectWaveSelectModeEnum
    
    The select mode types.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.
*   `shareState` (_boolean_) Option to share state with parent Dashboard.
*   `showActionMenu` (_boolean_)
    
    Indicates whether to display the widget action menu ( `true` ) or not ( `false` ).
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `source` (_TypedAssetReference_)
*   `step` (_string_) Attached step.

### ComputeExpression

ComputeExpression node representation

*   `action` (_string_, required) Node action  
    Allowed values: `computeExpression`.
*   `parameters` (_ComputeExpressionParam_)
*   `sources` (_array of string_) Node sources

### ComputeExpressionParam

ComputeExpression parameters representation

*   `computedFields` (_array of AddedField_) Attributes and expression used to generate derived fields in the dataset.
*   `dateSyntax` (_string_) Node date syntax version
*   `mergeWithSource` (_boolean_) Indicates whether the input fields are included with the derived fields in the resulting dataset.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### ComputeRelative

ComputeRelative node representation

*   `action` (_string_, required) Node action  
    Allowed values: `computeRelative`.
*   `parameters` (_ComputeRelativeParam_)
*   `sources` (_array of string_) Node sources

### ComputeRelativeParam

ComputeRelative parameters representation

*   `computedFields` (_array of AddedField_) A list of definitions for derived fields
*   `dateSyntax` (_string_) Node date syntax version
*   `orderBy` (_array of OrderBy_) Field used to sort the records within each partition and the sort order
*   `partitionBy` (_array of string_) API name of the field used to partition the records in the dataset
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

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

### ConnectEmailNotificationLevelEnum

Email notification level of dataflow associated with this schedule.

_Available in: v43.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Always`, `Failures`, `Never`, `Warnings`.

### ConnectFolderTypeEnum

Type of folder; determined by the type of entity the folder can store.

Type: `string`.

Allowed values: `ActionCadence`, `Capstone`, `Dashboard`, `Document`, `Email`, `EmailTemplate`, `Insights`, `Macro`, `QuickText`, `Report`.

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
    

### ConnectJobTypeEnum

Valid Einstein Analytics job type values.

Type: `string`.

Allowed values: `DataCloudRecipe`, `DataSync`, `FileUpload`, `Internal`, `Orchestrated`, `Recipe`, `Recipe_V3`, `Report`, `Restore`, `User`.

### ConnectRecipeConversionSeverityEnum

The severity of the conversion detail.

_Available in: v52.0_

_Filter group: Small_

Type: `string`.

Allowed values: `UserInfo`, `Warning`.

### ConnectRecipeExecutionEngineEnum

The recipe's execution engine.

_Available in: v41.0_

Type: `string`.

Allowed values: `V1`, `V2`.

### ConnectRecipePublishingTargetEnum

The target format or system to publish the recipe to. Valid values are:

*   `Dataset` (Publish to Dataset)

_Available in: v42.0_

Type: `string`.

Allowed values: `DataPool`, `Dataset`, `IoT`.

### ConnectRecipeScheduleTypeEnum

Schedule type of the current recipe definition

Type: `string`.

Allowed values: `EventDriven`, `TimeDriven`.

### ConnectRecipeValidationSeverityEnum

The severity of the validation detail. Valid values are:

*   `Error` - The recipe is non-runnable and can’t be saved.
*   `Fatal` - The validation process is stopped. The recipe is non-runnable and can’t be saved.
*   `Warning` - The recipe is non-runnable, but can be saved.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Error`, `Fatal`, `Warning`.

### ConnectScheduleFrequencyTypeEnum

Json Xform schedule frequency type

Type: `string`.

Allowed values: `Daily`, `Hourly`, `Monthly`, `MonthlyRelative`, `Weekly`.

### ConnectWaveAccessTypeEnum

The access type.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Edit`, `Manage`, `View`.

### ConnectWaveApplicationStatusEnum

Valid application status enumerated values.

Type: `string`.

Allowed values: `CancelledStatus`, `CompletedStatus`, `DataflowInProgressStatus`, `ExtensionAssetTypeInProgressStatus`, `FailedStatus`, `InProgressStatus`, `NewStatus`.

### ConnectWaveAssetTypeEnum

The asset type. The default type is Dashboard.

_Available in: v36.0_

Type: `string`.

Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.

### ConnectWaveAssetVisibilityType

If asset should be hidden from users with view access

Type: `string`.

Allowed values: `All`, `Limited`.

### ConnectWaveBorderEdgeTypeEnum

Border edges of a widget in a dashboard

Type: `string`.

Allowed values: `All`, `Bottom`, `Left`, `Right`, `Top`.

### ConnectWaveColumnRenderTypeEnum

The render types of a column. Valid values are:

*   `Bar` (ColumnParametersBarRepresentation)
*   `Image` (ColumnParametersImageRepresentation)
*   `Text` (ColumnParametersTextRepresentation)

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Bar`, `Image`, `Text`.

### ConnectWaveConditionalFormattingTypeEnum

The conditional formatting type.

_Available in: v42.0_

Type: `string`.

Allowed values: `Categories`, `Gradient`, `Multiple`, `Raw`, `Single`, `Static`.

### ConnectWaveConnectionModeEnum

The connection mode for data sync. For faster extracts, use `Incremental` or `PeriodicFull` .

_Available in: v46.0_

Type: `string`.

Allowed values: `Full`, `Incremental`, `PeriodicFull`.

### ConnectWaveDashboardStepTypeEnum

The type of dashboard step.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Aggregate`, `AggregateFlex`, `Apex`, `Cdp`, `DirectReport`, `Discovery`, `Forecasting`, `Grain`, `Hierarchy`, `Input`, `Lens`, `Multi`, `Saql`, `Soql`, `Sql`, `Static`, `StaticFlex`, `Watchlist`.

### ConnectWaveDataConnectorHandlerEnum

Connector handler for EA Connector

Type: `string`.

Allowed values: `Base`, `Infa`, `Legacy`.

### ConnectWaveDataflowJobNodeStatusEnum

Valid dataflow job node status enumerated values.

Type: `string`.

Allowed values: `Aborted`, `Error`, `Pending`, `Running`, `Success`, `Warning`.

### ConnectWaveDataflowJobStatusEnum

The status of the job runnsing the node.

_Available in: v57.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Cancelled`, `Failure`, `Preprocessing`, `Queued`, `Running`, `Success`, `Warning`.

### ConnectWaveDatasetTypeEnum

The types that a dataset can be

Type: `string`.

Allowed values: `Default`, `Live`, `StagedData`, `Trended`.

### ConnectWaveDataSourceTypeEnum

The type of the "from" data source.

_Available in: v57.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Apex`, `Cdp`, `Dataset`, `Hierarchy`, `ReportType`, `Saql`, `Sobject`, `Static`.

### ConnectWaveDateType

The Date type.

_Available in: v43.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Date`, `DateOnly`, `DateTime`.

### ConnectWaveDynamicDataSourceType

Dynamic Data Source Types

Type: `string`.

Allowed values: `Result`, `Selection`.

### ConnectWaveEltNodeActionEnum

Specifies the type of dataflow node aka action.

Type: `string`.

Allowed values: `Append`, `Augment`, `BinDigest`, `ComputeExpression`, `ComputeRelative`, `CsvDigest`, `Dataset`, `DeleteRows`, `Delta`, `Digest`, `Dim2Mea`, `Export`, `Filter`, `Flatten`, `IndexDim`, `Internal`, `Prediction`, `RecipeExport`, `RecipeTransforms`, `Register`, `SfdcFetch`, `SliceDataset`, `SobjectDigest`, `Update`.

### ConnectWaveEltNodeSliceDatasetModeEnum

Specifies the mode for a sliceDataset action.

Type: `string`.

Allowed values: `Drop`, `Select`.

### ConnectWaveExpressionTypeEnum

Valid expression field types

Type: `string`.

Allowed values: `Date`, `DateOnly`, `DateTime`, `Numeric`, `Text`.

### ConnectWaveFieldTypeEnum

The type of the field.

When [Analytics custom time zone support](https://help.salesforce.com/articleView?id=analytics.bi_integrate_timezone_handling.htm&type=5) is enabled, use `DateTime` or `DateOnly` instead of `Date`.

Required if the field is new.

_Available in: v37.0_

Type: `string`.

Allowed values: `Date`, `DateOnly`, `DateTime`, `Numeric`, `Text`.

### ConnectWaveHorizontalAlignmentEnum

The horizontal alignment for the table cell.

_Available in: v62.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Center`, `Left`, `Right`.

### ConnectWaveImageFitTypeEnum

The fit type for the image.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `FitHeight`, `FitWidth`, `Original`, `Stretch`, `Tile`.

### ConnectWaveInputWidgetDisplayFormatEnum

Different display format of a input widget.

Type: `string`.

Allowed values: `Currency`, `None`, `Percent`.

### ConnectWaveInputWidgetInputTypeEnum

Different input types of a input widget.

Type: `string`.

Allowed values: `Slider`, `Typein`.

### ConnectWaveInteractionActionTypeEnum

The action type for the interaction.

_Available in: v60.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Clear`, `Flow`, `Navigate`, `Reset`, `Sort`.

### ConnectWaveInteractionEventTypeEnum

The event type for the interaction.

_Available in: v57.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Click`, `Select`.

### ConnectWaveLanguageEnum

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

Type: `string`.

Allowed values: `Bulgarian`, `ChineseSimplified`, `ChineseTraditional`, `Croatian`, `Czech`, `Danish`, `Dutch`, `English`, `EnglishUnitedKingdom`, `Finnish`, `French`, `German`, `Greek`, `Hungarian`, `Indonesian`, `Italian`, `Japanese`, `Korean`, `Norwegian`, `Polish`, `Portuguese`, `PortugueseBrazil`, `Romanian`, `Russian`, `Slovak`, `Slovenian`, `Spanish`, `SpanishMexico`, `Swedish`, `Thai`, `Turkish`, `Ukrainian`, `Vietnamese`.

### ConnectWaveLayoutDeviceTypeEnum

The device rendering this dashboard.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Applewatch`, `Default`, `External`, `Ipad`, `Iphone`.

### ConnectWaveLayoutOrientationTypeEnum

The layout orientation of this dashboard.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Landscape`, `Portrait`.

### ConnectWaveLinkWidgetDestTypeEnum

Different valid destination types for Link Widget.

Type: `string`.

Allowed values: `Component`, `Dashboard`, `Explore`, `Lens`, `MassAction`, `Page`, `Url`.

### ConnectWavePreviewErrorCategoryEnum

Valid error categories when creating a preview for recipe.

Type: `string`.

Allowed values: `Internal`, `User`.

### ConnectWavePreviewStatsStatusEnum

The status of a preview statistics request.

Type: `string`.

Allowed values: `Success`, `Failure`, `InProgress`.

### ConnectWavePreviewStatusEnum

The status of a recipe preview request.

Type: `string`.

Allowed values: `Success`, `Failure`, `InProgress`.

### ConnectWaveRelativeWeekEnum

Wave relative week

Type: `string`.

Allowed values: `First`, `Fourth`, `Last`, `Second`, `Third`.

### ConnectWaveRepeaterCellTypeEnum

Different cell types of a repeater.

Type: `string`.

Allowed values: `Chart`, `Image`, `Number`, `Text`.

### ConnectWaveRowHeightEnum

Specifies the grid cell row height.

_Available in: v39.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Fine`, `Normal`.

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

### ConnectWaveSelectModeEnum

The select mode types.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Multi`, `MultiRequired`, `None`, `Single`, `SingleRequired`.

### ConnectWaveSelectorDisplayModeEnum

Display Mode for Dashboard Selector widgets

Type: `string`.

Allowed values: `Combo`, `Filter`.

### ConnectWaveShardStatusTypeEnum

Different processing states for Dataset Shard.

Type: `string`.

Allowed values: `Completed`, `Failed`, `InProgress`, `New`.

### ConnectWaveShareTypeEnum

The share type.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AllCspUsers`, `AllPrmUsers`, `CustomerPortalUser`, `Group`, `Organization`, `PartnerUser`, `PortalRole`, `PortalRoleAndSubordinates`, `Role`, `RoleAndSubordinates`, `RoleAndSubordinatesInternal`, `User`.

### ConnectWaveTableModeEnum

Table modes for a table widget in a dashboard

Type: `string`.

Allowed values: `FitToContainer`, `Fixed`, `Variable`.

### ConnectWaveTemplateAppActionEnum

The last template action performed on the templated application.

_Available in: v37.0_

_Filter group: Medium_

Type: `string`.

Allowed values: `AutoUpgrade`, `Create`, `DecoupleApp`, `Overlay`, `RefreshData`, `Upgrade`.

### ConnectWaveUrlWidgetType

Url Widget types

Type: `string`.

Allowed values: `YouTube`.

### ConnectWaveVerticalAlignmentEnum

The vertical alignment for the image.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Bottom`, `Center`, `Top`.

### ConnectWaveWidgetTypeEnum

The type of the widget.

Optional for PATCH, required for POST

_Available in: v36.0_

Type: `string`.

Allowed values: `Box`, `Chart`, `CompareTable`, `Component`, `Container`, `DateSelector`, `FilterPanel`, `GlobalFilters`, `Image`, `Inherit`, `Input`, `Link`, `ListSelector`, `Navigation`, `Number`, `PillBox`, `RangeSelector`, `Repeater`, `Table`, `Text`, `Url`, `ValuesTable`.

### ConnectWaveXmdTypeEnum

The type of Xmd.

_Available in: v36.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Asset`, `Main`, `System`, `User`.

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
    
*   `object` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `UserCoverageJob`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `userCoverage` (_string (url)_)
    
    The user coverage calculated by this job.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    

### CustomBulkAction

Represents a Custom bulk action in the Wave Dashboard Designer.

*   `label` (_string_) Label for the custom action
*   `visualforce` (_AssetReference_)

### CustomFilterPresetTypeEnum

Custom filter preset types used in the data picker widget

Type: `string`.

Allowed values: `AllTime`, `CurrentFiscalQuarter`, `CurrentFiscalQuarterToDate`, `CurrentFiscalYear`, `CurrentFiscalYearToDate`, `CurrentMonth`, `CurrentMonthToDate`, `CurrentQuarter`, `CurrentQuarterToDate`, `CurrentWeek`, `CurrentYear`, `CurrentYearToDate`, `Last180Days`, `Last30Days`, `Last7Days`, `Last90Days`, `Next180Days`, `Next30Days`, `Next7Days`, `Next90Days`, `NextFiscalQuarter`, `NextFiscalYear`, `NextMonth`, `NextQuarter`, `NextWeek`, `NextYear`, `PreviousFiscalQuarter`, `PreviousFiscalQuarterToDate`, `PreviousFiscalYear`, `PreviousFiscalYearToDate`, `PreviousMonth`, `PreviousMonthToDate`, `PreviousQuarter`, `PreviousQuarterToDate`, `PreviousWeek`, `PreviousYear`, `PreviousYearToDate`.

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
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `dag`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### Dashboard

An Analytics dashboard.

Includes all fields of `BaseTemplatedAsset`.

*   `allowPreview` (_boolean_)
    
    Indicates whether this dashboard is available for preview.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `currentHistoryId` (_string_)
    
    The current saved history to display for the dashboard. If null, the latest dashboard is displayed
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `datasets` (_array of AssetReference_)
    
    The list of datasets used to create this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `dateVersion` (_integer_)
    
    The version of dates used by the dashboard. Valid values are:
    
    *   `1`
    *   `2`
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `files` (_array of LensFile_)
    
    The list of files used to create this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Medium_
    
*   `filesUrl` (_string (url)_)
    
    The URL for the files associated with the dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference_)
    
    The folder that contains this dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `historiesUrl` (_string (url)_)
    
    The URL for the dashboard histories associated with this dashboard.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `layoutAutoSync` (_string_, nullable)
    
    Indicates whether the dashboard has auto sync enabled for layouts( `true` ) or not ( `false` ).
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `mobileDisabled` (_boolean_)
    
    Indicates whether the dashboard is disabled for mobile ( `true` ) or not ( `false` ).
    
    _Available in: v41.0_
    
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
    
*   `type` (_string_, required)  
    Allowed values: `Dashboard`.
*   `visibility` (_string_)
    
    ConnectWaveAssetVisibilityType
    
    Indicates whether the asset is hidden from users with view access or not. Valid values are:
    
    *   `All` (Show all assets)
    *   `Limited` (Hide assets from viewers with view access)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `All`, `Limited`.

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

### DashboardState

State of the dashboard.

*   `dataSourceLinks` (_array of DashboardDataSourceLink_)
    
    The list of all datasource links in a dashboard.
    
    _Available in: DEPRECATED 39.0-56.0_
    
    _Filter group: Small_
    
*   `dataSourceLinksInfo` (_DashboardDataSourceLinksInfo_)
    
    The list of datasource links information used as part of the dashboard.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `filters` (_array of FilterItem_)
    
    The list of datasource filters applied in this dashboard.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `gridLayouts` (_array of GridLayout_)
    
    The list of all grid layouts for this dashboard. This property replaces the 'layouts' property and the two are mutually exclusive.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `layouts` (_array of Layout_)
    
    DEPRECATED The list of layouts for this dashboard. The `gridLayouts` parameter replaces this list.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `parameters` (_array of ParameterItem_)
    
    The list of parameters created for this dashboard.
    
    _Available in: v58.0_
    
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
    
    _Filter group: Small_
    
    Additional properties: `Step`.
    
*   `widgets` (_object_)
    
    The map of widgets used to create this dashboard. The key string is the widget name.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
    Additional properties: `DashboardWidget`.
    
*   `widgetStyle` (_GridLayoutWidgetStyle_)
    
    Default styling for widgets in this dashboard.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### DashboardWidget

Information about a widget on a dashboard.

*   `parameters` (_BoxWidgetParameters | CompareTableWidgetParameters | ComponentWidgetParameters | string | DateSelectorWidgetParameters | FilterPanelWidgetParameters | GlobalFiltersWidgetParameters | string | InheritWidgetParameters | InputWidgetParameters | LinkWidgetParameters | ListSelectorWidgetParameters | string | NumberWidgetParameters | PillBoxWidgetParameters | RangeSelectorWidgetParameters | RepeaterWidgetParameters | TableWidgetParameters | string | UrlWidgetParameters | ValuesTableWidgetParameters_)
    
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
    
    One of: `BoxWidgetParameters`, `CompareTableWidgetParameters`, `ComponentWidgetParameters`, `string`, `DateSelectorWidgetParameters`, `FilterPanelWidgetParameters`, `GlobalFiltersWidgetParameters`, `string`, `InheritWidgetParameters`, `InputWidgetParameters`, `LinkWidgetParameters`, `ListSelectorWidgetParameters`, `string`, `NumberWidgetParameters`, `PillBoxWidgetParameters`, `RangeSelectorWidgetParameters`, `RepeaterWidgetParameters`, `TableWidgetParameters`, `string`, `UrlWidgetParameters`, `ValuesTableWidgetParameters`.
    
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
    
*   `folder` (_AssetReference_)
    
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
    
*   `targetConnector` (_AssetReference_)
    
    The target connector associated with the current source connector.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `dataConnector`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `Dataflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### DataflowCollection

A collection of Analytics dataflows.

*   `dataflows` (_array of Dataflow_)
    
    A collection of dataflows.
    
    _Available in: v37.0_
    
    _Filter group: Small_
    

### DataflowDefinition

A Wave dataflow definition.

*   `nodes` (_object_) node definitions
    
    Additional properties: `AbstractDataflowNode`.
    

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
    
*   `source` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `DataflowJob`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `waitTime` (_integer_, nullable)
    
    The wait time in seconds before the start of a dataflow job execution.
    
    _Available in: v53.0_
    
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
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `DataflowJobNode`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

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
    

### DataflowVersion

A Wave dataflow version.

*   `createdBy` (_WaveUser_)
*   `createdDate` (_string (date-time)_) Time the asset was created.
*   `definition` (_DataflowDefinition_)
*   `id` (_string (Id)_) The 18 character asset ID.

### DataPlatformAuditTypeEnum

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

Type: `string`.

Allowed values: `JobCancelled`, `JobRunEventBased`, `JobRunManual`, `JobRunTimeBased`, `JobScheduleModified`, `JobScheduled`, `JobUnscheduled`.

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
    
*   `folder` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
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
*   `datasetExport` (_AssetReference_)
*   `datasetVersion` (_AssetReference_)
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
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `DatasetShard`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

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
    
*   `dataset` (_AssetReference_)
    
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
    
*   `sharingSource` (_AssetReference_)
    
    The entity from which sharing rules will be inherited for the dataset version.
    
    _Available in: v40.0_
    
    _Filter group: Small_
    
*   `source` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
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
    

### DateSelectorWidgetParameters

Valid Date Selector widget parameters.

*   `absoluteModeEnabled` (_boolean_) Value indicates whether widget has absolute mode enabled.
*   `calendarTypeSwitchingAllowed` (_boolean_) Value indicates whether widget can switch calendar types.
*   `compact` (_boolean_) Value indicating whether the list selector is compact or not.
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) Custom preset filter list. The entries are stored as an array
*   `defaultFiscalMode` (_boolean_) Value indicates default calendar type.
*   `displayMode` (_ConnectWaveSelectorDisplayModeEnum_)
*   `displayTemplate` (_string_) Display template for widget level projection.
*   `expanded` (_boolean_) Value indicating whether the date selector is expanded or not.
*   `exploreLink` (_boolean_) Value indicating whether the list selector has explore link or not.
*   `filterStyle` (_FilterStyle_)
*   `instant` (_boolean_) Value indicating whether the list selector is instant or not.
*   `interactions` (_array of Interaction_) Interaction parameters for this List selector widget.
*   `measureField` (_string_) The measure field this widget is applied on.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
*   `presetsEnabled` (_boolean_) Value indicates whether widget has presets enabled.
*   `relativeModeEnabled` (_boolean_) Value indicates whether widget has relative mode enabled.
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
*   `title` (_string_) The title of the list selector widget.

### Delta

Delta node representation

*   `action` (_string_, required) Node action  
    Allowed values: `delta`.
*   `parameters` (_DeltaParam_)
*   `sources` (_array of string_) Node sources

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

### Digest

Digest node representation

*   `action` (_string_, required) Node action  
    Allowed values: `digest`.
*   `parameters` (_DigestParams_)
*   `sources` (_array of string_) Node sources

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

### Dim2Mea

Dim2Mea node representation

*   `action` (_string_, required) Node action  
    Allowed values: `dim2mea`.
*   `parameters` (_Dim2MeaParam_)
*   `sources` (_array of string_) Node sources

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

### DynamicData

Dynamic Data Representation

*   `displayTemplate` (_string_) String to contain the dynamic expression to resolve
*   `richTextContent` (_array of RichTextContentBlock_) Array of Rich Text Content Blocks
*   `values` (_object_) Map to contain data for dynamic values
    
    Additional properties: `DynamicValue`.
    

### DynamicValue

Dynamic Value Representation

*   `compact` (_boolean_) Whether or not resolved value is compact/shorten
*   `field` (_string_) Column used to resolve value
*   `noResultsLabel` (_string_) Text to display when no results are found
*   `sourceType` (_ConnectWaveDynamicDataSourceType_)
*   `step` (_string_) Step id

### Export

Export node representation

*   `action` (_string_, required) Node action  
    Allowed values: `export`.
*   `parameters` (_ExportParam_)
*   `sources` (_array of string_) Node sources

### ExportParam

Export parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `target` (_string_) Indicates where the exported dataset will be used.
*   `timezone` (_string_) Node timezone context
*   `userId` (_string_) Determines who can access the exported data.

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

### FeaturedAssets

The featured assets.

*   `assets` (_array of TypedAssetReference_)
    
    The list of featured assets.
    
    _Available in: v39.0_
    
    _Filter group: Small_
    

### FetchDataset

Dataset/Edgemart node representation

*   `action` (_string_, required) Node action  
    Allowed values: `dataset`.
*   `parameters` (_FetchDatasetParam_)
*   `sources` (_array of string_) Node sources

### FetchDatasetParam

Dataset/Edgemart parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `name` (_string_) API name of the dataset from which you want to extract data.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### Filter

Filter node representation

*   `action` (_string_, required) Node action  
    Allowed values: `filter`.
*   `parameters` (_FilterParam_)
    
    The filter panel parameters.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sources` (_array of string_) Node sources

### FilterConditions

Filter conditions representation

*   `conditions` (_array of FilterConditions_) Conditions
*   `field` (_string_) Field
*   `isQuoted` (_boolean_) Is value quoted
*   `list` (_array of string_) List of values
*   `operator` (_string_) Operator
*   `value` (_string_) Value

### FilterItem

Filter item representation for a data source

*   `cdpObject` (_string_)
    
    The Data 360 datasource in the `filters` section.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `dataset` (_AssetReference_)
    
    The datasource to apply the filter to.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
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
    

### FilterItemOptions

Filter Item Options representation

*   `backgroundColor` (_string_) Background color of filter Items
*   `borderColor` (_string_) Border color of filter Items
*   `borderRadius` (_integer_) Border radius of filter Items
*   `borderWidth` (_integer_) Border width of filter Items
*   `propertyColor` (_string_) Property color of filter Items
*   `valueColor` (_string_) Value color of filter Items

### FilterItemReference

Filter representation

*   `cdpObject` (_string_) Maps to cdpObject in filter section
*   `dataset` (_AssetReference_)
*   `dataspace` (_string_) Maps to dataspace in filter section
*   `field` (_string_) Maps to field in filter section
*   `sobject` (_string_) Maps to sobject in filter section

### FilterPanelTitle

Filter Panel title representation

*   `separatorColor` (_string_) Filter panel's title separator color
*   `text` (_Text_)
*   `visible` (_boolean_) Filter panel's title visibility

### FilterPanelWidgetParameters

Filter Panel widget parameters representation

*   `filterItemOptions` (_FilterItemOptions_)
*   `filters` (_array of FilterItemReference_) List of filter references mapped to 'filters' section
*   `itemsPerRow` (_integer_) Number of filter items per row in filter panel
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
    
*   `showAllFilters` (_boolean_) Boolean to display all filters or one
*   `showInViewMode` (_boolean_) Option to set if filter panel needs to be displayed in View mode
*   `title` (_FilterPanelTitle_)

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

### FilterStyle

Filter style representation

*   `titleColor` (_string_) Color of displayed title
*   `valueColor` (_string_) Color of displayed value

### Flatten

Flatten node representation

*   `action` (_string_, required) Node action  
    Allowed values: `flatten`.
*   `parameters` (_FlattenParam_)
*   `sources` (_array of string_) Node sources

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
    
*   `image` (_AssetReference_)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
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
    

### HeaderProperties

Table widget column header properties.

*   `tooltip` (_TableColumnHeaderTooltip_)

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
    
*   `image` (_AssetReference_)
    
    The image representation containing the name and the namespace.
    
    _Available in: v39.0_
    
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
    
*   `step` (_string_) The step name tied to this widget.

### InputWidgetParameters

Input widget parameters

*   `activeValueColor` (_string_) The active value color of input widget.
*   `currentValueColor` (_string_) The current value color of input widget.
*   `displayFormat` (_ConnectWaveInputWidgetDisplayFormatEnum_)
*   `handleColor` (_string_) The handle color of input widget.
*   `increments` (_any_) The increments of input widget.
*   `inputBackgroundColor` (_string_) The input background color of input widget.
*   `inputBorderColor` (_string_) The input border color of input widget.
*   `inputType` (_ConnectWaveInputWidgetInputTypeEnum_)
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
    
*   `showCurrentValue` (_boolean_) Whether to show current value of input widget.
*   `showValuesRange` (_boolean_) Whether to show value range of input widget.
*   `step` (_string_) The step name tied to this widget.
*   `title` (_string_) The title of the widget.
*   `titleAlignment` (_ConnectWaveHorizontalAlignmentEnum_)
*   `titleColor` (_string_) The title color of input widget.
*   `titleFontSize` (_any_) The title font size of the widget.
*   `trackColor` (_string_) The track color of input widget.
*   `valuesRangeColor` (_string_) The value range color of input widget.

### Interaction

Represent the output interaction parameters

*   `actions` (_array of InteractionAction_) All actions for this interaction.
*   `event` (_ConnectWaveInteractionEventTypeEnum_)

### InteractionAction

Represent the output interaction action parameters

*   `type` (_ConnectWaveInteractionActionTypeEnum_)

### Layout

The base layout for an Analytics template wizard page.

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
    
*   `type` (_string_)
    
    The layout type. Valid values are:
    
    *   `Component`
    *   `SingleColumn`
    *   `TwoColumn`
    
    _Available in: v52.0_
    
*   `version` (_number (double)_)
    
    The version of the layout for the dashboard.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### LayoutPage

Represents the Page layout for a given page on a dashboard.

*   `rows` (_array of string_)
    
    The rows associated with a layout page.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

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
    
*   `datasets` (_array of AssetReference_)
    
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
    
*   `folder` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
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
    

### LinkDestination

Abstract link destination.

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
    
*   `tooltip` (_string_)
    
    The tooltip for the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `url` (_string_)
    
    The URL of the link.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `widgetId` (_string_)
    
    The dashboard widget id for the link.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### LinkWidgetParameters

Valid link widget parameters

*   `destination` (_string_) The destination of this link.
*   `destinationLink` (_LinkDestination_)
*   `destinationType` (_ConnectWaveLinkWidgetDestTypeEnum_)
*   `fontSize` (_integer_) The font size to be used for this link widget.
*   `includeState` (_boolean_) Whether or not include state.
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
    
*   `text` (_string_) Value of the text.
*   `textAlignment` (_ConnectWaveHorizontalAlignmentEnum_)
*   `textColor` (_string_) The color to be used for the text of this link widget.
*   `visualizationType` (_string_) Chart type this link refers to.

### ListSelectorWidgetParameters

Valid list selector widget parameters.

Includes all fields of `SelectorWidgetParameters`.

*   `compact` (_boolean_) Value indicating whether the list selector is compact or not.
*   `displayMode` (_ConnectWaveSelectorDisplayModeEnum_)
*   `displayTemplate` (_string_) Display template for widget level projection.
*   `expanded` (_boolean_) Value indicating whether the list selector is expanded or not.
*   `exploreLink` (_boolean_) Value indicating whether the list selector has explore link or not.
*   `interactions` (_array of Interaction_) Interaction parameters for this List selector widget.
*   `measureField` (_string_) The measure field this widget is applied on.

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
    

### NumberWidgetParameters

Valid number widget parameters.

*   `compact` (_boolean_) Whether or not widget is compact.
*   `destinationLink` (_LinkDestination_)
*   `exploreLink` (_boolean_) Whether or not widget has explore link.
*   `fontSize` (_any_) Font size of the text.
*   `interactions` (_array of Interaction_) Interaction parameters for the widget.
*   `measureField` (_string_) The measure field this number is calculated upon.
*   `noResultsLabel` (_string_) Text to display when no results are found
*   `numberBold` (_any_) Number font weight - bold
*   `numberColor` (_string_) Color of the number inside this widget.
*   `numberItalic` (_any_) Number font style - italic
*   `numberSize` (_any_) Size of the number.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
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
*   `textAlignment` (_ConnectWaveHorizontalAlignmentEnum_)
*   `textColor` (_string_) Color of the text inside this widget.
*   `title` (_string_) The title of the widget.
*   `titleBold` (_any_) Title font weight - bold
*   `titleColor` (_string_) Color of the title inside this widget.
*   `titleItalic` (_any_) Title font style - italic
*   `titleSize` (_any_) Size of the title text.
*   `tooltip` (_Tooltip_)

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
    

### OrderBy

OrderBy representation

*   `direction` (_string_) direction of the ordering: dsc or asc
*   `name` (_string_) name of the field used for ordering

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
    

### PillBoxWidgetParameters

Valid pill box widget parameters.

*   `compact` (_boolean_) Value indicating whether the list selector is compact or not.
*   `displayTemplate` (_string_) Display template for widget level projection.
*   `exploreLink` (_boolean_) The explore link used to create this widget.
*   `fontSize` (_integer_) Value indicating the default font size for all the items in toggle(pill box) widget
*   `interactions` (_array of Interaction_) Interaction parameters for this Pill Box widget.
*   `measureField` (_string_) Measure field this widget is constructed upon.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
*   `selectedTab` (_TabStyleParameters_)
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
*   `textColor` (_string_) Color for default text of PillBox(Toggle) widget
*   `title` (_string_) The title of this widget.

### Prediction

Prediction node representation

*   `action` (_string_, required) Node action  
    Allowed values: `prediction`.
*   `parameters` (_PredictionParam_)
*   `sources` (_array of string_) Node sources

### PredictionParam

Prediction parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `predictionColumnLabel` (_string_) Label of the column in the dataset that holds the scores.
*   `predictionColumnName` (_string_) Name of the column in the dataset that holds the scores.
*   `predictionDefinitionName` (_string_) Name of the model that is used for generating the scores.
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### RangeSelectorWidgetParameters

Valid Range Selector widget parameters.

*   `absoluteModeEnabled` (_boolean_) Value indicates whether widget has absolute mode enabled.
*   `calendarTypeSwitchingAllowed` (_boolean_) Value indicates whether widget can switch calendar types.
*   `compact` (_boolean_) Value indicating whether the list selector is compact or not.
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) Custom preset filter list. The entries are stored as an array
*   `defaultFiscalMode` (_boolean_) Value indicates default calendar type.
*   `displayMode` (_ConnectWaveSelectorDisplayModeEnum_)
*   `displayTemplate` (_string_) Display template for widget level projection.
*   `expanded` (_boolean_) Value indicating whether the date selector is expanded or not.
*   `exploreLink` (_boolean_) Value indicating whether the list selector has explore link or not.
*   `filterStyle` (_FilterStyle_)
*   `instant` (_boolean_) Value indicating whether the list selector is instant or not.
*   `interactions` (_array of Interaction_) Interaction parameters for this List selector widget.
*   `measureField` (_string_) The measure field this widget is applied on.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
*   `presetsEnabled` (_boolean_) Value indicates whether widget has presets enabled.
*   `relativeModeEnabled` (_boolean_) Value indicates whether widget has relative mode enabled.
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
*   `title` (_string_) The title of the list selector widget.

### RecipeConfigurationFiscal

The data prep recipe fiscal configuration data.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `configurationType` (_string_, required)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Fiscal`.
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
    
*   `firstDayOfWeek` (_integer_)
    
    The first day of week, calendar and fiscal.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `fiscalType` (_string_)
    
    RecipeConfigurationFiscalTypeEnum
    
    The recipe configuration fiscal type. Valid values are:
    
    *   `Offset` (Recipe Configuration Fiscal Offset)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Offset`.
*   `id` (_string (Id)_)
    
    The 18 character ID of the asset.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `isDefault` (_boolean_)
    
    Indicates whether this recipe configuration is the default configuration ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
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
    
*   `type` (_string_, required)
    
    ConnectWaveAssetTypeEnum
    
    The asset type. The default type is Dashboard.
    
    _Available in: v36.0_
    
      
    Allowed values: `Collection`, `Component`, `ContextualDashboard`, `Dashboard`, `DashboardSavedView`, `DashboardSnapshot`, `DataConnector`, `Dataflow`, `DataflowJob`, `DataflowJobNode`, `Dataset`, `DatasetShard`, `DatasetVersion`, `ExternalData`, `Folder`, `Lens`, `LightningComponent`, `LightningDashboard`, `LightningDashboardFolder`, `Recipe`, `RecipeConfiguration`, `RecipeModel`, `ReplicatedDataset`, `Report`, `ReportFolder`, `Story`, `TableauDashboard`, `TableauWorkbook`, `Template`, `Widget`, `Workflow`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### RecipeConfigurationFiscalInput

Abstract representation of a recipe fiscal configuration.

*   `configurationType` (_string_, required)  
    Allowed values: `Fiscal`.
*   `description` (_string_)
    
    Short description of the asset
    
    Required for POST; Optional in PATCH
    
    _Available in: v36.0_
    
*   `firstDayOfWeek` (_integer_) First day of week (calendar and fiscal).
*   `fiscalType` (_RecipeConfigurationFiscalTypeEnum_)
*   `isDefault` (_boolean_) If true, this is the default fiscal configuration.
*   `label` (_string_)
    
    The asset label.
    
    in POST and PATCH
    
    _Available in: v37.0_
    
*   `name` (_string_)
    
    The asset developer name.
    
    Required for POST; Not allowed to edit in PATCH
    
    _Available in: v36.0_
    

### RecipeConfigurationFiscalTypeEnum

Different fiscal configuration types of a Recipe.

Type: `string`.

Allowed values: `Offset`.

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
    
*   `recipe` (_AssetReference_)
*   `signature` (_string_) Hash Signature of the model configuration
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `recipeModel`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

### RecipeModelType

Recipe ML Model Types

Type: `string`.

Allowed values: `MeansClustering`.

### RecipePreview

Represents a recipe preview on the interactive server.

Includes all fields of `AbstractRecipePreview`.

*   `data` (_any_) JSON blob which contains a recipe output preview as expected by the Recipe 3.0 editor.
*   `metadata` (_any_) JSON blob which contains preview metadata.
*   `nodeStatus` (_any_) JSON blob which contains the execution statuses of nodes of the preview graph.
*   `status` (_ConnectWavePreviewStatusEnum_)
*   `validationDetails` (_array of RecipeValidationDetail_) Warnings when validating a recipe node.

### RecipePreviewExtendedStatistics

Represents statistics for a single column in a recipe preview on the interactive server.

*   `data` (_any_) JSON blob which contains a recipe output preview as expected by the Recipe 3.0 editor.
*   `id` (_string_) Client generated unique id to track the preview being generated.
*   `metadata` (_any_) JSON blob which contains metadata of recipe preview.
*   `nodeStatus` (_any_) JSON blob which contains the execution statuses of nodes of the preview graph.
*   `statistics` (_any_) JSON which contains the extended preview statistics. This includes distinct values count,frequent values, distribution, summary stats (for measures only), and date formats (for dimensions only).
*   `status` (_ConnectWavePreviewStatsStatusEnum_)
*   `validationDetails` (_array of RecipeValidationDetail_) Warnings when validating a recipe node.

### RecipePreviewMetadata

Represents the output response for metadata of recipe preview.

*   `data` (_any_) JSON blob which contains a recipe output preview as expected by the Recipe 3.0 editor.
*   `id` (_string_) Client generated unique id to track the preview being generated.
*   `metadata` (_any_) JSON blob which contains metadata of recipe preview.
*   `nodeStatus` (_any_) JSON blob which contains the execution statuses of nodes of the preview graph.
*   `statistics` (_any_) JSON which contains the extended preview statistics. This includes distinct values count,frequent values, distribution, summary stats (for measures only), and date formats (for dimensions only).
*   `status` (_ConnectWavePreviewStatsStatusEnum_)
*   `validationDetails` (_array of RecipeValidationDetail_) Warnings when validating a recipe node.

### RecipePreviewStatistics

Represents statistics for a recipe preview on the interactive server.

Includes all fields of `AbstractRecipePreview`.

*   `statistics` (_any_) JSON which contains the basic preview statistics. This includes sample size for the entire preview, and for each column the apiName, type (one of DIMENSION, MEASURE, DATE, DATETIME, DATEONLY), null count, and url to get extended statistics for that column.
*   `status` (_ConnectWavePreviewStatsStatusEnum_)

### RecipeRunMode

The recipe run mode.

_Available in: v57.0_

Type: `string`.

Allowed values: `Full`, `Incremental`, `Streaming`.

### RecipeSliceMode

The slice mode.

_Available in: v51.0_

Type: `string`.

Allowed values: `Drop`, `Select`.

### RecipeValidationColumnsMetadata

Columns metadata

*   `apiName` (_string_) Api Name
*   `dataType` (_string_) Data Type
*   `label` (_string_) Label

### RecipeValidationOutput

Recipe error and validation details.

*   `errorCategory` (_ConnectWavePreviewErrorCategoryEnum_)
*   `errorCode` (_integer_) Error code when previewing a recipe.
*   `errorMessage` (_string_) The error message
*   `newColumnsMetadataForNode` (_object_) New columns metadata for node
    
    Additional properties: `array of RecipeValidationColumnsMetadata`.
    
*   `validationDetails` (_array of RecipeValidationDetail_) Validation details for a recipe node during preview.

### Register

Register node representation

*   `action` (_string_, required) Node action  
    Allowed values: `register`.
*   `parameters` (_RegisterParam_)
*   `sources` (_array of string_) Node sources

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

### RepeaterWidgetCardProperties

Repeater Widget CardProperties Representation

*   `cellSpacingX` (_integer_) Horizontal spacing between grid cells.
*   `cellSpacingY` (_integer_) Vertical spacing between grid cells.
*   `numColumns` (_integer_) number of columns for a repeater grid.
*   `rowHeight` (_ConnectWaveRowHeightEnum_)
*   `selectedStyles` (_CardSelectionStyleParameters_)
*   `styles` (_GridLayoutWidgetStyle_)

### RepeaterWidgetCellProperties

Repeater Widget Cell Properties Representation

*   `parameters` (_any_) cell parameters based on its type.
*   `position` (_GridLayoutWidget_)
*   `type` (_ConnectWaveRepeaterCellTypeEnum_)

### RepeaterWidgetParameters

Repeater widget parameters

*   `cardProperties` (_RepeaterWidgetCardProperties_)
*   `cellProperties` (_object_) Map of repeater cell widget.
    
    Additional properties: `RepeaterWidgetCellProperties`.
    
*   `exploreLink` (_boolean_) Value to indicate whether to display explorer link or not.
*   `headerCellProperties` (_object_) Map of repeater header cell widget.
    
    Additional properties: `RepeaterWidgetCellProperties`.
    
*   `interactions` (_array of Interaction_) Interaction parameters for the widget.
*   `itemsPerRow` (_any_) Number of items/cards per row of repeater widget.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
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
    
*   `showHeader` (_boolean_) Flag to indicate whether to show header in Repeater widget or not.
*   `sortableColumns` (_any_) List of sortable fields for repeater widget.
*   `step` (_string_) Attached step.

### ReplicatedDataflowStatusEnum

WaveBaseDataset Status

Type: `string`.

Allowed values: `Cancelled`, `Checkpoint`, `Dequeued`, `Enqueued`, `Failure`, `Initiated`, `New`, `Serviced`, `Stale`, `Success`, `Warnings`.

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
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `replicatedDataset`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `uuid` (_string_)
    
    The unique identifier for this dataset.
    
    _Available in: v54.0_
    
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
    

### ScheduledItem

Representation for a scheduled item.

Discriminator: `frequency` selects the concrete type.

*   `frequency` (_ConnectScheduleFrequencyTypeEnum_, required)
*   `nextScheduledRun` (_string (date-time)_) The next scheduled runtime.
*   `time` (_ScheduledTime_)

### ScheduledTime

Representation for a scheduled time of day.

*   `hour` (_integer_) Hour of day.
*   `minute` (_integer_) Minute of hour.
*   `timezone` (_ScheduledTimezone_)

### ScheduledTimezone

Information about a time zone.

*   `gmtOffset` (_number (double)_) The signed offset, in hours, from GMT.
*   `name` (_string_) The display name of this time zone.
*   `zoneId` (_string_) The zone ID of this time zone.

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
    

### SelectorWidgetParameters

Valid Selector widget parameters.

*   `absoluteModeEnabled` (_boolean_) Value indicates whether widget has absolute mode enabled.
*   `calendarTypeSwitchingAllowed` (_boolean_) Value indicates whether widget can switch calendar types.
*   `compact` (_boolean_) Value indicating whether the list selector is compact or not.
*   `customFilterPresets` (_array of CustomFilterPresetTypeEnum_) Custom preset filter list. The entries are stored as an array
*   `defaultFiscalMode` (_boolean_) Value indicates default calendar type.
*   `displayMode` (_ConnectWaveSelectorDisplayModeEnum_)
*   `displayTemplate` (_string_) Display template for widget level projection.
*   `expanded` (_boolean_) Value indicating whether the date selector is expanded or not.
*   `exploreLink` (_boolean_) Value indicating whether the list selector has explore link or not.
*   `filterStyle` (_FilterStyle_)
*   `instant` (_boolean_) Value indicating whether the list selector is instant or not.
*   `interactions` (_array of Interaction_) Interaction parameters for this List selector widget.
*   `measureField` (_string_) The measure field this widget is applied on.
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
*   `presetsEnabled` (_boolean_) Value indicates whether widget has presets enabled.
*   `relativeModeEnabled` (_boolean_) Value indicates whether widget has relative mode enabled.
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
*   `title` (_string_) The title of the list selector widget.

### SfdcDigest

SfdcDigest node representation

*   `action` (_string_, required) Node action  
    Allowed values: `sobjectDigest`.
*   `parameters` (_SfdcDigestParams_)
*   `sources` (_array of string_) Node sources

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
    

### SliceDataset

SliceDataset node representation

*   `action` (_string_, required) Node action  
    Allowed values: `sliceDataset`.
*   `parameters` (_SliceDatasetParam_)
*   `sources` (_array of string_) Node sources

### SliceDatasetParam

SliceDataset parameters representation

*   `dateSyntax` (_string_) Node date syntax version
*   `fields` (_array of AddedField_) Fields to either select or drop from resulting dataset.
*   `mode` (_ConnectWaveEltNodeSliceDatasetModeEnum_)
*   `runtime` (_object_) Node runtime parameters
    
    Additional properties: `object`.
    
*   `timezone` (_string_) Node timezone context

### State

State representation

### Step

Represents a single step used in building a dashboard.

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

### TableColumnHeaderTooltip

Table widget column header tooltip.

*   `mode` (_TooltipModeEnum_)
*   `text` (_string_) Tooltip text

### TableWidgetCellParameters

Valid table cell parameters.

*   `alignment` (_ConnectWaveHorizontalAlignmentEnum_)
*   `backgroundColor` (_string_) Cell background color
*   `fontColor` (_string_) Cell font color
*   `fontSize` (_integer_) Cell font size
*   `italic` (_boolean_) Cell font style - italic
*   `textWrap` (_boolean_) Allow text-wrapping for this cell
*   `underline` (_boolean_) Cell text decoration - underline

### TableWidgetParameters

Valid table parameters.

*   `assistiveText` (_string_) table description for screen reader users.
*   `borderColor` (_string_) Outer border color for this table widget
*   `borderWidth` (_integer_) Outer border width for this table widget
*   `cell` (_TableWidgetCellParameters_)
*   `collapsible` (_boolean_) Value indicating whether table is collapsible or not.
*   `columnProperties` (_object_) Column parameters for this table widget.
    
    Additional properties: `ColumnProperties`.
    
*   `columns` (_any_) Columns for widget level projections.
*   `columnSubtotals` (_boolean_) Value indicating whether to display column subtotals or not.
*   `columnTotals` (_boolean_) Value indicating whether to display column totals or not.
*   `customBulkActions` (_array of CustomBulkAction_) Custom bulk actions for this widget.
*   `enableAllDataFetch` (_boolean_) enabling all data fetch for this table widget.
*   `evenRowColor` (_string_) Even row color for this table widget
*   `exploreLink` (_boolean_) Value indicating whether to display exploreLink or not.
*   `fixedColumnWidth` (_integer_) Fixed column width for this table widget
*   `header` (_TableWidgetCellParameters_)
*   `headerProperties` (_object_) Table Column Header Properties.
    
    Additional properties: `HeaderProperties`.
    
*   `innerMajorBorderColor` (_string_) Inner major border color for this table widget
*   `innerMinorBorderColor` (_string_) Inner minor border color for this table widget
*   `interactions` (_array of Interaction_) Interaction parameters for this table widget.
*   `maxColumnWidth` (_integer_) Maximum column width for this table widget
*   `minColumnWidth` (_integer_) Minimum column width for this table widget
*   `mode` (_ConnectWaveTableModeEnum_)
*   `numberOfFrozenColumns` (_any_) Number of frozen columns for this table widget
*   `numberOfLines` (_integer_) Number of lines of text per row for this table widget
*   `oddRowColor` (_string_) Odd row color for this table widget
*   `onboarding` (_array of WidgetOnboarding_)
    
    The value to indicate the widget onboarding content.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `persistActionMenu` (_boolean_) Value to indicate whether to persist widget actions menu or not.
*   `pivoted` (_boolean_) Value indicating whether to display table as pivot.
*   `repeatGroupingRowValues` (_boolean_) Repeat row values in table widget.
*   `rowTotals` (_boolean_) Value indicating whether to display row totals or not.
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
    
*   `showRowIndexColumn` (_boolean_) Show row index column for this table widget
*   `step` (_string_) Step name tied to this widget.
*   `subtotals` (_boolean_) Value indicating whether to display subtotals row or not.
*   `totals` (_boolean_) Value indicating whether to display totals row or not.
*   `verticalPadding` (_integer_) Cell vertical padding for this table widget

### TabStyleParameters

Tab style used to style the tab by navigation widget

*   `backgroundColor` (_string_) Background color for tab
*   `borderColor` (_string_) Border color for tab
*   `borderEdges` (_array of ConnectWaveBorderEdgeTypeEnum_) Border Edges for tab
*   `borderWidth` (_integer_) Border width for tab
*   `textColor` (_string_) Value indicates the text color for selected tab

### TemplateIcons

The icons for an Analytics template.

*   `appBadge` (_AssetReference_)
    
    The badge icon used on any app created from this template.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `templateBadge` (_AssetReference_)
    
    The badge icon used to represent this template in the template configuration wizard.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `templatePreviews` (_array of ImageAssetReference_)
    
    The list of images to display in the carousel on the template detail page when the template is selected in the wizard.
    
    _Available in: v44.0_
    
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
    

### Text

General Text Representation

*   `align` (_ConnectWaveHorizontalAlignmentEnum_)
*   `color` (_string_) Color of the text
*   `fontSize` (_integer_) Font size of the text
*   `label` (_string_) Label for the text

### Tooltip

Tooltip for a widget

*   `content` (_TooltipContent_)
*   `customizeTooltip` (_boolean_) Value indicating whether tooltip is customized or not.
*   `showTitleTooltip` (_boolean_) Value indicating whether title tooltip is shown or not.

### TooltipContent

Tooltip content for a widget

*   `description` (_DynamicData_)
*   `widget` (_TooltipWidget_)

### TooltipModeEnum

Tooltip Modes

Type: `string`.

Allowed values: `Custom`, `Default`, `None`.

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
    

### TooltipWidget

Widget displayed in the tooltip

*   `height` (_any_) Height of the widget in the tooltip.
*   `name` (_string_) Name of the widget in the tooltip.
*   `width` (_any_) Width of the widget in the tooltip.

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
    

### Update

Update node representation

*   `action` (_string_, required) Node action  
    Allowed values: `update`.
*   `parameters` (_UpdateParam_)
*   `sources` (_array of string_) Node sources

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
    
*   `type` (_ConnectWaveUrlWidgetType_)
*   `url` (_string (url)_) Connect uri for the widget.
*   `videoSize` (_string_) Size of the video at which this url points.

### UserCoverage

Output representation of the user coverage GET request

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `coverageJob` (_AssetReference_)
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
    
*   `object` (_AssetReference_)
*   `permissions` (_Permissions_)
    
    The permissions for the current user.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `UserCoverage`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `userCountCoverageUnknown` (_integer_) Number of users not whose coverage was indeterminable because of some error
*   `userCountCovered` (_integer_) Number of users covered by Sharing Inheritance for the given object
*   `userCountNotCovered` (_integer_) Number of users not covered by Sharing Inheritance for the given object
*   `usersNotCovered` (_array of UserCoverageDetail_) A list of objects containing user ids and reasons for users that are not covered

### UserCoverageDetail

Output representation of the sharing inheritance coverage for a given user

*   `descriptorCount` (_integer_) Number of descriptors for the record id
*   `id` (_string_) The 18-character user id
*   `name` (_string_) The name associated with the 18-character user id
*   `reason` (_string_) The reason for the user's coverage status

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

### WaveCollection

Wave collection asset representation.

*   `assetSharingUrl` (_string (url)_, nullable)
    
    The URL for opening this asset in the user interface. This is a form of deep linking. The server examines the link parameters, which can include urlType , assetId , orgId , and loginHost , as well as other optional parameters, and translates as necessary to produce the correct result on the target client. For example, it opens the asset on a desktop client, or mobile if you are on a mobile OS.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `collectionType` (_CollectionTypeEnum_)
*   `color` (_string_) color configured on collection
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
    
*   `isPinned` (_boolean_) boolean to indicate if this collection is pinned for the user or not.
*   `isVisible` (_boolean_) boolean to indicate if this collection is visible for the user or not
*   `itemList` (_WaveCollectionItemList_)
*   `itemsUrl` (_string (url)_) url to get items with in the collection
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
    
*   `pinnedBy` (_CollectionCreatedByTypeEnum_)
*   `pins` (_array of CollectionPin_) pinning rules defined on a collection.
*   `shares` (_array of WaveFolderShare_) sharing rules defined on a collection.
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `Collection`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    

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
*   `folder` (_AssetReference_)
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
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `CollectionItem`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `visibility` (_ConnectWaveAssetVisibilityType_)

### WaveCollectionItemList

Representation for list of collection items.

*   `collectionItems` (_array of WaveCollectionItem_) list of collection items
*   `nextPageToken` (_string_) next page token if there are more records
*   `totalCount` (_integer_) total count of collection items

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
    
*   `attachedFiles` (_array of AssetReference_)
    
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
    
*   `defaultAsset` (_AssetReference_)
    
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
    
*   `icon` (_AssetReference_)
    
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
    
*   `type` (_string_, required) _Available in: v36.0_  
    Allowed values: `WaveFolder`.
*   `url` (_string (url)_)
    
    The asset URL.
    
    _Available in: v36.0_
    
    _Filter group: Small_
    
*   `usageUrl` (_string (url)_) Url to resource usage for application.

### WaveFolderSchedule

An Analytics folder schedule.

*   `dataRefreshSchedule` (_ScheduledItem_)
    
    The reoccurring schedule for performing data refresh for an Analytics app.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_, nullable)
    
    The URL of the schedule.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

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
    

### WidgetParameters

Different applicable parameters a widget can have.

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
    

### XmdDimensionBaseAction

Base Action Representation for a Dimension in an Xmd.

Discriminator: `name` selects the concrete type.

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
    
*   `name` (_string_, required)
    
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
    
*   `name` (_string_, required)
    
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
    
*   `name` (_string_, required)
    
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