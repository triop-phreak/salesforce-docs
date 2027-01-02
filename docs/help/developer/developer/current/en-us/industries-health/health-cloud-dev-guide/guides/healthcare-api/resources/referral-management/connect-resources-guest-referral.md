---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02d44770df0a07d045a24fd8654f9210a9d95644c2e6ae1395ebb218e8f39805
title: Guest Referral
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/referral-management/connect-resources-guest-referral.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-guest-referral.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d02c811aaeb59587d51ffd46e9fb285bece22e62707da4a464a1ecb558c3fa
products:
  - Health
---

# Guest Referral

Create a patient referral in a Salesforce org from an OOTB guest web form.

When you send a request to create a patient referral, the API creates records in multiple objects, such as `PersonAccount`, `ClinicalServiceRequest`, and `ClinicalServiceRequestDetail` to store the patient referral information.

## Resource


```nolang
/connect/health/referral-management/guest-referrals
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/referral-management/guest-referrals
```

## Available Version

60.0

## HTTP Methods

POST

## JSON example

Here’s an example request to create a patient referral from the OOTB web form filled by a guest user.


```nolang
{
   "captchaToken":{
      "type":"ReCaptcha",
      "token":"09APYnBZUChiG3s985dvsz9eHvoAMIoa6lB0qeDvL-pZjNvZ3Qg9HgZVRo4rAxebgl_7H1ZqavwGwecshDuL0K1K9rfv0eI_dn7pqyGA",
      "siteKeyDeveloperName":"GoogleSiteKey"
   },
   "patient":{
      "fields":{
         "FirstName":"Charles",
         "LastName":"Green",
         "Phone":"8012345678"
      }
   },
   "referralDetails":[
      {
         "detailType":"Insurance",
         "detailRecordType":"Member Plan",
         "fields":{
            "Name":"Aetna PPO",
            "MemberNumber":"2345678"
         }
      },
      {
         "detailType":"Based On",
         "detailRecordType":"Health Condition",
         "fields":{
            "Condition Status":"Condition",
            "Diagnostic Status":"Status"
         }
      }
   ],
   "referralNotes":"This is an urgent request",
   "referral":{
      "fields":{
         "PatientInstruction":"Need Appointment ASAP.",
         "Priority":"Urgent"
      }
   }
}
```

Here’s an example request to create a patient referral with the provided performers and requesters in the OOTB guest web form.


```nolang
{
   "captchaToken": {
        "type": "ReCaptcha",
        "token": "09APYnBZUChiG3s985dvsz9eHvoAMIoa6lB0qeDvL-pZjNvZ3Qg9HgZVRo4rAxebgl_7H1ZqavwGwecshDuL0K1K9rfv0eI_dn7pqyGA",
        "siteKeyDeveloperName": "GoogleSiteKey"
    },
  "patient": {
    "fields": {
      "FirstName": "Joe",
      "LastName": "Clark",
      "Phone": "801XXXXX89"
    }
  },
  "referralDetails": [
    {
      "detailType": "Insurance",
      "detailRecordType": "Member Plan",
      "fields": {
        "Name": "Aetna PPO",
        "MemberNumber": "2345678"
      }
    },
    {
      "detailType": "Insurance",
      "detailRecordType": "Member Plan",
      "detailRecordId": "0SqRM0000004F2z0AE"
    },
    {
      "detailType": "Body Site",
      "detailRecordType": "Health Condition",
      "detailCodeId": "0hsRM000000043aYAA"
    },
    {
      "detailType": "Reason Reference",
      "detailRecordId": "0j4RM0000004MunYAE"
    }
  ],
  "requester": {
    "id": "0cmRM0000004nAgYAI"
  },
  "performers": [
    {
      "id": "0cmRM0000000l2JYAQ"
    },
    {
      "id": "0cmRM0000000tnoYAA"
    }
  ],
  "referralNotes": "This is an urgent request",
  "referral": {
    "fields": {
      "Priority": "Routine",
      "Status": "Draft",
      "Type": "Plan"
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`captchaToken`|[Captcha Token Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-captcha-token-input.md)|Google captcha verification token. <br/>Because the referral information comes from a web form, this API expects a captcha token for security reasons. The guest referral API calls the Google API to verify the provided captcha.<br/>A Google captcha token is valid only for 2 minutes.|Required|60.0|
|`patient`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|Account details of the patient being referred.|Required|60.0|
|`performer`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|List of healthcare providers who perform the service. <br/>You can provide a maximum of 5 provider IDs in a request.|Optional|60.0|
|`referral`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|Referral information.|Required|60.0|
|`referralDetails`|[Referral Detail Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-referral-detail-input.md)[]|Patient details, such as, insurance, and health condition.|Optional|60.0|
|`referralNotes`|String|Referral notes.|Optional|60.0|
|`requester`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|Information about the provider requesting the service. A requester can be an Account, Asset, Healthcare Provider, or a `CareRegisteredDevice` object. <br/>If the requester is new, provide information to create an account.|Optional|60.0|

## Response Body for POST

[Guest Referral Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-guest-referral-output.md)

