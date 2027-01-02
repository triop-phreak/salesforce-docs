---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 801c44b93f58d0b7729c6b66d684762b6c15334780bcdac691070e9375263873
title: Persnl Rcmd Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-persnlrcmdlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-persnlrcmdlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 815f5a4b6893738b0fab734953e5f28da1c67ee8208da4ff1e25c1bd04631551
products:
  - Data 360
---
# Persnl Rcmd Log DMO

Captures each inference event produced by the personalization recommendation engine — one record per ranked response generated for a given individual and context. Source data flows from the decisioning pipeline service, which emits the request context, candidate set, model response, and inference metadata. Downstream, machine learning training pipelines join these records with engagement logs to retrain contextual bandit models across different use cases such as product recommendations, offer treatment selection.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PersnlRcmdLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PersonalizerId** has a FOREIGNKEY relationship with the [Personalizer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizerdmo-dmo.md) `Id` field.


## Fields

- [CandidateCount](#candidatecount)
- [CandidateList](#candidatelist)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContextAnchorEmbeddingTxt](#contextanchorembeddingtxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataSpace](#dataspace)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_PersonalizerId](#kq_personalizerid)
- [ModelMetadata](#modelmetadata)
- [PersonalizationIdentifier](#personalizationidentifier)
- [PersonalizerId](#personalizerid)
- [RecommenderType](#recommendertype)
- [RequestDateTime](#requestdatetime)
- [ResponseCount](#responsecount)
- [ResponsePayloadTxt](#responsepayloadtxt)

### CandidateCount

- **Field API Name:** `CandidateCount__c`
- **Data Type:** DOUBLE
- **Description:** The total count of candidate items supplied as input to the contextual bandit model (Machine Learning model) for this inference request.

### CandidateList

- **Field API Name:** `CandidateList__c`
- **Data Type:** TEXT
- **Description:** Serialized JSON list of candidate items supplied to the contextual bandit model (Machine Learning model) as input for reranking. Each candidate carries its identifier, catalog type, and a dynamic attribute set (relevance score, price and other per-use-case attributes).

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** cdp_sys_record_currency

### ContextAnchorEmbeddingTxt

- **Field API Name:** `ContextAnchorEmbeddingTxt__c`
- **Data Type:** TEXT
- **Description:** Serialized JSON payload capturing the contextual anchors supplied to the model as input like the product the user is viewing.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** Data Source

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** Data Source Object

### DataSpace

- **Field API Name:** `DataSpace__c`
- **Data Type:** TEXT
- **Description:** The Data Space that scopes this recommendation inference event, used to filter and partition records by data space in downstream training and analytics pipelines.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** System-generated unique identifier for this recommendation inference event record. Serves as the row-level primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Individual in whose context this recommendation was produced.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Internal Organization

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_PersonalizerId

- **Field API Name:** `KQ_PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizerId

### ModelMetadata

- **Field API Name:** `ModelMetadata__c`
- **Data Type:** TEXT
- **Description:** Serialized JSON payload capturing the metadata used by downstream training and analytics pipelines - exploitation version, MES context vectors, reward probabilities.

### PersonalizationIdentifier

- **Field API Name:** `PersonalizationIdentifier__c`
- **Data Type:** TEXT
- **Description:** A system-generated UUID assigned to each personalization decision produced by the personalization pipeline. A single inbound request may target multiple personalization points on a page (for example, five different surfaces personalized in one call), and each point receives its own Personalization Id.

### PersonalizerId

- **Field API Name:** `PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the recommender (model configuration) that produced this inference, scoped to the tenant. Distinguishes inference events across different recommenders within the same tenant and allows training pipelines to narrow the dataset to the recommender being retrained.

### RecommenderType

- **Field API Name:** `RecommenderType__c`
- **Data Type:** TEXT
- **Description:** Classification of the kind of recommender that produced this inference event, such as objective-based or strategy-based recommenders. Allows training pipelines and analytics to group or filter events by recommender category for model evaluation and exploration/exploitation analysis.

### RequestDateTime

- **Field API Name:** `RequestDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp at which the recommendation engine began processing this inference request.

### ResponseCount

- **Field API Name:** `ResponseCount__c`
- **Data Type:** DOUBLE
- **Description:** The total count of items returned by the contextual bandit model (Machine Learning model) in the response for this inference request.

### ResponsePayloadTxt

- **Field API Name:** `ResponsePayloadTxt__c`
- **Data Type:** TEXT
- **Description:** Serialized JSON list of ranked items returned by the contextual bandit model (Machine Learning model) for this inference, including per-item dynamic attributes the model emits.
