---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1822f2d5987bee50e693710a419250b803f00e6d83f3e1d8b39aff7b69b6a398
title: Einstein Discovery REST API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/einstein-discovery/references/generated-api-specs/einstein-discovery.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-discovery/references/einstein-discovery
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c67950a677f3ac7fd2c13be417ec77907fe2c7c8579d3b33453c1e3f3aad833
products:
  - CRM Analytics
---
Einstein Discovery REST API Reference

# Einstein Discovery REST API Reference

Use the Einstein Discovery REST API to make predictions, manage prediction definitions and models, run refresh jobs, and access story data and narratives.

**Version:** 68.0

## Servers

*   `https://{MyDomainName}.my.salesforce.com/services/data/v68.0` API server for your Salesforce org.
    *   ``MyDomainName (default None) Your org's My Domain name, which is used as a subdomain for the URLs that Salesforce uses to serve your org. For example, if your Lightning URL is `https://yourcompanyname.lightning.force.com`, then your My Domain name is `yourcompanyname`. Find your My Domain name and login URL on the My Domain page in Setup, or use the `getMyDomainName()` method in the Apex Domain class.``

## Tags

### Metrics Resources

Returns the metrics collection for Einstein Discovery.

### Model Coefficients Resources

Returns the coefficients for a model.

### Model File Resources

Returns a binary stream of the model file contents.

GET

### Model Metrics Feature Importances Resources

Returns the importance metrics for a specified model.

### Model Metrics Residuals Resources

Returns the metrics residuals for a specified model.

### Model Metrics Resources

Returns the metrics for a specified model.

### Model Resources

Returns a model, updates a model, or deletes a model.

GET DELETE, 50.0 PATCH

### Models Resources

Returns a collection of Einstein Discovery models and creates a model.

### Narrative Resources

Returns the narrative data for an Einstein Discovery story.

### Predict History Resources

Query the history of Einstein Discovery predictions.

### Predict Job Resources

Returns an Einstein Discovery predict job.

### Predict Jobs Resources

Returns a collection of Einstein Discovery predict jobs and creates a predict job.

### Predict Resources

Make an Einstein Discovery prediction.

### Prediction Definition Model Card Resources

Deletes a prediction definition model card.

### Prediction Definition Model Cards Resources

Returns a model card for an Einstein Discovery prediction definition.

### Prediction Definition Model Metrics Resources

Returns a collection of metrics for a prediction definition model.

### Prediction Definition Model Resources

Returns or deletes a model for an Einstein Discovery prediction definition.

### Prediction Definition Models Resources

Returns a collection of Einstein Discovery prediction definition models.

### Prediction Definition Resources

Returns or deletes a prediction definition.

### Prediction Definitions Resources

Returns a collection of Einstein Discovery prediction definitions.

### Refresh Job Refresh Tasks Resources

Returns a collection of refresh tasks for an Einstein Discovery refresh job.

### Refresh Job Resources

Returns an Einstein Discovery refresh job.

### Refresh Jobs Resources

Returns a collection of Einstein Discovery refresh jobs.

### Smart Data Discovery Resources

Lists the top-level resources available for Einstein Discovery.

### Stories Resources

Returns a collection of Einstein Discovery stories.

#### Available Components

*   LWC — [`lightning/analyticSmartDataDiscoveryApi getStories()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-stories.html)

### Story Histories Resources

Returns a collection of Einstein Discovery story history items.

### Story History Query Resources

Runs a query on an Einstein Discovery story history item.

### Story History Resources

Returns a specific Einstein Discovery story history item.

### Story History Summary Resources

Returns a summary for an Einstein Discovery story history item.

### Story Query Resources

Runs a query on the current version of an Einstein Discovery story.

### Story Resources

Returns an Einstein Discovery story.

### Story Summary Resources

Returns a summary for the current version of an Einstein Discovery story.

## Operations

### GET getSmartDataDiscoveryRootDirectory

`GET /smartdatadiscovery`

Operation ID: `getSmartDataDiscoveryRootDirectory`. Tags: Smart Data Discovery Resources.

Describes the URLs to the sub-resources available under /smartdatadiscovery.

Lists the top-level resources available for Einstein Discovery.

_Available in: v46.0_

#### Responses

*   **200** _Directory Item Collection_ A collection of directory items.
    
    Media type: `application/json`. Schema: `DirectoryItemCollection`.
    

### GET getMetricsCollection

`GET /smartdatadiscovery/metrics`

Operation ID: `getMetricsCollection`. Tags: Metrics Resources.

SmartData Discovery org level metrics

Returns the metrics collection for Einstein Discovery.

_Available in: v50.0_

#### Parameters

*   `count` (query, integer)
    
    The count for the collection.
    
    _Available in: v50.0_
    
*   `span` (query, MetricSpanEnum)
    
    The time span for the metrics.
    
    _Available in: v50.0_
    

#### Responses

*   **200** _Smart Data Discovery Metrics Collection_ A collection of Einstein Discovery metrics.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryMetricsCollection`.
    

### GET getAIModelCollection

`GET /smartdatadiscovery/models`

Operation ID: `getAIModelCollection`. Tags: Models Resources.

A collection of SmartData Discovery AI models.

Returns a collection of Einstein Discovery models.

_Available in: v48.0_

#### Parameters

*   `order` (query, SmartDataDiscoverySortOrderEnum)
    
    The sort order for the collection.
    
    _Available in: v48.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of models to be returned.
    
    _Available in: v48.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v48.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v48.0_
    
*   `sort` (query, SmartDataDiscoveryAIModelCollectionSortOrderTypeEnum)
    
    The sort order type for the collection.
    
    _Available in: v48.0_
    
*   `sourceType` (query, SmartDataDiscoveryModelSourceTypeEnum)
    
    Filters the collection by source type.
    
    _Available in: v48.0_
    
*   `status` (query, SmartDataDiscoveryAIModelStatusEnum)
    
    Filters the collection by status.
    
    _Available in: v48.0_
    
*   `storyHistoryId` (query, string)
    
    Filters the collection by story history ID (9B4).
    
    _Available in: v48.0_
    
*   `storyId` (query, string)
    
    Filters the collection by story ID (1Y3).
    
    _Available in: v48.0_
    

#### Responses

*   **200** _Smart Data Discovery AI Model Collection_ A collection of Einstein Discovery AI models.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryAIModelCollection`.
    

### POST postAIModelCollection

`POST /smartdatadiscovery/models`

Operation ID: `postAIModelCollection`. Tags: Models Resources.

A collection of SmartData Discovery AI models.

Creates an Einstein Discovery model.

_Available in: v48.0_

#### Request body

The Einstein Discovery AI model to create or update.

Media type: `application/json`. Schema: `SmartDataDiscoveryAIModelInput`.

#### Responses

*   **200** _Smart Data Discovery AI Model_ An Einstein Discovery AI model to retrieve.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryAIModel`.
    

### GET getAIModel

`GET /smartdatadiscovery/models/{modelId}`

Operation ID: `getAIModel`. Tags: Model Resources.

A SmartData Discovery AI model.

Returns an Einstein Discovery model.

_Available in: v48.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve, update, or delete.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1OT)\\w\*.

#### Responses

*   **200** _Smart Data Discovery AI Model_ An Einstein Discovery AI model to retrieve.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryAIModel`.
    

### DELETE deleteAIModel

`DELETE /smartdatadiscovery/models/{modelId}`

Operation ID: `deleteAIModel`. Tags: Model Resources.

A SmartData Discovery AI model.

Deletes the specified Einstein Discovery model.

_Available in: v48.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve, update, or delete.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1OT)\\w\*.

#### Responses

*   **200** Success

### PATCH patchAIModel

`PATCH /smartdatadiscovery/models/{modelId}`

Operation ID: `patchAIModel`. Tags: Model Resources.

A SmartData Discovery AI model.

Updates the specified Einstein Discovery model.

_Available in: v48.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve, update, or delete.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1OT)\\w\*.

#### Request body (required)

The Einstein Discovery AI model to create or update.

_Available in: v50.0_

Media type: `application/json`. Schema: `object`.

*   `model` (_object_, required)
    
    SmartDataDiscoveryAIModelInput
    
    The model information to update.
    
    Includes all fields of `SmartDataDiscoveryAIModelInput`.
    

#### Responses

*   **200** _Smart Data Discovery AI Model_ An Einstein Discovery AI model to retrieve.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryAIModel`.
    

### GET getAIModelCoefficientCollection

`GET /smartdatadiscovery/models/{modelId}/coefficients`

Operation ID: `getAIModelCoefficientCollection`. Tags: Model Coefficients Resources.

Smart Data Discovery AI Model Coefficients.

Returns a collection of coefficients for an Einstein Discovery model.

_Available in: v55.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve the coefficients for.
    
    _Available in: v55.0_
    
      
    Pattern: ^(1OT)\\w\*.
*   `page` (query, string)
    
    A generated token that indicates the view of model metrics to be returned.
    
    _Available in: v55.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Smart Data Discovery AI Model Coefficient Collection_ A collection of Einstein Discovery AI model coefficients.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryAIModelCoefficientCollection`.
    

### GET getAIModelFile

`GET /smartdatadiscovery/models/{modelId}/file`

Operation ID: `getAIModelFile`. Tags: Model File Resources.

A SmartData Discovery AI Model binary file.

Returns the JSON contents of the Einstein Discovery model file as a binary stream.

_Available in: v49.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve the file for.
    
    _Available in: v49.0_
    
      
    Pattern: ^(1OT)\\w\*.

#### Responses

*   **200** _Streamed Representation_ `StreamedRepresentation`. Returns a binary stream of the JSON contents of the specified file.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    `StreamedRepresentation`. Returns a binary stream of the JSON contents of the specified file.
    
    Type: `string (binary)`.
    

### GET getAIModelMetricsCollection

`GET /smartdatadiscovery/models/{modelId}/metrics`

Operation ID: `getAIModelMetricsCollection`. Tags: Model Metrics Resources.

Smart Data Discovery AI Model Metrics.

Returns the metrics for an Einstein Discovery model.

_Available in: v54.0_

Specific implementations include:

*   Classification metrics
*   Multiclass metrics
*   Regression metrics

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve the metrics for.
    
    _Available in: v54.0_
    
      
    Pattern: ^(1OT)\\w\*.

#### Responses

*   **200** _Abstract Smart Data Discovery AI Model Metrics_ The base Einstein Discovery AI model metric.
    
    Media type: `application/json`. Schema: `AbstractSmartDataDiscoveryAIModelMetrics`.
    

### GET getModelMetricFeatureImportance

`GET /smartdatadiscovery/models/{modelId}/metrics/feature-importances`

Operation ID: `getModelMetricFeatureImportance`. Tags: Model Metrics Feature Importances Resources.

Smart data discovery AI Model metric - feature importances

Returns the feature importance metrics for an Einstein Discovery model.

_Available in: v56.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve the importance metrics.
    
    _Available in: v56.0_
    
      
    Pattern: ^(1OT)\\w\*.

#### Responses

*   **200** _Smart Data Discovery Feature Importance Metric_ An importance metric for a Einstein Discovery model.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryFeatureImportanceMetric`.
    

### GET getAIModelResidualCollection

`GET /smartdatadiscovery/models/{modelId}/metrics/residuals`

Operation ID: `getAIModelResidualCollection`. Tags: Model Metrics Residuals Resources.

Smart Data Discovery AI Model Coefficients.

Returns residual metrics for an Einstein Discovery model.

_Available in: v55.0_

#### Parameters

*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve the metrics residuals for.
    
    _Available in: v55.0_
    
      
    Pattern: ^(1OT)\\w\*.
*   `page` (query, string)
    
    A generated token that indicates the view of metrics residuals to be returned.
    
    _Available in: v55.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Smart Data Discovery AI Model Residual Collection_ A collection of Einstein Discovery AI model residuals.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryAIModelResidualCollection`.
    

### POST postDiscoveryNarrative

`POST /smartdatadiscovery/narrative`

Operation ID: `postDiscoveryNarrative`. Tags: Narrative Resources.

Return the Narrative Data for an EinsteinDiscovery Story. Is passed a narrative input representation as the post body.

Returns the narrative data for an Einstein Discovery story.

_Available in: v51.0_

#### Request body

Media type: `application/json`. Schema: `SmartDataDiscoveryNarrativeInput`.

#### Responses

*   **200** _Smart Data Discovery Narrative Field Collection_ A collection of narrative data for an Einstein Discovery story.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryNarrativeFieldCollection`.
    

### POST postPredict

`POST /smartdatadiscovery/predict`

Operation ID: `postPredict`. Tags: Predict Resources.

Make a prediction.

Makes an Einstein Discovery prediction.

_Available in: v41.0_

For prediction use cases, see [Get Predictions](https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-edd-prediction-service-predict).

#### Parameters

*   `discoveryClient` (query, string) Optional self-identified client id

#### Request body

Media type: `application/json`. Schema: `AbstractSmartDataDiscoveryPredictInput`.

#### Responses

*   **200** _Smart Data Discovery Predict List_ A list of Einstein Discovery predictions.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictList`.
    

### POST postPredictHistory

`POST /smartdatadiscovery/predict-history`

Operation ID: `postPredictHistory`. Tags: Predict History Resources.

Query prediction history.

Queries the history of Einstein Discovery predictions.

_Available in: v56.0_

For use cases, see [Query Prediction History](https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-edd-prediction-service-predict-history).

#### Request body

Media type: `application/json`. Schema: `PredictHistoryInput`.

#### Responses

*   **200** _Predict History Collection_ A collection of historical predictions for a goal.
    
    Media type: `application/json`. Schema: `PredictHistoryCollection`.
    

### GET getPredictJobCollection

`GET /smartdatadiscovery/predict-jobs`

Operation ID: `getPredictJobCollection`. Tags: Predict Jobs Resources.

A collection of SmartData Discovery Predict Jobs.

Returns a collection of Einstein Discovery prediction jobs.

_Available in: v48.0_

#### Responses

*   **200** _Smart Data Discovery Predict Job Collection_ A collection of Einstein Discovery predict jobs.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictJobCollection`.
    

### POST postPredictJobCollection

`POST /smartdatadiscovery/predict-jobs`

Operation ID: `postPredictJobCollection`. Tags: Predict Jobs Resources.

A collection of SmartData Discovery Predict Jobs.

Creates an Einstein Discovery prediction job.

_Available in: v48.0_

For bulk scoring use cases, see [Manage Prediction Jobs](https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-edd-prediction-service-job).

#### Request body

Media type: `application/json`. Schema: `SmartDataDiscoveryPredictJobInput`.

#### Responses

*   **200** _Smart Data Discovery Predict Job_ An Einstein Discovery predict job.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictJob`.
    

### GET getPredictJob

`GET /smartdatadiscovery/predict-jobs/{predictJobId}`

Operation ID: `getPredictJob`. Tags: Predict Job Resources.

A SmartData Discovery Predict Job.

Returns an Einstein Discovery prediction job.

_Available in: v48.0_

#### Parameters

*   `predictJobId` (path, string (Id), required)
    
    The ID of the predict job to retrieve or delete.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1OS)\\w\*.

#### Responses

*   **200** _Smart Data Discovery Predict Job_ An Einstein Discovery predict job.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictJob`.
    

### DELETE deletePredictJob

`DELETE /smartdatadiscovery/predict-jobs/{predictJobId}`

Operation ID: `deletePredictJob`. Tags: Predict Job Resources.

A SmartData Discovery Predict Job.

Deletes the specified Einstein Discovery prediction job.

_Available in: v48.0_

#### Parameters

*   `predictJobId` (path, string (Id), required)
    
    The ID of the predict job to retrieve or delete.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1OS)\\w\*.

#### Responses

*   **200** Success

### PATCH patchPredictJob

`PATCH /smartdatadiscovery/predict-jobs/{predictJobId}`

Operation ID: `patchPredictJob`. Tags: Predict Job Resources.

A SmartData Discovery Predict Job.

Updates the specified Einstein Discovery prediction job.

_Available in: v48.0_

#### Parameters

*   `predictJobId` (path, string (Id), required)
    
    The ID of the predict job to retrieve or delete.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1OS)\\w\*.

#### Request body (required)

The input to update a predict job for Einstein Discovery.

_Available in: v49.0_

Media type: `application/json`. Schema: `object`.

*   `predictJob` (_object_, required)
    
    SmartDataDiscoveryPredictJobUpdateInput
    
    The predict job to update.
    
    Includes all fields of `SmartDataDiscoveryPredictJobUpdateInput`.
    

#### Responses

*   **200** _Smart Data Discovery Predict Job_ An Einstein Discovery predict job.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictJob`.
    

### GET getPredictionDefinitionCollection

`GET /smartdatadiscovery/predictiondefinitions`

Operation ID: `getPredictionDefinitionCollection`. Tags: Prediction Definitions Resources.

A collection of Smart Data Discovery Prediction Definitions.

Returns a collection of Einstein Discovery prediction definitions.

_Available in: v41.0_

#### Parameters

*   `modelSource` (query, SmartDataDiscoveryModelSourceTypeEnum)
    
    The model source type to filter the collection by.
    
    _Available in: v41.0_
    
*   `order` (query, SmartDataDiscoverySortOrderEnum)
    
    The sort order for the collection.
    
    _Available in: v41.0_
    
*   `outcomeField` (query, string)
    
    The outcome field to filter the collection by.
    
    _Available in: v41.0_
    
*   `outcomeGoal` (query, ConnectSmartDataDiscoveryOutcomeGoalEnum)
    
    The outcome goal to filter the collection by.
    
    _Available in: v41.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of models to be returned.
    
    _Available in: v41.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v41.0_
    
*   `predictionType` (query, string)
    
    The prediction type to filter the collection by. Valid values are:
    
    *   `Classification`
    *   `MulticlassClassification`
    *   `Regression`
    *   `Unknown`
    
    _Available in: v41.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v41.0_
    
*   `sort` (query, PredictionDefinitionCollectionSortOrderTypeEnum)
    
    The sort order type for the collection.
    
    _Available in: v41.0_
    
*   `sourceType` (query, SmartDataDiscoveryModelSourceTypeEnum)
    
    Filters the collection by source type.
    
    _Available in: v41.0_
    
*   `status` (query, SmartDataDiscoveryStatusEnum)
    
    Filters the collection by status.
    
    _Available in: v41.0_
    
*   `storyId` (query, string (Id))
    
    Filters the collection by story ID (1Y3).
    
    _Available in: v41.0_
    
*   `subscribedEntity` (query, string)
    
    Filters the collection by subscribed entity.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Smart Data Discovery Prediction Definition Collection_ A collection of Einstein Discovery prediction definitions.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictionDefinitionCollection`.
    

### GET getPredictionDefinition

`GET /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}`

Operation ID: `getPredictionDefinition`. Tags: Prediction Definition Resources.

An Smart Data Discovery prediction definition.

Returns an Einstein Discovery prediction definition.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve or delete.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Smart Data Discovery Prediction Definition_ An Einstein Discovery prediction definition.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryPredictionDefinition`.
    

### DELETE deletePredictionDefinition

`DELETE /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}`

Operation ID: `deletePredictionDefinition`. Tags: Prediction Definition Resources.

An Smart Data Discovery prediction definition.

Deletes an Einstein Discovery prediction definition.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve or delete.
    
    _Available in: v41.0_
    

#### Responses

*   **200** Success

### GET getModelCardCollection

`GET /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/modelcards`

Operation ID: `getModelCardCollection`. Tags: Prediction Definition Model Cards Resources.

A collection of SmartDataDiscovery model cards.

Returns a model card for an Einstein Discovery prediction definition.

_Available in: v51.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve the model card for.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Smart Data Discovery Model Card_ An Einstein Discovery model card.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryModelCard`.
    

### DELETE deleteModelCard

`DELETE /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/modelcards/{modelCardId}`

Operation ID: `deleteModelCard`. Tags: Prediction Definition Model Card Resources.

Einstein Discovery Model Card Resource.

Deletes a prediction definition model card.

_Available in: v51.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to delete the model card from.
    
    _Available in: v41.0_
    
*   `modelCardId` (path, string (Id), required)
    
    The ID of the model card to delete.
    
    _Available in: v41.0_
    
      
    Pattern: ^(1Oc)\\w\*.

#### Responses

*   **200** Success

### GET getModelCollection

`GET /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/models`

Operation ID: `getModelCollection`. Tags: Prediction Definition Models Resources.

A collection of SmartData Discovery models.

Returns a collection of Einstein Discovery prediction definition models.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve the models for.
    
    _Available in: v41.0_
    
*   `status` (query, SmartDataDiscoveryStatusEnum)
    
    Filters the collection by status.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Smart Data Discovery Prediction Definition Collection_ A collection of Einstein Discovery prediction definitions.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryModelCollection`.
    

### POST postModelCollection

`POST /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/models`

Operation ID: `postModelCollection`. Tags: Prediction Definition Models Resources.

A collection of SmartData Discovery models.

Creates a model for the specified Einstein Discovery prediction definition.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve the models for.
    
    _Available in: v41.0_
    

#### Request body (required)

The Einstein Discovery model to create or update.

_Available in: v41.0_

Media type: `application/json`. Schema: `object`.

*   `model` (_object_, required)
    
    SmartDataDiscoveryModelInput
    
    The model to create.
    
    Includes all fields of `SmartDataDiscoveryModelInput`.
    

#### Responses

*   **200** _Smart Data Discovery Model_ An Einstein Discovery model.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryModel`.
    

### GET getModel

`GET /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/models/{modelId}`

Operation ID: `getModel`. Tags: Prediction Definition Model Resources.

An SmartData Discovery model.

Returns a model for an Einstein Discovery prediction definition.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve or delete the model for.
    
    _Available in: v41.0_
    
*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve or delete.
    
    _Available in: v41.0_
    
      
    Pattern: ^(0Ot|1Ot)\\w\*.
*   `historyId` (query, string (Id))  
    Pattern: ^(0Rm)\\w\*.

#### Responses

*   **200** _Smart Data Discovery Model_ An Einstein Discovery model.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryModel`.
    

### DELETE deleteModel

`DELETE /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/models/{modelId}`

Operation ID: `deleteModel`. Tags: Prediction Definition Model Resources.

An SmartData Discovery model.

Deletes a model for an Einstein Discovery prediction definition.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve or delete the model for.
    
    _Available in: v41.0_
    
*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve or delete.
    
    _Available in: v41.0_
    
      
    Pattern: ^(0Ot|1Ot)\\w\*.

#### Responses

*   **200** Success

### PATCH patchModel

`PATCH /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/models/{modelId}`

Operation ID: `patchModel`. Tags: Prediction Definition Model Resources.

An SmartData Discovery model.

Updates a model for the specified Einstein Discovery prediction definition.

_Available in: v41.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve or delete the model for.
    
    _Available in: v41.0_
    
*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve or delete.
    
    _Available in: v41.0_
    
      
    Pattern: ^(0Ot|1Ot)\\w\*.

#### Request body

Media type: `application/json`. Schema: `SmartDataDiscoveryModelInput`.

#### Responses

*   **200** _Smart Data Discovery Model_ An Einstein Discovery model.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryModel`.
    

### GET getModelMetricsCollection

`GET /smartdatadiscovery/predictiondefinitions/{predictionDefinitionIdOrName}/models/{modelId}/metrics`

Operation ID: `getModelMetricsCollection`. Tags: Prediction Definition Model Metrics Resources.

Smart Data Discovery Model Metrics.

Returns a collection of metrics for a prediction definition model.

_Available in: v50.0_

#### Parameters

*   `predictionDefinitionIdOrName` (path, string, required)
    
    The ID or developer name of the prediction definition to retrieve or delete the model for.
    
    _Available in: v41.0_
    
*   `modelId` (path, string (Id), required)
    
    The ID of the model to retrieve or delete.
    
    _Available in: v41.0_
    
      
    Pattern: ^(0Ot|1Ot)\\w\*.
*   `count` (query, integer (int32))
    
    The count of metrics to return.
    
    _Available in: v50.0_
    
*   `span` (query, MetricSpanEnum)
    
    The time span for the metrics.
    
    _Available in: v50.0_
    

#### Responses

*   **200** _Smart Data Discovery Metrics Collection_ A collection of Einstein Discovery metrics.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryMetricsCollection`.
    

### GET getRefreshJobCollection

`GET /smartdatadiscovery/refresh-jobs`

Operation ID: `getRefreshJobCollection`. Tags: Refresh Jobs Resources.

A collection of SmartData Discovery refresh jobs.

Returns a collection of Einstein Discovery refresh jobs.

_Available in: v50.0_

#### Parameters

*   `refreshTargetId` (query, string (Id))  
    Pattern: ^(1OR|1Ot)\\w\*.

#### Responses

*   **200** _Smart Data Discovery Refresh Job Collection_ A collection of Einstein Discovery refresh jobs.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryRefreshJobCollection`.
    

### POST postRefreshJobCollection

`POST /smartdatadiscovery/refresh-jobs`

Operation ID: `postRefreshJobCollection`. Tags: Refresh Jobs Resources.

A collection of SmartData Discovery refresh jobs.

Creates an Einstein Discovery refresh job.

_Available in: v50.0_

#### Request body

Media type: `application/json`. Schema: `SmartDataDiscoveryRefreshJobInput`.

#### Responses

*   **200** Success
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryRefreshJob`.
    

### GET getRefreshJob

`GET /smartdatadiscovery/refresh-jobs/{refreshJobId}`

Operation ID: `getRefreshJob`. Tags: Refresh Job Resources.

A Smart Data Discovery refresh job.

Returns an Einstein Discovery refresh job.

_Available in: v50.0_

#### Parameters

*   `refreshJobId` (path, string (Id), required)
    
    The ID of the refresh job to retrieve.
    
    _Available in: v50.0_
    
      
    Pattern: ^(1OX)\\w\*.

#### Responses

*   **200** _Smart Data Discovery Refresh Job_ An Einstein Discovery refresh job.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryRefreshJob`.
    

### GET getRefreshTaskCollection

`GET /smartdatadiscovery/refresh-jobs/{refreshJobId}/refresh-tasks`

Operation ID: `getRefreshTaskCollection`. Tags: Refresh Job Refresh Tasks Resources.

A collection of SmartData Discovery refresh tasks.

Returns a collection of refresh tasks for an Einstein Discovery refresh job.

_Available in: v50.0_

#### Parameters

*   `refreshJobId` (path, string (Id), required)
    
    The ID of the refresh job to retrieve the refresh tasks for.
    
    _Available in: v50.0_
    
      
    Pattern: ^(1OX)\\w\*.

#### Responses

*   **200** _Smart Data Discovery Refresh Task Collection_ A collection of Einstein Discovery refresh task.
    
    Media type: `application/json`. Schema: `SmartDataDiscoveryRefreshTaskCollection`.
    

### GET getStoryCollection

`GET /smartdatadiscovery/stories`

Operation ID: `getStoryCollection`. Tags: Stories Resources.

Discovery stories.

Returns a collection of Einstein Discovery stories.

_Available in: v48.0_

#### Parameters

*   `folderId` (query, string (Id))
    
    Filters the collection by a CRM Analytics folder ID.
    
    _Available in: v48.0_
    
*   `inputId` (query, string (Id))
    
    Filters the collection by a story input ID.
    
    _Available in: v48.0_
    
*   `page` (query, string)
    
    A generated token that indicates the view of items to be returned.
    
    _Available in: v48.0_
    
*   `pageSize` (query, integer)
    
    The number of items to be returned in a single page. Minimum is 1, maximum is 200, and default is 25.
    
    _Available in: v48.0_
    
*   `q` (query, string)
    
    Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI along with any other special characters.
    
    _Available in: v48.0_
    
*   `scope` (query, AnalysisSetupScopeTypeEnum)
    
    The type of scope.
    
    _Available in: v48.0_
    
*   `sourceType` (query, AnalysisSetupSourceTypeEnum)
    
    The type of the source.
    
    _Available in: v48.0_
    
*   `sourceTypes` (query, array of AnalysisSetupSourceTypeEnum)
    
    A list of source types.
    
    _Available in: v48.0_
    

#### Responses

*   **200** _Story Collection_ A collection of Einstein Discovery stories.
    
    Media type: `application/json`. Schema: `StoryCollection`.
    

### GET getStory

`GET /smartdatadiscovery/stories/{storyId}`

Operation ID: `getStory`. Tags: Story Resources.

Discovery story.

Returns an Einstein Discovery story.

_Available in: v48.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to retrieve.
    
    _Available in: v48.0_
    
      
    Pattern: ^(1Y3)\\w\*.
*   `historyId` (query, string (Id)) Historical version marker  
    Pattern: ^(9B4)\\w\*.

#### Responses

*   **200** _Story_ An Einstein Discovery story.
    
    Media type: `application/json`. Schema: `Story`.
    

### GET getStoryHistoryCollection

`GET /smartdatadiscovery/stories/{storyId}/histories`

Operation ID: `getStoryHistoryCollection`. Tags: Story Histories Resources.

A collection of story histories.

Returns a collection of Einstein Discovery story history items.

_Available in: v48.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to retrieve the history items for.
    
    _Available in: v51.0_
    
      
    Pattern: ^(1Y3)\\w\*.

#### Responses

*   **200** _Asset History Collection_ A collection of asset history items.
    
    Media type: `application/json`. Schema: `AssetHistoryCollection`.
    

### GET getStoryHistory

`GET /smartdatadiscovery/stories/{storyId}/histories/{historyId}`

Operation ID: `getStoryHistory`. Tags: Story History Resources.

Discovery story history.

Returns a specific Einstein Discovery story history item.

_Available in: v51.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to retrieve.
    
    _Available in: v51.0_
    
      
    Pattern: ^(1Y3)\\w\*.
*   `historyId` (path, string (Id), required)
    
    The ID of the story history to retrieve.
    
    _Available in: v51.0_
    
      
    Pattern: ^(9B4)\\w\*.

#### Responses

*   **200** _Story Version_ An Einstein Discovery story version.
    
    Media type: `application/json`. Schema: `StoryVersion`.
    

### POST postStoryHistoryQuery

`POST /smartdatadiscovery/stories/{storyId}/histories/{historyId}/query`

Operation ID: `postStoryHistoryQuery`. Tags: Story History Query Resources.

Query story history insights.

Runs a query on an Einstein Discovery story history item.

_Available in: v52.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to retrieve the history record for.
    
    _Available in: v52.0_
    
      
    Pattern: ^(1Y3)\\w\*.
*   `historyId` (path, string (Id), required)
    
    The ID of the story history to query.
    
    _Available in: v52.0_
    
      
    Pattern: ^(9B4)\\w\*.

#### Request body (required)

The input to query an Einstein Discovery story.

_Available in: v52.0_

Media type: `application/json`. Schema: `object`.

*   `queryPayload` (_object_, required)
    
    StoryQueryInput
    
    The query information.
    
    Includes all fields of `StoryQueryInput`.
    

#### Responses

*   **200** _Story Query_ A query for story insights.
    
    Media type: `application/json`. Schema: `StoryQuery`.
    

### GET getStoryHistorySummary

`GET /smartdatadiscovery/stories/{storyId}/histories/{historyId}/summary`

Operation ID: `getStoryHistorySummary`. Tags: Story History Summary Resources.

Discovery story history summary.

Returns a summary for an Einstein Discovery story history item.

_Available in: v51.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to retrieve the history record for.
    
    _Available in: v51.0_
    
      
    Pattern: ^(1Y3)\\w\*.
*   `historyId` (path, string (Id), required)
    
    The ID of the story history to retrieve the summary for.
    
    _Available in: v51.0_
    
      
    Pattern: ^(9B4)\\w\*.

#### Responses

*   **200** _Story Summary Detail_ The summary detail for a story.
    
    Media type: `application/json`. Schema: `StorySummaryDetail`.
    

### POST postStoryQuery

`POST /smartdatadiscovery/stories/{storyId}/query`

Operation ID: `postStoryQuery`. Tags: Story Query Resources.

Query story insights.

Queries the current version of an Einstein Discovery story.

_Available in: v52.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to query.
    
    _Available in: v52.0_
    
      
    Pattern: ^(1Y3)\\w\*.

#### Request body (required)

The input to query an Einstein Discovery story.

_Available in: v52.0_

Media type: `application/json`. Schema: `object`.

*   `queryPayload` (_object_, required)
    
    StoryQueryInput
    
    The query information.
    
    Includes all fields of `StoryQueryInput`.
    

#### Responses

*   **200** _Story Query_ A query for story insights.
    
    Media type: `application/json`. Schema: `StoryQuery`.
    

### GET getStorySummary

`GET /smartdatadiscovery/stories/{storyId}/summary`

Operation ID: `getStorySummary`. Tags: Story Summary Resources.

Discovery story summary.

Returns a summary for the current version of an Einstein Discovery story.

_Available in: v51.0_

#### Parameters

*   `storyId` (path, string (Id), required)
    
    The ID of the story to retrieve the summary for.
    
    _Available in: v51.0_
    
      
    Pattern: ^(1Y3)\\w\*.

#### Responses

*   **200** _Story Summary Detail_ The summary detail for a story.
    
    Media type: `application/json`. Schema: `StorySummaryDetail`.
    

## Schemas

### DirectoryItemCollection

A collection of directory items.

*   `items` (_string_)
    
    A list of items in the collection and their URLs.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### MetricSpanEnum

Time span of metric.

Type: `string`.

Allowed values: `Day`, `Month`, `SinceLastAction`, `Week`.

### SmartDataDiscoveryMetricsCollection

A collection of Einstein Discovery metrics.

*   `liveMetrics` (_SmartDataDiscoveryLiveMetrics_)
    
    The live metrics from running predictions.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `totalActiveModels` (_integer_)
    
    The total number of active models.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `totalModels` (_integer_)
    
    The total number of models.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `trainingMetrics` (_SmartDataDiscoveryTrainingMetrics_)
    
    The model level metrics from training.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `url` (_integer (url)_)
    
    The URL to get the metrics results.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoverySortOrderEnum

Ordering applied to a resource

Type: `string`.

Allowed values: `Ascending`, `Descending`.

### SmartDataDiscoveryAIModelCollectionSortOrderTypeEnum

Type of sort order to be applied to a AI Model Collection representation

Type: `string`.

Allowed values: `CreatedDate`, `Description`, `Name`, `PredictionFieldName`, `PredictionType`, `RuntimeType`.

### SmartDataDiscoveryModelSourceTypeEnum

The source type of the AI model.

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Discovery`, `UserUpload`.

### SmartDataDiscoveryAIModelStatusEnum

The model status.

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Disabled`, `Enabled`, `UploadCompleted`, `UploadFailed`, `Uploading`, `Validating`, `ValidationCompleted`, `ValidationFailed`.

### SmartDataDiscoveryAIModelCollection

A collection of Einstein Discovery AI models.

*   `models` (_array of SmartDataDiscoveryAIModel_)
    
    The list of AI models available to the current user.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of results.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of items in the collection.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAIModelInput

The Einstein Discovery AI model to create or update.

*   `description` (_string_)
    
    The description for the AI model.
    
    _Available in: v48.0_
    
*   `input` (_AbstractSmartDataDiscoveryModelRuntimeInput_, required)
    
    The runtime for the AI model. Valid runtimes are:
    
    *   Smart Data Discovery Discovery Model Runtime Input
    *   Smart Data Discovery H2O Model Runtime Input
    *   Smart Data Discovery ScikitLearn 120 Model Runtime Input
    *   Smart Data Discovery TensorFlow 27 Model Runtime Input
    *   Smart Data Discovery TensorFlow Model Runtime Input
    
    _Available in: v48.0_
    
*   `label` (_string_)
    
    The label for the AI model.
    
    _Available in: v48.0_
    
*   `modelFields` (_array of AbstractSmartDataDiscoveryModelFieldInput_, required)
    
    The list of model fields for the AI model. Valid values are:
    
    *   SmartDataDiscoveryModelFieldDateInput
    *   SmartDataDiscoveryModelFieldNumericInput
    *   SmartDataDiscoveryModelFieldTextInput
    
    _Available in: v48.0_
    
*   `modelRuntime` (_AbstractSmartDataDiscoveryModelRuntimeInput_)
*   `name` (_string_, required)
    
    The developer name for the AI model.
    
    _Available in: v48.0_
    
*   `predictedField` (_string_)
    
    The field name that the AI model is trying to predict.
    
    _Available in: v48.0_
    
*   `predictionProperty` (_AbstractSmartDataDiscoveryPredictionPropertyInput_)
    
    The prediction property of the AI model. Valid prediction properties are:
    
    *   Smart Data Discovery Classification Prediction Property Input
    *   Smart Data Discovery Multiclass Classification Prediction Property Input
    *   Smart Data Discovery Regression Prediction Property Input
    
    _Available in: v48.0_
    
*   `status` (_string_)
    
    SmartDataDiscoveryAIModelStatusEnum
    
    The status of the AI model.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Disabled`, `Enabled`, `UploadCompleted`, `UploadFailed`, `Uploading`, `Validating`, `ValidationCompleted`, `ValidationFailed`.
*   `transformations` (_array of SmartDataDiscoveryAIModelTransformationInput_)
    
    A list of transformations associated with this AI model.
    
    _Available in: v48.0_
    
*   `validationResult` (_object_)
    
    The validation result of the AI model.
    
    _Available in: v50.0_
    

### SmartDataDiscoveryAIModel

An Einstein Discovery AI model to retrieve.

*   `coefficientsUrl` (_string (url)_)
    
    The coefficients URL for the AI model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user that created the AI model
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The date on which the AI model was created.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    The description for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `input` (_AbstractSmartDataDiscoveryAIModelSource_)
    
    The input source for the AI model. Valid data properties are:
    
    *   Smart Data Discovery AI Model Discovery Source
    *   Smart Data Discovery AI Model User Upload Source
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified the AI model
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The date on which the AI model was last modified.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `metricsUrl` (_string (url)_)
    
    The metrics URL for the AI model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `modelFields` (_array of AbstractSmartDataDiscoveryModelField_)
    
    The list of model fields for the AI model. Valid values are:
    
    *   SmartDataDiscoveryModelFieldDate
    *   SmartDataDiscoveryModelFieldNumeric
    *   SmartDataDiscoveryModelFieldText
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `modelFileUrl` (_string (url)_)
    
    The file URL for the AI model.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `modelRuntime` (_AbstractSmartDataDiscoveryModelRuntime_)
    
    The run time model for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace for the AI model.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `predictedField` (_string_)
    
    The predicted field name for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `predictionProperty` (_AbstractSmartDataDiscoveryPredictionProperty_)
    
    The prediction property for the AI model. Valid prediction properties are:
    
    *   Smart Data Discovery Classification Prediction Property
    *   Smart Data Discovery Multiclass Classification Prediction Property
    *   Smart Data Discovery Regression Classification Prediction Property
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryAIModelStatusEnum
    
    The model status.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Disabled`, `Enabled`, `UploadCompleted`, `UploadFailed`, `Uploading`, `Validating`, `ValidationCompleted`, `ValidationFailed`.
*   `transformations` (_array of SmartDataDiscoveryAIModelTransformation_)
    
    The list of transformations associated with the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `validationResult` (_object_)
    
    The validation result for the AI model, when available.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    

### SmartDataDiscoveryAIModelCoefficientCollection

A collection of Einstein Discovery AI model coefficients.

*   `coefficients` (_array of SmartDataDiscoveryPredictCondition_)
    
    The list of coefficients for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of results.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of items in the collection.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryAIModelMetrics

The base Einstein Discovery AI model metric.

Discriminator: `predictionType` selects the concrete type. Mapping: `Classification` → `SmartDataDiscoveryAIModelClassificationMetrics`, `MulticlassClassification` → `AbstractSmartDataDiscoveryAIModelMetrics`, `Regression` → `SmartDataDiscoveryAIModelRegressionMetrics`, `Unknown` → `AbstractSmartDataDiscoveryAIModelMetrics`.

One of: `SmartDataDiscoveryAIModelClassificationMetrics`, `SmartDataDiscoveryAIModelRegressionMetrics`, `AbstractSmartDataDiscoveryAIModelMetrics`.

*   `auc` (_number (double)_)
    
    The AUC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `dataSegmentsUrl` (_string (url)_)
    
    The URL to the data segments metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `falseNegativeRate` (_number (double)_)
    
    The false negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `falsePositiveRate` (_number (double)_)
    
    The false positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `featureImportancesUrl` (_string (url)_)
    
    The URL to the feature importances metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `gini` (_number (double)_)
    
    The GINI for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mae` (_number (double)_)
    
    The MAE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mcc` (_number (double)_)
    
    The MCC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `MulticlassClassification`.
*   `residualsUrl` (_string (url)_)
    
    The residuals URL for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `rmse` (_number (double)_)
    
    The RMSE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rsquared` (_number (double)_)
    
    The R Squared for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `trueNegativeRate` (_number (double)_)
    
    The true negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `truePositiveRate` (_number (double)_)
    
    The true positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the metrics
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryFeatureImportanceMetric

An importance metric for a Einstein Discovery model.

*   `featureImportance` (_array of ModelFieldLabelMetrics_)
    
    The list of importance metrics.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to the importance metrics.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAIModelResidualCollection

A collection of Einstein Discovery AI model residuals.

*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of results.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `residuals` (_array of SmartDataDiscoveryAIModelResidual_)
    
    The list of residuals for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of items in the collection.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativeInput

The Einstein Discovery story narrative to retrieve.

*   `includeWarnings` (_boolean_)
    
    Indicates whether the warning data should be included ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
*   `narrative` (_string_)
    
    The narrative to return data for.
    
    _Available in: v51.0_
    
*   `query` (_SmartDataDiscoveryNarrativeQueryInput_, required)
    
    The query body containing the information for generating the narrative.
    
    _Available in: v51.0_
    
*   `story` (_AssetReferenceInput_, required)
    
    The story to use for generating the narrative.
    
    _Available in: v51.0_
    
*   `storyId` (_string_, required)
    
    The ID of the story to use for generating the narrative.
    
    _Available in: v51.0_
    
*   `type` (_string_, required)
    
    The type of the narrative source.
    
    _Available in: v51.0_
    

### SmartDataDiscoveryNarrativeFieldCollection

A collection of narrative data for an Einstein Discovery story.

*   `postBody` (_SmartDataDiscoveryNarrativePostBody_)
    
    The live metrics from running predictions.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `results` (_array of SmartDataDiscoveryNarrativeField_)
    
    The list of fields for the narrative.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryPredictInput

The base predict input for Einstein Discovery.

Discriminator: `type` selects the concrete type. Mapping: `RawData` → `SmartDataDiscoveryPredictRawDataInput`, `RecordOverrides` → `SmartDataDiscoveryPredictRecordOverridesInput`, `Records` → `SmartDataDiscoveryPredictRecordsInput`.

One of: `SmartDataDiscoveryPredictRawDataInput`, `SmartDataDiscoveryPredictRecordOverridesInput`, `SmartDataDiscoveryPredictRecordsInput`.

*   `columnNames` (_array of string_)
    
    A comma-separated list of column names representing the columns that the model analyzes.
    
    _Available in: v44.0_
    
*   `discoveryClient` (_string_, required)
    
    The discovery client.
    
    _Available in: v41.0_
    
*   `entityId` (_string_)
    
    The entity ID to run a prediction on.
    
    _Available in: v43.0_
    
*   `exploratoryValues` (_object_)
    
    A map of data values.
    
    _Available in: v43.0_
    
    Additional properties: `string`.
    
*   `model` (_AssetReferenceInput_, required)
    
    The model for the predict
    
    _Available in: v48.0_
    
*   `predict` (_string_, required)
    
    The predict information. Valid values are:
    
    *   SmartDataDiscoveryPredictInput
    *   SmartDataDiscoveryPredictRawDataInput
    *   SmartDataDiscoveryPredictRecordOverridesInput
    *   SmartDataDiscoveryPredictRecordInput
    
    _Available in: v41.0_
    
*   `predictionDefinition` (_string_, required)
    
    The prediction definition ID for the predict.
    
    _Available in: v44.0_
    
*   `predictionDefinitionId` (_string_)
    
    The model ID to use for the prediction.
    
    _Available in: v43.0_
    
*   `records` (_array of string_) Records List
*   `rows` (_array of SmartDataDiscoveryPredictNestedRowListObject_)
    
    A list of row names and values.
    
    _Available in: v44.0_
    
*   `settings` (_SmartDataDiscoveryPredictSettingsInput_)
    
    The settings to control the predict output.
    
    _Available in: v46.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryPredictTypeEnum
    
    The predict type. Valid values are:
    
    *   `RawData` (Represent rows within a two-dimensional array of row values)
    *   `RecordOverrides` (Represent records using Salesforce record Ids. Optionally override or append individual records with an array of row values)
    *   `Records` (Represent rows using Salesforce record Ids associated with the `subscribedEntity` of the prediction definition)
    
    _Available in: v44.0_
    
      
    Allowed values: `RawData`, `RecordOverrides`, `Records`.

### SmartDataDiscoveryPredictList

A list of Einstein Discovery predictions.

*   `aggregatePredictions` (_array of AbstractSmartDataDiscoveryAggregatePrediction_)
    
    A list of aggregate prediction results. Valid values are:
    
    *   SmartDataDiscoveryAggregatePrediction
    *   SmartDataDiscoveryAggregatePredictionError
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `predictionDefinition` (_string_)
    
    The ID of the prediction definition used to make the prediction.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `predictions` (_array of AbstractSmartDataDiscoveryPrediction_)
    
    A list of predictions. Valid values are:
    
    *   SmartDataDiscoveryPrediction
    *   SmartDataDiscoveryPredictionError
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    SmartDataDiscoveryPredictionTypeEnum
    
    The prediction type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`, `MulticlassClassification`, `Regression`, `Unknown`.
*   `settings` (_SmartDataDiscoveryPredictSettings_)
    
    The settings used for improvements.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### PredictHistoryInput

The query input for prediction history.

*   `goalId` (_string (Id)_, required)
    
    The ID of the goal.
    
    _Available in: v56.0_
    
*   `predictHistory` (_string_, required)
    
    The input for the predict history query.
    
    _Available in: v56.0_
    
*   `range` (_PredictHistoryRangeInput_, required)
    
    The range for the prediction history query.
    
    _Available in: v56.0_
    
*   `targets` (_array of string_)
    
    The list of targets to query.
    
    _Available in: v56.0_
    

### PredictHistoryCollection

A collection of historical predictions for a goal.

*   `goal` (_AssetReference_)
    
    The prediction goal.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `history` (_array of PredictHistory_)
    
    The prediction history.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `range` (_PredictHistoryRange_)
    
    The range used to query the prediction history.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictJobCollection

A collection of Einstein Discovery predict jobs.

*   `predictJobs` (_array of SmartDataDiscoveryPredictJob_)
    
    A list of predict jobs available to the current user.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total size of the items in the collection.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `url` (_integer (url)_)
    
    The URL to get the predict job results.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictJobInput

The predict job input for Einstein Discovery.

*   `filters` (_SmartDataDiscoveryComplexFilterInput_)
*   `label` (_string_, required)
    
    The label for the scoring job.
    
    _Available in: v48.0_
    
*   `predictionDefinition` (_AssetReferenceInput_, required)
    
    The ID of the prediction definition for the scoring job.
    
    _Available in: v48.0_
    
*   `predictJob` (_string_, required)
    
    The predict job information.
    
    _Available in: v48.0_
    
*   `useTerminalStateFilter` (_boolean_)
    
    Indicates whether the job should score any record NOT matching the terminal state filter on the goal ( `true` ) or not ( `false` ).
    
    _Available in: v49.0_
    

### SmartDataDiscoveryPredictJob

An Einstein Discovery predict job.

*   `batchSize` (_integer_)
    
    The number of records processed per batch.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `failedRecords` (_integer_)
    
    The total number of records that failed to process.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `filters` (_array of SmartDataDiscoveryFilter_)
    
    A list of filters applied to determine whether a row was scored by the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The extended message for the status of the predict job, if available.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name of the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `predictionDefinition` (_AssetReference_)
    
    The prediction definition information for the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `processedRecords` (_integer_)
    
    The total number of records that processed, including failures.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryPredictJobStatusEnum
    
    The status of the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `Completed`, `Failed`, `InProgress`, `NotStarted`, `Paused`.
*   `subscribedEntity` (_string_)
    
    The entity the predict job is subscribed to.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `totalRecords` (_integer_)
    
    The total number of records that processed.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `useTerminalStateFilter` (_boolean_)
    
    Indicates whether the job scored any record NOT matching the terminal state filter on the goal ( `true` ) or not ( `false` ).
    
    _Available in: v49.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictJobUpdateInput

The input to update a predict job for Einstein Discovery.

*   `status` (_string_, required)
    
    SmartDataDiscoveryPredictJobStatusEnum
    
    The status of the predict job.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `Completed`, `Failed`, `InProgress`, `NotStarted`, `Paused`.

### ConnectSmartDataDiscoveryOutcomeGoalEnum

Enumeration of Outcome Goals supported for prediction Definition in Smart Data Discovery

Type: `string`.

Allowed values: `Maximize`, `Minimize`, `None`.

### PredictionDefinitionCollectionSortOrderTypeEnum

Type of sort order to be applied to a Prediction Definition Collection representation

Type: `string`.

Allowed values: `LastUpdate`, `Name`, `OutcomeFieldLabel`, `PredictionType`, `SubscribedEntity`.

### SmartDataDiscoveryStatusEnum

The status of the prediction definition.

_Available in: v46.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Disabled`, `Enabled`.

### SmartDataDiscoveryPredictionDefinitionCollection

A collection of Einstein Discovery prediction definitions.

*   `nextPageUrl` (_string (url)_)
    
    The URL to get the next page of results.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `predictionDefinitions` (_array of SmartDataDiscoveryPredictionDefinition_)
    
    The list of prediction definitions.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of items in the collection.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictionDefinition

An Einstein Discovery prediction definition.

*   `countOfActiveModels` (_integer_)
    
    The number of active models currently present for the prediction model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `countOfModels` (_integer_)
    
    The number of all models currently present for the prediction model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `mappedOutcomeField` (_integer_)
    
    The mapped outcome field for Salesforce.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `modelsUrl` (_string (url)_)
    
    The URL for the prediction definition's models.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name of the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The qualified namespace of the prediction definition.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `ninetyDayWarningCount` (_integer_)
    
    The total number of warnings for the prediction model over the last 90 days.
    
    _Available in: v50.0_
    
*   `ninetyDayWarningsCount` (_integer_) The total number of warnings for the Prediction Definition during the last 90 days
*   `outcome` (_SmartDataDiscoveryPredDefOutcomeField_)
    
    The outcome information of the prediction definition.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    SmartDataDiscoveryPredictionTypeEnum
    
    The prediction type.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`, `MulticlassClassification`, `Regression`, `Unknown`.
*   `pushbackField` (_SmartDataDiscoveryPushbackField_)
    
    The pushback of the prediction definition.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `pushbackType` (_string_)
    
    SmartDataDiscoveryPushbackTypeEnum
    
    The pushback type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AiRecordInsight`, `Direct`.
*   `refreshConfig` (_SmartDataDiscoveryRefreshConfig_)
    
    The refresh configuration of the prediction definition.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryStatusEnum
    
    The status of the prediction definition.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Disabled`, `Enabled`.
*   `subscribedEntity` (_string_)
    
    The entity the prediction definition is subscribed to.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `terminalStateFilter` (_SmartDataDiscoveryFilterList_)
    
    The terminal state filter of the prediction definition.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `totalPredictionsCount` (_integer_)
    
    The total number of predictions for the prediction definition.
    
    _Available in: v50.0_
    
*   `totalWarningsCount` (_integer_)
    
    The total number of warnings for the prediction definition.
    
    _Available in: v50.0_
    
*   `url` (_string (url)_)
    
    The URL for the prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryModelCard

An Einstein Discovery model card.

*   `contact` (_SmartDataDiscoveryContact_)
    
    The contact person for the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `sections` (_object_)
    
    A map of the user customizable description for the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `url` (_string (url)_)
    
    The URL for the model card.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryModelCollection

A collection of Models.

*   `models` (_array of SmartDataDiscoveryModel_) List of models available to the current user.
*   `totalSize` (_integer_) Gets the total count of the elements in the collection.
*   `url` (_string (url)_) URL to get the collection.

### SmartDataDiscoveryModelInput

The Einstein Discovery model to create or update.

*   `analysis` (_AssetReferenceInput_)
    
    The analysis connected with the given model.
    
    _Available in: v46.0_
    
*   `classificationThreshold` (_AbstractClassificationThresholdInput_, required)
    
    The classification threshold for the model. Valid values are:
    
    *   BinaryClassificationThresholdInput
    
    _Available in: v48.0_
    
*   `customizableFactors` (_array of SmartDataDiscoveryCustomizableFieldInput_)
    
    A list of customizable top factors for the model.
    
    _Available in: v57.0_
    
*   `fieldMapping` (_array of SmartDataDiscoveryFieldMappingInput_, required)
    
    A list mapping the model fields to Salesforce fields.
    
    _Available in: v48.0_
    
*   `filterList` (_SmartDataDiscoveryComplexFilterInput_, required)
    
    A list of filters used to determine whether a row can be evaluated by this model.
    
    _Available in: v41.0_
    
*   `isRefreshEnabled` (_boolean_)
    
    Indicates whether this model is included in the refresh schedule ( `true` ) or not ( `false` ).
    
    _Available in: v50.0_
    
*   `label` (_string_, required)
    
    The label of the model.
    
    _Available in: v41.0_
    
*   `model` (_AssetReferenceInput_, required)
    
    A ID for the associated AI model.
    
    _Available in: v48.0_
    
*   `name` (_string_)
    
    The developer name of the model.
    
    _Available in: v41.0_
    
*   `prescribableFields` (_array of SmartDataDiscoveryPrescribableFieldInput_, required)
    
    A list of the prescribable fields for the model.
    
    _Available in: v48.0_
    
*   `sortOrder` (_integer_, required)
    
    A unique number indicating the order in which this model's filters are evaluated compared to all other models in the parent prediction definition.
    
    _Available in: v41.0_
    
*   `status` (_string_, required)
    
    SmartDataDiscoveryStatusEnum
    
    The status of the model.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Disabled`, `Enabled`.
*   `transformationOverrides` (_array of AbstractSmartDataDiscoveryTransformationOverrideInput_, required)
    
    A list of the transformation overrides for the model. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Override Input
    
    _Available in: v48.0_
    

### SmartDataDiscoveryModel

An Einstein Discovery model.

*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The classification threshold for the model. Valid values are:
    
    *   BinaryClassificationThreshold
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `customizableFactors` (_array of SmartDataDiscoveryCustomizableField_)
    
    A list of customizable top factors for the model.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `fieldMappingList` (_array of SmartDataDiscoveryFieldMapping_)
    
    A list mapping the model fields to Salesforce fields.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `filters` (_array of SmartDataDiscoveryFilter_)
    
    A list of filters used to determine whether this model should be applied to a record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `historyUrl` (_string (url)_)
    
    The URL for the model history.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `isRefreshEnabled` (_boolean_)
    
    Indicates whether this model is included in the refresh schedule ( `true` ) or not ( `false` ).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `model` (_AssetReference_)
    
    A ID for the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `modelType` (_string_)
    
    The type of the model.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name of the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `predictionDefinitionUrl` (_string (url)_)
    
    The URL to the prediction definition for the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `prescribableFields` (_array of SmartDataDiscoveryPrescribableField_)
    
    A list of the prescribable fields for the model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sortOrder` (_integer_)
    
    A unique number indicating the order in which this model's filters are evaluated compared to all other models in the parent prediction definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryStatusEnum
    
    The status of the model.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Disabled`, `Enabled`.
*   `story` (_AssetReference_)
    
    A story asset reference information.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `transformationOverrides` (_array of AbstractSmartDataDiscoveryTransformationOverride_)
    
    A list of the transformation overrides for the model. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Override
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the model.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryRefreshJobCollection

A collection of Einstein Discovery refresh jobs.

*   `refreshJobs` (_array of SmartDataDiscoveryRefreshJob_)
    
    The list of refresh jobs available to the current user.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of items in the collection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryRefreshJobInput

SmartData Discovery Refresh Job Input Representation

*   `refreshTarget` (_AssetReferenceInput_)
*   `status` (_SmartDataDiscoveryRefreshJobStatusEnum_)

### SmartDataDiscoveryRefreshJob

An Einstein Discovery refresh job.

*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `endTime` (_string (date)_)
    
    The end time of the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The extended message for the status of the refresh job, if available.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `refreshTarget` (_AssetReference_)
    
    The refresh target for the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `refreshTasksUrl` (_string (url)_)
    
    The URL to the refresh tasks collection for the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `startTime` (_string (date)_)
    
    The start time of the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryRefreshJobStatusEnum
    
    The status of the refresh job. Valid values are:
    
    *   `Cancelled`
    *   `CompletedWithWarnings`
    *   `Failure`
    *   `NoRunnableTask`
    *   `NotStarted`
    *   `Running`
    *   `ScoringJobFailed`
    *   `Success`
    *   `UserNotFound`
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Cancelled`, `CompletedWithWarnings`, `Failure`, `NoRunnableTasks`, `NotStarted`, `Running`, `ScoringJobFailed`, `Success`, `UserNotFound`.
*   `type` (_string_)
    
    SmartDataDiscoveryRefreshJobTypeEnum
    
    The type of the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Scheduled`, `UserTriggered`.
*   `url` (_string (url)_)
    
    The URL for the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryRefreshTaskCollection

A collection of Einstein Discovery refresh task.

*   `refreshTasks` (_array of SmartDataDiscoveryRefreshTask_)
    
    The list of refresh task available to the current user.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total count of items in the collection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL to get the collection.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AnalysisSetupScopeTypeEnum

Type of scope to be applied to a collection resource representation

Type: `string`.

Allowed values: `CreatedByMe`, `SharedWithMe`.

### AnalysisSetupSourceTypeEnum

The source type of the analysis.

_Available in: v45.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AnalyticsDataset`, `LiveDataset`, `Report`.

### StoryCollection

A collection of Einstein Discovery stories.

*   `nextPageUrl` (_integer (url)_)
    
    The URL to get the next page of items for the collection.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `stories` (_array of Story_)
    
    A list of stories available to the current user.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total size of the items in the collection.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `url` (_integer (url)_)
    
    The URL to get the predict job results.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### Story

An Einstein Discovery story.

*   `autopilot` (_Autopilot_)
    
    The autopilot settings for the story.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The threshold for classification predictions for the story. Valid values are:
    
    *   BinaryClassificationThreshold
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the prediction definition.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the prediction definition.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `errorCode` (_integer_)
    
    The diagnostic error code for the story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `fields` (_array of AbstractFieldConfiguration_)
    
    A list of field configurations for the story. Valid values are:
    
    *   DateFieldConfiguration
    *   NumericFieldConfiguration
    *   TextFieldConfiguration
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference_)
    
    The analytics folder the story belongs to.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `historiesUrl` (_string (url)_)
    
    The URL for the story's history items.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `input` (_AbstractStorySource_)
    
    The input data for the story. Valid values are:
    
    *   AnalyticsDatasetSource
    *   ReportSource
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `inputProfile` (_AssetReference_)
    
    The statistical summary of the input data.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified the story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `lastSuccessfulVersion` (_StoryVersionReference_)
    
    The mapped outcome field for Salesforce.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The informational message related to the story generation.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `modelConfiguration` (_SmartDataDiscoveryModelConfiguration_)
*   `modelsConfiguration` (_SmartDataDiscoveryModelConfiguration_)
    
    The model configuration for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name of the story.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The qualified namespace of the story.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `outcome` (_SmartDataDiscoveryOutcome_)
    
    The selected outcome of the generated story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `runId` (_string (Id)_)
    
    The run ID for fetching the story insights.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `setup` (_object_)
    
    A map of the setup information for the story, including names, action variables, model settings, variables, and outcomes.
    
    _Available in: v46.0_
    
    _Filter group: Big_
    
    Additional properties: `object`.
    
*   `status` (_string_)
    
    AnalysisSetupStatusEnum
    
    The current status of the story.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Autopilot`, `DoneDescriptive`, `DoneFeatureEngineering`, `DoneModelMetrics`, `DonePredictive`, `Draft`, `Failed`, `Fetching`, `GenerateSetup`, `InProgress`, `Postprocessing`, `Preprocessing`, `Queued`, `QueuedForFetching`, `QueuedForPostprocessing`, `RequestToDelete`, `Resizing`, `RetryPreprocessing`, `RunningDescriptive`, `RunningFeatureEngineering`, `RunningModelMetrics`, `RunningPredictive`, `Success`, `TimedOut`, `Waiting`.
*   `transformations` (_array of AbstractSmartDataDiscoveryTransformation_)
    
    A list of field transformation. Valid values in the list are:
    
    *   Smart Data Discovery Categorical Imputation Transformation Input
    *   Smart Data Discovery Extract Day Of Week Transformation Input
    *   Smart Data Discovery Extract Month Of Year Transformation Input
    *   Smart Data Discovery Free Text Clustering Transformation Input
    *   Smart Data Discovery Numerical Imputation Transformation Input
    *   Smart Data Discovery Projected Predictions Transformation Input
    *   Smart Data Discovery Sentiment Analysis Transformation Input
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the story.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `validationConfiguration` (_AbstractSmartDataDiscoveryValidationConfiguration_)
    
    The validation configuration for the story. Valid values are:
    
    *   Validation Dataset
    *   Validation Ratio
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### AssetHistoryCollection

Representation for Wave asset history

*   `histories` (_array of AssetHistory_)
    
    The list of asset histories.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_) URL to get the next page of contents in the collection.
*   `totalSize` (_integer_) Gets the total count of the elements in the collection irrespective of the page.
*   `url` (_string (url)_) URL to get the collection.

### StoryVersion

An Einstein Discovery story version.

*   `alertsUrl` (_string (url)_)
    
    The URL for the alerts for this story version.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The threshold for classification. Valid values are:
    
    *   Binary Classification Threshold
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created this story version.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the story version.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    The description of the story version.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `errorCode` (_integer_)
    
    The error code for the story version, if any.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `fields` (_array of AbstractFieldConfiguration_)
    
    A list of field configurations. Valid values are:
    
    *   DateFieldConfiguration
    *   NumericFieldConfiguration
    *   TextFieldConfiguration
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `folder` (_AssetReference_)
    
    The folder that the story version belongs to.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the story version.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `input` (_AbstractStorySource_)
    
    The source for the story version. Valid values are:
    
    *   AnalyticsDatasetSource
    *   ReportSource
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `inputProfile` (_AssetReference_)
    
    The statistical summary of the input data.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `insights` (_array of SmartDataDiscoveryInsight_)
    
    A list of insights associated with this story version.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the story version.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `lastModifiedBy` (_SmartDataDiscoveryUser_)
    
    The user who last modified this story version.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date)_)
    
    The last modified date of the story version.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message for the story version, if any.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `modelConfiguration` (_SmartDataDiscoveryModelConfiguration_)
    
    The model configuration for the story version.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `outcome` (_SmartDataDiscoveryOutcome_)
    
    The field on which analysis is performed and its attributes.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `parent` (_AssetReference_)
    
    The parent of the story version, when it is created from an existing story.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `processedRowCount` (_integer_)
    
    The number of rows processed in building the analysis.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `samplingStrategy` (_string_)
    
    AnalysisSamplingStrategyEnum
    
    The sampling strategy associated with the story version.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Discovery`, `None`, `Random`.
*   `setup` (_object_)
    
    A map of the JSON containing information about the setup menu, names, action variables, model settings, variables, and outcomes.
    
    _Available in: v44.0_
    
    _Filter group: Big_
    
    Additional properties: `object`.
    
*   `status` (_string_)
    
    AnalysisSetupStatusEnum
    
    The current status of the analysis.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Autopilot`, `DoneDescriptive`, `DoneFeatureEngineering`, `DoneModelMetrics`, `DonePredictive`, `Draft`, `Failed`, `Fetching`, `GenerateSetup`, `InProgress`, `Postprocessing`, `Preprocessing`, `Queued`, `QueuedForFetching`, `QueuedForPostprocessing`, `RequestToDelete`, `Resizing`, `RetryPreprocessing`, `RunningDescriptive`, `RunningFeatureEngineering`, `RunningModelMetrics`, `RunningPredictive`, `Success`, `TimedOut`, `Waiting`.
*   `transformations` (_array of AbstractSmartDataDiscoveryTransformation_)
    
    A list of field transformation. Valid values in the list are:
    
    *   Smart Data Discovery Categorical Imputation Transformation Input
    *   Smart Data Discovery Extract Day Of Week Transformation Input
    *   Smart Data Discovery Extract Month Of Year Transformation Input
    *   Smart Data Discovery Free Text Clustering Transformation Input
    *   Smart Data Discovery Numerical Imputation Transformation Input
    *   Smart Data Discovery Projected Predictions Transformation Input
    *   Smart Data Discovery Sentiment Analysis Transformation Input
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the story version.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `validationConfiguration` (_AbstractSmartDataDiscoveryValidationConfiguration_)
    
    The validation configuration for the story. Valid values are:
    
    *   Validation Dataset
    *   Validation Ratio
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `validationInput` (_AbstractStorySource_)
    
    The analysis source for the validation dataset. Valid values are:
    
    *   AnalyticsDatasetSource
    *   ReportSource
    
    _Available in: v53.0_
    
    _Filter group: Small_
    

### StoryQueryInput

The input to query an Einstein Discovery story.

*   `filters` (_array of AbstractStoryDataPropertyInput_, required)
    
    A list of filters to use in the query. Valid values are:
    
    *   Story Day Field Value Input
    *   Story Day Of Week Field Value Input
    *   Story Field Only Input
    *   Story Month Field Value Input
    *   Story Month Of Year Field Value Input
    *   Story Null Field Value Input
    *   Story Quarter Field Value Input
    *   Story Quarter Of Year Field Value Input
    *   Story Range Field Value Input
    *   Story Text Field Value Input
    *   Story Year Field Value Input
    
    _Available in: v54.0_
    
*   `includeChart` (_boolean_)
    
    Indicates whether to include the story chart in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `includeNarrative` (_boolean_)
    
    Indicates whether to include the story narrative in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `includeRegularFields` (_boolean_)
    
    Indicates whether to include regular fields in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `includeSensitiveFields` (_boolean_)
    
    Indicates whether to include sensitive fields in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
*   `insightsType` (_string_, required)
    
    InsightsTypeEnum
    
    The analysis type for the query insights.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Descriptive`, `Diagnostic`.
*   `limit` (_integer_)
    
    The total number of insight cards in the query response.
    
    _Available in: v54.0_
    
*   `offset` (_integer_)
    
    The insight card offset value.
    
    _Available in: v54.0_
    

### StoryQuery

A query for story insights.

*   `descriptiveInsights` (_array of AbstractStoryInsights_)
    
    A list of descriptive story insights. Valid values are:
    
    *   StoryFirstOrderInsights
    *   StorySecondOrderInsights
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `diagnosticInsights` (_array of StoryQueryDiagnosticInsights_)
    
    A list of diagnostic story insights.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `includeChart` (_boolean_)
    
    Indicates whether to include the story chart in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeNarrative` (_boolean_)
    
    Indicates whether to include the story narrative in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeRegularFields` (_boolean_)
    
    Indicates whether to include regular fields in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeSensitiveFields` (_boolean_)
    
    Indicates whether to include sensitive fields in the query response ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `limit` (_integer_)
    
    The total number of insight cards in the query response.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `offset` (_integer_)
    
    The insight card offset value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `query` (_StoryQueryInputParameter_)
    
    The story query input parameters.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `totalSize` (_integer_)
    
    The total insight count for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the story query.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StorySummaryDetail

The summary detail for a story.

*   `averageOutcome` (_number (double)_)
    
    The statistical mean for outcome variable.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `correlations` (_array of StoryFieldCorrelation_)
    
    A summary of each field in the dataset selected for story creation.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `featureImportance` (_array of ModelFieldLabelMetrics_) Feature importance metric of AI model.
*   `featureImportances` (_array of ModelFieldLabelMetrics_)
    
    A list of importance metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `negativeFactors` (_array of StoryDetails_)
    
    A list of the top negative factors contributing to the outcome.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `positiveFactors` (_array of StoryDetails_)
    
    A list of the top positive factors contributing to the outcome.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `rowCount` (_integer (int64)_)
    
    The total number of rows in the dataset.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the story summary detail.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryLiveMetrics

The categorized live AI Einstein Discovery metrics.

*   `disparateImpacts` (_array of SmartDataDiscoveryLiveMetricDetail_)
    
    A list of `disparateImpact` metrics during the span.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `missingColumns` (_array of SmartDataDiscoveryLiveMetricDetail_)
    
    A list of missing column metrics during the span.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `outOfBoundsColumns` (_array of SmartDataDiscoveryLiveMetricDetail_)
    
    A list of out of bounds column metrics during the span.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `predictions` (_array of SmartDataDiscoveryLiveMetricDetail_)
    
    A list of the total predictions during the span.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `warnings` (_array of SmartDataDiscoveryLiveMetricDetail_)
    
    A list of the total warnings during the span.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryTrainingMetrics

A collection of Einstein Discovery metrics from training a model.

*   `mae` (_number (double)_)
    
    The mean absolute error (mae) training metric.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `rowCount` (_integer_)
    
    The number of rows this model was trained on.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `value` (_object_)
    
    The complex value of this training metric represented as a Map.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    

### AbstractSmartDataDiscoveryModelRuntimeInput

The base Einstein Discovery model runtime input.

Discriminator: `type` selects the concrete type. Mapping: `Discovery` → `SmartDataDiscoveryDiscoveryModelRuntimeInput`, `H2O` → `SmartDataDiscoveryH2OModelRuntimeInput`, `Py36Tensorflow244` → `SmartDataDiscoveryTensorFlowModelRuntimeInput`, `Py37Scikitlearn102` → `SmartDataDiscoveryScikitLearn102ModelRuntimeInput`, `Py37Tensorflow270` → `SmartDataDiscoveryTensorFlow27ModelRuntimeInput`.

One of: `SmartDataDiscoveryDiscoveryModelRuntimeInput`, `SmartDataDiscoveryH2OModelRuntimeInput`, `SmartDataDiscoveryScikitLearn102ModelRuntimeInput`, `SmartDataDiscoveryTensorFlow27ModelRuntimeInput`, `SmartDataDiscoveryTensorFlowModelRuntimeInput`.

*   `type` (_string_, required)
    
    SmartDataDiscoveryModelRuntimeTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `Discovery`
    *   `H2O`
    *   `Py36Tensorflow244` (TensorFlow)
    *   `Py37Scikitlearn102` (Scikit Learn v1.0.2)
    *   `Py37Tensorflow207` (TensorFlow v2.7.0)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Discovery`, `H2O`, `Py36Tensorflow244`, `Py37Scikitlearn102`, `Py37Tensorflow270`.

### AbstractSmartDataDiscoveryModelFieldInput

The base Einstein Discovery model field create or update.

Discriminator: `type` selects the concrete type. Mapping: `Date` → `SmartDataDiscoveryModelFieldDateInput`, `Number` → `SmartDataDiscoveryModelFieldNumericInput`, `Text` → `SmartDataDiscoveryModelFieldTextInput`.

One of: `SmartDataDiscoveryModelFieldDateInput`, `SmartDataDiscoveryModelFieldNumericInput`, `SmartDataDiscoveryModelFieldTextInput`.

*   `disparateImpact` (_boolean_, required)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `label` (_string_, required)
    
    The label of the model field.
    
    _Available in: v48.0_
    
*   `name` (_string_, required)
    
    The name of the model field.
    
    _Available in: v48.0_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `type` (_string_)
    
    SmartDataDiscoveryModelFieldTypeEnum
    
    The type of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`, `Number`, `Text`.
*   `values` (_array of string_)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    

### AbstractSmartDataDiscoveryPredictionPropertyInput

The base Einstein Discovery prediction property input.

Discriminator: `type` selects the concrete type. Mapping: `Classification` → `SmartDataDiscoveryClassificationPredictionPropertyInput`, `MulticlassClassification` → `SmartDataDiscoveryMulticlassClassificationPredictionPropertyInput`, `Regression` → `SmartDataDiscoveryRegressionPredictionPropertyInput`.

One of: `SmartDataDiscoveryClassificationPredictionPropertyInput`, `SmartDataDiscoveryMulticlassClassificationPredictionPropertyInput`, `SmartDataDiscoveryRegressionPredictionPropertyInput`.

*   `algorithmType` (_string_)
    
    SmartDataDiscoveryClassificationAlgorithmTypeEnum
    
    The algorithm type for the classification. Valid values are:
    
    *   `Best` (Model tournament)
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.
*   `classificationThreshold` (_AbstractClassificationThresholdInput_)
    
    The classification threshold for the model. Valid values are:
    
    *   BinaryClassificationThresholdInput
    
    _Available in: v48.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryPredictionTypeEnum
    
    The prediction type for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`, `MulticlassClassification`, `Regression`, `Unknown`.

### SmartDataDiscoveryAIModelTransformationInput

The input for an Einstein Discovery AI model transformation.

*   `sourceFieldNames` (_array of string_) A list of model field names used as input parameters by the transformation
*   `sourceFieldsNames` (_array of string_, required)
    
    A list of the model field names to use as input parameters by the transformation.
    
    _Available in: v54.0_
    
*   `state` (_object_, required)
    
    The model transformation state.
    
    _Available in: v51.0_
    
*   `targetFieldNames` (_array of string_) A list of model field names modified by the transformation
*   `targetFieldsNames` (_array of string_, required)
    
    A list of the model field names to modify with the transformation.
    
    _Available in: v54.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The model transformation type. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### SmartDataDiscoveryUser

An Einstein Discovery user.

*   `id` (_string (Id)_)
    
    The ID of the user.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the user.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `profilePhotoUrl` (_string (url)_)
    
    The Chatter profile photo of the user.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryAIModelSource

The base Einstein Discovery AI model prediction property.

Discriminator: `type` selects the concrete type. Mapping: `Discovery` → `SmartDataDiscoveryAIModelDiscoverySource`, `UserUpload` → `SmartDataDiscoveryAIModelUserUploadSource`.

One of: `SmartDataDiscoveryAIModelDiscoverySource`, `SmartDataDiscoveryAIModelUserUploadSource`.

*   `story` (_AssetReference_)
    
    The source story asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `storyHistory` (_AssetReference_)
    
    The source story history asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryModelSourceTypeEnum
    
    The source type of the AI model.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Discovery`, `UserUpload`.

### AbstractSmartDataDiscoveryModelField

The base Einstein Discovery model field.

Discriminator: `type` selects the concrete type. Mapping: `Date` → `SmartDataDiscoveryModelFieldDate`, `Number` → `SmartDataDiscoveryModelFieldNumeric`, `Text` → `SmartDataDiscoveryModelFieldText`.

One of: `SmartDataDiscoveryModelFieldDate`, `SmartDataDiscoveryModelFieldNumeric`, `SmartDataDiscoveryModelFieldText`.

*   `disparateImpact` (_boolean_)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryModelFieldTypeEnum
    
    The type of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`, `Number`, `Text`.
*   `values` (_array of string_)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryModelRuntime

The base Einstein Discovery model run time.

Discriminator: `type` selects the concrete type. Mapping: `Discovery` → `SmartDataDiscoveryDiscoveryModelRuntime`, `H2O` → `SmartDataDiscoveryH2OModelRuntime`, `Py36Tensorflow244` → `SmartDataDiscoveryTensorFlowModelRuntime`, `Py37Scikitlearn102` → `SmartDataDiscoveryScikitLearn102ModelRuntime`, `Py37Tensorflow270` → `SmartDataDiscoveryTensorFlow27ModelRuntime`.

One of: `SmartDataDiscoveryDiscoveryModelRuntime`, `SmartDataDiscoveryH2OModelRuntime`, `SmartDataDiscoveryScikitLearn102ModelRuntime`, `SmartDataDiscoveryTensorFlow27ModelRuntime`, `SmartDataDiscoveryTensorFlowModelRuntime`.

*   `type` (_string_)
    
    SmartDataDiscoveryModelRuntimeTypeEnum
    
    The run time type of the model. Valid values are:
    
    *   `Discovery`
    *   `H2O`
    *   `Py36Tensorflow244` (TensorFlow)
    *   `Py37Scikitlearn102` (Scikit Learn v1.0.2)
    *   `Py37Tensorflow207` (TensorFlow v2.7.0)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Discovery`, `H2O`, `Py36Tensorflow244`, `Py37Scikitlearn102`, `Py37Tensorflow270`.

### AbstractSmartDataDiscoveryPredictionProperty

The base Einstein Discovery AI model prediction property.

Discriminator: `type` selects the concrete type. Mapping: `Classification` → `SmartDataDiscoveryClassificationPredictionProperty`, `MulticlassClassification` → `SmartDataDiscoveryMulticlassClassificationPredictionProperty`, `Regression` → `SmartDataDiscoveryRegressionPredictionProperty`, `Unknown` → `SmartDataDiscoveryRegressionClassificationPredictionProperty`.

One of: `SmartDataDiscoveryClassificationPredictionProperty`, `SmartDataDiscoveryMulticlassClassificationPredictionProperty`, `SmartDataDiscoveryRegressionPredictionProperty`, `SmartDataDiscoveryRegressionClassificationPredictionProperty`.

*   `algorithmType` (_object_)
    
    SmartDataDiscoveryRegressionAlgorithmTypeEnum
    
    The regression algorithm type. Valid values are:
    
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Drf`, `Gbm`, `Glm`, `Xgboost`.
    
    Includes all fields of `SmartDataDiscoveryRegressionAlgorithmTypeEnum`.
    
    Allowed values: `Drf`, `Gbm`, `Glm`, `Xgboost`.
    
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The classification threshold (e.g. binary classification threshold for logistic regression models).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryPredictionTypeEnum
    
    The prediction type.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`, `MulticlassClassification`, `Regression`, `Unknown`.

### SmartDataDiscoveryAIModelTransformation

An Einstein Discovery AI model transformation.

*   `id` (_string (Id)_)
    
    The ID for the AI model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `sourceFields` (_array of AbstractSmartDataDiscoveryModelField_)
    
    A list of the model field names used as input parameters by the transformation. Valid values are:
    
    *   SmartDataDiscoveryModelFieldDate
    *   SmartDataDiscoveryModelFieldNumeric
    *   SmartDataDiscoveryModelFieldText
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `state` (_object_)
    
    A map of the model transformation state.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `targetFields` (_array of AbstractSmartDataDiscoveryModelField_)
    
    A list of the model field names modified by the transformation. Valid values are:
    
    *   SmartDataDiscoveryModelFieldDate
    *   SmartDataDiscoveryModelFieldNumeric
    *   SmartDataDiscoveryModelFieldText
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The model transformation type. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### SmartDataDiscoveryPredictCondition

An Einstein Discovery predict condition.

*   `columns` (_array of SmartDataDiscoveryPredictColumn_)
    
    The list of column information for the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `count` (_integer_)
    
    The count of rows included in the aggregate condition
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `value` (_number (double)_)
    
    The value of the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAIModelClassificationMetrics

The binomial classification metrics for an Einstein Discovery AI model.

*   `auc` (_number (double)_)
    
    The AUC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `dataSegmentsUrl` (_string (url)_)
    
    The URL to the data segments metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `falseNegativeRate` (_number (double)_)
    
    The false negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `falsePositiveRate` (_number (double)_)
    
    The false positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `featureImportancesUrl` (_string (url)_)
    
    The URL to the feature importances metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `gini` (_number (double)_)
    
    The GINI for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mae` (_number (double)_)
    
    The MAE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mcc` (_number (double)_)
    
    The MCC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`.
*   `residualsUrl` (_string (url)_)
    
    The residuals URL for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `rmse` (_number (double)_)
    
    The RMSE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rsquared` (_number (double)_)
    
    The R Squared for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `trueNegativeRate` (_number (double)_)
    
    The true negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `truePositiveRate` (_number (double)_)
    
    The true positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the metrics
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAIModelRegressionMetrics

The regression metrics for an Einstein Discovery AI model.

*   `auc` (_number (double)_)
    
    The AUC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `dataSegmentsUrl` (_string (url)_)
    
    The URL to the data segments metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `falseNegativeRate` (_number (double)_)
    
    The false negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `falsePositiveRate` (_number (double)_)
    
    The false positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `featureImportancesUrl` (_string (url)_)
    
    The URL to the feature importances metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `gini` (_number (double)_)
    
    The GINI for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mae` (_number (double)_)
    
    The MAE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mcc` (_number (double)_)
    
    The MCC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Regression`.
*   `residualsUrl` (_string (url)_)
    
    The residuals URL for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `rmse` (_number (double)_)
    
    The RMSE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rsquared` (_number (double)_)
    
    The R Squared for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `trueNegativeRate` (_number (double)_)
    
    The true negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `truePositiveRate` (_number (double)_)
    
    The true positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the metrics
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### ModelFieldLabelMetrics

Model field information that includes label, value and metrics data.

*   `fieldLabel` (_string_)
    
    The label of the model field.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `fieldName` (_string_)
    
    The name of the model field.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `value` (_number (double)_)
    
    The metrics value of the model field.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAIModelResidual

AnEinstein Discovery AI model residual.

*   `actual` (_number (double)_)
    
    The actual value.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `predicted` (_number (double)_)
    
    The predicted value.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativeQueryInput

The query metadata for the Einstein Discovery story narrative to retrieve.

*   `filters` (_array of SmartDataDiscoveryNarrativeFilterInput_, required)
    
    The list of filters for the query.
    
    _Available in: v51.0_
    
*   `insight` (_SmartDataDiscoveryNarrativeInsightInput_, required)
    
    The insights for the query.
    
    _Available in: v51.0_
    

### AssetReferenceInput

Asset Reference Input Representation

*   `id` (_string_, required)
    
    The ID of the asset.
    
    _Available in: v42.0_
    
*   `name` (_string_, required)
    
    The developer name of the asset.
    
    _Available in: v42.0_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name.
    
    _Available in: v42.0_
    

### SmartDataDiscoveryNarrativePostBody

A single row of narrative data for an Einstein Discovery story.

*   `includeWarnings` (_boolean_)
    
    Indicates whether warnings are detected in this narrative ( `true` ) or not ( `false` ).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `query` (_SmartDataDiscoveryNarrativePostBodyQuery_)
    
    The query parameters passed for the narrative.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `story` (_AssetReference_)
    
    The story for the narrative.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `storyId` (_string_)
    
    The ID of the story for this narrative.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativeField

A single row of narrative data for an Einstein Discovery story.

*   `field` (_string_)
    
    The field name for the narrative data.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `narrative` (_SmartDataDiscoveryNarrativeDetails_)
    
    The interpreted narrative for the condition.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `score` (_number (double)_)
    
    The score for the condition.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictNestedRowListObject

Wraps a list of lists

*   `row` (_array of string_) Row List

### SmartDataDiscoveryPredictSettingsInput

The predict settings input for Einstein Discovery.

*   `aggregateFunctions` (_array of string_)
    
    A list of the aggregate functions to use.
    
    _Available in: v55.0_
    
*   `maxMiddleValues` (_integer_)
    
    The maximum middle value count. The default value is 0 and the allowed range is \[0, 3\].
    
    _Available in: v50.0_
    
*   `maxPrescriptions` (_integer_)
    
    The maximum prescription count. The default value is -1 (unlimited) and the allowed range is \[-1, 200\].
    
    _Available in: v46.0_
    
*   `prescriptionImpactPercentage` (_integer_)
    
    The impact percentage of the prescriptions. The default value is 0.
    
    _Available in: v47.0_
    
*   `projectedPredictions` (_SmartDataDiscoveryProjectedPredictionSettingsInput_)
    
    The setting overrides for projected predictions.
    
    _Available in: v54.0_
    

### SmartDataDiscoveryPredictRawDataInput

The predict raw data input for Einstein Discovery.

*   `columnNames` (_array of string_, required)
    
    A comma-separated list of column names representing the columns that the model analyzes.
    
    _Available in: v44.0_
    
*   `discoveryClient` (_string_, required)
    
    The discovery client.
    
    _Available in: v41.0_
    
*   `entityId` (_string_)
    
    The entity ID to run a prediction on.
    
    _Available in: v43.0_
    
*   `exploratoryValues` (_object_)
    
    A map of data values.
    
    _Available in: v43.0_
    
    Additional properties: `string`.
    
*   `model` (_AssetReferenceInput_, required)
    
    The model for the predict
    
    _Available in: v48.0_
    
*   `predict` (_string_, required)
    
    The predict information. Valid values are:
    
    *   SmartDataDiscoveryPredictInput
    *   SmartDataDiscoveryPredictRawDataInput
    *   SmartDataDiscoveryPredictRecordOverridesInput
    *   SmartDataDiscoveryPredictRecordInput
    
    _Available in: v41.0_
    
*   `predictionDefinition` (_string_, required)
    
    The prediction definition ID for the predict.
    
    _Available in: v44.0_
    
*   `predictionDefinitionId` (_string_)
    
    The model ID to use for the prediction.
    
    _Available in: v43.0_
    
*   `records` (_array of string_) Records List
*   `rows` (_array of SmartDataDiscoveryPredictNestedRowListObject_, required)
    
    A list of row names and values.
    
    _Available in: v44.0_
    
*   `settings` (_SmartDataDiscoveryPredictSettingsInput_)
    
    The settings to control the predict output.
    
    _Available in: v46.0_
    
*   `type` (_string_, required) _Available in: v44.0_  
    Allowed values: `RawData`.

### SmartDataDiscoveryPredictRecordOverridesInput

The predict record overrides input for Einstein Discovery.

*   `columnNames` (_array of string_, required)
    
    A comma-separated list of column names representing the columns that the model analyzes.
    
    _Available in: v44.0_
    
*   `discoveryClient` (_string_, required)
    
    The discovery client.
    
    _Available in: v41.0_
    
*   `entityId` (_string_)
    
    The entity ID to run a prediction on.
    
    _Available in: v43.0_
    
*   `exploratoryValues` (_object_)
    
    A map of data values.
    
    _Available in: v43.0_
    
    Additional properties: `string`.
    
*   `model` (_AssetReferenceInput_, required)
    
    The model for the predict
    
    _Available in: v48.0_
    
*   `predict` (_string_, required)
    
    The predict information. Valid values are:
    
    *   SmartDataDiscoveryPredictInput
    *   SmartDataDiscoveryPredictRawDataInput
    *   SmartDataDiscoveryPredictRecordOverridesInput
    *   SmartDataDiscoveryPredictRecordInput
    
    _Available in: v41.0_
    
*   `predictionDefinition` (_string_, required)
    
    The prediction definition ID for the predict.
    
    _Available in: v44.0_
    
*   `predictionDefinitionId` (_string_)
    
    The model ID to use for the prediction.
    
    _Available in: v43.0_
    
*   `records` (_array of string_) Records List
*   `rows` (_array of SmartDataDiscoveryPredictExtensionInput_, required)
    
    A list of containing the Salesforce record IDs.
    
    _Available in: v44.0_
    
*   `settings` (_SmartDataDiscoveryPredictSettingsInput_)
    
    The settings to control the predict output.
    
    _Available in: v46.0_
    
*   `type` (_string_, required) _Available in: v44.0_  
    Allowed values: `RecordOverrides`.

### SmartDataDiscoveryPredictRecordsInput

Records Input Representation.

*   `columnNames` (_array of string_)
    
    A comma-separated list of column names representing the columns that the model analyzes.
    
    _Available in: v44.0_
    
*   `discoveryClient` (_string_, required)
    
    The discovery client.
    
    _Available in: v41.0_
    
*   `entityId` (_string_)
    
    The entity ID to run a prediction on.
    
    _Available in: v43.0_
    
*   `exploratoryValues` (_object_)
    
    A map of data values.
    
    _Available in: v43.0_
    
    Additional properties: `string`.
    
*   `model` (_AssetReferenceInput_, required)
    
    The model for the predict
    
    _Available in: v48.0_
    
*   `predict` (_string_, required)
    
    The predict information. Valid values are:
    
    *   SmartDataDiscoveryPredictInput
    *   SmartDataDiscoveryPredictRawDataInput
    *   SmartDataDiscoveryPredictRecordOverridesInput
    *   SmartDataDiscoveryPredictRecordInput
    
    _Available in: v41.0_
    
*   `predictionDefinition` (_string_, required)
    
    The prediction definition ID for the predict.
    
    _Available in: v44.0_
    
*   `predictionDefinitionId` (_string_)
    
    The model ID to use for the prediction.
    
    _Available in: v43.0_
    
*   `records` (_array of string_) Records List
*   `rows` (_array of SmartDataDiscoveryPredictNestedRowListObject_)
    
    A list of row names and values.
    
    _Available in: v44.0_
    
*   `settings` (_SmartDataDiscoveryPredictSettingsInput_)
    
    The settings to control the predict output.
    
    _Available in: v46.0_
    
*   `type` (_string_, required) _Available in: v44.0_  
    Allowed values: `Records`.

### AbstractSmartDataDiscoveryAggregatePrediction

The base Einstein Discovery aggregate prediction result.

*   `aggregateFunction` (_string_)
    
    SmartDataDiscoveryPredictAggregateFunctionEnum
    
    The predict aggregate function.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Average`, `Median`, `Sum`.
*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `middleValues` (_array of SmartDataDiscoveryAggregatePredictCondition_)
    
    The list of middle values.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryAggregatePredictCondition_)
    
    The list of prescriptions.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryAggregatePredictStatusEnum
    
    The predict aggregate status.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.
*   `value` (_number (double)_)
    
    The value of the aggregate result.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryPrediction

The base Einstein Discovery prediction result.

*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `model` (_AssetReference_)
    
    The model information of a success prediction.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `prediction` (_AbstractSmartDataDiscoveryPredict_)
    
    The raw prediction, including prediction value, predictive factors, and warnings. Valid values are:
    
    *   Smart Data Discovery Multiclass Prediction
    *   Smart Data Discovery Predict Error
    *   Smart Data Discovery Predict
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryPredictCondition_)
    
    The details of how actionable values could be used to improve the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `projectedPredictions` (_SmartDataDiscoveryProjectedPredictions_)
    
    The projected predictions for the prediction, if available.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryPredictStatusEnum
    
    The predict status.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.

### SmartDataDiscoveryPredictSettings

The settings for an Einstein Discovery prediction.

*   `aggregateFunctions` (_array of string_)
    
    The list of the aggregate functions used to make the prediction.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `maxMiddleValues` (_integer_)
    
    The maximum middle values. Range is `[0, 3]` .
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `maxPrescriptions` (_integer_)
    
    The maximum prescription count. Range is `[-1, 200]` , where -1 indicates unlimited.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `prescriptionImpactPercentage` (_integer_)
    
    The impact percentage of prescriptions. If the value is 0, the default value, then all prescriptions are returned. If the value is 5, then only prescriptions that will improve the prediction by at least 5% are returned.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `projectedPredictions` (_SmartDataDiscoveryProjectedPredictionSettings_)

### PredictHistoryRangeInput

The range for prediction history query.

*   `interval` (_string_)
    
    PredictHistoryIntervalEnum
    
    The interval for look back.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `None`, `Weekly`.
*   `maxLookBack` (_integer_)
    
    The maximum look back period.
    
    _Available in: v56.0_
    

### AssetReference

Asset reference representation.

*   `id` (_string (Id)_)
    
    The ID of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### PredictHistory

The historical predictions for a target.

*   `predictions` (_array of PredictHistoryValue_)
    
    A list of the predictions that were made.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `target` (_string_)
    
    The ID of prediction target.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### PredictHistoryRange

A range used for the historical prediction query.

*   `interval` (_string_)
    
    PredictHistoryIntervalEnum
    
    The interval for look back.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
      
    Allowed values: `None`, `Weekly`.
*   `maxLookBack` (_integer_)
    
    The maximum look back period.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryComplexFilterInput

The complex filter input for Einstein Discovery.

*   `filters` (_array of SmartDataDiscoveryFilterInput_, required)
    
    The list of filters that make up the complex filter.
    
    _Available in: v46.0_
    

### SmartDataDiscoveryFilter

An Einstein Discovery filter used to select a model.

*   `fieldName` (_string_)
    
    The developer name of the field to apply the filter to.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `filterValues` (_array of SmartDataDiscoveryFilterValue_)
    
    An ordered list of values to be applied in the filter.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `operator` (_string_)
    
    ConnectSmartDataDiscoveryFilterOperatorEnum
    
    The operator to apply to this filter.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Between`, `Contains`, `EndsWith`, `Equal`, `GreaterThan`, `GreaterThanOrEqual`, `InSet`, `LessThan`, `LessThanOrEqual`, `NotBetween`, `NotEqual`, `NotIn`, `StartsWith`.
*   `type` (_string_)
    
    SmartDataDiscoveryFilterFieldTypeEnum
    
    The filter field type.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.

### SmartDataDiscoveryPredDefOutcomeField

Smart Data Discovery Pred Def Outcome Field Representation

*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPushbackField

Smart Data Discovery Pushback Field Representation

*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryRefreshConfig

The refresh configuration for an Einstein Discovery prediction.

*   `isEnabled` (_boolean_)
    
    Indicates whether scheduled refresh is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `recipientList` (_array of SmartDataDiscoveryRecipient_)
    
    A list of recipients for email notification.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `schedule` (_Schedule_)
    
    The schedule for the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `shouldScoreAfterRefresh` (_boolean_)
    
    Indicates whether to automatically rescore records after a successful refresh ( `true` ) or not ( `false` ).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `userContext` (_SmartDataDiscoveryUser_)
    
    The user context for the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `warningThresholdPercentage` (_number (double)_)
    
    The refresh warning threshold percentage for auto model deploy.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryFilterList

A list of record filter conditions.

*   `filters` (_array of SmartDataDiscoveryFilter_)
    
    The list of filter conditions.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryContact

An Einstein Discovery contact.

*   `email` (_string_)
    
    The email for the contact.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the contact.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### AbstractClassificationThresholdInput

The base classification threshold input.

Discriminator: `type` selects the concrete type. Mapping: `Binary` → `BinaryClassificationThresholdInput`.

One of: `BinaryClassificationThresholdInput`.

*   `type` (_string_, required)
    
    ClassificationTypeEnum
    
    The classification type.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`.
*   `value` (_number (double)_)
    
    The data for a source analysis.
    
    _Available in: v47.0_
    

### SmartDataDiscoveryCustomizableFieldInput

Input for an Einstein Discovery customizable field.

*   `customDefinitions` (_array of SmartDataDiscoveryCustomPrescribableFieldDefinitionInput_, required)
    
    A list of custom field definitions.
    
    _Available in: v57.0_
    
*   `fieldName` (_string_, required)
    
    The name of the customizable field.
    
    _Available in: v57.0_
    

### SmartDataDiscoveryFieldMappingInput

An Einstein Discovery field mapping.

*   `input` (_AbstractSmartDataDiscoveryFieldMappingSourceInput_, required)
    
    The field mapping source. Valid values are:
    
    *   Smart Data Discovery Field Mapping Analytics Dataset Field Input
    *   Smart Data Discovery Field Mapping Salesforce Field Input
    
    _Available in: v48.0_
    
*   `mappedFieldName` (_string_, required)
    
    The mapped field name.
    
    _Available in: v48.0_
    
*   `modelFieldName` (_string_, required)
    
    The model field.
    
    _Available in: v48.0_
    

### SmartDataDiscoveryPrescribableFieldInput

Input for an Einstein Discovery prescribable field.

*   `customDefinitions` (_array of SmartDataDiscoveryCustomPrescribableFieldDefinitionInput_, required)
    
    A list of custom prescribable field definitions to override default prescription text.
    
    _Available in: v50.0_
    
*   `fieldName` (_string_, required)
    
    The name of the prescribable field.
    
    _Available in: v50.0_
    

### AbstractSmartDataDiscoveryTransformationOverrideInput

The base Einstein Discovery transformation deploy override input.

*   `assetIdField` (_string_)
    
    The Salesforce object field name to use as a look-up for a record ID in a historical dataset.
    
    _Available in: v55.0_
    
*   `input` (_AssetReferenceInput_, required)
    
    A transformation asset associated with the override settings.
    
    _Available in: v55.0_
    
*   `intervalOverride` (_AbstractSmartDataDiscoveryProjectedPredictionsIntervalSettingInput_)
    
    The projected predictions interval settings. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Count From Date Interval Setting Input
    *   Smart Data Discovery Projected Predictions Count Interval Setting Input
    *   Smart Data Discovery Projected Predictions Date Interval Setting Input
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The transformation type. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### AbstractClassificationThreshold

The base classification threshold.

Discriminator: `type` selects the concrete type. Mapping: `Binary` → `BinaryClassificationThreshold`.

One of: `BinaryClassificationThreshold`.

*   `type` (_string_)
    
    ClassificationTypeEnum
    
    The classification type.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`.
*   `value` (_number (double)_)
    
    The data for a source analysis.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryCustomizableField

An Einstein Discovery customizable field.

*   `customDefinitions` (_array of SmartDataDiscoveryCustomizableFieldDefinition_)
    
    A list of custom field definitions.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `field` (_AbstractSmartDataDiscoveryModelField_)
*   `fieldName` (_string_)
    
    The name of the customizable field.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryFieldMapping

An Einstein Discovery field mapping.

*   `input` (_AbstractSmartDataDiscoveryFieldMappingSource_)
    
    The field mapping source. Valid values are:
    
    *   Smart Data Discovery Field Mapping Analytics Dataset Field
    *   Smart Data Discovery Field Mapping Salesforce Field
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `mappedField` (_SmartDataDiscoveryFieldMappingMappedField_)
    
    The mapped field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `modelField` (_AbstractSmartDataDiscoveryModelField_)
    
    The model field. Valid values are:
    
    *   SmartDataDiscoveryModelFieldDate
    *   SmartDataDiscoveryModelFieldNumeric
    *   SmartDataDiscoveryModelFieldText
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPrescribableField

An Einstein Discovery prescribable field.

*   `customDefinitions` (_array of SmartDataDiscoveryCustomPrescribableFieldDefinition_)
    
    A list of custom prescribable field definitions to override default prescription text.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `field` (_AbstractSmartDataDiscoveryModelField_)
    
    A prescribable field. Valid values are:
    
    *   SmartDataDiscoveryModelFieldDate
    *   SmartDataDiscoveryModelFieldNumeric
    *   SmartDataDiscoveryModelFieldText
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryTransformationOverride

The base Einstein Discovery transformation deploy overrides.

*   `assetIdField` (_string_)
    
    The Salesforce object field name to use as a look-up for a record ID in a historical dataset.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the override.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `input` (_AssetReference_)
    
    A transformation asset associated with the override settings.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `intervalOverride` (_AbstractSmartDataDiscoveryProjectedPredictionsIntervalSetting_)
    
    The projected predictions interval settings. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Count From Date Interval Setting
    *   Smart Data Discovery Projected Predictions Count Interval Setting
    *   Smart Data Discovery Projected Predictions Date Interval Setting
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The transformation type. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### SmartDataDiscoveryRefreshJobStatusEnum

The status of the refresh job. Valid values are:

*   `Cancelled`
*   `CompletedWithWarnings`
*   `Failure`
*   `NoRunnableTask`
*   `NotStarted`
*   `Running`
*   `ScoringJobFailed`
*   `Success`
*   `UserNotFound`

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Cancelled`, `CompletedWithWarnings`, `Failure`, `NoRunnableTasks`, `NotStarted`, `Running`, `ScoringJobFailed`, `Success`, `UserNotFound`.

### SmartDataDiscoveryRefreshTask

An Einstein Discovery refresh task.

*   `createdBy` (_SmartDataDiscoveryUser_)
    
    The user who created the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `createdDate` (_string (date)_)
    
    The creation date of the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `endTime` (_string (date)_)
    
    The end time of the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The extended message for the status of the refresh task, if available.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `refreshedAIModel` (_AssetReference_)
    
    The refreshed AI model.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `refreshTarget` (_AssetReference_)
    
    The refresh target for the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `source` (_SmartDataDiscoveryRefreshTaskSource_)
    
    The input source used for the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `startTime` (_string (date)_)
    
    The start time of the refresh job.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryRefreshTaskStatusEnum
    
    The status of the refresh task.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AnalysisNotFound`, `Cancelled`, `DatasetJoinFieldsMissing`, `DatasetNotFound`, `DatasetNotUpdated`, `Failure`, `LimitsReached`, `ModelSchemaChanged`, `NotStarted`, `OutcomeValuesChanged`, `PoissonDistributionDisabled`, `Running`, `StoryCreationFailure`, `Success`, `UserNotFound`, `WarningThresholdReached`.
*   `url` (_string (url)_)
    
    The URL for the predict job.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### Autopilot

The setup for autopilot.

*   `enabled` (_boolean_)
    
    Indicates whether autopilot is enabled ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### AbstractFieldConfiguration

The base Einstein Discovery field configuration.

Discriminator: `type` selects the concrete type. Mapping: `Date` → `DateFieldConfiguration`, `Number` → `NumericFieldConfiguration`, `Text` → `TextFieldConfiguration`.

One of: `DateFieldConfiguration`, `NumericFieldConfiguration`, `TextFieldConfiguration`.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_string (date)_)
    
    The maximum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_string (date)_)
    
    The minimum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryFilterFieldTypeEnum
    
    The field type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AbstractStorySource

The base Einstein Discovery analysis source.

Discriminator: `type` selects the concrete type. Mapping: `AnalyticsDataset` → `AnalyticsDatasetSource`, `Report` → `ReportSource`.

One of: `AnalyticsDatasetSource`, `ReportSource`.

*   `dataset` (_AssetReference_)
    
    The dataset for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `datasetVersion` (_AssetReference_)
    
    The dataset version for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `report` (_AssetReference_)
    
    The report for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `reportInstance` (_AssetReference_)
    
    The report instance for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    AnalysisSetupSourceTypeEnum
    
    The source type of the analysis.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AnalyticsDataset`, `LiveDataset`, `Report`.

### StoryVersionReference

The basic information for an Einstein Discovery story version.

*   `createdDate` (_string (date)_)
    
    The creation date of the story version.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the story version.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the story version.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryModelConfiguration

The configuration for an Einstein Discovery model.

*   `algorithmType` (_string_)
    
    SmartDataDiscoveryClassificationAlgorithmTypeEnum
    
    The algorithm type for the model. Valid values are:
    
    *   `Best` (Model tournament)
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.

### SmartDataDiscoveryOutcome

The analysis outcome for an Einstein Discovery story.

Discriminator: `type` selects the concrete type. Mapping: `Categorical` → `SmartDataDiscoveryCategoricalOutcome`, `Count` → `SmartDataDiscoveryCountOutcome`, `Number` → `SmartDataDiscoveryNumericOutcome`, `Text` → `SmartDataDiscoveryTextOutcome`.

One of: `SmartDataDiscoveryCategoricalOutcome`, `SmartDataDiscoveryCountOutcome`, `SmartDataDiscoveryNumericOutcome`, `SmartDataDiscoveryTextOutcome`.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display name for outcome field.
*   `max` (_number (double)_) Returns maximum value of numeric outcome field.
*   `min` (_number (double)_) Returns minimum value of numeric outcome field.
*   `name` (_string_) Name of field.
*   `predictionType` (_string_)
    
    AnalysisPredictionTypeEnum
    
    The analysis prediction type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_)
    
    AnalysisOutcomeTypeEnum
    
    The analysis outcome type.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Categorical`, `Count`, `Number`, `Text`.

### AbstractSmartDataDiscoveryTransformation

Base representation for transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)

### AbstractSmartDataDiscoveryValidationConfiguration

The base validation configuration output.

Discriminator: `strategy` selects the concrete type. Mapping: `Validation_Dataset` → `ValidationDataset`, `Validation_Set_Ratio` → `ValidationRatio`.

One of: `ValidationDataset`, `ValidationRatio`.

*   `input` (_AbstractStorySource_)
    
    The source of the validation dataset configuration. Valid values are:
    
    *   AnalyticsDatasetSource
    *   ReportSource
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `strategy` (_string_)
    
    ValidationConfigurationStrategyEnum
    
    The validation strategy for the configuration.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Validation_Dataset`, `Validation_Set_Ratio`.
*   `validationRatio` (_integer_)
    
    The value of the validation ratio.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### AssetHistory

Metadata about an asset history

*   `createdBy` (_WaveUser_)
*   `createdDate` (_string (date-time)_) The date the history was created on the asset.
*   `historyUrl` (_string (url)_) The url to the history metadata details.
*   `id` (_string_) The ID for this history record.
*   `isCurrent` (_boolean_) Is this history version the current version
*   `label` (_string_) The optional label tag on the change
*   `name` (_string_) The auto generated name of the change.
*   `previewUrl` (_string (url)_) The url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `privatePreviewUrl` (_string_) The internal url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `revertUrl` (_string (url)_) The url to revert to this change.
*   `status` (_string_) The optional status value of the asset.
*   `summary` (_array of AssetHistorySummary_) Asset history summary

### SmartDataDiscoveryInsight

An insight for an Einstein Discovery analysis.

*   `id` (_string (Id)_)
    
    The id of the insight.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `properties` (_object_)
    
    A map of the properties for the insight.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `sortOrder` (_integer_)
    
    The sort order of the insight.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    

### AbstractStoryDataPropertyInput

The base Einstein Discovery story data property filter.

Discriminator: `type` selects the concrete type. Mapping: `Day` → `StoryDayFieldValueInput`, `DayOfWeek` → `StoryDayOfWeekFieldValueInput`, `FieldOnly` → `StoryFieldOnlyInput`, `Month` → `StoryMonthFieldValueInput`, `MonthOfYear` → `StoryMonthOfYearFieldValueInput`, `Null` → `StoryNullFieldValueInput`, `Quarter` → `StoryQuarterFieldValueInput`, `QuarterOfYear` → `StoryQuarterOfYearFieldValueInput`, `Range` → `StoryRangeFieldValueInput`, `Text` → `StoryTextFieldValueInput`, `Year` → `StoryYearFieldValueInput`.

One of: `StoryDayFieldValueInput`, `StoryDayOfWeekFieldValueInput`, `StoryFieldOnlyInput`, `StoryMonthFieldValueInput`, `StoryMonthOfYearFieldValueInput`, `StoryNullFieldValueInput`, `StoryQuarterFieldValueInput`, `StoryQuarterOfYearFieldValueInput`, `StoryRangeFieldValueInput`, `StoryTextFieldValueInput`, `StoryYearFieldValueInput`.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    

### AbstractStoryInsights

The base story insights.

*   `chart` (_StoryChart_)
    
    The insights chart for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `conditionField` (_StoryFieldLabelValueProperty_)
    
    The condition field used for second order analysis.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `correlation` (_number (double)_)
    
    The correlation value with respect to the outcome variable.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `details` (_array of StoryInsightsDetail_)
    
    A list of insight details for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `disparateImpact` (_StoryQueryDisparateImpact_)
*   `filterField` (_StoryFieldLabelValueProperty_)
    
    The insights filter field details for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `narrative` (_StoryNarrative_)
    
    The insights narrative for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `potentialBias` (_array of StoryPotentialBias_)
    
    A list of the potential bias results for a story query.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `significantlyDifferent` (_boolean_)
    
    Indicates whether the insight is significantly different ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `storyHistory` (_StoryQueryDisparateImpact_)
    
    The disparate impact results for a story query.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    InsightsResultTypeEnum
    
    The descriptive insights result type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FirstOrder`, `SecondOrder`.

### StoryQueryDiagnosticInsights

A story query diagnostic insights.

*   `changeInOutcome` (_number (double)_)
    
    The change in outcome because of selected condition.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `chart` (_StoryChart_)
    
    The chart for the diagnostic insight.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `conditionField` (_StoryFieldLabelValueProperty_)
    
    The condition selected for the diagnostic insight.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `details` (_array of StoryDiagnosticInsightsDetail_)
    
    The disparate impact details for the diagnostic insight.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `disparateImpact` (_StoryQueryDisparateImpact_)
*   `narrative` (_StoryNarrative_)
    
    The disparate impact details for the diagnostic insight.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `outcomeClass` (_string_)
    
    The outcome class for the diagnostic insight.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `outcomeField` (_SmartDataDiscoveryOutcome_)
    
    The outcome field for the diagnostic insight.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `potentialBias` (_array of StoryPotentialBias_)
    
    The potential bias details for the diagnostic insight.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryQueryInputParameter

The input parameter for a story query.

*   `filters` (_array of AbstractStoryDataPropertyInput_)
    
    A list of filter fields used to query insights. Valid values are:
    
    *   Story Day Field Value Input
    *   Story Day Of Week Field Value Input
    *   Story Field Only Input
    *   Story Month Field Value Input
    *   Story Month Of Year Field Value Input
    *   Story Null Field Value Input
    *   Story Quarter Field Value Input
    *   Story Quarter Of Year Field Value Input
    *   Story Range Field Value Input
    *   Story Text Field Value Input
    *   Story Year Field Value Input
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `insightsType` (_string_)
    
    InsightsTypeEnum
    
    The insights type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Descriptive`, `Diagnostic`.

### StoryFieldCorrelation

The summary of each field in the dataset selected for story creation.

*   `correlationToOutcome` (_number (double)_)
    
    The field correlation to outcome value.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `fieldLabel` (_string_)
    
    The label for the dataset field.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `fieldName` (_string_)
    
    The name for the dataset field.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### StoryDetails

The details for a story. These details are the top positive and negative factors contributing to story outcome.

*   `condition` (_array of StoryField_)
    
    The field value combination that contributed to the outcome result.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `count` (_integer (int64)_)
    
    The count of the condition records.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `diffFromAverage` (_number (double)_)
    
    The difference between the mean and the global average for analysis with outcome.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `diffFromExpected` (_number (double)_)
    
    The difference between the mean and the global average for count analysis.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `diffFromUsual` (_number (double)_)
    
    The difference between the mean with constraing and without constraint for count analysis.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `percentage` (_number (double)_)
    
    The percentage value.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `rateOfOccurrence` (_number (double)_)
    
    The occurrence count.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `score` (_number (double)_)
    
    The score of the condition field.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryLiveMetricDetail

A live AI Einstein Discovery metric.

*   `endDate` (_string (date)_)
    
    The end date of this metric.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `rowCount` (_integer_)
    
    The row count of this metric.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `startDate` (_string (date)_)
    
    The start date of this metric.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `value` (_object_)
    
    The complex value of this metric represented as a Map.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    

### SmartDataDiscoveryDiscoveryModelRuntimeInput

Input representation to identify Model Runtime type as Discovery.

*   `type` (_string_, required) _Available in: v49.0_  
    Allowed values: `Discovery`.

### SmartDataDiscoveryH2OModelRuntimeInput

Input representation to identify Model Runtime type as H2O.

*   `type` (_string_, required) _Available in: v49.0_  
    Allowed values: `H2O`.

### SmartDataDiscoveryScikitLearn102ModelRuntimeInput

Input representation to identify Model Runtime type as ScikitLearn version 1.0.2

*   `type` (_string_, required) _Available in: v49.0_  
    Allowed values: `Py37Scikitlearn102`.

### SmartDataDiscoveryTensorFlow27ModelRuntimeInput

Input representation to identify Model Runtime type as TensorFlow version 2.7.0.

*   `type` (_string_, required) _Available in: v49.0_  
    Allowed values: `Py37Tensorflow270`.

### SmartDataDiscoveryTensorFlowModelRuntimeInput

Input representation to identify Model Runtime type as TensorFlow.

*   `type` (_string_, required) _Available in: v49.0_  
    Allowed values: `Py36Tensorflow244`.

### SmartDataDiscoveryModelFieldDateInput

The Einstein Discovery date model field create or update.

*   `disparateImpact` (_boolean_, required)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `label` (_string_, required)
    
    The label of the model field.
    
    _Available in: v48.0_
    
*   `name` (_string_, required)
    
    The name of the model field.
    
    _Available in: v48.0_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `type` (_string_, required) _Available in: v48.0_  
    Allowed values: `Date`.
*   `values` (_array of string_, required)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    

### SmartDataDiscoveryModelFieldNumericInput

The Einstein Discovery numeric model field create or update.

*   `disparateImpact` (_boolean_, required)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `label` (_string_, required)
    
    The label of the model field.
    
    _Available in: v48.0_
    
*   `name` (_string_, required)
    
    The name of the model field.
    
    _Available in: v48.0_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `type` (_string_, required) _Available in: v48.0_  
    Allowed values: `Number`.
*   `values` (_array of SmartDataDiscoveryNumericRangeInput_, required)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    

### SmartDataDiscoveryModelFieldTextInput

The Einstein Discovery text model field create or update.

*   `disparateImpact` (_boolean_, required)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `label` (_string_, required)
    
    The label of the model field.
    
    _Available in: v48.0_
    
*   `name` (_string_, required)
    
    The name of the model field.
    
    _Available in: v48.0_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `type` (_string_, required) _Available in: v48.0_  
    Allowed values: `Text`.
*   `values` (_array of string_, required)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    

### SmartDataDiscoveryClassificationPredictionPropertyInput

The input to identify the prediction type as Classification.

*   `algorithmType` (_string_, required)
    
    SmartDataDiscoveryClassificationAlgorithmTypeEnum
    
    The algorithm type for the classification. Valid values are:
    
    *   `Best` (Model tournament)
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.
*   `classificationThreshold` (_AbstractClassificationThresholdInput_, required)
    
    The classification threshold for the model. Valid values are:
    
    *   BinaryClassificationThresholdInput
    
    _Available in: v48.0_
    
*   `type` (_string_, required) _Available in: v55.0_  
    Allowed values: `Classification`.

### SmartDataDiscoveryMulticlassClassificationPredictionPropertyInput

The input to identify the prediction type as Multiclass Classification.

*   `algorithmType` (_string_, required)
    
    SmartDataDiscoveryClassificationAlgorithmTypeEnum
    
    The algorithm type for the classification. Valid values are:
    
    *   `Best` (Model tournament)
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.
*   `classificationThreshold` (_AbstractClassificationThresholdInput_)
    
    The classification threshold for the model. Valid values are:
    
    *   BinaryClassificationThresholdInput
    
    _Available in: v48.0_
    
*   `type` (_string_, required) _Available in: v55.0_  
    Allowed values: `MulticlassClassification`.

### SmartDataDiscoveryRegressionPredictionPropertyInput

The input to identify the prediction type as Regression.

*   `algorithmType` (_string_, required)
    
    SmartDataDiscoveryRegressionAlgorithmTypeEnum
    
    The algorithm type for the classification. Valid values are:
    
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v52.0_
    
      
    Allowed values: `Drf`, `Gbm`, `Glm`, `Xgboost`.
*   `classificationThreshold` (_AbstractClassificationThresholdInput_)
    
    The classification threshold for the model. Valid values are:
    
    *   BinaryClassificationThresholdInput
    
    _Available in: v48.0_
    
*   `type` (_string_, required) _Available in: v55.0_  
    Allowed values: `Regression`.

### SmartDataDiscoveryAIModelDiscoverySource

The discovery source for an AI model.

*   `story` (_AssetReference_)
    
    The source story asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `storyHistory` (_AssetReference_)
    
    The source story history asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Discovery`.

### SmartDataDiscoveryAIModelUserUploadSource

Representation to identify AIModel source type as UserUpload.

*   `story` (_AssetReference_)
    
    The source story asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `storyHistory` (_AssetReference_)
    
    The source story history asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `UserUpload`.

### SmartDataDiscoveryModelFieldDate

An Einstein Discovery date model field.

*   `disparateImpact` (_boolean_)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`.
*   `values` (_array of string_)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryModelFieldNumeric

An Einstein Discovery numeric model field.

*   `disparateImpact` (_boolean_)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Number`.
*   `values` (_array of SmartDataDiscoveryNumericRange_)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryModelFieldText

An Einstein Discovery text model field.

*   `disparateImpact` (_boolean_)
    
    Indicates whether the model field is disparate impact ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the model field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the model field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Text`.
*   `values` (_array of string_)
    
    A list of model field unique values.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryDiscoveryModelRuntime

Representation to identify Model Runtime type as Discovery

*   `type` (_string_)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Discovery`.

### SmartDataDiscoveryH2OModelRuntime

Representation to identify Model Runtime type as H2O

*   `type` (_string_)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `H2O`.

### SmartDataDiscoveryScikitLearn102ModelRuntime

Representation to identify Model Runtime type as Scikit Learn

*   `type` (_string_)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Py37Scikitlearn102`.

### SmartDataDiscoveryTensorFlow27ModelRuntime

Representation to identify Model Runtime type as TensorFlow v2.7.0

*   `type` (_string_)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Py37Tensorflow270`.

### SmartDataDiscoveryTensorFlowModelRuntime

Representation to identify Model Runtime type as TensorFlow

*   `type` (_string_)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Py36Tensorflow244`.

### SmartDataDiscoveryRegressionAlgorithmTypeEnum

Enumeration of Algorithm Type supported for Regression in Smart Data Discovery.

Type: `string`.

Allowed values: `Drf`, `Gbm`, `Glm`, `Xgboost`.

### SmartDataDiscoveryClassificationPredictionProperty

The classification prediction model type.

*   `algorithmType` (_string_)
    
    SmartDataDiscoveryClassificationAlgorithmTypeEnum
    
    The classification algorithm type. Valid values are:
    
    *   `Best` (Model tournament)
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The classification threshold (e.g. binary classification threshold for logistic regression models).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`.

### SmartDataDiscoveryMulticlassClassificationPredictionProperty

The multiclass classification prediction model type.

*   `algorithmType` (_string_)
    
    SmartDataDiscoveryClassificationAlgorithmTypeEnum
    
    The classification algorithm type. Valid values are:
    
    *   `Best` (Model tournament)
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The classification threshold (e.g. binary classification threshold for logistic regression models).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `MulticlassClassification`.

### SmartDataDiscoveryRegressionPredictionProperty

Representation to identify Model Prediction type as Regression

*   `algorithmType` (_SmartDataDiscoveryRegressionAlgorithmTypeEnum_)
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The classification threshold (e.g. binary classification threshold for logistic regression models).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Regression`.

### SmartDataDiscoveryRegressionClassificationPredictionProperty

The regression classification prediction model type.

*   `algorithmType` (_object_)
    
    SmartDataDiscoveryRegressionAlgorithmTypeEnum
    
    The regression algorithm type. Valid values are:
    
    *   `Drf` (Distributed Random Forest)
    *   `Gbm` (GBM)
    *   `Glm` (GLM)
    *   `Xgboost` (XGBoost)
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Drf`, `Gbm`, `Glm`, `Xgboost`.
    
    Includes all fields of `SmartDataDiscoveryRegressionAlgorithmTypeEnum`.
    
    Allowed values: `Drf`, `Gbm`, `Glm`, `Xgboost`.
    
*   `classificationThreshold` (_AbstractClassificationThreshold_)
    
    The classification threshold (e.g. binary classification threshold for logistic regression models).
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Unknown`.

### SmartDataDiscoveryPredictColumn

A column given from an Einstein Discovery prediction.

*   `columnLabel` (_string_)
    
    The label of the column.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `columnName` (_string_)
    
    The name of the column.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `columnValue` (_string_)
    
    The value of the column.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `customText` (_SmartDataDiscoveryPredictColumnCustomText_)
    
    The custom text definition, if it's defined for the column name.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `inputValue` (_string_)
    
    The input value that created this prediction column.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativeFilterInput

The narrative filter metadata.

*   `columns` (_array of string_, required)
    
    The columns to use in the filter.
    
    _Available in: v51.0_
    
*   `property` (_SmartDataDiscoveryNarrativeFilterPropertyInput_, required)
    
    The filter for the query service to use. Valid filter field types are:
    
    *   `Boolean`
    *   `Date`
    *   `DateTime`
    *   `Number`
    *   `Text`
    
    _Available in: v51.0_
    
*   `values` (_array of string_, required)
    
    The list of values to use with the fields in the filter.
    
    _Available in: v51.0_
    

### SmartDataDiscoveryNarrativeInsightInput

The narrative insight metadata.

*   `insightType` (_string_, required)
    
    ConnectEDInsightTypeEnum
    
    The insight type to return.
    
    _Available in: v51.0_
    
      
    Allowed values: `Descriptive`, `Summary`.
*   `narrativeType` (_string_, required)
    
    ConnectEDNarrativeTypeEnum
    
    The narrative type to return.
    
    _Available in: v51.0_
    
      
    Allowed values: `Negative`, `Positive`.
*   `numInsights` (_integer_, required)
    
    The number of insights to return.
    
    _Available in: v51.0_
    

### SmartDataDiscoveryNarrativePostBodyQuery

A query for narrative data of an Einstein Discovery story.

*   `filters` (_array of SmartDataDiscoveryNarrativePostBodyFilter_)
    
    The list of filters for the query.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `insight` (_SmartDataDiscoveryNarrativePostBodyInsight_)
    
    The insight for the query.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativeDetails

The textual narrative data for an Einstein Discovery story.

*   `text` (_string_)
    
    The text for the narrative data.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryProjectedPredictionSettingsInput

The projected prediction settings input for Einstein Discovery.

*   `confidenceInterval` (_integer_)
    
    The confidence interval to display at each point. Allowed values are 80 and 95.
    
    _Available in: v55.0_
    
*   `numberOfIntervalsToProjectAhead` (_integer_)
    
    Override the number of intervals to project ahead. The allowed range is \[1, 12\].
    
    _Available in: v54.0_
    
*   `showProjectedPredictionByInterval` (_boolean_)
    
    Indicates whether the projected prediction calculation is enabled for every interval into the future ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    

### SmartDataDiscoveryPredictExtensionInput

The predict record extension input for Einstein Discovery.

*   `record` (_string (Id)_, required)
    
    The ID of the record.
    
    _Available in: v44.0_
    
*   `row` (_array of string_, required)
    
    A list of the rows for the extension.
    
    _Available in: v44.0_
    

### SmartDataDiscoveryAggregatePredictCondition

The aggregate predict condition for a collection of Einstein Discover predictions.

*   `columns` (_array of SmartDataDiscoveryPredictColumn_)
    
    The list of column information for the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `count` (_integer_)
    
    The count of rows included in the aggregate condition
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `value` (_number (double)_)
    
    The value of the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryPredict

The base Einstein Discovery predict result.

*   `baseLine` (_number (double)_)
    
    The base line metric for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `classProbabilites` (_object_) Predict probabilities for each class
    
    Additional properties: `number (double)`.
    
*   `classProbabilities` (_object_)
    
    A map of predict probabilities for each class.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
    Additional properties: `number (double)`.
    
*   `importWarnings` (_SmartDataDiscoveryPredictImportWarnings_)
    
    The import warnings for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `middleValues` (_array of SmartDataDiscoveryPredictCondition_) Middle Values
*   `other` (_number (double)_)
    
    Any other values for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `predictedClass` (_string_)
    
    The predict value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `smallTermCount` (_integer_)
    
    The small term count for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `total` (_integer (double)_)
    
    The total of the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The type of the predict result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryProjectedPredictions

The projected predictions for an Einstein Discovery prediction result.

*   `fields` (_array of SmartDataDiscoveryProjectedPredictionField_)
    
    The field level information for each projected prediction transformation.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `intervalSetting` (_AbstractSmartDataDiscoveryProjectedPredictionsIntervalSetting_)
    
    The setting used for calculating projected prediction interval. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Count From Date Interval Setting
    *   Smart Data Discovery Projected Predictions Count Interval Setting
    *   Smart Data Discovery Projected Predictions Date Interval Setting
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `intervalType` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsIntervalTypeEnum
    
    The projected predictions interval type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Day`, `Month`, `Quarter`, `Week`.
*   `numberOfIntervalsProjectedAhead` (_integer_)
    
    The number of intervals used to produce the results in projected prediction for all fields.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `predictions` (_array of AbstractSmartDataDiscoveryProjectedPrediction_)
    
    A list of projected prediction results per interval. Valid values are:
    
    *   Smart Data Discovery Catagorical Projected Prediction
    *   Smart Data Discovery Numerical Projected Prediction
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryProjectedPredictionSettings

The settings for projected prediction fields.

*   `confidenceInterval` (_integer_)
    
    The confidence interval to display at each point. Allowed values are 80 and 95.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `numberOfIntervalsToProjectAhead` (_integer_) Override the number of intervals to project ahead \[1-12\].
*   `showProjectedPredictionByInterval` (_boolean_) Enable projected prediction calculation for every interval into the future.

### PredictHistoryValue

A historical prediction value at a specific point in time.

*   `createdDate` (_string (date)_)
    
    The date the prediction was made.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `model` (_AssetReference_)
    
    The model used to make the prediction.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The prediction value.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryFilterInput

The filter input for Einstein Discovery.

*   `fieldName` (_string_, required)
    
    The developer name of the field the filter applies to.
    
    _Available in: v41.0_
    
*   `filterValues` (_array of SmartDataDiscoveryFilterValueInput_, required)
    
    An ordered list of the values to compare with.
    
    _Available in: v50.0_
    
*   `operator` (_string_, required)
    
    ConnectSmartDataDiscoveryFilterOperatorEnum
    
    The operator to use in the filter.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Between`, `Contains`, `EndsWith`, `Equal`, `GreaterThan`, `GreaterThanOrEqual`, `InSet`, `LessThan`, `LessThanOrEqual`, `NotBetween`, `NotEqual`, `NotIn`, `StartsWith`.
*   `type` (_string_, required)
    
    SmartDataDiscoveryFilterFieldTypeEnum
    
    The field type for the filter.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.

### SmartDataDiscoveryFilterValue

The value used in an Einstein Discovery filter.

*   `type` (_string_)
    
    SmartDataDiscoveryFilterValueTypeEnum
    
    The type of the filter value.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Constant`, `PlaceHolder`.
*   `value` (_string_)
    
    The value of the filter. The value can be a constant or a valid placeholder.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryRecipient

An Einstein Discovery recipient.

*   `displayName` (_string_)
    
    The display name of the recipient.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The ID of the recipient.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryRecipientTypeEnum
    
    The type of the recipient.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Group`, `User`.

### Schedule

Schedule on which to execute some type of job

Discriminator: `frequency` selects the concrete type.

*   `assetId` (_string (Id)_) The 18 character asset ID that this schedule belongs to.
*   `events` (_JobEventCollection_)
*   `frequency` (_ConnectWaveScheduleFrequencyTypeEnum_)
*   `nextScheduledDate` (_string (date-time)_) Next scheduled time (in UTC) for this schedule.
*   `notificationLevel` (_ConnectEmailNotificationLevelEnum_)
*   `time` (_Time_)

### BinaryClassificationThresholdInput

A binary classification threshold input.

*   `type` (_string_, required) _Available in: v47.0_  
    Allowed values: `Binary`.
*   `value` (_number (double)_, required)
    
    The data for a source analysis.
    
    _Available in: v47.0_
    

### SmartDataDiscoveryCustomPrescribableFieldDefinitionInput

The input for a custom Einstein Discovery prescribable field definition to override default prescription text.

*   `filters` (_array of SmartDataDiscoveryFilterInput_, required)
    
    A list of filter rules for enabling custom text.
    
    _Available in: v50.0_
    
*   `templateText` (_string_, required)
    
    The template text to use in replacements.
    
    _Available in: v50.0_
    

### AbstractSmartDataDiscoveryFieldMappingSourceInput

The base Einstein Discovery field mapping source input.

One of: `SmartDataDiscoveryFieldMappingAnalyticsDatasetFieldInput`, `SmartDataDiscoveryFieldMappingSalesforceFieldInput`.

*   `sobjectFieldJoinKey` (_string_)
    
    The sObject field name used as the join key.
    
    _Available in: v48.0_
    
*   `source` (_AssetReferenceInput_)
    
    A source ID of the analytics dataset asset.
    
    _Available in: v48.0_
    
*   `sourceFieldJoinKey` (_string_)
    
    The source dataset field name used as the join key.
    
    _Available in: v48.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryFieldMapSourceTypeEnum
    
    The source type for the field mapping.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AnalyticsDatasetField`, `SalesforceField`.

### AbstractSmartDataDiscoveryProjectedPredictionsIntervalSettingInput

The base Einstein Discovery projected predictions interval settings input.

*   `dateField` (_string_)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
*   `numIntervals` (_integer_)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### BinaryClassificationThreshold

A binary classification threshold.

*   `type` (_string_)
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`.
*   `value` (_number (double)_)
    
    The data for a source analysis.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryCustomizableFieldDefinition

SmartData Discovery Customizable Field Definition Representation

*   `filters` (_array of SmartDataDiscoveryFilter_) Filter rules for enabling custom text, catch all is assumed when null is set.
*   `templateText` (_string_) Template text to be replaced with

### AbstractSmartDataDiscoveryFieldMappingSource

The base Einstein Discovery field mapping source.

One of: `SmartDataDiscoveryFieldMappingAnalyticsDatasetField`, `SmartDataDiscoveryFieldMappingSalesforceField`.

*   `sobjectFieldJoinKey` (_string_)
    
    The sObject field name used as the join key.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `source` (_AssetReference_)
    
    A source ID of the analytics dataset asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sourceFieldJoinKey` (_string_)
    
    The source dataset field name used as the join key.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryFieldMapSourceTypeEnum
    
    The source type for the field mapping.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AnalyticsDatasetField`, `SalesforceField`.

### SmartDataDiscoveryFieldMappingMappedField

A mapped field in a field mapping.

*   `label` (_string_)
    
    The label of the mapped field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the mapped field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The type of the mapped field.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryCustomPrescribableFieldDefinition

A custom Einstein Discovery prescribable field definition to override default prescription text.

*   `filters` (_array of SmartDataDiscoveryFilter_)
    
    A list of filter rules for enabling custom text.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `templateText` (_string_)
    
    The template text to use in replacements.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryProjectedPredictionsIntervalSetting

The base Einstein Discovery projected predictions interval settings.

*   `dateField` (_string_)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `dateFieldLabel` (_string_)
    
    The label for the date field.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `numIntervals` (_integer_)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryRefreshTaskSource

The source for an Einstein Discovery refresh task.

*   `datasetVersion` (_AssetReference_)
    
    The specific dataset version used for this refresh.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `story` (_AssetReference_)
    
    The specific story used for this refresh.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `storyVersion` (_AssetReference_)
    
    The specific story version used for this refresh.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### AbstractBucketingStrategy

The base bucketing strategy.

Discriminator: `type` selects the concrete type. Mapping: `EvenWidth` → `EvenWidthBucketingStrategy`, `Manual` → `ManualBucketingStrategy`, `PERCENTILE` → `PercentileBucketingStrategy`.

One of: `EvenWidthBucketingStrategy`, `ManualBucketingStrategy`, `PercentileBucketingStrategy`.

*   `cutoffs` (_array of number (double)_)
    
    A list of manual buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `numberOfBuckets` (_integer_)
    
    The number of buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryBucketingStrategyEnum
    
    The bucketing strategy. Valid values are:
    
    *   `EvenWidth`
    *   `Manual`
    *   `Percentage`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Even_Width`, `Manual`, `Percentile`.

### SmartDataDiscoveryImputeStrategy

The impute strategy.

*   `groupByFieldName` (_string_)
    
    The field name value to group by.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `method` (_string_)
    
    SmartDataDiscoveryImputeMethodEnum
    
    The impute method.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Mean`, `Median`, `Mode`, `None`.

### SmartDataDiscoveryPeriodicDateIntervalEnum

Enum to indicate periodic interval to analyze date.

Type: `string`.

Allowed values: `Day_of_week`, `Month_of_year`, `Quarter_of_year`.

### TextFieldValueConfiguration

The text field value configuration.

*   `ignored` (_boolean_)
    
    Indicates whether the field value is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the field value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the field value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### DateFieldConfiguration

Date field configuration response.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_string (date)_)
    
    The maximum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_string (date)_)
    
    The minimum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Date`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### NumericFieldConfiguration

Numeric field configuration response.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_number (double)_)
    
    The maximum value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_number (double)_)
    
    The minimum value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Number`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### TextFieldConfiguration

Text field configuration response.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_string (date)_)
    
    The maximum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_string (date)_)
    
    The minimum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Text`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AnalyticsDatasetSource

An analytics dataset as the analysis source.

*   `dataset` (_AssetReference_)
    
    The dataset for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `datasetVersion` (_AssetReference_)
    
    The dataset version for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `report` (_AssetReference_)
    
    The report for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `reportInstance` (_AssetReference_)
    
    The report instance for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AnalyticsDataset`.

### ReportSource

An analytics report as the analysis source.

*   `dataset` (_AssetReference_)
    
    The dataset for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `datasetVersion` (_AssetReference_)
    
    The dataset version for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `report` (_AssetReference_)
    
    The report for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `reportInstance` (_AssetReference_)
    
    The report instance for an analysis source.
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v45.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Report`.

### AnalysisGoalEnum

Signifies whether an analysis maximizes or minimizes the outcome.

Type: `string`.

Allowed values: `Maximize`, `Minimize`, `None`.

### SmartDataDiscoveryCategoricalOutcome

Representation for analysis outcome of type Categorical field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display name for outcome field.
*   `max` (_number (double)_) Returns maximum value of numeric outcome field.
*   `min` (_number (double)_) Returns minimum value of numeric outcome field.
*   `name` (_string_) Name of field.
*   `predictionType` (_string_)
    
    AnalysisPredictionTypeEnum
    
    The analysis prediction type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Categorical`.

### SmartDataDiscoveryCountOutcome

Representation for analysis outcome of type Count.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display name for outcome field.
*   `max` (_number (double)_) Returns maximum value of numeric outcome field.
*   `min` (_number (double)_) Returns minimum value of numeric outcome field.
*   `name` (_string_) Name of field.
*   `predictionType` (_string_)
    
    AnalysisPredictionTypeEnum
    
    The analysis prediction type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`.

### SmartDataDiscoveryNumericOutcome

Representation for analysis outcome of type Numeric field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display name for outcome field.
*   `max` (_number (double)_) Returns maximum value of numeric outcome field.
*   `min` (_number (double)_) Returns minimum value of numeric outcome field.
*   `name` (_string_) Name of field.
*   `predictionType` (_string_)
    
    AnalysisPredictionTypeEnum
    
    The analysis prediction type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Number`.

### SmartDataDiscoveryTextOutcome

Representation for analysis outcome of type Text field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display name for outcome field.
*   `max` (_number (double)_) Returns maximum value of numeric outcome field.
*   `min` (_number (double)_) Returns minimum value of numeric outcome field.
*   `name` (_string_) Name of field.
*   `predictionType` (_string_)
    
    AnalysisPredictionTypeEnum
    
    The analysis prediction type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_)
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Text`.

### SmartDataDiscoveryAIModelTransformationTypeEnum

The model transformation type. Valid values are:

*   `CategoricalImputation` (Replace categorical missing values)
*   `ExtractDayOfWeek` (Extract day of week)
*   `ExtractMonthOfYear` (Extract month of year)
*   `FreeTextClustering` (Free text clustering)
*   `NumericalImputation` (Replace numerical missing values)
*   `SentimentAnalysis` (Detecting sentiment)
*   `TimeSeriesForecast` (Projected predictions)
*   `TypographicClustering` (Fuzzy matching)

_Available in: v51.0_

_Filter group: Small_

Type: `string`.

Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### ValidationDataset

The output for a validation dataset configuration.

*   `input` (_AbstractStorySource_)
    
    The source of the validation dataset configuration. Valid values are:
    
    *   AnalyticsDatasetSource
    *   ReportSource
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `strategy` (_string_)
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Validation_Dataset`.
*   `validationRatio` (_integer_)
    
    The value of the validation ratio.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### ValidationRatio

The output for a validation ratio configuration.

*   `input` (_AbstractStorySource_)
    
    The source of the validation dataset configuration. Valid values are:
    
    *   AnalyticsDatasetSource
    *   ReportSource
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `strategy` (_string_)
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Validation_Set_Ratio`.
*   `validationRatio` (_integer_)
    
    The value of the validation ratio.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### WaveUser

Information about a user.

*   `id` (_string (Id)_) The 18 character user ID.
*   `name` (_string_) The name of the user.
*   `profilePhotoUrl` (_string (url)_, nullable) The Chatter profile photo of the user.

### AssetHistorySummary

Representation to summarize the asset history

*   `total` (_integer_) The total count of AssetActionHistorySummary entries by type
*   `type` (_string_) The type of changed asset

### StoryDayFieldValueInput

The story data day property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Day`.
*   `day` (_integer_, required)
    
    The day in numeric value.
    
    _Available in: v52.0_
    
*   `fiscal` (_boolean_, required)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `month` (_integer_, required)
    
    The month in numeric value.
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
*   `year` (_integer_, required)
    
    The year in numeric value.
    
    _Available in: v52.0_
    

### StoryDayOfWeekFieldValueInput

The story data day of week property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `DayOfWeek`.
*   `dayOfWeek` (_integer_, required)
    
    The day of week in numeric value.
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    

### StoryFieldOnlyInput

Input representation for story data property - Field

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `FieldOnly`.

### StoryMonthFieldValueInput

The story data month property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Month`.
*   `fiscal` (_boolean_, required)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `month` (_integer_, required)
    
    The month in numeric value.
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
*   `year` (_integer_, required)
    
    The year in numeric value.
    
    _Available in: v52.0_
    

### StoryMonthOfYearFieldValueInput

The story data month of year property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `MonthOfYear`.
*   `month` (_integer_, required)
    
    The month of year in numeric value.
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    

### StoryNullFieldValueInput

Input representation for story data property - Null

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Null`.

### StoryQuarterFieldValueInput

The story data quarter property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Quarter`.
*   `fiscal` (_boolean_, required)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `quarter` (_integer_, required)
    
    The quarter in numeric value.
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
*   `year` (_integer_, required)
    
    The year in numeric value.
    
    _Available in: v52.0_
    

### StoryQuarterOfYearFieldValueInput

The story data quarter of year property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `QuarterOfYear`.
*   `fiscal` (_boolean_, required)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `quarter` (_integer_, required)
    
    The quarter in numeric value.
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    

### StoryRangeFieldValueInput

The story data range property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Range`.
*   `endValue` (_string (double)_, required)
    
    The end value of the range.
    
    _Available in: v52.0_
    
*   `startValue` (_string (double)_, required)
    
    The start value of the range.
    
    _Available in: v52.0_
    

### StoryTextFieldValueInput

The story data text property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Text`.
*   `value` (_string_, required)
    
    The text value of the field.
    
    _Available in: v52.0_
    

### StoryYearFieldValueInput

The story data year property.

*   `field` (_string_, required)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
*   `type` (_string_, required)
    
    The filter field type.
    
    _Available in: v52.0_
    
      
    Allowed values: `Year`.
*   `fiscal` (_boolean_, required)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
*   `rawValue` (_string_, required)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
*   `year` (_integer_, required)
    
    The year in numeric value.
    
    _Available in: v52.0_
    

### StoryChart

A story chart.

*   `categoryLabel` (_string_)
    
    The category label for the story chart.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `metricLabel` (_string_)
    
    The metric label for the story chart.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `values` (_array of StoryChartValue_)
    
    A list of the story chart values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryFieldLabelValueProperty

A story field.

*   `label` (_string_)
    
    The label for the story field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `property` (_AbstractStoryDataProperty_)
    
    The data property of the story field. Valid values are:
    
    *   Story Day Field Value
    *   Story Day Of Week Field Value
    *   Story Field Only
    *   Story Month Field Value
    *   Story Month Of Year Field Value
    *   Story Null Field Value
    *   Story Quarter Field Value
    *   Story Quarter Of Year Field Value
    *   Story Range Field Value
    *   Story Text Field Value
    *   Story Year Field Value
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The value for the story field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryInsightsDetail

The insights detail for a story.

*   `cases` (_array of AbstractStoryInsightsCase_)
    
    A list of story insights cases. Valid values are:
    
    *   StoryDescriptiveInsightsCase
    *   StoryCountInsightsCase
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `category` (_string_)
    
    InsightsResultCategoryEnum
    
    The insights result category.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Negative`, `Positive`.
*   `comparedWith` (_string_)
    
    InsightsComparisonEnum
    
    The insights score comparison criteria.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Average`, `Other`, `UniformDistribution`.
*   `hasMoreCases` (_boolean_)
    
    Indicates whether there are more cases ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `outcomeClass` (_string_)
    
    The outcome class for the story insight.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### StoryQueryDisparateImpact

A disparate impact for a story query.

*   `details` (_array of StoryQueryDisparateImpactDetail_)
    
    A list of details for the disparate impact.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `referenceValue` (_string_)
    
    The reference field value used to calculate the disparate impact.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryNarrative

A narrative for a story.

*   `body` (_AbstractStoryNarrativeElement_)
    
    The body of the narrative. Valid values are:
    
    *   StoryNarrativeElementText
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `header` (_AbstractStoryNarrativeElement_)
    
    The body of the narrative. Valid values are:
    
    *   StoryNarrativeElementText
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `title` (_AbstractStoryNarrativeElement_)
    
    The body of the narrative. Valid values are:
    
    *   StoryNarrativeElementText
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryPotentialBias

The potential bias for a story.

*   `biasField` (_StoryFieldLabelValueProperty_)
    
    The details for the bias field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `biasFieldVariation` (_number (double)_)
    
    The variation for the bias field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `combinedVariation` (_number (double)_)
    
    The combined variation for the bias field and the filter field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `filterFieldVariation` (_number (double)_)
    
    The variation for the filter field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `similarity` (_number (double)_)
    
    The similarity between the bias field and the filter field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryDiagnosticInsightsDetail

The detail for story diagnostic insights.

*   `category` (_string_)
    
    InsightsResultCategoryEnum
    
    The insights result category.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Negative`, `Positive`.
*   `conditionRestriction` (_string_)
    
    InsightsConditionRestrictionEnum
    
    The insights condition restriction.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Included`, `NotIncluded`.
*   `details` (_array of DiagnosticInsightsCase_)
    
    A list of the case details for a diagnostic insight.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `impact` (_string_)
    
    StoryDescriptiveInsightsImpactEnum
    
    The descriptive insights impact for the story.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Improved`, `Worsened`.

### StoryField

The field value combination that contributed to the story outcome result.

*   `fieldName` (_string_)
    
    The name for the story field.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `property` (_AbstractStoryDataProperty_)
    
    The field property. Valid values are:
    
    *   Story All Other Field Value
    *   Story Day Field Value
    *   Story Day Of Week Field Value
    *   Story Field Only
    *   Story Month Field Value
    *   Story Month Of Year Field Value
    *   Story Null Field Value
    *   Story Quarter Field Value
    *   Story Quarter Of Year Field Value
    *   Story Range Field Value
    *   Story Text Field Value
    *   Story Year Field Value
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    StoryFieldDetailTypeEnum
    
    The field type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Field`, `Outcome`.
*   `value` (_string_)
    
    The value for the field.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNumericRangeInput

A numeric range for a field.

*   `max` (_number (double)_, required)
    
    The maximum value for the range.
    
    _Available in: v57.0_
    
*   `min` (_number (double)_, required)
    
    The minimum value for the range.
    
    _Available in: v57.0_
    

### SmartDataDiscoveryNumericRange

A numeric range for a field.

*   `max` (_number (double)_)
    
    The maximum value for the range.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `min` (_number (double)_)
    
    The minimum value for the range.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictColumnCustomText

The custom text for a predict column given by the Einstein Discovery prediction.

*   `mapping` (_object_)
    
    A placeholder to the resolved value defined in the template text. The map is null if there are no placeholders.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    
*   `templateText` (_string_)
    
    The template text if a custom override is defined for the column. When the column value should be skipped, this is an empty string.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativeFilterPropertyInput

The filter for the query service to use. Valid filter field types are:

*   `Boolean`
*   `Date`
*   `DateTime`
*   `Number`
*   `Text`

One of: `StoryDayFieldValueInput`, `StoryDayOfWeekFieldValueInput`, `StoryFieldOnlyInput`, `StoryMonthFieldValueInput`, `StoryMonthOfYearFieldValueInput`, `StoryNullFieldValueInput`, `StoryQuarterFieldValueInput`, `StoryQuarterOfYearFieldValueInput`, `StoryRangeFieldValueInput`, `StoryTextFieldValueInput`, `StoryYearFieldValueInput`.

*   `field` (_string_, required) The filter field developer name.
*   `type` (_string_, required) The filter field type.

### SmartDataDiscoveryNarrativePostBodyFilter

A query filter for narrative data of an Einstein Discovery story.

*   `columns` (_array of string_)
    
    The list of columns for filtering the query.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `property` (_SmartDataDiscoveryNarrativeFilterProperty_)
    
    The filter for the query service to use. Valid filter field types are:
    
    *   `Boolean`
    *   `Date`
    *   `DateTime`
    *   `Number`
    *   `Text`
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `values` (_array of string_)
    
    The list of values to used to filter the query.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNarrativePostBodyInsight

The narrative insight metadata.

*   `insightType` (_string_)
    
    ConnectEDInsightTypeEnum
    
    The requested insight type.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Descriptive`, `Summary`.
*   `narrativeType` (_string_)
    
    ConnectEDNarrativeTypeEnum
    
    The requested narrative type.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Negative`, `Positive`.
*   `numInsights` (_integer_)
    
    The number of insights returned.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryPredictImportWarnings

An SmartData Discovery Prediction's Import Warnings.

*   `mismatchedColumns` (_array of string_) List of mismatched columns
*   `missingColumns` (_array of string_) List of missing columns
*   `outOfBoundsColumns` (_array of SmartDataDiscoveryPredictColumn_) List of outOfBoundColumns

### SmartDataDiscoveryProjectedPredictionField

An Einstein Discovery projected prediction field.

*   `intervalType` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsIntervalTypeEnum
    
    The projected predictions internal type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Day`, `Month`, `Quarter`, `Week`.
*   `name` (_string_)
    
    The name of the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `numberOfIntervals` (_integer_)
    
    The number of intervals used to produce the results in projected prediction for all fields.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `projectedValues` (_array of SmartDataDiscoveryProjectedValue_)
    
    A list of projected values for each interval.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryProjectedPrediction

The base Einstein Discovery projected prediction result.

*   `classProbabilities` (_object_)
    
    The predict probabilities for each class.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `number (double)`.
    
*   `prediction` (_string_)
    
    The prediction outcome.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsTypeEnum
    
    The projected predictions type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Categorical`, `Numerical`.

### SmartDataDiscoveryFilterValueInput

The filter value input for Einstein Discovery.

*   `type` (_string_, required)
    
    SmartDataDiscoveryFilterValueTypeEnum
    
    The type of the filter value.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Constant`, `PlaceHolder`.
*   `value` (_string_, required)
    
    The value for the filter. The value is a constant or a placeholder
    
    _Available in: v50.0_
    

### JobEventCollection

Audit events of jobs (recipe start, dataflow cancelled, etc)

*   `events` (_array of JobEvent_) A list of audit events.

### ConnectWaveScheduleFrequencyTypeEnum

Wave schedule frequency type

Type: `string`.

Allowed values: `Daily`, `EventDriven`, `Hourly`, `Minutely`, `Monthly`, `MonthlyRelative`, `None`, `Weekly`.

### ConnectEmailNotificationLevelEnum

Valid types of email notification levels you can set.

Type: `string`.

Allowed values: `Always`, `Failures`, `Never`, `Warnings`.

### Time

Time at which something should happen

*   `hour` (_integer_) Hour at which this schedule is run (0-23).
*   `minute` (_integer_) Minute at which this schedule is run (0-59).
*   `timeZone` (_TimeZone_)

### SmartDataDiscoveryFieldMappingAnalyticsDatasetFieldInput

Input for an Einstein Discovery field mapped from an analytics dataset source.

Includes all fields of `AbstractSmartDataDiscoveryFieldMappingSourceInput`.

*   `sobjectFieldJoinKey` (_string_, required)
    
    The sObject field name used as the join key.
    
    _Available in: v48.0_
    
*   `source` (_AssetReferenceInput_, required)
    
    A source ID of the analytics dataset asset.
    
    _Available in: v48.0_
    
*   `sourceFieldJoinKey` (_string_, required)
    
    The source dataset field name used as the join key.
    
    _Available in: v48.0_
    

### SmartDataDiscoveryFieldMappingSalesforceFieldInput

Input representation to identify Field Mapping type as SalesforceField.

Includes all fields of `AbstractSmartDataDiscoveryFieldMappingSourceInput`.

### SmartDataDiscoveryFieldMappingAnalyticsDatasetField

An Einstein Discovery field mapped from an analytics dataset source.

Includes all fields of `AbstractSmartDataDiscoveryFieldMappingSource`.

*   `sobjectFieldJoinKey` (_string_)
    
    The sObject field name used as the join key.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `source` (_AssetReference_)
    
    A source ID of the analytics dataset asset.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `sourceFieldJoinKey` (_string_)
    
    The source dataset field name used as the join key.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryFieldMappingSalesforceField

Representation to identify Field Mapping type as SalesforceField

Includes all fields of `AbstractSmartDataDiscoveryFieldMappingSource`.

### EvenWidthBucketingStrategy

The even-width bucketing strategy.

*   `cutoffs` (_array of number (double)_)
    
    A list of manual buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `numberOfBuckets` (_integer_)
    
    The number of buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `EvenWidth`.

### ManualBucketingStrategy

The manual bucketing strategy.

*   `cutoffs` (_array of number (double)_)
    
    A list of manual buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `numberOfBuckets` (_integer_)
    
    The number of buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Manual`.

### PercentileBucketingStrategy

The percentile bucketing strategy.

*   `cutoffs` (_array of number (double)_)
    
    A list of manual buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `numberOfBuckets` (_integer_)
    
    The number of buckets for a numeric field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `PERCENTILE`.

### StoryChartValue

A value in a story chart.

*   `classDetails` (_object_)
    
    A list of the story chart value class specific details.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
    Additional properties: `StoryChartValueDetail`.
    
*   `details` (_StoryChartValueDetail_)
    
    A list of the story chart value details.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `dimensions` (_array of StoryFieldLabelValueProperty_)
    
    A list of the story chart value dimensions.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    StoryChartValueTypeEnum
    
    The story chart value type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Average`, `Baseline`, `Impact`, `Prediction`, `SmallTerms`, `Unexplained`, `Value`.
*   `value` (_number (double)_)
    
    The value of the story chart.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AbstractStoryDataProperty

The base Einstein Discovery story data property filter.

Discriminator: `type` selects the concrete type. Mapping: `AllOther` → `StoryAllOtherFieldValue`, `Day` → `StoryDayFieldValue`, `DayOfWeek` → `StoryDayOfWeekFieldValue`, `FieldOnly` → `StoryFieldOnly`, `Month` → `StoryMonthFieldValue`, `MonthOfYear` → `StoryMonthOfYearFieldValue`, `Null` → `StoryNullFieldValue`, `Quarter` → `StoryQuarterFieldValue`, `QuarterOfYear` → `StoryQuarterOfYearFieldValue`, `Range` → `StoryRangeFieldValue`, `Text` → `StoryTextFieldValue`, `Year` → `StoryYearFieldValue`.

One of: `StoryAllOtherFieldValue`, `StoryDayFieldValue`, `StoryDayOfWeekFieldValue`, `StoryFieldOnly`, `StoryMonthFieldValue`, `StoryMonthOfYearFieldValue`, `StoryNullFieldValue`, `StoryQuarterFieldValue`, `StoryQuarterOfYearFieldValue`, `StoryRangeFieldValue`, `StoryTextFieldValue`, `StoryYearFieldValue`.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### AbstractStoryInsightsCase

The base story insights case.

*   `change` (_number (double)_)
    
    The changed value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `count` (_number (double)_)
    
    The count for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `countChangeFrom` (_number (double)_)
    
    The count change from for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `field` (_StoryFieldLabelValueProperty_)
    
    The case field for the story insight.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `frequency` (_number (double)_)
    
    The summary statistics frequency value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `frequencyChange` (_string_)
    
    StoryCountInsightsFrequencyChangeEnum
    
    The impact due to changed summary value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Down`, `Up`.
*   `frequencyChangeFrom` (_number (double)_)
    
    The change in the summary statistics value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `frequencyRate` (_string_)
    
    StoryCountInsightsFrequencyEnum
    
    The occurrence frequency rate for the insights case.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `LessOften`, `MoreOften`.
*   `impact` (_StoryDescriptiveInsightsImpactEnum_)
*   `impactDetails` (_array of StoryFieldImpactDetail_)
    
    A list of field values that impact the result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `mean` (_number (double)_)
    
    The mean value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `multiplier` (_number (double)_)
    
    The score of the field value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rating` (_string_)
    
    StoryDescriptiveInsightsRatingEnum
    
    The score rating of the average outcome.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AboveAverage`, `BelowAverage`, `Higher`, `Lower`.
*   `sum` (_number (double)_)
    
    The sum value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sumChangeFrom` (_number (double)_)
    
    The sum change from value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    StoryAnalysisTypeEnum
    
    The analysis type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `Descriptive`.
*   `value` (_string_)
    
    The field value for the story insight.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryQueryDisparateImpactDetail

The detail for a story query disparate impact.

*   `adverseRatio` (_number (double)_)
    
    The adverse ratio value for a disparate impact.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The field value with adverse ratio.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AbstractStoryNarrativeElement

The base story narrative element.

One of: `StoryNarrativeElementList`, `StoryNarrativeElementText`.

*   `conditionField` (_AbstractStoryDataProperty_)
    
    The narrative text with data properties. Valid values are:
    
    *   Story All Other Field Value
    *   Story Day Field Value
    *   Story Day Of Week Field Value
    *   Story Field Only
    *   Story Month Field Value
    *   Story Month Of Year Field Value
    *   Story Null Field Value
    *   Story Quarter Field Value
    *   Story Quarter Of Year Field Value
    *   Story Range Field Value
    *   Story Text Field Value
    *   Story Year Field Value
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `elements` (_array of AbstractStoryNarrativeElement_) Narrative elements.
*   `properties` (_array of AbstractStoryDataProperty_, nullable) Narrative text with data properties.
*   `type` (_string_)
    
    StoryNarrativeElementTypeEnum
    
    The narrative element type. Valid values are:
    
    *   `BadSelection`
    *   `Body`
    *   `BucketsMismatchSection`
    *   `GoodSection`
    *   `Heading`
    *   `MissingValuesSection`
    *   `NewValuesSection`
    *   `NumberedList`
    *   `OutcomeValue`
    *   `Paragraph`
    *   `SubHeading`
    *   `UnorderedList`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `BadSection`, `Body`, `BucketsMismatchSection`, `GoodSection`, `Heading`, `MissingValuesSection`, `NewValuesSection`, `NumberedList`, `OutcomeValue`, `Paragraph`, `SubHeading`, `UnorderedList`.
*   `value` (_string_)
    
    The value for the narrative text.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### DiagnosticInsightsCase

A story query diagnostic insights.

*   `changeInOutcome` (_number (double)_)
    
    The change in outcome score.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `fields` (_array of StoryFieldLabelValueProperty_)
    
    A list of fields responsible for impact on outcome due to the selected condition.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `globalMean` (_number (double)_)
    
    The global mean without any condition.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `hasDemographicChanged` (_boolean_)
    
    Indicates whether the demographic changed due to this case ( `true` ) or not ( `false` ).
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `meanWithCondition` (_number (double)_)
    
    The mean with the primary condition selected for diagnostic insight.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
*   `outcomeChangeType` (_string_)
    
    InsightsOutcomeChangeEnum
    
    The change in outcome value.
    
    _Available in: v53.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Decreased`, `Increased`.

### SmartDataDiscoveryNarrativeFilterProperty

The filter for the query service to use. Valid filter field types are:

*   `Boolean`
*   `Date`
*   `DateTime`
*   `Number`
*   `Text`

One of: `StoryAllOtherFieldValue`, `StoryDayFieldValue`, `StoryDayOfWeekFieldValue`, `StoryFieldOnly`, `StoryMonthFieldValue`, `StoryMonthOfYearFieldValue`, `StoryNullFieldValue`, `StoryQuarterFieldValue`, `StoryQuarterOfYearFieldValue`, `StoryRangeFieldValue`, `StoryTextFieldValue`, `StoryYearFieldValue`.

*   `field` (_string_) The filter field developer name.
*   `type` (_string_) The filter field type.

### SmartDataDiscoveryProjectedValue

An Einstein Discovery projected value.

*   `confidenceIntervalLowerBound` (_number (double)_)
    
    The confidence interval lower bound at the interval.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `confidenceIntervalUpperBound` (_number (double)_)
    
    The confidence interval upper bound at the interval.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `value` (_number (double)_)
    
    The projected value at the interval.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### JobEvent

An audit event for a job (recipe start, dataflow cancelled, etc)

*   `createdBy` (_WaveUser_)
*   `createdDate` (_string (date-time)_) Time the event was created.
*   `eventType` (_DataPlatformAuditTypeEnum_)

### TimeZone

Information about a time zone.

*   `gmtOffset` (_number (double)_) The signed offset, in hours, from GMT.
*   `name` (_string_) The display name of this time zone.
*   `zoneId` (_string_) The zone ID of this time zone.

### StoryChartValueDetail

The detail for a value in a story chart.

*   `allOthersCount` (_number (double)_)
    
    The count of all others.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `allOthersCountRatio` (_number (double)_)
    
    The ratio of the all others count.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `average` (_number (double)_)
    
    The average of the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `baseCoefficient` (_number (double)_)
    
    The base coefficient of the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `bucketRange` (_string_)
    
    The range of the bucket during story version comparison.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `changeFromAverage` (_number (double)_)
    
    The change from average for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `changeFromAverageForOtherBuckets` (_number (double)_)
    
    The change from average for other buckets for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `changeFromExpected` (_number (double)_)
    
    The change from expected for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `changeFromOverall` (_number (double)_)
    
    The change from overall for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `changeFromUsual` (_number (double)_)
    
    The change from usual for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `coefficient` (_number (double)_)
    
    The coefficient for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `combinedImpact` (_number (double)_)
    
    The impact of combined terms for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `conditionalFrequency` (_number (double)_)
    
    The conditional frequency for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `frequency` (_number (double)_)
    
    The frequency for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `globalCount` (_number (double)_)
    
    The global count for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `globalMean` (_number (double)_)
    
    The global mean for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `impact` (_number (double)_)
    
    The impact for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `isReferenceGroup` (_boolean_)
    
    Indicates whether the value is a reference group ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `isSignificantlyDifferent` (_boolean_)
    
    Indicates whether the value is significantly different ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `leftFrequency` (_number (double)_)
    
    The left frequency for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `leftImpact` (_number (double)_)
    
    The left impact for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `order` (_integer_)
    
    The order for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `precludedCount` (_integer_)
    
    The precluded count for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `precludedSum` (_number (double)_)
    
    The precluded sum for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ratioDifference` (_number (double)_)
    
    The ratio difference for the value.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `rightFrequency` (_number (double)_)
    
    The right frequency for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rightImpact` (_number (double)_)
    
    The right impact for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rowCount` (_integer (int64)_)
    
    The row count for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rowCountRatio` (_number (double)_)
    
    The row count ratio for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `standardDeviation` (_number (double)_)
    
    The standard deviation for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `termsCombined` (_integer_)
    
    The number of combined terms for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `total` (_number (double)_)
    
    The total for the value.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryAllOtherFieldValue

Representation for all other values in field

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AllOther`.

### StoryDayFieldValue

The story data day property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Day`.
*   `day` (_integer_)
    
    The day in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `fiscal` (_boolean_)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `month` (_integer_)
    
    The month in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `year` (_integer_)
    
    The year in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryDayOfWeekFieldValue

The story data day of week property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `DayOfWeek`.
*   `dayOfWeek` (_integer_)
    
    The day of week in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryFieldOnly

Representation for data property - Field

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FieldOnly`.

### StoryMonthFieldValue

The story data month property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Month`.
*   `fiscal` (_boolean_)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `month` (_integer_)
    
    The month in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `year` (_integer_)
    
    The year in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryMonthOfYearFieldValue

The story data month of year property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `MonthOfYear`.
*   `month` (_integer_)
    
    The month of year in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryNullFieldValue

Representation for data property - Null

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Null`.

### StoryQuarterFieldValue

The story data quarter property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Quarter`.
*   `fiscal` (_boolean_)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `quarter` (_integer_)
    
    The quarter in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `year` (_integer_)
    
    The year in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryQuarterOfYearFieldValue

The story data quarter of year property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `QuarterOfYear`.
*   `fiscal` (_boolean_)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `quarter` (_integer_)
    
    The quarter in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryRangeFieldValue

The story data range property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Range`.
*   `endValue` (_string (double)_)
    
    The end value of the range.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `startValue` (_string (double)_)
    
    The start value of the range.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryTextFieldValue

The story data text property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Text`.
*   `value` (_string_)
    
    The text value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryYearFieldValue

The story data year property.

*   `field` (_string_)
    
    The filter field developer name.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The filter field type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Year`.
*   `fiscal` (_boolean_)
    
    Indicates whether the value is in a fiscal year ( `true` ) or not ( `false` ).
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rawValue` (_string_)
    
    The raw value of the field.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `year` (_integer_)
    
    The year in numeric value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryDescriptiveInsightsImpactEnum

The descriptive insights impact for the story.

_Available in: v53.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Improved`, `Worsened`.

### StoryFieldImpactDetail

A story field impact details.

*   `impactField` (_StoryFieldLabelValueProperty_)
    
    A details of the field impacting the story result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryNarrativeElementList

List of StoryNarrativeElements

*   `conditionField` (_AbstractStoryDataProperty_)
    
    The narrative text with data properties. Valid values are:
    
    *   Story All Other Field Value
    *   Story Day Field Value
    *   Story Day Of Week Field Value
    *   Story Field Only
    *   Story Month Field Value
    *   Story Month Of Year Field Value
    *   Story Null Field Value
    *   Story Quarter Field Value
    *   Story Quarter Of Year Field Value
    *   Story Range Field Value
    *   Story Text Field Value
    *   Story Year Field Value
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `elements` (_array of AbstractStoryNarrativeElement_) Narrative elements.
*   `properties` (_array of AbstractStoryDataProperty_, nullable) Narrative text with data properties.
*   `type` (_string_)
    
    StoryNarrativeElementTypeEnum
    
    The narrative element type. Valid values are:
    
    *   `BadSelection`
    *   `Body`
    *   `BucketsMismatchSection`
    *   `GoodSection`
    *   `Heading`
    *   `MissingValuesSection`
    *   `NewValuesSection`
    *   `NumberedList`
    *   `OutcomeValue`
    *   `Paragraph`
    *   `SubHeading`
    *   `UnorderedList`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `BadSection`, `Body`, `BucketsMismatchSection`, `GoodSection`, `Heading`, `MissingValuesSection`, `NewValuesSection`, `NumberedList`, `OutcomeValue`, `Paragraph`, `SubHeading`, `UnorderedList`.
*   `value` (_string_)
    
    The value for the narrative text.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### StoryNarrativeElementText

The text element for a story narrative.

*   `conditionField` (_AbstractStoryDataProperty_)
    
    The narrative text with data properties. Valid values are:
    
    *   Story All Other Field Value
    *   Story Day Field Value
    *   Story Day Of Week Field Value
    *   Story Field Only
    *   Story Month Field Value
    *   Story Month Of Year Field Value
    *   Story Null Field Value
    *   Story Quarter Field Value
    *   Story Quarter Of Year Field Value
    *   Story Range Field Value
    *   Story Text Field Value
    *   Story Year Field Value
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `elements` (_array of AbstractStoryNarrativeElement_) Narrative elements.
*   `properties` (_array of AbstractStoryDataProperty_, nullable) Narrative text with data properties.
*   `type` (_string_)
    
    StoryNarrativeElementTypeEnum
    
    The narrative element type. Valid values are:
    
    *   `BadSelection`
    *   `Body`
    *   `BucketsMismatchSection`
    *   `GoodSection`
    *   `Heading`
    *   `MissingValuesSection`
    *   `NewValuesSection`
    *   `NumberedList`
    *   `OutcomeValue`
    *   `Paragraph`
    *   `SubHeading`
    *   `UnorderedList`
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `BadSection`, `Body`, `BucketsMismatchSection`, `GoodSection`, `Heading`, `MissingValuesSection`, `NewValuesSection`, `NumberedList`, `OutcomeValue`, `Paragraph`, `SubHeading`, `UnorderedList`.
*   `value` (_string_)
    
    The value for the narrative text.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### DataPlatformAuditTypeEnum

Data Platform Audit event enumerated values.

Type: `string`.

Allowed values: `JobCancelled`, `JobRunEventBased`, `JobRunManual`, `JobRunTimeBased`, `JobScheduleModified`, `JobScheduled`, `JobUnscheduled`.

### AnalysisOutcomeTypeEnum

The analysis outcome type.

_Available in: v44.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Categorical`, `Count`, `Number`, `Text`.

### AnalysisPredictionTypeEnum

The analysis prediction type.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.

### AnalysisSamplingStrategyEnum

The sampling strategy associated with the story version.

_Available in: v57.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Discovery`, `None`, `Random`.

### AnalysisSetupStatusEnum

The current status of the analysis.

_Available in: v44.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Autopilot`, `DoneDescriptive`, `DoneFeatureEngineering`, `DoneModelMetrics`, `DonePredictive`, `Draft`, `Failed`, `Fetching`, `GenerateSetup`, `InProgress`, `Postprocessing`, `Preprocessing`, `Queued`, `QueuedForFetching`, `QueuedForPostprocessing`, `RequestToDelete`, `Resizing`, `RetryPreprocessing`, `RunningDescriptive`, `RunningFeatureEngineering`, `RunningModelMetrics`, `RunningPredictive`, `Success`, `TimedOut`, `Waiting`.

### ClassificationTypeEnum

The classification type.

_Available in: v47.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Binary`.

### ConnectSmartDataDiscoveryFilterOperatorEnum

The operator to apply to this filter.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Between`, `Contains`, `EndsWith`, `Equal`, `GreaterThan`, `GreaterThanOrEqual`, `InSet`, `LessThan`, `LessThanOrEqual`, `NotBetween`, `NotEqual`, `NotIn`, `StartsWith`.

### InsightsComparisonEnum

The insights score comparison criteria.

_Available in: v52.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Average`, `Other`, `UniformDistribution`.

### InsightsConditionRestrictionEnum

The insights condition restriction.

_Available in: v53.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Included`, `NotIncluded`.

### InsightsOutcomeChangeEnum

The change in outcome value.

_Available in: v53.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Decreased`, `Increased`.

### InsightsResultCategoryEnum

The insights result category.

_Available in: v53.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Negative`, `Positive`.

### InsightsResultTypeEnum

The descriptive insights result type.

_Available in: v52.0_

_Filter group: Small_

Type: `string`.

Allowed values: `FirstOrder`, `SecondOrder`.

### InsightsTypeEnum

The insights type.

_Available in: v52.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Descriptive`, `Diagnostic`.

### DiscoveryOptimizationInputTypeEnum

Enumeration of optimization input source type.

Type: `string`.

Allowed values: `Sobject`.

### PredictHistoryIntervalEnum

The interval for look back.

_Available in: v56.0_

_Filter group: Small_

Type: `string`.

Allowed values: `None`, `Weekly`.

### SmartDataDiscoveryAggregatePredictStatusEnum

The predict aggregate status.

_Available in: v55.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Error`, `Success`.

### SmartDataDiscoveryBucketingStrategyEnum

The bucketing strategy. Valid values are:

*   `EvenWidth`
*   `Manual`
*   `Percentage`

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Even_Width`, `Manual`, `Percentile`.

### SmartDataDiscoveryCategoricalImputationMethodEnum

Enumeration of categorical imputation method.

Type: `string`.

Allowed values: `Auto`.

### SmartDataDiscoveryClassificationAlgorithmTypeEnum

The algorithm type for the model. Valid values are:

*   `Best` (Model tournament)
*   `Drf` (Distributed Random Forest)
*   `Gbm` (GBM)
*   `Glm` (GLM)
*   `Xgboost` (XGBoost)

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Best`, `Drf`, `Gbm`, `Glm`, `Xgboost`.

### SmartDataDiscoveryDateIntervalEnum

Enum to indicate date interval to analyze data.

Type: `string`.

Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.

### SmartDataDiscoveryFieldMapSourceTypeEnum

The source type for the field mapping.

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AnalyticsDatasetField`, `SalesforceField`.

### SmartDataDiscoveryFilterFieldTypeEnum

The filter field type.

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.

### SmartDataDiscoveryFilterValueTypeEnum

The type of the filter value.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Constant`, `PlaceHolder`.

### SmartDataDiscoveryImputeMethodEnum

The impute method.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Mean`, `Median`, `Mode`, `None`.

### SmartDataDiscoveryModelFieldTypeEnum

The type of the model field.

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Date`, `Number`, `Text`.

### SmartDataDiscoveryModelRuntimeTypeEnum

The run time type of the model. Valid values are:

*   `Discovery`
*   `H2O`
*   `Py36Tensorflow244` (TensorFlow)
*   `Py37Scikitlearn102` (Scikit Learn v1.0.2)
*   `Py37Tensorflow207` (TensorFlow v2.7.0)

_Available in: v49.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Discovery`, `H2O`, `Py36Tensorflow244`, `Py37Scikitlearn102`, `Py37Tensorflow270`.

### SmartDataDiscoveryNumericalImputationMethodEnum

Enumeration of numerical imputation method.

Type: `string`.

Allowed values: `Mean`, `Median`, `Mode`.

### SmartDataDiscoveryOrderingEnum

Enum to indicate strategy for ordering of field values.

Type: `string`.

Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.

### SmartDataDiscoveryPredictAggregateFunctionEnum

The predict aggregate function.

_Available in: v55.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Average`, `Median`, `Sum`.

### SmartDataDiscoveryPredictionTypeEnum

The prediction type of the AI model.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Classification`, `MulticlassClassification`, `Regression`, `Unknown`.

### SmartDataDiscoveryPredictJobStatusEnum

The status of the predict job.

_Available in: v48.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Cancelled`, `Completed`, `Failed`, `InProgress`, `NotStarted`, `Paused`.

### SmartDataDiscoveryPredictStatusEnum

The predict status.

_Available in: v44.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Error`, `Success`.

### SmartDataDiscoveryPredictTypeEnum

The predict type. Valid values are:

*   `RawData` (Represent rows within a two-dimensional array of row values)
*   `RecordOverrides` (Represent records using Salesforce record Ids. Optionally override or append individual records with an array of row values)
*   `Records` (Represent rows using Salesforce record Ids associated with the `subscribedEntity` of the prediction definition)

_Available in: v44.0_

Type: `string`.

Allowed values: `RawData`, `RecordOverrides`, `Records`.

### SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum

The projected predictions interval setting type.

_Available in: v55.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsIntervalTypeEnum

The projected predictions interval type.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Day`, `Month`, `Quarter`, `Week`.

### SmartDataDiscoveryProjectedPredictionsTypeEnum

The projected predictions type.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Categorical`, `Numerical`.

### SmartDataDiscoveryPushbackTypeEnum

The pushback type.

_Available in: v52.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AiRecordInsight`, `Direct`.

### SmartDataDiscoveryRecipientTypeEnum

The type of the recipient.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Group`, `User`.

### SmartDataDiscoveryRefreshJobTypeEnum

The type of the refresh job.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Scheduled`, `UserTriggered`.

### SmartDataDiscoveryRefreshTaskStatusEnum

The status of the refresh task.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AnalysisNotFound`, `Cancelled`, `DatasetJoinFieldsMissing`, `DatasetNotFound`, `DatasetNotUpdated`, `Failure`, `LimitsReached`, `ModelSchemaChanged`, `NotStarted`, `OutcomeValuesChanged`, `PoissonDistributionDisabled`, `Running`, `StoryCreationFailure`, `Success`, `UserNotFound`, `WarningThresholdReached`.

### SmartDataDiscoveryTransformationFilterTypeEnum

The transformation filter type for the model.

_Available in: v55.0_

Type: `string`.

Allowed values: `Number`, `Text`.

### StoryAnalysisTypeEnum

The analysis type.

_Available in: v52.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Count`, `Descriptive`.

### StoryChartValueTypeEnum

The story chart value type.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Average`, `Baseline`, `Impact`, `Prediction`, `SmallTerms`, `Unexplained`, `Value`.

### StoryCountInsightsFrequencyChangeEnum

Story count insights frequency change enum.

Type: `string`.

Allowed values: `Down`, `Up`.

### StoryCountInsightsFrequencyEnum

Story count insights frequency rate enum.

Type: `string`.

Allowed values: `LessOften`, `MoreOften`.

### StoryDescriptiveInsightsRatingEnum

Story descriptive insights score rating enum.

Type: `string`.

Allowed values: `AboveAverage`, `BelowAverage`, `Higher`, `Lower`.

### StoryFieldDetailTypeEnum

The field type.

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Field`, `Outcome`.

### StoryNarrativeElementTypeEnum

The narrative element type. Valid values are:

*   `BadSelection`
*   `Body`
*   `BucketsMismatchSection`
*   `GoodSection`
*   `Heading`
*   `MissingValuesSection`
*   `NewValuesSection`
*   `NumberedList`
*   `OutcomeValue`
*   `Paragraph`
*   `SubHeading`
*   `UnorderedList`

_Available in: v54.0_

_Filter group: Small_

Type: `string`.

Allowed values: `BadSection`, `Body`, `BucketsMismatchSection`, `GoodSection`, `Heading`, `MissingValuesSection`, `NewValuesSection`, `NumberedList`, `OutcomeValue`, `Paragraph`, `SubHeading`, `UnorderedList`.

### ValidationConfigurationStrategyEnum

The validation strategy for the configuration.

_Available in: v57.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Validation_Dataset`, `Validation_Set_Ratio`.

### AbstractBucketingStrategyInput

Abstract Input representation for bucketing strategy.

Discriminator: `type` selects the concrete type. Mapping: `EvenWidth` → `EvenWidthBucketingStrategyInput`, `Manual` → `ManualBucketingStrategyInput`, `PERCENTILE` → `PercentileBucketingStrategyInput`.

One of: `EvenWidthBucketingStrategyInput`, `ManualBucketingStrategyInput`, `PercentileBucketingStrategyInput`.

*   `cutOffs` (_array of number (double)_) List of manual buckets
*   `numberOfBuckets` (_integer_) Number of buckets
*   `type` (_SmartDataDiscoveryBucketingStrategyEnum_)

### AbstractDateFieldConfigurationInput

Abstract Input representation for date field configuration.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_string (date-time)_) Maximum valid date value of the field.
*   `min` (_string (date-time)_) Minimum valid date value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_SmartDataDiscoveryFilterFieldTypeEnum_)
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### AbstractFieldConfigurationInput

Input representation for the field configuration.

Discriminator: `type` selects the concrete type. Mapping: `Date` → `DateFieldConfigurationInput`, `Number` → `NumericFieldConfigurationInput`, `Text` → `TextFieldConfigurationInput`.

One of: `DateFieldConfigurationInput`, `NumericFieldConfigurationInput`, `TextFieldConfigurationInput`.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_string (date-time)_) Maximum valid date value of the field.
*   `min` (_string (date-time)_) Minimum valid date value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_SmartDataDiscoveryFilterFieldTypeEnum_)
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### AbstractNumericFieldConfigurationInput

Abstract Input representation for numeric field configuration.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_number (double)_) Maximum valid value of the field.
*   `min` (_number (double)_) Minimum valid value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_SmartDataDiscoveryFilterFieldTypeEnum_)
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### AbstractSmartDataDiscoveryManyToOneTransformationInput

The base input to identify the transformation as many to one.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `imputeMethod` (_string_)
    
    SmartDataDiscoveryCategoricalImputationMethodEnum
    
    The algorithm type for the classification.
    
    _Available in: v55.0_
    
      
    Allowed values: `Auto`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### AbstractSmartDataDiscoveryOneToOneTransformationInput

The base input to identify the transformation as one to one.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### AbstractSmartDataDiscoveryTransformationFilterInput

The base Einstein Discovery transformation filter input.

*   `clusters` (_array of SmartDataDiscoveryClusterInput_)
    
    A list of clusters to filter the value with.
    
    _Available in: v55.0_
    
*   `includeOthers` (_boolean_)
    
    Indicates weher to include values that aren't defined in clusters ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `max` (_number (double)_)
    
    The upper bound to be included.
    
    _Available in: v55.0_
    
*   `min` (_number (double)_)
    
    The lower bound to be included.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryTransformationFilterTypeEnum
    
    The transformation filter type for the model.
    
    _Available in: v55.0_
    
      
    Allowed values: `Number`, `Text`.

### AbstractSmartDataDiscoveryTransformationInput

The base Einstein Discovery transformation input.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### AbstractSmartDataDiscoveryValidationConfigurationInput

Input representation for validation configuration.

Discriminator: `strategy` selects the concrete type. Mapping: `Validation_Dataset` → `ValidationDatasetInput`, `Validation_Set_Ratio` → `ValidationRatioInput`.

One of: `ValidationDatasetInput`, `ValidationRatioInput`.

*   `input` (_AbstractStorySourceInput_)
*   `strategy` (_ValidationConfigurationStrategyEnum_)
*   `validationRatio` (_integer_) Validation ratio

### AbstractStorySourceInput

Input representation for an analysis source.

Discriminator: `type` selects the concrete type. Mapping: `AnalyticsDataset` → `AnalyticsDatasetSourceInput`, `Report` → `ReportSourceInput`.

One of: `AnalyticsDatasetSourceInput`, `ReportSourceInput`.

*   `dataset` (_AssetReferenceInput_)
*   `datasetVersion` (_AssetReferenceInput_)
*   `liveConnection` (_LiveConnectionInput_)
*   `report` (_AssetReferenceInput_)
*   `reportInstance` (_AssetReferenceInput_)
*   `type` (_AnalysisSetupSourceTypeEnum_)

### AbstractTextFieldConfigurationInput

Abstract Input representation for text field configuration.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_string (date-time)_) Maximum valid date value of the field.
*   `min` (_string (date-time)_) Minimum valid date value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_SmartDataDiscoveryFilterFieldTypeEnum_)
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### AnalyticsDatasetSourceInput

Input representation to identify an analytics dataset as analysis source.

*   `dataset` (_AssetReferenceInput_)
*   `datasetVersion` (_AssetReferenceInput_)
*   `liveConnection` (_LiveConnectionInput_)
*   `report` (_AssetReferenceInput_)
*   `reportInstance` (_AssetReferenceInput_)
*   `type` (_string_, required)  
    Allowed values: `AnalyticsDataset`.

### BaseAssetReferenceInput

The base Einstein Discovery asset, inherited by AssetReferenceInput.

*   `id` (_string_, required)
    
    The ID of the asset.
    
    _Available in: v42.0_
    
*   `name` (_string_, required)
    
    The developer name of the asset.
    
    _Available in: v42.0_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name.
    
    _Available in: v42.0_
    

### DateFieldConfigurationInput

Input representation for date the field configuration.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_string (date-time)_) Maximum valid date value of the field.
*   `min` (_string (date-time)_) Minimum valid date value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_string_, required)  
    Allowed values: `Date`.
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### EvenWidthBucketingStrategyInput

Input representation for bucketing strategy - Even Width

*   `cutOffs` (_array of number (double)_) List of manual buckets
*   `numberOfBuckets` (_integer_) Number of buckets
*   `type` (_string_, required)  
    Allowed values: `EvenWidth`.

### ImputeStrategyInput

Input representation for impute strategy

*   `groupByFieldName` (_string_) Group by field name
*   `imputeMethod` (_SmartDataDiscoveryImputeMethodEnum_)

### LiveDatasetSourceInput

Input representation to identify a live dataset as analysis source.

Includes all fields of `AbstractStorySourceInput`.

*   `dataset` (_AssetReferenceInput_)
*   `datasetVersion` (_AssetReferenceInput_)
*   `liveConnection` (_LiveConnectionInput_)

### ManualBucketingStrategyInput

Input representation for bucketing strategy - Manual

*   `cutOffs` (_array of number (double)_) List of manual buckets
*   `numberOfBuckets` (_integer_) Number of buckets
*   `type` (_string_, required)  
    Allowed values: `Manual`.

### NumericFieldConfigurationInput

Input representation for numeric the field configuration.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_number (double)_) Maximum valid value of the field.
*   `min` (_number (double)_) Minimum valid value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_string_, required)  
    Allowed values: `Number`.
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### AbstractOptimizationSourceDataInput

Abstract Input representation for optimization problems

*   `entity` (_string_) Source SObject entity name
*   `filters` (_array of SmartDataDiscoveryFilterInput_) Source data filters
*   `type` (_DiscoveryOptimizationInputTypeEnum_)

### DiscoveryOptimizationSObjectSourceDataInput

Input representation to identify an SObject input data source

*   `entity` (_string_) Source SObject entity name
*   `filters` (_array of SmartDataDiscoveryFilterInput_) Source data filters
*   `type` (_DiscoveryOptimizationInputTypeEnum_)

### PercentileBucketingStrategyInput

Input representation for bucketing strategy - Percentile

*   `cutOffs` (_array of number (double)_) List of manual buckets
*   `numberOfBuckets` (_integer_) Number of buckets
*   `type` (_string_, required)  
    Allowed values: `PERCENTILE`.

### ReportSourceInput

Input representation to identify a report as analysis source.

*   `dataset` (_AssetReferenceInput_)
*   `datasetVersion` (_AssetReferenceInput_)
*   `liveConnection` (_LiveConnectionInput_)
*   `report` (_AssetReferenceInput_)
*   `reportInstance` (_AssetReferenceInput_)
*   `type` (_string_, required)  
    Allowed values: `Report`.

### SmartDataDiscoveryCategoricalImputationTransformationInput

The input to identify the transformation as categorical imputation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `imputeMethod` (_string_, required)
    
    SmartDataDiscoveryCategoricalImputationMethodEnum
    
    The algorithm type for the classification.
    
    _Available in: v55.0_
    
      
    Allowed values: `Auto`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryCategoricalOutcomeInput

Input representation for analysis outcome of type Categorical field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display Label of the outcome field
*   `name` (_string_) Name of field.
*   `predictionType` (_AnalysisPredictionTypeEnum_)
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_, required)  
    Allowed values: `Categorical`.

### SmartDataDiscoveryClusterInput

The input for cluster definitions.

*   `ignored` (_boolean_, required)
    
    Indicates whether the cluster is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `label` (_string_)
    
    The label for the cluster.
    
    _Available in: v55.0_
    
*   `name` (_string_, required)
    
    The name for the cluster.
    
    _Available in: v55.0_
    
*   `values` (_array of string_, required)
    
    A list of values in the cluster.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryCountOutcomeInput

Input representation for analysis outcome of type Count.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display Label of the outcome field
*   `name` (_string_) Name of field.
*   `predictionType` (_AnalysisPredictionTypeEnum_)
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_, required)  
    Allowed values: `Count`.

### SmartDataDiscoveryExtractDayOfWeekTransformationInput

Input representation for Extract Day of Week transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryExtractMonthOfYearTransformationInput

Input representation for Extract Month of Year transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryFieldInput

SmartData Discovery Field Input Representation

*   `createNewField` (_boolean_) Whether the pushback field should be newly created. False implies binding to an existing custom field.
*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_) Display Label of the Field
*   `name` (_string_) Name of field.

### SmartDataDiscoveryFieldOutcomeInput

Input representation for analysis outcome of type Field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display Label of the outcome field
*   `name` (_string_) Name of field.
*   `predictionType` (_AnalysisPredictionTypeEnum_)
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_AnalysisOutcomeTypeEnum_)

### SmartDataDiscoveryFreeTextClusteringTransformationInput

Input representation for Free Text Clustering transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryNumericalImputationTransformationInput

The input for a numerical imputation transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    
*   `imputeMethod` (_string_, required)
    
    SmartDataDiscoveryNumericalImputationMethodEnum
    
    The numerical imputation method.
    
    _Available in: v51.0_
    
      
    Allowed values: `Mean`, `Median`, `Mode`.

### SmartDataDiscoveryNumericOutcomeInput

Input representation for analysis outcome of type Numeric field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display Label of the outcome field
*   `name` (_string_) Name of field.
*   `predictionType` (_AnalysisPredictionTypeEnum_)
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_, required)  
    Allowed values: `Number`.

### SmartDataDiscoveryNumericTransformationFilterInput

The input for a numeric transformation filter.

*   `clusters` (_array of SmartDataDiscoveryClusterInput_)
    
    A list of clusters to filter the value with.
    
    _Available in: v55.0_
    
*   `includeOthers` (_boolean_)
    
    Indicates weher to include values that aren't defined in clusters ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `max` (_number (double)_, required)
    
    The upper bound to be included.
    
    _Available in: v55.0_
    
*   `min` (_number (double)_, required)
    
    The lower bound to be included.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryTransformationFilterTypeEnum
    
    The transformation filter type for the model.
    
    _Available in: v55.0_
    
      
    Allowed values: `Number`, `Text`.

### SmartDataDiscoveryOutcomeInput

Input representation for analysis outcome.

Discriminator: `type` selects the concrete type. Mapping: `Categorical` → `SmartDataDiscoveryCategoricalOutcomeInput`, `Count` → `SmartDataDiscoveryCountOutcomeInput`, `Number` → `SmartDataDiscoveryNumericOutcomeInput`, `Text` → `SmartDataDiscoveryTextOutcomeInput`.

One of: `SmartDataDiscoveryCategoricalOutcomeInput`, `SmartDataDiscoveryCountOutcomeInput`, `SmartDataDiscoveryNumericOutcomeInput`, `SmartDataDiscoveryTextOutcomeInput`.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display Label of the outcome field
*   `name` (_string_) Name of field.
*   `predictionType` (_AnalysisPredictionTypeEnum_)
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_AnalysisOutcomeTypeEnum_)

### SmartDataDiscoveryPredDefOutcomeInput

Input representation for Outcome Field.

*   `createNewField` (_boolean_) Whether the pushback field should be newly created. False implies binding to an existing custom field.
*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_) Display Label of the Field
*   `name` (_string_) Name of field.

### SmartDataDiscoveryPredictInput

The predict input for Einstein Discovery.

*   `columnNames` (_array of string_)
    
    A comma-separated list of column names representing the columns that the model analyzes.
    
    _Available in: v44.0_
    
*   `discoveryClient` (_string_, required)
    
    The discovery client.
    
    _Available in: v41.0_
    
*   `entityId` (_string_, required)
    
    The entity ID to run a prediction on.
    
    _Available in: v43.0_
    
*   `exploratoryValues` (_object_, required)
    
    A map of data values.
    
    _Available in: v43.0_
    
    Additional properties: `string`.
    
*   `model` (_AssetReferenceInput_, required)
    
    The model for the predict
    
    _Available in: v48.0_
    
*   `predict` (_string_, required)
    
    The predict information. Valid values are:
    
    *   SmartDataDiscoveryPredictInput
    *   SmartDataDiscoveryPredictRawDataInput
    *   SmartDataDiscoveryPredictRecordOverridesInput
    *   SmartDataDiscoveryPredictRecordInput
    
    _Available in: v41.0_
    
*   `predictionDefinition` (_string_, required)
    
    The prediction definition ID for the predict.
    
    _Available in: v44.0_
    
*   `predictionDefinitionId` (_string_, required)
    
    The model ID to use for the prediction.
    
    _Available in: v43.0_
    
*   `records` (_array of string_) Records List
*   `rows` (_array of SmartDataDiscoveryPredictNestedRowListObject_)
    
    A list of row names and values.
    
    _Available in: v44.0_
    
*   `settings` (_SmartDataDiscoveryPredictSettingsInput_)
    
    The settings to control the predict output.
    
    _Available in: v46.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryPredictTypeEnum
    
    The predict type. Valid values are:
    
    *   `RawData` (Represent rows within a two-dimensional array of row values)
    *   `RecordOverrides` (Represent records using Salesforce record Ids. Optionally override or append individual records with an array of row values)
    *   `Records` (Represent rows using Salesforce record Ids associated with the `subscribedEntity` of the prediction definition)
    
    _Available in: v44.0_
    
      
    Allowed values: `RawData`, `RecordOverrides`, `Records`.

### SmartDataDiscoveryProjectedPredictionsCountFromDateIntervalSettingInput

The input for settings for an Einstein Discovery count from date based projection interval.

*   `dateField` (_string_, required)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
*   `numIntervals` (_integer_, required)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsCountIntervalSettingInput

The input for settings for an Einstein Discovery count based projection interval.

*   `dateField` (_string_)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
*   `numIntervals` (_integer_, required)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsDateIntervalSettingInput

The input for settings for an Einstein Discovery date interval.

*   `dateField` (_string_, required)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
*   `numIntervals` (_integer_)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsHistoricalDatasetSourceInput

The input for projected predictions transformation.

*   `dataset` (_AssetReferenceInput_)
*   `datasetId` (_string (Id)_, required)
    
    The ID of the historical dataset used to extract and build time series for each asset ID.
    
    _Available in: v55.0_
    
*   `datasetVersion` (_AssetReferenceInput_)
*   `datasetVersionId` (_string (Id)_, required)
    
    The ID of the specific dataset version used for extraction.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryProjectedPredictionsOverrideInput

The input for deploy time projected predictions transformation overrides.

*   `assetIdField` (_string_, required)
    
    The Salesforce object field name to use as a look-up for a record ID in a historical dataset.
    
    _Available in: v55.0_
    
*   `input` (_AssetReferenceInput_, required)
    
    A transformation asset associated with the override settings.
    
    _Available in: v55.0_
    
*   `intervalOverride` (_AbstractSmartDataDiscoveryProjectedPredictionsIntervalSettingInput_, required)
    
    The projected predictions interval settings. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Count From Date Interval Setting Input
    *   Smart Data Discovery Projected Predictions Count Interval Setting Input
    *   Smart Data Discovery Projected Predictions Date Interval Setting Input
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The transformation type. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### SmartDataDiscoveryProjectedPredictionsTransformationInput

The input for a projected predictions transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    
*   `assetIdFieldName` (_string_, required)
    
    The group by column, used for building time series for each asset ID.
    
    _Available in: v55.0_
    
*   `dateFieldName` (_string_, required)
    
    The field used for the time series time axis.
    
    _Available in: v55.0_
    
*   `input` (_SmartDataDiscoveryProjectedPredictionsHistoricalDatasetSourceInput_, required)
    
    The historical dataset input.
    
    _Available in: v55.0_
    
*   `numIntervals` (_integer_, required)
    
    The default number of intervals to project forward.
    
    _Available in: v55.0_
    
*   `projectedPredictionsIntervalType` (_string_, required)
    
    SmartDataDiscoveryProjectedPredictionsIntervalTypeEnum
    
    The interval type for forward projections.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Day`, `Month`, `Quarter`, `Week`.
*   `projectionFieldName` (_string_, required)
    
    The time series `y` axis. This is the value column projected for each asset ID.
    
    _Available in: v55.0_
    
*   `seasonalityPeriod` (_integer_, required)
    
    The seasonality period. Use `0` for no seasonality, or `[2-24]` .
    
    _Available in: v55.0_
    

### SmartDataDiscoveryPushbackFieldInput

Input representation for Pushback Field.

*   `createNewField` (_boolean_) Whether the pushback field should be newly created. False implies binding to an existing custom field.
*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_) Display Label of the Field
*   `name` (_string_) Name of field.

### SmartDataDiscoverySentimentAnalysisTransformationInput

Input representation for Sentiment Analysis transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    

### SmartDataDiscoveryTextOutcomeInput

Input representation for analysis outcome of type Text field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display Label of the outcome field
*   `name` (_string_) Name of field.
*   `predictionType` (_AnalysisPredictionTypeEnum_)
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_, required)  
    Allowed values: `Text`.

### SmartDataDiscoveryTextTransformationFilterInput

The input for a text transformation filter.

*   `clusters` (_array of SmartDataDiscoveryClusterInput_, required)
    
    A list of clusters to filter the value with.
    
    _Available in: v55.0_
    
*   `includeOthers` (_boolean_, required)
    
    Indicates weher to include values that aren't defined in clusters ( `true` ) or not ( `false` ).
    
    _Available in: v55.0_
    
*   `max` (_number (double)_)
    
    The upper bound to be included.
    
    _Available in: v55.0_
    
*   `min` (_number (double)_)
    
    The lower bound to be included.
    
    _Available in: v55.0_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryTransformationFilterTypeEnum
    
    The transformation filter type for the model.
    
    _Available in: v55.0_
    
      
    Allowed values: `Number`, `Text`.

### SmartDataDiscoveryTypographicClusteringTransformationInput

Input representation for Typographic Clustering transformation.

*   `type` (_string_, required)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The runtime type for the model. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilterInput_)
    
    The filter applied after the transformation is executed. Valid values are:
    
    *   SmartDataDiscoveryNumericTransformationFilterInput
    *   SmartDataDiscoveryTextTransformationFilterInput
    
    _Available in: v55.0_
    
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `sourceFieldNames` (_array of string_, required)
    
    A list of field names for the data to transform.
    
    _Available in: v55.0_
    
*   `targetFieldName` (_string_, required)
    
    The field name to write the transformed value to.
    
    _Available in: v55.0_
    
*   `distanceThreshold` (_integer_) Maximum edit distance, a value between \[0 - 3\]
*   `ignoreCase` (_boolean_) Whether difference in cases will count towards 'distanceThreshold'

### TextFieldConfigurationInput

Input representation for text field configuration.

*   `balanced` (_boolean_) Indicates whether or not apply balanced weighting to this field.
*   `bucketingStrategy` (_AbstractBucketingStrategyInput_)
*   `highCardinality` (_boolean_) If the field is a high cardinality field.
*   `ignored` (_boolean_) If the field is ignored.
*   `imputeStrategy` (_ImputeStrategyInput_)
*   `includeOther` (_boolean_) Specifies whether the values that do not match any specified value should be grouped as "other"
*   `interval` (_SmartDataDiscoveryDateIntervalEnum_)
*   `label` (_string_) Field display name.
*   `max` (_string (date-time)_) Maximum valid date value of the field.
*   `min` (_string (date-time)_) Minimum valid date value of the field.
*   `name` (_string_) Field developer name.
*   `ordering` (_SmartDataDiscoveryOrderingEnum_)
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_) List of periodic intervals that should also be analyzed
*   `sensitive` (_boolean_) If the field marked as sensitive.
*   `type` (_string_, required)  
    Allowed values: `Text`.
*   `values` (_array of TextValueConfigurationInput_) List of values of the field.

### TextValueConfigurationInput

Input representation for text field value configuration.

*   `ignored` (_boolean_) If the text value is ignored.
*   `label` (_string_) Display name of the value
*   `name` (_string_) Developer name of the value.

### ValidationDatasetInput

Input representation for validation dataset.

*   `input` (_AbstractStorySourceInput_)
*   `strategy` (_string_, required)  
    Allowed values: `Validation_Dataset`.
*   `validationRatio` (_integer_) Validation ratio

### ValidationRatioInput

Input representation for validation ratio.

*   `input` (_AbstractStorySourceInput_)
*   `strategy` (_string_, required)  
    Allowed values: `Validation_Set_Ratio`.
*   `validationRatio` (_integer_) Validation ratio

### AbstractDataAlertData

Base representation for data alert data.

### AbstractDateFieldConfiguration

The base Einstein Discovery date field configuration.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_string (date)_)
    
    The maximum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_string (date)_)
    
    The minimum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryFilterFieldTypeEnum
    
    The field type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AbstractNumericFieldConfiguration

The base Einstein Discovery numeric field configuration.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_number (double)_)
    
    The maximum value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_number (double)_)
    
    The minimum value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryFilterFieldTypeEnum
    
    The field type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryManyToOneTransformation

Base representation for a many to one transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `imputeMethod` (_SmartDataDiscoveryCategoricalImputationMethodEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldNames` (_array of string_) Field names for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### AbstractSmartDataDiscoveryOneToOneTransformation

Base representation for an one to one transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### AbstractSmartDataDiscoveryPredictCondition

Base representation for a Predict Condition.

*   `columns` (_array of SmartDataDiscoveryPredictColumn_)
    
    The list of column information for the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `count` (_integer_)
    
    The count of rows included in the aggregate condition
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `value` (_number (double)_)
    
    The value of the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### AbstractSmartDataDiscoveryTransformationFilter

Base representation for transformation filter

*   `clusters` (_array of SmartDataDiscoveryCluster_) A list of clusters to filter the value with
*   `includeOthers` (_boolean_) Whether or not to include values that are not defined in 'clusters'
*   `max` (_number (double)_) Upper bound to be included
*   `min` (_number (double)_) Lower bound to be included
*   `type` (_SmartDataDiscoveryTransformationFilterTypeEnum_)

### AbstractTextFieldConfiguration

The base Einstein Discovery text field configuration.

*   `bucketingStrategy` (_AbstractBucketingStrategy_)
    
    The bucketing strategy for the field. Valid values are:
    
    *   EvenWidthBucketingStrategy
    *   ManualBucketingStrategy
    *   PercentileBucketingStrategy
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `highCardinality` (_boolean_)
    
    Indicates whether the field is a high cardinality field ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ignored` (_boolean_)
    
    Indicates whether the field is ignored ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `imputeStrategy` (_SmartDataDiscoveryImputeStrategy_)
    
    The impute strategy for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `includeOther` (_boolean_)
    
    Indicates whether values that don't match the specified values should be grouped into `other` ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `interval` (_string_)
    
    SmartDataDiscoveryDateIntervalEnum
    
    The date interval for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Auto`, `Day`, `Month`, `None`, `Quarter`, `Year`.
*   `label` (_string_)
    
    The developer name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `max` (_string (date)_)
    
    The maximum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `min` (_string (date)_)
    
    The minimum date value for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The display name for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `ordering` (_string_)
    
    SmartDataDiscoveryOrderingEnum
    
    The strategy for ordering text values.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Alphabetical`, `Numeric`, `Occurrence`.
*   `periodicIntervals` (_array of SmartDataDiscoveryPeriodicDateIntervalEnum_)
    
    A list of the periodic date intervals for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sensitive` (_boolean_)
    
    Indicates whether the field is sensitive ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_, required)
    
    SmartDataDiscoveryFilterFieldTypeEnum
    
    The field type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Boolean`, `Date`, `DateTime`, `Number`, `Text`.
*   `values` (_array of TextFieldValueConfiguration_)
    
    A list of values for the field.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### BaseAssetReference

The base Einstein Discovery asset, inherited by AssetReference.

*   `id` (_string (Id)_)
    
    The ID of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The developer name of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `namespace` (_string_)
    
    The namespace that qualifies the asset name.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL of the asset.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### CollinearField

Representation of a collinear field

*   `fieldLabel` (_string_) Field label
*   `score` (_number (double)_) Association score

### CollinearFieldsDataAlertData

Data related to a collinear field alert

*   `collinearFields` (_array of CollinearField_) Fields that are related to the target field
*   `referenceField` (_SmartDataDiscoveryDataAlertField_)

### DisparateImpactDataAlertData

Data related to disparate impact alert

*   `adverseImpactRatios` (_array of DisparateImpactDetail_) Adverse Impact Ratios
*   `outcomeClass` (_string_) Outcome Class - multiclass only

### DisparateImpactDetail

Representation of the disparate impact detail on each value

*   `adverseImpactRatio` (_number (double)_) Adverse Impact Ratio
*   `disparateImpacted` (_boolean_) Indicate if this value is disparate impacted
*   `referenceGroup` (_boolean_) Indicate if this value is a adverse impact reference group
*   `valueLabel` (_string_) Field Value Label

### AbstractDiscoveryOptimizationSourceData

Abstract Optimization source data representation.

*   `entity` (_string_) Developer name of the associated entity
*   `filters` (_array of SmartDataDiscoveryFilter_) Source data filters
*   `type` (_DiscoveryOptimizationInputTypeEnum_)

### DiscoveryOptimizationSourceDataSObject

Discovery optimization source data configuration for SObject

*   `entity` (_string_) Developer name of the associated entity
*   `filters` (_array of SmartDataDiscoveryFilter_) Source data filters
*   `type` (_DiscoveryOptimizationInputTypeEnum_)

### RecommendedBucketsDataAlertData

Data related to a recommended buckets alert

*   `cutoffs` (_array of number (double)_) Recommended bucket cutoffs
*   `recommendedBuckets` (_array of string_) Recommended bucket values

### SmartDataDiscoveryAggregatePredictionError

An Einstein Discovery aggregate prediction error.

*   `aggregateFunction` (_string_)
    
    SmartDataDiscoveryPredictAggregateFunctionEnum
    
    The predict aggregate function.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Average`, `Median`, `Sum`.
*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `middleValues` (_array of SmartDataDiscoveryAggregatePredictCondition_)
    
    The list of middle values.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryAggregatePredictCondition_)
    
    The list of prescriptions.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryAggregatePredictStatusEnum
    
    The predict aggregate status.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.
*   `value` (_number (double)_)
    
    The value of the aggregate result.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAggregatePrediction

An Einstein Discovery aggregate prediction result.

*   `aggregateFunction` (_string_)
    
    SmartDataDiscoveryPredictAggregateFunctionEnum
    
    The predict aggregate function.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Average`, `Median`, `Sum`.
*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `middleValues` (_array of SmartDataDiscoveryAggregatePredictCondition_)
    
    The list of middle values.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryAggregatePredictCondition_)
    
    The list of prescriptions.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryAggregatePredictStatusEnum
    
    The predict aggregate status.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.
*   `value` (_number (double)_)
    
    The value of the aggregate result.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryAIModelMulticlassMetrics

Multiclass AI Model Metrics representation.

*   `auc` (_number (double)_)
    
    The AUC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `dataSegmentsUrl` (_string (url)_)
    
    The URL to the data segments metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `falseNegativeRate` (_number (double)_)
    
    The false negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `falsePositiveRate` (_number (double)_)
    
    The false positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `featureImportancesUrl` (_string (url)_)
    
    The URL to the feature importances metrics for the AI model.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `gini` (_number (double)_)
    
    The GINI for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mae` (_number (double)_)
    
    The MAE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `mcc` (_number (double)_)
    
    The MCC for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `predictionType` (_string_)
    
    SmartDataDiscoveryPredictionTypeEnum
    
    The prediction type of the AI model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Classification`, `MulticlassClassification`, `Regression`, `Unknown`.
*   `residualsUrl` (_string (url)_)
    
    The residuals URL for the model.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `rmse` (_number (double)_)
    
    The RMSE for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rsquared` (_number (double)_)
    
    The R Squared for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `trueNegativeRate` (_number (double)_)
    
    The true negative rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `truePositiveRate` (_number (double)_)
    
    The true positive rate for the model.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    The URL for the metrics
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryCategoricalImputationTransformation

Categorical imputation transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `imputeMethod` (_SmartDataDiscoveryCategoricalImputationMethodEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldNames` (_array of string_) Field names for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### SmartDataDiscoveryCategoricalProjectedPrediction

An Einstein Discovery categorical projected prediction.

*   `classProbabilities` (_object_)
    
    The predict probabilities for each class.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `number (double)`.
    
*   `prediction` (_string_)
    
    The prediction outcome.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsTypeEnum
    
    The projected predictions type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Categorical`, `Numerical`.

### SmartDataDiscoveryCluster

Cluster definition

*   `ignored` (_boolean_) Whether or not the cluster is ignored or not
*   `itemCount` (_integer_) Number of items in the cluster
*   `label` (_string_) Optional user defined label for the cluster
*   `name` (_string_) Cluster name
*   `values` (_array of string_) A list of values in the cluster

### SmartDataDiscoveryDataAlertField

Smart Data Discovery Field Reference Field Representation

*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryDataLeakageAlertData

Data related to a data leakage alert

*   `outcome` (_SmartDataDiscoveryFieldOutcome_)
*   `referenceField` (_SmartDataDiscoveryDataAlertField_)
*   `values` (_array of SmartDataDiscoveryDataLeakageAlertValue_) Values for the reference field

### SmartDataDiscoveryDataLeakageAlertValue

Data related to a data leakage alert

*   `label` (_string_) The value label
*   `meetsAlertCriteria` (_boolean_) True if this field value is problematic
*   `percentSuccess` (_integer_) The percentage of outcomes that are success for when this value is present

### SmartDataDiscoveryExtractDayOfWeekTransformation

Extract day of week transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### SmartDataDiscoveryExtractMonthOfYearTransformation

Extract month of year transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### SmartDataDiscoveryFieldOutcome

Representation for analysis outcome of type Field.

*   `failureValue` (_string_) Failure value for the field.
*   `goal` (_AnalysisGoalEnum_)
*   `label` (_string_) Display name for outcome field.
*   `max` (_number (double)_) Returns maximum value of numeric outcome field.
*   `min` (_number (double)_) Returns minimum value of numeric outcome field.
*   `name` (_string_) Name of field.
*   `predictionType` (_string_)
    
    AnalysisPredictionTypeEnum
    
    The analysis prediction type.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Binary`, `Count`, `MultiClass`, `None`, `Numeric`.
*   `successValue` (_string_) Success value for the field.
*   `targetVariables` (_array of string_) target categorical values for the field.
*   `type` (_string_, required)
    
    AnalysisOutcomeTypeEnum
    
    The analysis outcome type.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Categorical`, `Count`, `Number`, `Text`.

### SmartDataDiscoveryField

An Einstein Discovery field.

*   `goal` (_ConnectSmartDataDiscoveryOutcomeGoalEnum_)
*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the field.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryFreeTextClusteringTransformation

Free text clustering transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### SmartDataDiscoveryMissingValuesAlertData

Data related to missing values alert

*   `transformation` (_AbstractSmartDataDiscoveryTransformation_)

### SmartDataDiscoveryMulticlassPredict

An Einstein Discovery multiclass predict result.

*   `baseLine` (_number (double)_)
    
    The base line metric for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `classProbabilites` (_object_) Predict probabilities for each class
    
    Additional properties: `number (double)`.
    
*   `classProbabilities` (_object_)
    
    A map of predict probabilities for each class.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
    Additional properties: `number (double)`.
    
*   `importWarnings` (_SmartDataDiscoveryPredictImportWarnings_)
    
    The import warnings for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `middleValues` (_array of SmartDataDiscoveryPredictCondition_) Middle Values
*   `other` (_number (double)_)
    
    Any other values for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `predictedClass` (_string_)
    
    The predict value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `smallTermCount` (_integer_)
    
    The small term count for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `total` (_integer (double)_)
    
    The total of the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The type of the predict result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNumericalImputationTransformation

Numerical imputation transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to
*   `imputeMethod` (_SmartDataDiscoveryNumericalImputationMethodEnum_)

### SmartDataDiscoveryNumericalProjectedPrediction

An Einstein Discovery numerical projected prediction.

Includes all fields of `AbstractSmartDataDiscoveryProjectedPrediction`.

*   `prediction` (_string (double)_)
    
    The prediction outcome.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryNumericTransformationFilter

Numeric transformation filter

*   `clusters` (_array of SmartDataDiscoveryCluster_) A list of clusters to filter the value with
*   `includeOthers` (_boolean_) Whether or not to include values that are not defined in 'clusters'
*   `max` (_number (double)_) Upper bound to be included
*   `min` (_number (double)_) Lower bound to be included
*   `type` (_SmartDataDiscoveryTransformationFilterTypeEnum_)

### SmartDataDiscoveryPredictError

An Einstein Discovery predict error result.

*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `model` (_AssetReference_)
    
    The model information of a success prediction.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `prediction` (_AbstractSmartDataDiscoveryPredict_)
    
    The raw prediction, including prediction value, predictive factors, and warnings. Valid values are:
    
    *   Smart Data Discovery Multiclass Prediction
    *   Smart Data Discovery Predict Error
    *   Smart Data Discovery Predict
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryPredictCondition_)
    
    The details of how actionable values could be used to improve the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `projectedPredictions` (_SmartDataDiscoveryProjectedPredictions_)
    
    The projected predictions for the prediction, if available.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryPredictStatusEnum
    
    The predict status.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.

### SmartDataDiscoveryPrediction

An Einstein Discovery prediction result.

*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `model` (_AssetReference_)
    
    The model information of a success prediction.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `prediction` (_AbstractSmartDataDiscoveryPredict_)
    
    The raw prediction, including prediction value, predictive factors, and warnings. Valid values are:
    
    *   Smart Data Discovery Multiclass Prediction
    *   Smart Data Discovery Predict Error
    *   Smart Data Discovery Predict
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryPredictCondition_)
    
    The details of how actionable values could be used to improve the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `projectedPredictions` (_SmartDataDiscoveryProjectedPredictions_)
    
    The projected predictions for the prediction, if available.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryPredictStatusEnum
    
    The predict status.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.

### SmartDataDiscoveryPredict

An SmartData Discovery Predictions.

*   `baseLine` (_number (double)_)
    
    The base line metric for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `classProbabilites` (_object_) Predict probabilities for each class
    
    Additional properties: `number (double)`.
    
*   `classProbabilities` (_object_)
    
    A map of predict probabilities for each class.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
    Additional properties: `number (double)`.
    
*   `importWarnings` (_SmartDataDiscoveryPredictImportWarnings_)
    
    The import warnings for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `middleValues` (_array of SmartDataDiscoveryPredictCondition_) Middle Values
*   `other` (_number (double)_)
    
    Any other values for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `predictedClass` (_string_)
    
    The predict value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `smallTermCount` (_integer_)
    
    The small term count for the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `total` (_integer (double)_)
    
    The total of the predict result.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The type of the predict result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### SmartDataDiscoveryProjectedPredictionsCountFromDateIntervalSetting

The settings for an Einstein Discovery count from date based projection interval.

*   `dateField` (_string_)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `dateFieldLabel` (_string_)
    
    The label for the date field.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `numIntervals` (_integer_)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsCountIntervalSetting

The settings for an Einstein Discovery count based projection interval.

*   `dateField` (_string_)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `dateFieldLabel` (_string_)
    
    The label for the date field.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `numIntervals` (_integer_)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsDateIntervalSetting

The settings for an Einstein Discovery date interval.

*   `dateField` (_string_)
    
    The date field to use for calculating projection intervals.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `dateFieldLabel` (_string_)
    
    The label for the date field.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `numIntervals` (_integer_)
    
    The number of intervals to project ahead.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryProjectedPredictionsIntervalSettingTypeEnum
    
    The projected predictions interval setting type.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `CountFromDate`, `Date`.

### SmartDataDiscoveryProjectedPredictionsHistoricalDatasetSource

Input for projected predictions transformation

*   `datasetId` (_string (Id)_) historical dataset id used to extract and build time series against each asset id
*   `datasetVersionId` (_string (Id)_) specific dataset version used

### SmartDataDiscoveryProjectedPredictionsOverride

The settings for an Einstein Discovery projected predictions override.

*   `assetIdField` (_string_)
    
    The Salesforce object field name to use as a look-up for a record ID in a historical dataset.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of the override.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `input` (_AssetReference_)
    
    A transformation asset associated with the override settings.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `intervalOverride` (_AbstractSmartDataDiscoveryProjectedPredictionsIntervalSetting_)
    
    The projected predictions interval settings. Valid values are:
    
    *   Smart Data Discovery Projected Predictions Count From Date Interval Setting
    *   Smart Data Discovery Projected Predictions Count Interval Setting
    *   Smart Data Discovery Projected Predictions Date Interval Setting
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    SmartDataDiscoveryAIModelTransformationTypeEnum
    
    The transformation type. Valid values are:
    
    *   `CategoricalImputation` (Replace categorical missing values)
    *   `ExtractDayOfWeek` (Extract day of week)
    *   `ExtractMonthOfYear` (Extract month of year)
    *   `FreeTextClustering` (Free text clustering)
    *   `NumericalImputation` (Replace numerical missing values)
    *   `SentimentAnalysis` (Detecting sentiment)
    *   `TimeSeriesForecast` (Projected predictions)
    *   `TypographicClustering` (Fuzzy matching)
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
      
    Allowed values: `CategoricalImputation`, `ExtractDayOfWeek`, `ExtractMonthOfYear`, `FreeTextClustering`, `NumericalImputation`, `SentimentAnalysis`, `TimeSeriesForecast`, `TypographicClustering`.

### SmartDataDiscoveryProjectedPredictionsTransformation

Projected Predictions transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to
*   `assetIdFieldName` (_string_) Group by column, for building time series for each asset id
*   `dateFieldName` (_string_) Field used for time series's time axis
*   `input` (_SmartDataDiscoveryProjectedPredictionsHistoricalDatasetSource_)
*   `numIntervals` (_integer_) Default number of intervals to project forward
*   `projectedPredictionsIntervalType` (_SmartDataDiscoveryProjectedPredictionsIntervalTypeEnum_)
*   `projectionFieldName` (_string_) Time series y axis, this is the value column we are projecting for each asset id
*   `seasonalityPeriod` (_integer_) Seasonality period, \[2 - 24\] and 0 for no seasonality

### SmartDataDiscoverySentimentAnalysisTransformation

Sentiment analysis transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to

### SmartDataDiscoveryTextTransformationFilter

Text transformation filter

*   `clusters` (_array of SmartDataDiscoveryCluster_) A list of clusters to filter the value with
*   `includeOthers` (_boolean_) Whether or not to include values that are not defined in 'clusters'
*   `max` (_number (double)_) Upper bound to be included
*   `min` (_number (double)_) Lower bound to be included
*   `type` (_SmartDataDiscoveryTransformationFilterTypeEnum_)

### SmartDataDiscoveryTypographicClusteringTransformation

Typographic clustering transformation

*   `type` (_SmartDataDiscoveryAIModelTransformationTypeEnum_)
*   `postTransformationFilter` (_AbstractSmartDataDiscoveryTransformationFilter_)
*   `sourceFieldName` (_string_) Field name for the input data that'll be transformed
*   `targetFieldName` (_string_) Field name for the transformed value to be written to
*   `distanceThreshold` (_integer_) Maximum edit distance, a value between \[0 - 3\]
*   `ignoreCase` (_boolean_) Whether difference in cases will count towards 'distanceThreshold'

### StoryCountInsightsCase

A count story insights case.

*   `change` (_number (double)_)
    
    The changed value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `count` (_number (double)_)
    
    The count for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `countChangeFrom` (_number (double)_)
    
    The count change from for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `field` (_StoryFieldLabelValueProperty_)
    
    The case field for the story insight.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `frequency` (_number (double)_)
    
    The summary statistics frequency value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `frequencyChange` (_string_)
    
    StoryCountInsightsFrequencyChangeEnum
    
    The impact due to changed summary value.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Down`, `Up`.
*   `frequencyChangeFrom` (_number (double)_)
    
    The change in the summary statistics value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `frequencyRate` (_string_)
    
    StoryCountInsightsFrequencyEnum
    
    The occurrence frequency rate for the insights case.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `LessOften`, `MoreOften`.
*   `impact` (_StoryDescriptiveInsightsImpactEnum_)
*   `impactDetails` (_array of StoryFieldImpactDetail_)
    
    A list of field values that impact the result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `mean` (_number (double)_)
    
    The mean value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `multiplier` (_number (double)_)
    
    The score of the field value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `rating` (_string_)
    
    StoryDescriptiveInsightsRatingEnum
    
    The score rating of the average outcome.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AboveAverage`, `BelowAverage`, `Higher`, `Lower`.
*   `sum` (_number (double)_)
    
    The sum value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `sumChangeFrom` (_number (double)_)
    
    The sum change from value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    StoryAnalysisTypeEnum
    
    The analysis type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Count`, `Descriptive`.
*   `value` (_string_)
    
    The field value for the story insight.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    

### StoryDescriptiveInsightsCase

A descriptive story insights case.

Includes all fields of `AbstractStoryInsightsCase`.

*   `change` (_number (double)_)
    
    The changed value for the insights case
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `frequencyChange` (_string_)
    
    StoryDescriptiveInsightsImpactEnum
    
    The impact on the result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Improved`, `Worsened`.
*   `impact` (_StoryDescriptiveInsightsImpactEnum_)
*   `impactDetails` (_array of StoryFieldImpactDetail_)
    
    A list of field values that impact the result.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `mean` (_number (double)_)
    
    The mean value for the insights case
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `rating` (_string_)
    
    StoryDescriptiveInsightsRatingEnum
    
    The score rating of the average outcome.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `AboveAverage`, `BelowAverage`, `Higher`, `Lower`.

### StoryFirstOrderInsights

The first order insights for a story.

*   `chart` (_StoryChart_)
    
    The insights chart for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `conditionField` (_StoryFieldLabelValueProperty_)
    
    The condition field used for second order analysis.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `correlation` (_number (double)_)
    
    The correlation value with respect to the outcome variable.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `details` (_array of StoryInsightsDetail_)
    
    A list of insight details for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `disparateImpact` (_StoryQueryDisparateImpact_)
*   `filterField` (_StoryFieldLabelValueProperty_)
    
    The insights filter field details for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `narrative` (_StoryNarrative_)
    
    The insights narrative for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `potentialBias` (_array of StoryPotentialBias_)
    
    A list of the potential bias results for a story query.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `significantlyDifferent` (_boolean_)
    
    Indicates whether the insight is significantly different ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `storyHistory` (_StoryQueryDisparateImpact_)
    
    The disparate impact results for a story query.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    InsightsResultTypeEnum
    
    The descriptive insights result type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FirstOrder`, `SecondOrder`.

### StorySecondOrderInsights

The second order insights for a story.

*   `chart` (_StoryChart_)
    
    The insights chart for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `conditionField` (_StoryFieldLabelValueProperty_)
    
    The condition field used for second order analysis.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `correlation` (_number (double)_)
    
    The correlation value with respect to the outcome variable.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `details` (_array of StoryInsightsDetail_)
    
    A list of insight details for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `disparateImpact` (_StoryQueryDisparateImpact_)
*   `filterField` (_StoryFieldLabelValueProperty_)
    
    The insights filter field details for the story.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `narrative` (_StoryNarrative_)
    
    The insights narrative for the story.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `potentialBias` (_array of StoryPotentialBias_)
    
    A list of the potential bias results for a story query.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `significantlyDifferent` (_boolean_)
    
    Indicates whether the insight is significantly different ( `true` ) or not ( `false` ).
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `storyHistory` (_StoryQueryDisparateImpact_)
    
    The disparate impact results for a story query.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    InsightsResultTypeEnum
    
    The descriptive insights result type.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
      
    Allowed values: `FirstOrder`, `SecondOrder`.

### ConnectEDInsightTypeEnum

Different insight types of an Einstein Discovery step.

Type: `string`.

Allowed values: `Descriptive`, `Summary`.

### ConnectEDNarrativeTypeEnum

Different narrative types of an Einstein Discovery Step.

Type: `string`.

Allowed values: `Negative`, `Positive`.

### LiveConnectionInput

Connection details for a live dataset

*   `connectionName` (_string_) The developer name of the connection
*   `sourceObjectName` (_string_) The source object name from the connection

### BaseCollection

Base wave collection representation

*   `histories` (_array of AssetHistory_)
    
    The list of asset histories.
    
    _Available in: v46.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_) URL to get the next page of contents in the collection.
*   `totalSize` (_integer_) Gets the total count of the elements in the collection irrespective of the page.
*   `url` (_string (url)_) URL to get the collection.

### AssetHistoryDetail

Detail metadata about a asset history.

*   `createdBy` (_WaveUser_)
*   `createdDate` (_string (date-time)_) The date the history was created on the asset.
*   `historyUrl` (_string (url)_) The url to the history metadata details.
*   `id` (_string_) The ID for this history record.
*   `isCurrent` (_boolean_) Is this history version the current version
*   `label` (_string_) The optional label tag on the change
*   `name` (_string_) The auto generated name of the change.
*   `previewUrl` (_string (url)_) The url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `privatePreviewUrl` (_string_) The internal url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `revertUrl` (_string (url)_) The url to revert to this change.
*   `status` (_string_) The optional status value of the asset.
*   `summary` (_array of AssetHistorySummary_) Asset history summary

### BaseAssetHistory

Metadata about an asset history

*   `createdBy` (_WaveUser_)
*   `createdDate` (_string (date-time)_) The date the history was created on the asset.
*   `historyUrl` (_string (url)_) The url to the history metadata details.
*   `id` (_string_) The ID for this history record.
*   `isCurrent` (_boolean_) Is this history version the current version
*   `label` (_string_) The optional label tag on the change
*   `name` (_string_) The auto generated name of the change.
*   `previewUrl` (_string (url)_) The url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `privatePreviewUrl` (_string_) The internal url to a preview how an asset looked back at a particular point in time. Does not actually revert the asset.
*   `revertUrl` (_string (url)_) The url to revert to this change.
*   `status` (_string_) The optional status value of the asset.
*   `summary` (_array of AssetHistorySummary_) Asset history summary

### SmartDataDiscoveryImportWarnings

SmartDataDiscoveryPredictImportWarnings

The import warnings for an Einstein Discovery prediction.

Includes all fields of `SmartDataDiscoveryPredictImportWarnings`.

### SmartDataDiscoveryPredictionDefinitionOutcomeField

SmartDataDiscoveryPredDefOutcomeField

An Einstein Discovery prediction definition outcome field.

Includes all fields of `SmartDataDiscoveryPredDefOutcomeField`.

### SmartDataDiscoveryPredictionError

An Einstein Discovery prediction error.

*   `errorCode` (_integer_)
    
    The error code.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `message` (_string_)
    
    The error message.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `model` (_AssetReference_)
    
    The model information of a success prediction.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `prediction` (_AbstractSmartDataDiscoveryPredict_)
    
    The raw prediction, including prediction value, predictive factors, and warnings. Valid values are:
    
    *   Smart Data Discovery Multiclass Prediction
    *   Smart Data Discovery Predict Error
    *   Smart Data Discovery Predict
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `prescriptions` (_array of SmartDataDiscoveryPredictCondition_)
    
    The details of how actionable values could be used to improve the prediction.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `projectedPredictions` (_SmartDataDiscoveryProjectedPredictions_)
    
    The projected predictions for the prediction, if available.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `status` (_string_)
    
    SmartDataDiscoveryPredictStatusEnum
    
    The predict status.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Error`, `Success`.