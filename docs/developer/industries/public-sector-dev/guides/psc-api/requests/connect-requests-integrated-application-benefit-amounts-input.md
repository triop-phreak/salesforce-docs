---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd80bc89cd13d0deeb59900cc7cf77f8f439298bc8d0b44837a28df7ec5a336c
title: Integrated Application Benefit Amounts Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-integrated-application-benefit-amounts-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-integrated-application-benefit-amounts-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4805dbfe27926666ad9ee30cf103e152188d4f7c9c80c645f160a256b3271f5
products:
  - Public Sector
---

# Integrated Application Benefit Amounts Input

Holds the information required to compute the benefit amounts for the selected benefits.

## JSON Example


```nolang
{
  "sourceRecordId": "1LaSG000005I1Fh0AK",
  "selectedBenefitIds": [
    "0jiSG0000005lMTYAY",
    "0jiSG0000005mqPYAQ"
  ],
  "contextInfo": {
    "contextDefinitionApiName": "BenefitEnrollmentContext__stdctx",
    "inputData": {
      "BenefitEnrollment": {
        "PrimaryBeneficiaryId": "001SG00000XyZ12YAF",
        "UsageType": "BenefitApplication",
        "AppliedBenefits": [
          { "Name": "SNAP", "BenefitId": "0jiSG0000005lMTYAY" },
          { "Name": "LIHEAP", "BenefitId": "0jiSG0000005mqPYAQ" }
        ],
        "Applicants": [
          {
            "Role": "Primary Applicant",
            "FirstName": "John",
            "LastName": "Smith",
            "BirthDate": "2011-02-01",
            "IsDisabled": true,
            "IsLivingTogether": true,
            "IsPreparingFoodTogether": true,
            "Profile": {
              "FirstName": "John",
              "LastName": "Smith",
              "BirthDate": "2011-02-01",
              "Gender": "Male",
              "IsDisabled": true
            },
            "Incomes": [
              {
                "Type": "Salary",
                "Status": "Active",
                "Amount": 500,
                "Frequency": "Monthly",
                "StartDate": "2026-02-01",
                "EndDate": "2026-02-28",
                "EmployerName": "Acme Corp"
              }
            ],
            "Expenses": [
              {
                "Type": "Child Care",
                "Status": "Active",
                "Amount": 200,
                "Frequency": "Monthly",
                "StartDateTime": "2026-02-01T06:30:00.000Z"
              }
            ]
          },
          {
            "Role": "Household Member",
            "FirstName": "Radhika",
            "LastName": "Madan",
            "BirthDate": "1997-02-01",
            "IsDisabled": false,
            "IsLivingTogether": true,
            "IsPreparingFoodTogether": true,
            "Profile": {
              "FirstName": "Radhika",
              "LastName": "Madan",
              "BirthDate": "1997-02-01",
              "Gender": "Female",
              "IsDisabled": false
            },
            "Incomes": [
              {
                "Type": "Salary",
                "Status": "Active",
                "Amount": 200,
                "Frequency": "Monthly",
                "StartDate": "2026-02-01"
              }
            ]
          }
        ]
      }
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextInfo`|[Context Info Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-context-info-input.md)|Context information used to add details to the context.|Optional|68.0|
|`parameters`|Object|Input parameters to the expression sets.|Optional|68.0|
|`selectedBenefitIds`|String[]|List of Salesforce IDs for the benefits the applicant selected for the amount calculation. If not provided, the API returns an empty benefits array.|Required|68.0|
|`sourceRecordId`|String|ID of the source record that invoked the API.|Required|68.0|

**See Also**  


-   [Integrated Application Benefit Amount Calculations (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-integrated-application-benefit-amount-calculations.md)

-   [Context Info Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-context-info-input.md)

