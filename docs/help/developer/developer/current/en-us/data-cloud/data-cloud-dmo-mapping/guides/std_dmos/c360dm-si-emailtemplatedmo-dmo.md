---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d39f26824dccf0e885015dabd2684631ee4ced5e3675bef750829cf088fa45e
title: Email Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailtemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57dc3e3e0dce7e4f6d2142153fa88387091d2557261e439505a691f3804c4e99
products:
  - Data 360
---
# Email Template DMO

The standard form of an email message that can be personalized and customized with data specific to an individual recipient, market segment or other customization factor.

## Object Properties

**Object API Name:** `ssot__EmailTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **ParentEngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **SurveyId** has a FOREIGNKEY relationship with the [Survey DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveydmo-dmo.md) `Id` field.
- **CommunicationSubscriptionId** has a FOREIGNKEY relationship with the [Communication Subscription DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptiondmo-dmo.md) `Id` field.


## Fields

- [APIVersionName](#apiversionname)
- [AttachmentObjectType](#attachmentobjecttype)
- [BccEmailIdList](#bccemailidlist)
- [BodyTxt](#bodytxt)
- [CanAttachiCalendarFile](#canattachicalendarfile)
- [CanSendPresentationLinks](#cansendpresentationlinks)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommunicationSubscriptionId](#communicationsubscriptionid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryPct](#deliverypct)
- [Description](#description)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [EmailInvitationActionType](#emailinvitationactiontype)
- [EmailInvitationContextType](#emailinvitationcontexttype)
- [EmailTemplateBodyTxt](#emailtemplatebodytxt)
- [EmailTemplateStyleId](#emailtemplatestyleid)
- [EmailTemplateTypeId](#emailtemplatetypeid)
- [EngagementAssetNbr](#engagementassetnbr)
- [EngagementAssetTypeId](#engagementassettypeid)
- [EngagementMessageTypeId](#engagementmessagetypeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [HasConsentAcknowledgement](#hasconsentacknowledgement)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsDefaultAutoEmailTemplate](#isdefaultautoemailtemplate)
- [IsSubjectLineEditable](#issubjectlineeditable)
- [KQ_CommunicationSubscriptionId](#kq_communicationsubscriptionid)
- [KQ_Id](#kq_id)
- [KQ_ParentEngagementAssetId](#kq_parentengagementassetid)
- [KQ_ProductId](#kq_productid)
- [KQ_SurveyId](#kq_surveyid)
- [LastModifiedDate](#lastmodifieddate)
- [MessageFormatTypeId](#messageformattypeid)
- [Name](#name)
- [NamespacePrefixTxt](#namespaceprefixtxt)
- [ParentEngagementAssetId](#parentengagementassetid)
- [ProductId](#productid)
- [ReplyToEmailAddress](#replytoemailaddress)
- [ReplyToType](#replytotype)
- [SendClassificationId](#sendclassificationid)
- [SenderEmailFieldApiName](#senderemailfieldapiname)
- [SenderType](#sendertype)
- [ShouldIgnoreEmailConsent](#shouldignoreemailconsent)
- [SubjectTxt](#subjecttxt)
- [SurveyId](#surveyid)
- [TimesUsedQty](#timesusedqty)
- [TotalDeliveredQty](#totaldeliveredqty)
- [TotalHardBouncedQty](#totalhardbouncedqty)
- [TotalOpensQty](#totalopensqty)
- [TotalSentQty](#totalsentqty)
- [TotalSoftBouncedQty](#totalsoftbouncedqty)
- [UITypeTxt](#uitypetxt)

### APIVersionName

- **Field API Name:** `ssot__APIVersionName__c`
- **Data Type:** TEXT
- **Description:** The variant number of the email API used with this template.

### AttachmentObjectType

- **Field API Name:** `AttachmentObjectType__c`
- **Data Type:** TEXT
- **Description:** Specifies the parent objects associated with the record, allowing Sales Rep to choose which object-level attachments (e.g., from Account, Meeting, or both) are available for the email template. Selecting values in this field enables additional attachments from the chosen objects to be included when sending the email.

### BccEmailIdList

- **Field API Name:** `BccEmailIdList__c`
- **Data Type:** TEXT
- **Description:** A list of email addresses to send the email template as BCC.

### BodyTxt

- **Field API Name:** `ssot__BodyTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the body txt.

### CanAttachiCalendarFile

- **Field API Name:** `CanAttachiCalendarFile__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether an iCalendar (.ics) file should be generated and attached to the email.

### CanSendPresentationLinks

- **Field API Name:** `CanSendPresentationLinks__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the email template HTML includes a div tag that represents a presentation link.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommunicationSubscriptionId

- **Field API Name:** `CommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** A reference to the topic/tag associated with the email template.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryPct

- **Field API Name:** `ssot__DeliveryPct__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the delivery pct. Do not include currency symbols or commas.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A brief description of the purpose or content of the email template.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the email template will no longer be available for use by Sales Reps.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the email template becomes available for use by Sales Reps.

### EmailInvitationActionType

- **Field API Name:** `EmailInvitationActionType__c`
- **Data Type:** TEXT
- **Description:** Defines the type of action (e.g., create, update, cancel) for which this template will be used when sending invitations.

### EmailInvitationContextType

- **Field API Name:** `EmailInvitationContextType__c`
- **Data Type:** TEXT
- **Description:** Specifies the context in which the email template can be used, such as for provider visits or meetings.

### EmailTemplateBodyTxt

- **Field API Name:** `ssot__EmailTemplateBodyTxt__c`
- **Data Type:** TEXT
- **Description:** The email address for email template body txt.

### EmailTemplateStyleId

- **Field API Name:** `ssot__EmailTemplateStyleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmailTemplateTypeId

- **Field API Name:** `ssot__EmailTemplateTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementAssetNbr

- **Field API Name:** `ssot__EngagementAssetNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement asset nbr.

### EngagementAssetTypeId

- **Field API Name:** `ssot__EngagementAssetTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementMessageTypeId

- **Field API Name:** `ssot__EngagementMessageTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasConsentAcknowledgement

- **Field API Name:** `HasConsentAcknowledgement__c`
- **Data Type:** BOOLEAN
- **Description:** When selected, it allows the template to be used for sending customizable emails based on captured consent. Used for custom reporting.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EmailTemplate record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the email template is currently active or inactive.

### IsDefaultAutoEmailTemplate

- **Field API Name:** `IsDefaultAutoEmailTemplate__c`
- **Data Type:** BOOLEAN
- **Description:** Identifies if this template is set as the default for sending invitations automatically.

### IsSubjectLineEditable

- **Field API Name:** `IsSubjectLineEditable__c`
- **Data Type:** BOOLEAN
- **Description:** Allows the sender to modify the email subject before sending.

### KQ_CommunicationSubscriptionId

- **Field API Name:** `KQ_CommunicationSubscriptionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommunicationSubscriptionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentEngagementAssetId

- **Field API Name:** `KQ_ParentEngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEngagementAssetId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_SurveyId

- **Field API Name:** `KQ_SurveyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### MessageFormatTypeId

- **Field API Name:** `ssot__MessageFormatTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the template. Label isEmail Template Name.

### NamespacePrefixTxt

- **Field API Name:** `ssot__NamespacePrefixTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the namespace prefix txt.

### ParentEngagementAssetId

- **Field API Name:** `ssot__ParentEngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** A reference to the product related to the email template (either Product2 or LS Marketable Product).

### ReplyToEmailAddress

- **Field API Name:** `ReplyToEmailAddress__c`
- **Data Type:** TEXT
- **Description:** The email address where recipients can send replies.

### ReplyToType

- **Field API Name:** `ReplyToType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of email address used for replies. Possible values are: Sales Rep (Uses the Sales Rep's email address as the 'Reply to' email in the delivered message) or Predefined Email (Uses the email address specified in the 'Reply To Email Address' field instead of the Sales Rep's email).

### SendClassificationId

- **Field API Name:** `ssot__SendClassificationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SenderEmailFieldApiName

- **Field API Name:** `SenderEmailFieldApiName__c`
- **Data Type:** TEXT
- **Description:** This field holds the API name of custom fields created by customers to store the sender's email address. It allows customers to use a predefined sender email for specific email templates, rather than using the Sales Rep's email.

### SenderType

- **Field API Name:** `SenderType__c`
- **Data Type:** TEXT
- **Description:** Defines the type of sender for the email. Possible values include: Sales Rep (Uses the Sales Rep's email address as the sender) or Predefined Email (Uses a predefined email address instead of the Sales Rep's email). Clients can configure this field similarly to the Reply To field by adding picklists to control the sender information used for email transactions created with this template.

### ShouldIgnoreEmailConsent

- **Field API Name:** `ShouldIgnoreEmailConsent__c`
- **Data Type:** BOOLEAN
- **Description:** When selected, the system ignores email consent preferences for this template, allowing it to be sent regardless of the recipient's opt-in status.

### SubjectTxt

- **Field API Name:** `ssot__SubjectTxt__c`
- **Data Type:** TEXT
- **Description:** The main topic of the email.

### SurveyId

- **Field API Name:** `SurveyId__c`
- **Data Type:** TEXT
- **Description:** A lookup field that links a survey to the email template. When an email is created from this template, a link to the selected survey will be included. For the survey invitation link to be added to the email, the Account field in the Survey Invitation record must be populated.

### TimesUsedQty

- **Field API Name:** `ssot__TimesUsedQty__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the times used qty.

### TotalDeliveredQty

- **Field API Name:** `ssot__TotalDeliveredQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total delivered qty. Do not include currency symbols or commas.

### TotalHardBouncedQty

- **Field API Name:** `ssot__TotalHardBouncedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total hard bounced qty. Do not include currency symbols or commas.

### TotalOpensQty

- **Field API Name:** `ssot__TotalOpensQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total opens qty. Do not include currency symbols or commas.

### TotalSentQty

- **Field API Name:** `ssot__TotalSentQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total sent qty. Do not include currency symbols or commas.

### TotalSoftBouncedQty

- **Field API Name:** `ssot__TotalSoftBouncedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total soft bounced qty. Do not include currency symbols or commas.

### UITypeTxt

- **Field API Name:** `ssot__UITypeTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the uitype txt.
