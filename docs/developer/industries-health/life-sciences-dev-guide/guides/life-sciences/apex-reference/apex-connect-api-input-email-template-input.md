---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e116c455113b88f63cad77fefcb753a363233a662478b40587fadba1db6c1979
title: ConnectApi.EmailTemplateInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-input-email-template-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-email-template-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a81049c474b054bce44a70d1516d4870333fdeb2608122cff4646455ba9f50ce
products:
  - Life Sciences
---

# ConnectApi.EmailTemplateInputRepresentation

Input representation for creating or updating an email template.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activatedDate`|[Date](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm)|Activation date for the email template.|65.0|
|`attachmentObjectTypes`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|String representing the attachment object types.|65.0|
|`automatedEmailActionType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Action type for the automated email.|65.0|
|`automatedEmailContextType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Context type for the automated email.|65.0|
|`bccEmailIdList`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|List of BCC email IDs.|65.0|
|`communicationSubscriptionId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the communication subscription associated with the email template.|65.0|
|`contentDocumentId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the Content Document of the email template.|65.0|
|`customFields`|[Object](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Object.htm)|Custom fields for the email template.|65.0|
|`deactivatedDate`|[Date](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm)|Deactivation date for the email template.|65.0|
|`description`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Description of the email template.|65.0|
|`emailSubject`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Subject of the email template.|65.0|
|`id`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the email template.|65.0|
|`isActive`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates if the email template is active.|65.0|
|`isDefaultAutoEmailTemplate`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates if the email template is a default automated email template.|65.0|
|`isSubjectLineEditable`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the subject line is editable.|65.0|
|`languages`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|List of languages for the email template.|65.0|
|`name`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the email template.|65.0|
|`productId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the product associated with the email template.|65.0|
|`replyToEmailAddress`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Reply-to email address.|65.0|
|`replyToType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Reply-to type for the email template.|65.0|
|`senderEmailFieldAPIName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the sender's email field.|65.0|
|`senderType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Sender type for the email template.|65.0|
|`shouldIgnoreEmailConsent`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether email consent should be ignored.|65.0|
|`surveyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the survey associated with the email template.|65.0|
|`topics`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|List of topics associated with the email template.|65.0|

