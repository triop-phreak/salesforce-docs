---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a45380dce11aa38b5772be29590c9f0a96fea0f4a7138a401a31df715fba375
title: AI Retriever Quality Metric DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-airetrieverqualitymetricdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airetrieverqualitymetricdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 582c522eaa2bf7c3c342302cdb3f8e10368a6535d7f7e688d50ef7007875520a
products:
  - Data 360
---
# AI Retriever Quality Metric DMO

## Object Properties

**Object API Name:** `ssot__AiRetrieverQualityMetric__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AgentGeneratedResponseText](#agentgeneratedresponsetext)
- [AiGatewayRequestId](#aigatewayrequestid)
- [AiResponseGenerationId](#airesponsegenerationid)
- [AiRetrieverRequestId](#airetrieverrequestid)
- [AnswerRelevancyScoreNumber](#answerrelevancyscorenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContextPrecisionScoreNumber](#contextprecisionscorenumber)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FaithfulnessRelevancyScoreNumber](#faithfulnessrelevancyscorenumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastProcessedReqTimestamp](#lastprocessedreqtimestamp)
- [MetricCreatedTimestamp](#metriccreatedtimestamp)
- [RetrievedContextIdListText](#retrievedcontextidlisttext)
- [RetrieverApiName](#retrieverapiname)
- [RetrieverTraceId](#retrievertraceid)
- [RetrieverTraceSpanId](#retrievertracespanid)
- [SourceDocumentIdListText](#sourcedocumentidlisttext)
- [SystemModstamp](#systemmodstamp)
- [UserUtteranceText](#userutterancetext)

### AgentGeneratedResponseText

- **Field API Name:** `ssot__AgentGeneratedResponseText__c`
- **Data Type:** TEXT
- **Description:** The context extracted for reporting from the ResponseText in AI Response Generation.

### AiGatewayRequestId

- **Field API Name:** `ssot__AiGatewayRequestId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the GenAIGatewayRequest for the metric result.

### AiResponseGenerationId

- **Field API Name:** `ssot__AiResponseGenerationId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the AIResponseGeneration for the metric result.

### AiRetrieverRequestId

- **Field API Name:** `ssot__AiRetrieverRequestId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the AIRetrieverRequest for the metric result.

### AnswerRelevancyScoreNumber

- **Field API Name:** `ssot__AnswerRelevancyScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The Answer Relevancy Score for the metric result.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContextPrecisionScoreNumber

- **Field API Name:** `ssot__ContextPrecisionScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The Context Precision Score for the metric result. The score indicates the proportion of relevant chunks in the response.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** The ID of the corresponding record from an external data source system.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the corresponding record from an external data source system.

### FaithfulnessRelevancyScoreNumber

- **Field API Name:** `ssot__FaithfulnessRelevancyScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The Faithfulness Relevancy Score for the metric result. The score indicates the proportion of detected hallucinations.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AiRetrieverQualityMetric record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified the record.

### LastProcessedReqTimestamp

- **Field API Name:** `ssot__LastProcessedReqTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the AIRetrieverRequest was last processed for metric evaluation.

### MetricCreatedTimestamp

- **Field API Name:** `ssot__MetricCreatedTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the metric result was generated.

### RetrievedContextIdListText

- **Field API Name:** `ssot__RetrievedContextIdListText__c`
- **Data Type:** TEXT
- **Description:** A list of Context IDs (Top-K) that's extracted for reporting from the ResultText in the Retriever Response.

### RetrieverApiName

- **Field API Name:** `ssot__RetrieverApiName__c`
- **Data Type:** TEXT
- **Description:** The name of the Retriever that corresponds to the request.

### RetrieverTraceId

- **Field API Name:** `ssot__RetrieverTraceId__c`
- **Data Type:** TEXT
- **Description:** The Trace ID (from OTel) that's generated during the Retriever Request.

### RetrieverTraceSpanId

- **Field API Name:** `ssot__RetrieverTraceSpanId__c`
- **Data Type:** TEXT
- **Description:** The Trace Span ID (from OTel) that's generated during the Retriever Request. The ID refers to the Telemetry Trace Data Model Object (DMO).

### SourceDocumentIdListText

- **Field API Name:** `ssot__SourceDocumentIdListText__c`
- **Data Type:** TEXT
- **Description:** A list of Source Record IDs that's extracted for reporting from the Retriever Response.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record was last modified by a user or an automated process.

### UserUtteranceText

- **Field API Name:** `ssot__UserUtteranceText__c`
- **Data Type:** TEXT
- **Description:** The context that's extracted for reporting from the User Utterance in the Retriever Request.
