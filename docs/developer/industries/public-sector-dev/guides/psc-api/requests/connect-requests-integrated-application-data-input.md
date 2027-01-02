---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 641e686c6db1815ccdd28daba136ac16eb3741491dad5d4096e8aa2cdf0d05ee
title: Integrated Application Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-integrated-application-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-integrated-application-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fd4bd57feb73ee53506655e691f837c47dab623680565e8b2d4e3fcc116660d
products:
  - Public Sector
---

# Integrated Application Data Input

Holds the information required to create, update, or delete application data records via the Context Service.

## JSON Example


```nolang
{
  "contextInfo": {
    "contextDefinitionApiName": "string",
    "contextMappingId": "string",
    "contextMappingName": "string"
  },
  "hydrationRecordId": "string",
  "idempotencyKey": "string",
  "applicationData": {
    "<RootNodeKey>": [
      {
        "id": "string",
        "businessObjectType": "string",
        "_delete": true,
        "<attributeName>": "<value>",
        "<childNodeKey>": [
          { "...": "..." }
        ]
      }
    ]
  }
}
```

## Json Example: Create An Application


```nolang
{
  "contextInfo": {
    "contextDefinitionApiName": "BenefitEnrollmentContext__stdctx",
    "contextMappingName": "BenefitEnrollmentObjectMapping"
  },
  "applicationData": {
    "BenefitEnrollment": [
      {
        "businessObjectType": "ApplicationForm",
        "PrimaryBeneficiaryId": "001xx000003GYiCAAW",
        "UsageType": "Other",
        "AppliedBenefits": [
          {
            "businessObjectType": "ApplicationFormRelation",
            "BenefitId": "0jixx0000000001AAA",
            "Name": "AFR for LIHEAP"
          },
          {
            "businessObjectType": "ApplicationFormRelation",
            "BenefitId": "0jixx0000000002AAA",
            "Name": "AFR for SNAP"
          }
        ],
        "Applicants": [
          {
            "businessObjectType": "Applicant",
            "Role": "Primary",
            "FirstName": "George",
            "LastName": "Lucas",
            "Profile": [
              {
                "businessObjectType": "PartyProfile",
                "Name": "George Lucas",
                "FirstName": "George",
                "LastName": "Lucas",
                "Email": "george.lucas@gmail.com",
                "Phone": "1212121212",
                "PreferredCommunicationMethod": "Phone",
                "IsDisabled": false,
                "BirthDate": "2019-06-01"
              }
            ],
            "Addresses": [
              {
                "businessObjectType": "PartyProfileAddress",
                "Name": "Primary Address of George Lucas",
                "Type": "Primary",
                "Street": "Block 3, DivyaSree Orion",
                "City": "Hyderabad",
                "State": "Telangana",
                "PostalCode": "500032",
                "Country": "India",
                "StartDate": "2021-05-01"
              }
            ],
            "Assets": [
              {
                "businessObjectType": "PartyFinancialAsset",
                "Status": "Active",
                "Type": "Movable",
                "OwnershipStartDateTime": "2024-03-13T00:00:00.000Z",
                "ValuationAmount": 36510
              }
            ],
            "Expenses": [
              {
                "businessObjectType": "PartyExpense",
                "Status": "Active",
                "Type": "Housing",
                "Frequency": "Monthly",
                "StartDateTime": "2006-09-12T00:00:00.000Z",
                "Amount": 36200
              }
            ],
            "Incomes": [
              {
                "businessObjectType": "PartyIncome",
                "StartDate": "2022-01-01",
                "Status": "Active",
                "Type": "Salary",
                "Frequency": "Monthly",
                "Amount": 36500,
                "EmployerName": "Acme Corporation",
                "EmployerAddress": "123 Market St, San Francisco, CA 94105",
                "Documents": [
                  {
                    "businessObjectType": "DocumentChecklistItem",
                    "Status": "New",
                    "Name": "Income-Document-36500",
                    "DocumentLinks": [
                      {
                        "businessObjectType": "ContentDocumentLink",
                        "ContentDocumentId": "069xx0000004C92AAE"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "businessObjectType": "Applicant",
            "Role": "Secondary",
            "FirstName": "Mary",
            "LastName": "Lucas",
            "Expenses": [
              {
                "businessObjectType": "PartyExpense",
                "Status": "Active",
                "Type": "Childcare",
                "Frequency": "Monthly",
                "StartDateTime": "2022-06-27T00:00:00.000Z",
                "Amount": 3600
              }
            ],
            "Incomes": [
              {
                "businessObjectType": "PartyIncome",
                "StartDate": "2021-06-01",
                "Status": "Active",
                "Type": "Fees",
                "Frequency": "Monthly",
                "Amount": 36900,
                "EmployerName": "Lucas Designs",
                "EmployerAddress": "789 Mission St, San Francisco, CA 94103"
              }
            ]
          }
        ]
      }
    ]
  }
}
```

## Json Example: Read An Existing Application


```nolang
{
  "contextInfo": {
    "contextDefinitionApiName": "BenefitEnrollmentContext__stdctx",
    "contextMappingName": "BenefitEnrollmentObjectMapping"
  },
  "hydrationRecordId": "13Xxx0000004CiWEAU"
}
```

## Json Example: Update An Existing Application


```nolang
{
  "contextInfo": {
    "contextDefinitionApiName": "BenefitEnrollmentContext__stdctx",
    "contextMappingName": "BenefitEnrollmentObjectMapping"
  },
  "hydrationRecordId": "13Xxx0000004CiWEAU",
  "applicationData": {
    "BenefitEnrollment": [
      {
        "id": "13Xxx0000004CiWEAU",
        "businessObjectType": "ApplicationForm",
        "Applicants": [
          {
            "id": "13Yxx0000004CdhEAE",
            "businessObjectType": "Applicant",
            "Incomes": [
              {
                "id": "2m3xx00000006biAAA",
                "businessObjectType": "PartyIncome",
                "Amount": 40000
              }
            ]
          }
        ]
      }
    ]
  }
}
```

## Json Example: Delete A Subtree


```nolang
{
  "contextInfo": {
    "contextDefinitionApiName": "BenefitEnrollmentContext__stdctx",
    "contextMappingName": "BenefitEnrollmentObjectMapping"
  },
  "hydrationRecordId": "13Xxx0000004CiWEAU",
  "applicationData": {
    "BenefitEnrollment": [
      {
        "id": "13Xxx0000004CiWEAU",
        "businessObjectType": "ApplicationForm",
        "Applicants": [
          {
            "id": "13Yxx0000004CdhEAE",
            "businessObjectType": "Applicant",
            "_delete": true,
            "Expenses": [
              {
                "id": "139xx0000008iFwAAI",
                "businessObjectType": "PartyExpense",
                "_delete": true
              }
            ],
            "Incomes": [
              {
                "id": "2m3xx00000006biAAA",
                "businessObjectType": "PartyIncome",
                "_delete": true
              }
            ],
            "Assets": [
              {
                "id": "12Mxx0000004DAJEA2",
                "businessObjectType": "PartyFinancialAsset",
                "_delete": true
              }
            ],
            "Profile": [
              {
                "id": "0xUxx00000000G9EAI",
                "businessObjectType": "PartyProfile",
                "_delete": true
              }
            ],
            "Addresses": [
              {
                "id": "0wFxx000000006TEAQ",
                "businessObjectType": "PartyProfileAddress",
                "_delete": true
              }
            ]
          }
        ]
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`applicationData`|Object|Full nested JSON payload expressed in context node names and context attribute names representing the application data to be created or updated.|Required on CREATE, UPDATE, and DELETE; absent on READ.|68.0|
|`contextInfo`|ContextInfoInputRepresentation|Information to identify and hydrate the context (definition, mapping, and input data).|Required|68.0|
|`hydrationRecordId`|String|Salesforce ID of the ApplicationForm root record to hydrate.|Required on READ, UPDATE, and DELETE; absent on CREATE.|68.0|
|`idempotencyKey`|String|Caller-supplied unique key (typically a UUID) to deduplicate retries.|Optional|68.0|

**See Also**  


-   [Integrated Application Data (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-integrated-application-data.md)

-   [Context Info Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-context-info-input.md)

