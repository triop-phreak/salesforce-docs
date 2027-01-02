---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3159d5856aa24373ac996e4eb7fd952bd35cc22ec15e2e6c7707da5a38f9e97
title: Persnl Rcmd Item Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-persnlrcmditemlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-persnlrcmditemlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a3d24f182373e7599b746d7b5cd5e73e693621674b86f09659313a39b6264cd
products:
  - Data 360
---
# Persnl Rcmd Item Log DMO

Stores per-item decision signals for each candidate evaluated or returned within a recommendation inference event. As the child of Recommendation Log, each record captures propensity scores, posterior distribution parameters, exploration flags, and item role for a single item in the ranked response. Downstream components like the Contextual Bandit Analytics Engine consume these records to compute per-item performance metrics - cumulative regret, IPS-weighted calibration, and off-policy evaluation.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PersnlRcmdItemLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersnlRcmdLogId** has a FOREIGNKEY relationship with the [Persnl Rcmd Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-persnlrcmdlogdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PersonalizerId** has a FOREIGNKEY relationship with the [Personalizer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataSpace](#dataspace)
- [Id](#id)
- [IndividualId](#individualid)
- [InferencePolicyType](#inferencepolicytype)
- [InternalOrganizationId](#internalorganizationid)
- [IsForcedExplore](#isforcedexplore)
- [ItemIdentifier](#itemidentifier)
- [ItemRoleType](#itemroletype)
- [ItemType](#itemtype)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_PersnlRcmdLogId](#kq_persnlrcmdlogid)
- [KQ_PersonalizerId](#kq_personalizerid)
- [PersnlRcmdLogId](#persnlrcmdlogid)
- [PersonalizationIdentifier](#personalizationidentifier)
- [PersonalizerId](#personalizerid)
- [PropensityScoreNbr](#propensityscorenbr)
- [RelevanceMeanNbr](#relevancemeannbr)
- [RelevanceScoreNbr](#relevancescorenbr)
- [RelevanceVarianceNbr](#relevancevariancenbr)
- [RequestDateTime](#requestdatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** cdp_sys_record_currency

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
- **Description:** The Data Space that scopes this per-item recommendation decision record, used to filter and partition records by data space in downstream analytics.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** System-generated unique identifier for this per-item decision record within a recommendation inference event. Serves as the row-level primary key — distinct from the parent Personalization Recommendation Log Id, which identifies the inference request that produced this item.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Individual in whose context this recommendation was produced.

### InferencePolicyType

- **Field API Name:** `InferencePolicyType__c`
- **Data Type:** TEXT
- **Description:** Indicates the policy phase of the contextual bandit model (Machine Learning model) at decision time - for example, whether the model was in cold-start phase or fully-trained phase.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Internal Organization

### IsForcedExplore

- **Field API Name:** `IsForcedExplore__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this item was selected via forced random exploration (epsilon-Thompson hybrid) rather than model-driven sampling.

### ItemIdentifier

- **Field API Name:** `ItemIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier of the specific item this row represents within the recommendation response. Uniquely identifies the returned item (e.g., a product, an offer, a channel) within the contextual bandit model's (Machine Learning model) action space.

### ItemRoleType

- **Field API Name:** `ItemRoleType__c`
- **Data Type:** TEXT
- **Description:** Indicates the role of this item within the inference decision: whether it was the recommended item that was chosen and served to the caller, or a candidate item that was eligible but not selected.

### ItemType

- **Field API Name:** `ItemType__c`
- **Data Type:** TEXT
- **Description:** The classification or kind of item this row represents, depending on the recommendation use case.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_PersnlRcmdLogId

- **Field API Name:** `KQ_PersnlRcmdLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersnlRcmdLogId

### KQ_PersonalizerId

- **Field API Name:** `KQ_PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizerId

### PersnlRcmdLogId

- **Field API Name:** `PersnlRcmdLogId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the parent Recommendation Log record - the originating inference request that produced this returned item.

### PersonalizationIdentifier

- **Field API Name:** `PersonalizationIdentifier__c`
- **Data Type:** TEXT
- **Description:** A system-generated UUID assigned to each personalization decision produced by the personalization pipeline. A single inbound request may target multiple personalization points on a page (for example, five different surfaces personalized in one call), and each point receives its own Personalization Id.

### PersonalizerId

- **Field API Name:** `PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the recommender (model configuration) that produced this inference, scoped to the tenant. Distinguishes inference events across different recommenders within the same tenant and allows training pipelines to narrow the dataset to the recommender being retrained.

### PropensityScoreNbr

- **Field API Name:** `PropensityScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The probability that the contextual bandit model (Machine Learning model) policy would have selected this item given the context and candidate set at decision time.

### RelevanceMeanNbr

- **Field API Name:** `RelevanceMeanNbr__c`
- **Data Type:** DOUBLE
- **Description:** Mean of the posterior distribution assigned to this item by the contextual bandit model (Machine Learning model) at decision time.

### RelevanceScoreNbr

- **Field API Name:** `RelevanceScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** Stores the contextual bandit model (Machine Learning model) assigned score reflecting how relevant this candidate item is to the individual's context at decision time.

### RelevanceVarianceNbr

- **Field API Name:** `RelevanceVarianceNbr__c`
- **Data Type:** DOUBLE
- **Description:** Variance of the posterior distribution assigned to this item by the contextual bandit model (Machine Learning model) at decision time.

### RequestDateTime

- **Field API Name:** `RequestDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp at which the recommendation engine began processing this inference request.
