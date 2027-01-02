---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcd20468c22ceb17b9675dd40ea6905410c727ef88810093623d4faf006a6220
title: Referral Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/referral-management/connect-resources-referal-management.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-referal-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b27831697ae06d33dae9d762c11ff751359a6efce0e85ba51af466b2c13d67
products:
  - Health
---

# Referral Management

Create a patient referral in a Salesforce org from an external data source.

When you send a request to create a patient referral, the API creates records in multiple objects, such as Account, ClinicalServiceRequest, and ClinicalServiceRequestDetail to store the patient referral information.

## Resource


```nolang
/connect/health/referral-management/referrals
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/referral-management/referrals
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## JSON example

Here’s an example request to create an existing patient referral.


```nolang
{
  "patient": {
    "id": "005S7000001xLk1IAE"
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
    }
  ],
  "requester": {
    "id": "0cmS70000004CAuIAM"
  },
  "referralNotes": "This is an urgent request",
  "performers": [
    {
      "id": "0cmRM0000004nAgYAI"
    },
    {
      "id": "0cmRM0000004nAgDZc"
    }
  ],
  "referral": {
    "fields": {
      "PatientInstruction": "Need Appointment ASAP.",
      "Priority": "Urgent"
    }
  },
  "shouldUseHighConfidenceMatch": true
}
```

Here’s an example request to create a new patient referral.


```nolang
{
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
|`patient`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|Account details of the patient being referred.|Required|59.0|
|`performers`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|List of healthcare providers who perform the service. <br/>You can provide a maximum of 5 provider IDs in a request.|Optional|59.0|
|`referral`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|Referral information.|Required|59.0|
|`referralDetails`|[Referral Detail Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-referral-detail-input.md)[]|Patient details, such as, insurance, and health condition.|Optional|59.0|
|`referralNotes`|String|Referral notes.|Optional|59.0|
|`requester`|[Record Fields Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-fields-input.md)[]|Information about the provider requesting the service. A requester can be an Account, Asset, Healthcare Provider, or a CareRegisteredDevice object. <br/>If the requester is new, provide information to create an account.|Optional|59.0|
|`shouldUseHighConfidenceMatch`|Boolean|Indicates whether to match a duplicate record that has the highest matching confidence (`true`) or not (`false`).|Optional|59.0|

## Response Body for POST

[Referral Management Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-referral-management-output.md)

