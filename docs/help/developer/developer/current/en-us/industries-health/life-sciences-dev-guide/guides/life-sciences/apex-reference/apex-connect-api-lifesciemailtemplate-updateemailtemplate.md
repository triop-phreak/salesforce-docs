---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e52dfc8d1585929adbac1fc06cad14815a56869db191769a75258c7db9a62f61
title: updateEmailTemplate(emailTemplateInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-lifesciemailtemplate-updateemailtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-lifesciemailtemplate-updateemailtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e0729b1b5edebec99f5875daedbcb60cc35a13afd7383b06a797358c194128b
products:
  - Life Sciences
---

# `updateEmailTemplate(emailTemplateInput)`

Update an existing email template with the provided metadata.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GenericResponseOutputRepresentation updateEmailTemplate(ConnectApi.EmailTemplateInputRepresentation emailTemplateInput)`

## Parameters

- _emailTemplateInput_

    - : Type: [`ConnectApi.EmailTemplateInputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-email-template-input.md)

      Input representation that contains the metadata for the email template. The fileId field is not accepted in this Apex representation.

## Return Value

Type: [`ConnectApi.GenericResponseOutputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-output-generic-response-output.md)

## Example


```apex
ConnectApi.EmailTemplateInput input = new ConnectApi.EmailTemplateInput();
input.name = 'Sample Email Template Updated';
input.id = 'email-template-id';
input.emailSubject = 'Email Subject Updated';
input.description = 'Email template description Updated';
input.contentDocumentId = '069SB0000047U0mYAE';
input.activatedDate = Date.today();
input.deactivatedDate = Date.today().addDays(365);
input.senderType = 'PredefinedEmail';
input.senderEmailFieldAPIName = 'noreply@company.com';
input.replyToType = 'PredefinedEmail';
input.replyToEmailAddress = 'support@company.com';
input.bccEmailIdList = 'admin@company.com';
input.isActive = true;
input.isDefaultAutoEmailTemplate = false;
input.isSubjectLineEditable = true;
input.shouldIgnoreEmailConsent = false;
input.productId = '01t000000000001';
input.surveyId = 'survey-001';
input.communicationSubscriptionId = 'comm-sub-001';
input.automatedEmailContextType = 'ProviderVisit';
input.automatedEmailActionType = 'Create';
input.attachmentObjectTypes = new List<String>();
input.attachmentObjectTypes.add('Account');
input.languages = new List<String>();
input.languages.add('es_AD');
input.languages.add('es');
input.topics = new List<String>();
input.topics.add('Onboarding');
input.topics.add('User Engagement');
System.debug(ConnectApi.LifeSciEmailTemplate.updateEmailTemplate(input));
```

