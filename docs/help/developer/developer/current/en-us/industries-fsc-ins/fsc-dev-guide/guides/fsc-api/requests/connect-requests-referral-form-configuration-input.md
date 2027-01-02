---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 628b2de45252a0d78ee990c3153640b68dc8b3f0d08deb0b336a06ecff345f58
title: Referral Form Configuration Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-form-configuration-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-configuration-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46d974cee44d223ad2da244f50212d18a7afd1ed512be5c8d8604c4de17e96e5
products:
  - Financial Services
---

# Referral Form Configuration Input

Input representation of the details to create or update a referral form configuration record, including the top-level definition, the ordered list of steps, and the welcome and success-screen configuration.

## JSON Example


```nolang
{
  "definition": {
    "id": null,
    "name": "New Client Onboarding Referral",
    "developerName": "New_Client_Onboarding_Referral",
    "description": "Referral intake form for onboarding new clients.",
    "baseEntity": "Referral",
    "contextDefinitionId": "0jY0x0000000001EAA",
    "isActive": true,
    "shouldShowNavigationSteps": true,
    "shouldShowSummaryStep": true
  },
  "welcome": {
    "title": "Welcome to our referral intake",
    "description": "Tell us a little about you to get started.",
    "content": {
      "body": "Welcome! Complete this form to submit your referral.",
      "format": "plainText"
    },
    "consents": [{
        "id": "a1D5g000000ABcn",
        "sequence": 1,
        "isRequired": true,
        "consentText": "I agree to the terms of service.",
        "consentLinkUrl": "https://www.example.com/terms",
        "consentLinkLabel": "View terms",
        "consentVersion": "1.0",
        "capturedFieldApiName": "HasConsented__c",
        "capturedTimestampFieldApiName": "ConsentTimestamp__c",
        "bodyFormat": "html",
        "body": "<p>Full terms and conditions...</p>"
      }],
    "fields": [{
        "id": "a1A5g000000ABwx",
        "sequence": 1,
        "apiName": "Email",
        "label": "Email Address",
        "type": "Email",
        "isRequired": true,
        "helpText": "We'll use this to contact you about your referral.",
        "description": "Applicant's primary email address.",
        "displayAs": "singleLine",
        "placeholder": "name@example.com",
        "defaultValue": null,
        "hidden": false,
        "readOnly": false,
        "targetObjectApiName": null
      }]
  },
  "steps": [
    {
      "label": "Applicant Information",
      "sequence": 1,
      "isVisibilityConditional": false,
      "sections": [
        {
          "label": "Applicant Details",
          "sequence": 1,
          "isVisibilityConditional": false,
          "fields": [
            {
              "apiName": "FirstName",
              "objectApiName": "Referral",
              "label": "First Name",
              "dataType": "String",
              "sequence": 1,
              "isRequired": true
            },
            {
              "apiName": "LastName",
              "objectApiName": "Referral",
              "label": "Last Name",
              "dataType": "String",
              "sequence": 2,
              "isRequired": true
            }
          ]
        }
      ]
    }
  ],
  "successScreen": {
    "defaultMessage": {
      "heading": "Thanks for your referral",
      "subtitle": "A specialist will contact you within one business day.",
      "subtitleFormat": "plainText"
    },
    "messageRules": []
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`definition`|[Referral Form Configuration Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-configuration-management-input.md)|Details of the referral form configuration record to create or update, such as its display name, developer name, base entity, and activation status.|Required|67.0|
|`steps`|[Referral Form Configuration Step Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-configuration-step-input-rep.md)[]|Ordered list of steps that make up the referral form. Each step contains one or more sections with the fields that end users complete.|Optional|67.0|
|`successScreen`|[Intake Success Screen Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-intake-success-screen-management-input.md)|Configuration details for the success screen that's shown after a referral is submitted.|Optional|67.0|
|`welcome`|[Intake Welcome Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-intake-welcome-management-input.md)|Configuration details for the welcome screen that appears before the first step in the form.|Optional|67.0|

