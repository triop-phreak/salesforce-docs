---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db806204da0c602e59797df8a15e9443e7e5db695071a435b2475dbd1c7dd21c
title: Knowledge Article Feedback DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-knowledgearticlefeedbackdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticlefeedbackdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c2c2c416c2c522a660fa5bbd67c0f924dff8ade30497349b535087c4626624
products:
  - Data 360
---
# Knowledge Article Feedback DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `KnowledgeArticleFeedback_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssignedToId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AssignedToId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **FeedbackResponseId** has a FOREIGNKEY relationship with the [Survey Response DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyresponsedmo-dmo.md) `Id` field.
- **FeedbackSubmitterId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **KnowledgeArticleId** has a FOREIGNKEY relationship with the [Knowledge Article DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticledmo-dmo.md) `Id` field.
- **KnowledgeArticleVersionId** has a FOREIGNKEY relationship with the [Knowledge Article Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticleversiondmo-dmo.md) `Id` field.
- **LinkedKnowledgeArticleId** has a FOREIGNKEY relationship with the [Linked Knowledge Article DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-linkedknowledgearticledmo-dmo.md) `Id` field.


## Fields

- [AssignedToId](#assignedtoid)
- [AssignedToObject](#assignedtoobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FeedbackResponseId](#feedbackresponseid)
- [FeedbackSource](#feedbacksource)
- [FeedbackSubmitterId](#feedbacksubmitterid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsLiked](#isliked)
- [KnowledgeArticleFeedbackName](#knowledgearticlefeedbackname)
- [KnowledgeArticleId](#knowledgearticleid)
- [KnowledgeArticleUrl](#knowledgearticleurl)
- [KnowledgeArticleVersionId](#knowledgearticleversionid)
- [KnowledgeArticleVersionTitle](#knowledgearticleversiontitle)
- [KQ_AssignedToId](#kq_assignedtoid)
- [KQ_FeedbackResponseId](#kq_feedbackresponseid)
- [KQ_FeedbackSubmitterId](#kq_feedbacksubmitterid)
- [KQ_Id](#kq_id)
- [KQ_KnowledgeArticleId](#kq_knowledgearticleid)
- [KQ_KnowledgeArticleVersionId](#kq_knowledgearticleversionid)
- [KQ_LinkedKnowledgeArticleId](#kq_linkedknowledgearticleid)
- [LastViewedDate](#lastvieweddate)
- [LinkedKnowledgeArticleId](#linkedknowledgearticleid)
- [ReviewActionTaken](#reviewactiontaken)
- [ReviewComment](#reviewcomment)
- [ReviewCompletionDate](#reviewcompletiondate)
- [ReviewDueDate](#reviewduedate)
- [ReviewStatus](#reviewstatus)

### AssignedToId

- **Field API Name:** `AssignedToId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssignedToObject

- **Field API Name:** `AssignedToObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the assigned to object.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeedbackResponseId

- **Field API Name:** `FeedbackResponseId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeedbackSource

- **Field API Name:** `FeedbackSource__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the feedback source.

### FeedbackSubmitterId

- **Field API Name:** `FeedbackSubmitterId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsLiked

- **Field API Name:** `IsLiked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is liked (true) or not (false).

### KnowledgeArticleFeedbackName

- **Field API Name:** `KnowledgeArticleFeedbackName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the knowledge article feedback name.

### KnowledgeArticleId

- **Field API Name:** `KnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KnowledgeArticleUrl

- **Field API Name:** `KnowledgeArticleUrl__c`
- **Data Type:** URL
- **Description:** The URL for knowledge article url.

### KnowledgeArticleVersionId

- **Field API Name:** `KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KnowledgeArticleVersionTitle

- **Field API Name:** `KnowledgeArticleVersionTitle__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the knowledge article version title.

### KQ_AssignedToId

- **Field API Name:** `KQ_AssignedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedToId

### KQ_FeedbackResponseId

- **Field API Name:** `KQ_FeedbackResponseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FeedbackResponseId

### KQ_FeedbackSubmitterId

- **Field API Name:** `KQ_FeedbackSubmitterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FeedbackSubmitterId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_KnowledgeArticleId

- **Field API Name:** `KQ_KnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for KnowledgeArticleId

### KQ_KnowledgeArticleVersionId

- **Field API Name:** `KQ_KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for KnowledgeArticleVersionId

### KQ_LinkedKnowledgeArticleId

- **Field API Name:** `KQ_LinkedKnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LinkedKnowledgeArticleId

### LastViewedDate

- **Field API Name:** `LastViewedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last viewed date.

### LinkedKnowledgeArticleId

- **Field API Name:** `LinkedKnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReviewActionTaken

- **Field API Name:** `ReviewActionTaken__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the review action taken.

### ReviewComment

- **Field API Name:** `ReviewComment__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the review comment.

### ReviewCompletionDate

- **Field API Name:** `ReviewCompletionDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the review completion date.

### ReviewDueDate

- **Field API Name:** `ReviewDueDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the review due date.

### ReviewStatus

- **Field API Name:** `ReviewStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the review status.
