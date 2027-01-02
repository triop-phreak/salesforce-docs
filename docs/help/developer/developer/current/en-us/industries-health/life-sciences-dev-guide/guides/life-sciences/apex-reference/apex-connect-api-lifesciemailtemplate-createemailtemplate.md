---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b60b4cbd5b00de778af09aa9df0db2b54a84524b9af43792421130b401374854
title: createEmailTemplate(emailTemplateInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-lifesciemailtemplate-createemailtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-lifesciemailtemplate-createemailtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4874cd116669591672042b28a1282723ecdbbe1f4ac0f0c3ee14c981eaad784a
products:
  - Life Sciences
---

# `createEmailTemplate(emailTemplateInput)`

Create an email template with the provided metadata.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GenericResponseOutputRepresentation createEmailTemplate(ConnectApi.EmailTemplateInputRepresentation emailTemplateInput)`

## Parameters

- _emailTemplateInput_

    - : Type: [`ConnectApi.EmailTemplateInputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-email-template-input.md)

      Input representation that contains the metadata for the email template. The fileId field is not accepted in this Apex representation.

## Return Value

Type: [`ConnectApi.GenericResponseOutputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-output-generic-response-output.md)

## Example


```apex
ConnectApi.EmailTemplateInput input = new ConnectApi.EmailTemplateInput();
input.name = 'Sample Email Template';
input.id = 'email-template-id';
input.emailSubject = 'Email Subject';
input.description = 'Email template description';
input.contentDocumentId = '069SB0000047U0mYAE';
input.activatedDate = Date.today();
input.deactivatedDate = Date.today().addDays(365);
input.senderType = 'SalesRep';
input.senderEmailFieldAPIName = 'noreply@company.com';
input.replyToType = 'SalesRep';
input.replyToEmailAddress = 'support@company.com';
input.bccEmailIdList = 'admin@company.com';
input.isActive = true;
input.isDefaultAutoEmailTemplate = false;
input.isSubjectLineEditable = true;
input.shouldIgnoreEmailConsent = false;
input.surveyId = '0KdYH0000000VyH0AU';
input.productId = '1KeYH0000001j2m0AA';
input.communicationSubscriptionId = 'comm-sub-source-system-id';
input.automatedEmailContextType = 'ProviderVisit';
input.automatedEmailActionType = 'Create';
input.languages = new List<String>();
input.languages.add('es_AD');
input.languages.add('es');
input.topics = new List<String>();
input.topics.add('Onboarding');
input.topics.add('User Engagement');
input.customFields = new List<ConnectApi.CustomFieldRepresentation>();
ConnectApi.CustomFieldRepresentation customField1 = new ConnectApi.CustomFieldRepresentation();
customField1.fieldName = 'Email_Template_Category__c';
customField1.fieldValue = 'Product Information';
input.customFields.add(customField1);
ConnectApi.CustomFieldRepresentation customField2 = new ConnectApi.CustomFieldRepresentation();
customField2.fieldName = 'Priority__c';
customField2.fieldValue = 'High';
input.customFields.add(customField2);
System.debug(ConnectApi.LifeSciEmailTemplate.createEmailTemplate(input));
```

