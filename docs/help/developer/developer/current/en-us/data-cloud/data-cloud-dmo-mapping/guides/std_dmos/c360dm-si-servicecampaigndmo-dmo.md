---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e68c637080e1ddf4267b4ac00789f2123ca17c91ebb91a3b68cee7df25cdd06
title: Service Campaign DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-servicecampaigndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-servicecampaigndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9840702b9fb837768cce15e2522f652d39b80579fb7c8e86995b123ff9819d32
products:
  - Data 360
---
# Service Campaign DMO

Represents a proactive campaign to notify and guide members about an issue, action, or service update.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ServiceCampaign_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **EmailCommunicationSubscriptionId** has a FOREIGNKEY relationship with the [Communication Subscription DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptiondmo-dmo.md) `Id` field.
- **RelatedServiceDefinitionId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [CampaignActionInstructionText](#campaignactioninstructiontext)
- [CampaignId](#campaignid)
- [CampaignMemberCriteriaText](#campaignmembercriteriatext)
- [CampaignTaskCompletionCount](#campaigntaskcompletioncount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentId](#digitalcontentid)
- [EmailCommunicationSubscriptionId](#emailcommunicationsubscriptionid)
- [ExternalFieldValueText](#externalfieldvaluetext)
- [Id](#id)
- [ImpactedMemberCount](#impactedmembercount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_EmailCommunicationSubscriptionId](#kq_emailcommunicationsubscriptionid)
- [KQ_Id](#kq_id)
- [KQ_RelatedServiceDefinitionId](#kq_relatedservicedefinitionid)
- [OutreachEmailSenderName](#outreachemailsendername)
- [RelatedServiceDefinitionId](#relatedservicedefinitionid)
- [RelatedServiceUrl](#relatedserviceurl)
- [ResolutionType](#resolutiontype)
- [ServiceAgentPromptText](#serviceagentprompttext)
- [ServiceCampaignStatus](#servicecampaignstatus)

### CampaignActionInstructionText

- **Field API Name:** `CampaignActionInstructionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the campaign action instruction text.

### CampaignId

- **Field API Name:** `CampaignId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Campaign record.

### CampaignMemberCriteriaText

- **Field API Name:** `CampaignMemberCriteriaText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the campaign member criteria text.

### CampaignTaskCompletionCount

- **Field API Name:** `CampaignTaskCompletionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of campaign task completions for this record.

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

### DigitalContentId

- **Field API Name:** `DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmailCommunicationSubscriptionId

- **Field API Name:** `EmailCommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalFieldValueText

- **Field API Name:** `ExternalFieldValueText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external field value text.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ImpactedMemberCount

- **Field API Name:** `ImpactedMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of impacted members for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_EmailCommunicationSubscriptionId

- **Field API Name:** `KQ_EmailCommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailCommunicationSubscriptionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedServiceDefinitionId

- **Field API Name:** `KQ_RelatedServiceDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedServiceDefinitionId

### OutreachEmailSenderName

- **Field API Name:** `OutreachEmailSenderName__c`
- **Data Type:** TEXT
- **Description:** The email address for outreach email sender name.

### RelatedServiceDefinitionId

- **Field API Name:** `RelatedServiceDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedServiceUrl

- **Field API Name:** `RelatedServiceUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for related service url.

### ResolutionType

- **Field API Name:** `ResolutionType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the resolution type.

### ServiceAgentPromptText

- **Field API Name:** `ServiceAgentPromptText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service agent prompt text.

### ServiceCampaignStatus

- **Field API Name:** `ServiceCampaignStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service campaign status.
