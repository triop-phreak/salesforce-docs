---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95b14508fca21def68c99c26a5cc7ea7a54babd6599db5b625593b7075a1cee
title: Engmt Insight Knwlg Article Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engmtinsightknwlgarticleversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engmtinsightknwlgarticleversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97a77bb72ba7619027a171e3fd2ca5aef2c1f147cb2a68f906d080454a5ca3e3
products:
  - Data 360
---
# Engmt Insight Knwlg Article Version DMO

## Object Properties

**Object API Name:** `ssot__EngmtInsightKnwlgArticleVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoverageScorePercent](#coveragescorepercent)
- [CoverageScoreReason](#coveragescorereason)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DedupEngmtAnalysisTextInsightId](#dedupengmtanalysistextinsightid)
- [EngagementAnalysisTextInsightId](#engagementanalysistextinsightid)
- [Id](#id)
- [InsightExcerptText](#insightexcerpttext)
- [InternalOrganizationId](#internalorganizationid)
- [KnowledgeArticleVersionId](#knowledgearticleversionid)
- [KQ_Id](#kq_id)
- [QuestionsText](#questionstext)
- [RepresentativeInsightText](#representativeinsighttext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoverageScorePercent

- **Field API Name:** `ssot__CoverageScorePercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage of Topic coverage for this Article (Search score).

### CoverageScoreReason

- **Field API Name:** `ssot__CoverageScoreReason__c`
- **Data Type:** TEXT
- **Description:** This field will provide the reasoning for a high, low, or medium score.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DedupEngmtAnalysisTextInsightId

- **Field API Name:** `ssot__DedupEngmtAnalysisTextInsightId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Dedup Engagement Analysis Text Insight.

### EngagementAnalysisTextInsightId

- **Field API Name:** `ssot__EngagementAnalysisTextInsightId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Engagement Analysis Text Insight.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this EngmtInsightKnwlgArticleVersion record. Maximum size is 15 characters.

### InsightExcerptText

- **Field API Name:** `ssot__InsightExcerptText__c`
- **Data Type:** TEXT
- **Description:** Insight / Topic of the Case or search terms used for the Vector Search Aggregation, derive from Parse Response text from EAT.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KnowledgeArticleVersionId

- **Field API Name:** `ssot__KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the knowledge article version associated with the topic.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### QuestionsText

- **Field API Name:** `ssot__QuestionsText__c`
- **Data Type:** TEXT
- **Description:** This field will contain the questions along with the chunks generated from Representative Insights.

### RepresentativeInsightText

- **Field API Name:** `ssot__RepresentativeInsightText__c`
- **Data Type:** TEXT
- **Description:** Insight / Topic of the Case or search terms used for the Vector Search Aggregation, derive from Parse Response text from EAT.
