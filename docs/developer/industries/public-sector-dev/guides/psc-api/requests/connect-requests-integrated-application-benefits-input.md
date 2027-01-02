---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4acc9d0907a4dc3616fa316dc8141a57fce66b3c2b35d57bbf579c8e9173616
title: Integrated Application Benefits Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-integrated-application-benefits-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-integrated-application-benefits-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e882497d3b6b95c20a626a9d6ff0c04ea161ec26ff0005cd236fe90ebca9eb0
products:
  - Public Sector
---

# Integrated Application Benefits Input

Holds the information required to compute the eligibility of benefits list.

## JSON Example


```nolang
{
    "sourceRecordId": "1LaSG000005I1Fh0AK",
    "contextInfo": {
        "inputData": {
            "BenefitEnrollment": [
                {
                    "id": "13XAAC000006H6D2BU",
                    "businessObjectType": "ApplicationForm",
                    "PrimaryBeneficiaryId": "001AAC0001RPvpRYBT",
                    "UsageType": "Other",
                    "Applicants": [
                        {
                            "id": "13YAAC0000006v42BA",
                            "businessObjectType": "Applicant",
                            "Role": "Mother",
                            "FirstName": "Mary",
                            "ParentReference": "13XAAC000006H6D2BU",
                            "IsPreparingFoodTogether": false,
                            "IsLivingTogether": false,
                            "LastName": "Lucas",
                            "Expenses": [
                                {
                                    "id": "139AAC00002QAQoYBO",
                                    "businessObjectType": "PartyExpense",
                                    "Status": "Active",
                                    "Frequency": "Monthly",
                                    "Type": "Garnishments",
                                    "StartDateTime": "2022-06-27T00:00:00.000Z",
                                    "ParentReference": "13YAAC0000006v42BA",
                                    "Amount": 3600.0
                                }
                            ],
                            "Incomes": [
                                {
                                    "id": "2m3AAC00005XoxnYBC",
                                    "businessObjectType": "PartyIncome",
                                    "StartDate": "2021-06-01",
                                    "Status": "Active",
                                    "ParentReference": "13YAAC0000006v42BA",
                                    "EmployerAddress": "789 Mission St, San Francisco, CA 94103",
                                    "Amount": 36900.0,
                                    "Type": "Fees",
                                    "Frequency": "Monthly",
                                    "EmployerName": "Lucas Designs"
                                }
                            ]
                        },
                        {
                            "id": "13YAAC0000006v32BA",
                            "businessObjectType": "Applicant",
                            "Role": "Father",
                            "FirstName": "George",
                            "ParentReference": "13XAAC000006H6D2BU",
                            "IsPreparingFoodTogether": false,
                            "IsLivingTogether": false,
                            "LastName": "Lucas",
                            "Expenses": [
                                {
                                    "id": "139AAC00002QAQnYBO",
                                    "businessObjectType": "PartyExpense",
                                    "Status": "Active",
                                    "Frequency": "Monthly",
                                    "Type": "Garnishments",
                                    "StartDateTime": "2006-09-12T00:00:00.000Z",
                                    "ParentReference": "13YAAC0000006v32BA",
                                    "Amount": 36200.0
                                }
                            ],
                            "Assets": [
                                {
                                    "id": "12MAAC000003zTZ2BY",
                                    "businessObjectType": "PartyFinancialAsset",
                                    "Status": "Active",
                                    "Type": "Other",
                                    "OwnershipStartDateTime": "2024-03-13T00:00:00.000Z",
                                    "ParentReference": "13YAAC0000006v32BA",
                                    "ValuationAmount": 36510.0
                                }
                            ],
                            "Profile": [
                                {
                                    "id": "0xUAAC000005HOP2B2",
                                    "businessObjectType": "PartyProfile",
                                    "BirthDate": "2019-06-01",
                                    "Phone": "1212121212",
                                    "FirstName": "George",
                                    "IsDisabled": false,
                                    "Email": "george.lucas@gmail.com",
                                    "Name": "George Lucas",
                                    "ParentReference": "13YAAC0000006v32BA",
                                    "PreferredCommunicationMethod": "Phone",
                                    "LastName": "Lucas"
                                }
                            ],
                            "Incomes": [
                                {
                                    "id": "2m3AAC00005XoxmYBC",
                                    "businessObjectType": "PartyIncome",
                                    "StartDate": "2022-01-01",
                                    "Status": "Active",
                                    "ParentReference": "13YAAC0000006v32BA",
                                    "EmployerAddress": "123 Market St, San Francisco, CA 94105",
                                    "Amount": 36500.0,
                                    "Type": "Salary",
                                    "Frequency": "Monthly",
                                    "EmployerName": "Acme Corporation"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        "contextDefinitionApiName": "BenefitEnrollmentContext__stdctx"
    }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextInfo`|Object|Context information used to add details to the context.|Optional|68.0|
|`parameters`|Object|Input parameters to the expression sets.| |68.0|
|`sourceRecordId`|String|ID of the source record that invoked the API.|Required|68.0|

**See Also**  


-   [Integrated Application Eligible Benefits (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-integrated-application-eligible-benefits.md)

-   [Context Info Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-context-info-input.md)

