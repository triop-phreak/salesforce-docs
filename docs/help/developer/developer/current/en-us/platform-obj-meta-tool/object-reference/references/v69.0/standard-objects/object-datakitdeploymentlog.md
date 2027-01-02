---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 177803d7b2acd7a58691507e5a9ea4f4e540ce13e4ca1e13db33b307f5ae64ba
title: DataKitDeploymentLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datakitdeploymentlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datakitdeploymentlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4df099f9486e854d989d6ee2ae8ed494754aee16ff7621d33751065ad0888007
products:
  - Salesforce Platform
---

# DataKitDeploymentLog

Represents the log details of a data kit component deployment.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Users that have access to Data Cloud.

## Fields

### BundleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the data stream bundle if a data stream is deployed from a data kit.

### ComponentName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the component that’s deployed from a data kit.

### ComponentTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the data kit template from which the component is deployed. This field is a polymorphic relationship field.
- **Relationship name:** ComponentTemplate
- **Relationship type:** polymorphic
- **Refers to:** DataSourceObject, DataKitObjectTemplate, DataSourceBundle, ExtDataTranObjectTemplate, DataStreamTemplate, DataCalcInsightTemplate

### ComponentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of the component for which the deployment is tracked in the log details.

Possible values available in API version 63.0 and later are:

Possible values available in API version 64.0 and later are:

Possible values available in API version 66.0 and later are:
- **Possible values:**
  - **MktCalculatedInsight** — MktCalculatedInsight
  - **MktDataLakeObject** — MktDataLakeObject
  - **MktDataModelObject** — MktDataModelObject
  - **MktDataStream** — MktDataStream
  - **MktDataTransform** — MktDataTransform
  - **ActivationTarget** — ActivationTarget
  - **DataAction** — DataAction
  - **DataActionTarget** — DataActionTarget
  - **DataGraph** — DataGraph
  - **DataSemanticSearch** — DataSemanticSearch
  - **EngagementSignal** — EngagementSignal
  - **ExtDataShare** — ExtDataShare
  - **IdentityResolution** — IdentityResolution
  - **MarketSegment** — MarketSegment
  - **MarketSegmentActivation** — MarketSegmentActivation
  - **MktDataConnection** — MktDataConnection
  - **MktMLModel** — MktMLModel
  - **PersonalizationObjective** — PersonalizationObjective
  - **PersonalizationRecommender** — PersonalizationRecommender
  - **IrRelatedListEnrichment** — IrRelatedListEnrichment
  - **PersonalizationPoint** — PersonalizationPoint
  - **PersonalizationSchema** — PersonalizationSchema
  - **CopyFieldEnrichment** — CopyFieldEnrichment
  - **SemanticModel** — SemanticModel

### DataKitName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the data kit being deployed.

### DataPackageKitDefinition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 63.0
- **Description:** ID of the data kit being deployed.
- **Possible values:**
  - **1dk.Collections** — 1dk.Collections
  - **1dk.SalesNextGenForecastingDatakit** — 1dk.SalesNextGenForecastingDatakit
  - **1dk.Test_Fbdk** — 1dk.Test_Fbdk
  - **1dk.sf_mktg_ae__Marketing_Account_Engagement_CRM_Data** — 1dk.sf_mktg_ae__Marketing_Account_Engagement_CRM_Data

### DataSpaceName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the data space the components are deployed to.

### DeployExtensionIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeployJob

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The deployment job ID.

### DeploymentAction

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Deployment action of the data kit components.
- **Possible values:**
  - **Deploy** — Deploy
  - **Undeploy** — Undeploy

### DeploymentError

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Contains the error details if the data kit deployment fails.

### DeploymentErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeploymentStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Deployment status of the data kit components.
- **Possible values:**
  - **Failed** — Failed
  - **Started** — Started
  - **Successful** — Successful

### FileBasedComponentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** ID of the file-based component template that corresponds to the deployment log entry.

### FlowInterviewIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Identifier of the flow interview if the deployment was triggered using a flow.

### JobIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Identifier of the data kit component deployment job.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the deployment log.

### PublisherOrgComponentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the component in the publisher org.

This field is a polymorphic relationship field.
- **Relationship name:** PublisherOrgComponent
- **Relationship type:** polymorphic
- **Refers to:** MktDataLakeObject, MktDataModelObject, MktCalculatedInsight, MktDataTransform, MktDataConnection

### SubscriberOrgComponentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the component in the subscriber org in which the components of a data kit are deployed.

This field is a polymorphic relationship field.
- **Relationship name:** SubscriberOrgComponent
- **Relationship type:** polymorphic
- **Refers to:** MktDataLakeObject, MktDataModelObject, MktCalculatedInsight, MktDataTransform, MktDataConnection, DataCustomCodeDef, DataStream, DataGraph, MarketSegment, IdentityResolution, [ExtDataShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extdatashare.html), ActivationTarget, MarketSegmentActivation, [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html), [PersonalizationPoint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationpoint.html), [PersnlBatchDecision](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlbatchdecision.html), [PersonalizationSchema](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationschema.html), [PersonalizationObjective](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationobjective.html), [EngagementSignal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignal.html), CustomFieldDefinition, FieldEnrichmentDefinition, DataCleanRoomProvider, DataActionTarget, DataAction, SemanticModel, [AbnExperiment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperiment.html), [DataSemanticSearch](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datasemanticsearch.html), [AnalyticsVisualization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsvisualization.html), [AnalyticsDashboard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboard.html), [AnalyticsWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspace.html), DataObjSecondaryIndexDef, AIRetrieverDefinition, DataGuidanceDef, [PersnlTransformer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnltransformer.html), AnalyticsSampleUtterance

### TemplateVersion

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The version of the template from which the deployment was done.

## Usage

Use the DataKitDeploymentLog object to track the deployment of a data kit component.

