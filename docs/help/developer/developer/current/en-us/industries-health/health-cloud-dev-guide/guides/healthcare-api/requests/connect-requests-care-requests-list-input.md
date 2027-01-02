---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43c9210597d35bdd759b97a1bd4e6933876441a036a80aa0bce8c1af5849316c
title: Care Requests List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-care-requests-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-requests-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc51d59c7e97278180bdbef10e273d1244fe2f0b19abb8fe6abac6650dfcef0
products:
  - Life Sciences
---

# Care Requests List Input

A list of care authorization requests.

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`careRequestsList`|[Care Authorization Request Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-authorization-request-input.md)[]|List of Care Requests to be created or updated. (Up to 25 items.)|Yes|46.0|

## JSON Schema


```nolang

{
  "careRequestsList": [
    {
      "careRequestCase": {
        "caseOrigin": "Web"
      },
      "careRequest": {
        "recordType": "Admission",
        "authorizationRefIdentifier": "1234",
        "name": "Headache",
        "member": "001RM000005XHdbYAG",
        "memberPrimaryPlan": "0SqRM00000000Fp0AI",
        "caseSubStatus": "active",
        "servicingFacility": {
          "npi": "742963",
          "servicingFacilityId": "0klRM0000004CBnYAM"
        },
        "requestingPractitioner": {
          "npi": "11111",
          "healthCareProviderId": "0cmRM0000000tldYAA"
        }
      },
      "careRequestItems": [
        {
          "authApprovalIdentifier": "123",
          "authorizationRefIdentifier": "123",
          "name": "CRI Connect-1.0",
          "procedureCodeSet": "0hxxG0000008hKxxAI",
          "requestType": "Order",
          "priority": "Stat",
          "healthcareProcedureCode": "0XSxx000000SXxxA2",
          "reasonCode": "0hsRM00000003ytYAA",
          "servicingFacility": {
            "npi": "742963",
            "servicingFacilityId": "0klRM0000004CBnYAM"
          },
          "servicingProvider": {
            "npi": "11111",
            "healthCareProviderId": "0cmRM0000000tldYAA"
          },
          "clinicalServiceRequestId": "0jyRM0000004CAGYA2"
        }
      ],
      "careDiagnoses": [
        {
          "name": "CD Connect 1.0",
          "presentOnAdmission": "Yes",
          "diagnosisCodeSet": "0hsSG0000008hKjYAI",
          "healthcareDiagnosisCode": "0XNSG0000000PjB4AU",
          "healthConditionId": "0j4RM0000004Mk9YAE"
        }
      ],
      "careRequestDrugs": [
        {
          "name": "CRD Connect 1.0",
          "status": "Active",
          "statusReason": "Insufficient Information",
          "requestType": "Filler Order",
          "drugAdministrationSetting": "Inpatient",
          "priority": "Routine",
          "medicationRefObjectId": "0kmRM0000004CSeYAM",
          "authApprovalIdentifier": "123",
          "authorizationRefIdentifier": "123",
          "servicingFacility": {
            "npi": "742963",
            "servicingFacilityId": "0klRM0000004CBnYAM"
          },
          "servicingProvider": {
            "npi": "11111",
            "healthCareProviderId": "0cmRM0000000tldYAA"
          }
        }
      ],
      "assessmentLinks": [
          {
            "id": "0U3SG00000068Cb0AI"     
          },
      "patient": {
        "memberId": "001RM000005XHdbYAG",
        "lastName": "Green",
        "firstName": "Charles",
        "birthDate": "2001-10-26T21:32:52"
      }
    }
  ]
}

```

## Root XML tag

`<careRequestsList>`

