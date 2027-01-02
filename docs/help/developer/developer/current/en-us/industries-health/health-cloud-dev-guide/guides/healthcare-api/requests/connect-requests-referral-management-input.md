---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0300e5e6f9073784609bb66a02e8ed40de460ece481f7cb5db577cd7ddf0943e
title: Referral Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-referral-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-referral-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d397132d9f0461bf23f660e76f5c25053e45f71d2a1a8400e9241ae9d17d73f
products:
  - Health
---

# Referral Management Input

Input representation of the request to create a patient referral.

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
|`patient`|[Record Fields Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-record-fields-input.md)[]|Account details of the patient being referred.|Required|59.0|
|`performers`|[Record Fields Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-record-fields-input.md)[]|List of healthcare providers who perform the service. <br/>You can provide a maximum of 5 provider IDs in a request.|Optional|59.0|
|`referral`|[Record Fields Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-record-fields-input.md)[]|Referral information.|Required|59.0|
|`referralDetails`|[Referral Detail Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-referral-detail-input.md)[]|Patient details, such as, insurance, and health condition.|Optional|59.0|
|`referralNotes`|String|Referral notes.|Optional|59.0|
|`requester`|[Record Fields Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-record-fields-input.md)[]|Information about the provider requesting the service. A requester can be an Account, Asset, Healthcare Provider, or a CareRegisteredDevice object. <br/>If the requester is new, provide information to create an account.|Optional|59.0|
|`shouldUseHighConfidenceMatch`|Boolean|Indicates whether to match a duplicate record that has the highest matching confidence (`true`) or not (`false`).|Optional|59.0|

