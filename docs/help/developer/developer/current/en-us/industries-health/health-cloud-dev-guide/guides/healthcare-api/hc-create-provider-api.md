---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23dcaf29fe8358ea4e89b3ee164d8ee620b482948b9a84242cdc47e2b515de3f
title: Create Provider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-create-provider-api.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-create-provider-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55ba3757ac5e90afd61cd0b9356782a05e8e6a6b52c968dd1d416ee690e9055c
products:
  - Life Sciences
---

# Create Provider

This API creates healthcare provider records along with the corresponding Account records (for facilities) or Contact records (for practitioners). You can also use it to manage information about practitioner credentials.

-   **[Use Cases](#use-cases)**  


    The Create Provider API is mainly intended to support the operations of payer employees who handle provider records, such as credentialing specialists.

-   **[Prerequisites](#prerequisites)**  


    Notes about lookups

-   **[Supported Fields](#supported-fields)**  


    The Create provider API supports all standard and custom fields.

-   **[Resources](#resources)**  


    Details and JSON samples

-   **[Code Samples](#code-samples)**  


    Here are some JSON samples that you can use as a starting point to build request bodies and interpret responses.

-   **[Error Handling](#error-handling)**  


    This API supports bulk transactions, but Healthcare Provider records are committed one at a time. An input request can succeed in full or in part. Each provider included in the request succeeds or fails on its own.


## Use Cases

The Create Provider API is mainly intended to support the operations of payer employees who handle provider records, such as credentialing specialists.

### Credentialing Specialist

- Goals:

    - : 
      -   Create provider records.
      -   Collect and store credential-related data.

- Activities:

    - : 
      -   When the provider has gone through the lead process, add maximum credential information to it so supervisor can make an approval decision.
      -   When a new provider is added to the Health Plan Network, add its contact to the system so call center agent can direct patients to that new provider.
      -   When new information is received about a provider, edit its contact info so the provider information is up to date.

- Success Measures:

    - : 
      -   Account, Contact, and HealthCareProvider records are created.
      -   Records in related entities (optionally, for example in License, Person Education, Operating Hours, Specialty records) can be created if customer provides values in the JSON.
      -   Data created can be viewed and edited according to user’s access permission.

## Prerequisites

Notes about lookups

To ensure uniqueness, when you create a HealthcareProviderSpecialty record with a SpecialtyId lookup field, a CareSpecialty record must exist with the CareSpecialty.SpecialtyCode field populated.

When you create a HealthcareProviderTaxonomy record, a CareTaxonomy.TaxonomyCode field must exist.

When you create a HealthcareFacilityNetworkSame record, a HealthcarePayerNetwork.Code field must exist.

You can look up to Operating Hours records if they exist, or create Operating Hours records via API.

For all other lookups, information should be provided in this format:


```java
"AccountId":{ 
      "value":"101",
      "referenceField":"HCGA__SourceSystemId__c"
      }
```

In this example,

-   `AccountId` is the API name of the lookup field you want to populate.
-   `referenceField` is the field on the lookup object to establish the relationship. You can choose any reference field for these lookups as long as the values are unique.
-   `value` is the value of the referenceField.

When a single request includes multiple lookups to an object, use the same reference field for all those lookups.

For example, suppose you have created custom lookup fields to the Account object in HealthcareProviderSpecialty and healthcareTaxonomy. The lookup fields are called C_Account1 and C_Account2. Account1 record has its sourceSystem field set to A1, and Account2 record has the sourceSystem field set to A2. You want C_Account1 to be populated with the Account1 record and C_Account2 to be populated with Account2. The reference field to find the account record is SourceSystem. If sourceSystem is A1, you get the Account1 record, and if sourceSystem is A2 you get the Account2 record.

HealthcareFacilityNetwork has lookups to Account, Practitioner and HealthcarePractitionerFacility. You can create a HealthcareFacilityNetwork record in an input request in any of these ways:

-   Create a record with an account lookup for the facility you are creating.
-   Create a record with a practitioner lookup for the practitioner you are creating.
-   Create a record with a lookup to HealthcarePractitionerFacility for a practitioner at a given facility.

Apex is not directly supported. However, you can call this API using the [HttpRequest Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_httprequest.htm) class.

## Supported Fields

The Create provider API supports all standard and custom fields.

Any field that is required in the object specification is required in JSON request bodies for this API.

All fields specified in your JSON request body must be writable. The user must have read-write access.

If no user input is provided, the Name field is populated automatically using this format:


```java
HealthcareProviderSpecialty entity: Jimmy James Specialty - 10-20-20 11:22:33
```

**note:** -   Users can edit the Name field after it has been auto-populated.
-   When a user enters data from the UI, the Name field is not auto-populated.

If person accounts are enabled, use the recordType parameter in your input to identify a person account.

If you are updating a practitioner record that has already been created, you only need practitioner ID, not Account or Contact.

## Resources

Details and JSON samples

### Resource


```nolang
/connect/health/providers
```

### Available Version

49.0 and later

### Authentication

Replace `{token}` with the OAuth access token.

`Authorization: Bearer {token}`

**note:** The Lightning Platform REST API supports OAuth 2.0 (an open protocol to allow secure API authorization). See [Authorize Apps with OAuth](https://help.salesforce.com/articleView?id=remoteaccess_authenticate.htm) in *Salesforce Help* for more details.

### HTTP Methods

POST

### Supported Objects

|Object|Required|Auto-filled Name field|Required Fields|Input/Output JSON key name|
|------|--------|----------------------|---------------|--------------------------|
|Account (for facility) or Contact (for practitioner)|No|NA| |account/contact|
|AccountContactRelationship|No|Yes| |providerAffliations|
|Accreditation|No|Yes|Name|accreditations|
|Award|No|Yes|Name|awards|
|BoardCertification|No|Yes|Name|boardCertifications|
|BusinessLicense|No|Yes|Name|businessLicenses|
|CareProviderAdverseAction|No|Yes|Name|careProviderAdverseActions|
|CareProviderFacilitySpecialty|No|Yes|Name|facilitySpecialties|
|ContactProfile|No|Yes| |contactProfile|
|HealthcareFacilityNetwork|No|Yes|Name|facilityNetworks|
|HealthcarePractitionerFacility|No|Yes|Name|practitionerFacilities|
|HealthcareProvider|Yes|Yes|Name|healthcareProvider|
|HealthcareProviderNpi|No|Yes|Name|npi|
|HealthcareProviderSpecialty|No|Yes|Name|specialties|
|HealthcareProviderTaxonomy|No|Yes|Name|taxonomies|
|HealthcareProviderService|No|Yes| |providerServices|
|HlthCareProvTreatedCondition|No|Yes| |treatedConditions|
|Identifier|No| | | |
|OperatingHours|No|Yes|Name, TimeZone|operatingHours|
|PersonEducation (Practioner only)| |Yes|Name|personEducations|
|PersonEmployment (Practitioner only)| |Yes|Name, RelatedPerson (Account/Contact)|personEmployments|
|TimeSlots|No|No|OperatingHours, StartTime, EndTime, DayOfWeek|TimeSlots|

## Code Samples

Here are some JSON samples that you can use as a starting point to build request bodies and interpret responses.

-   Associate a practitioner with a facility. Each Contact record must have an associated Account record.
-   Use the API name of the field, such as RecordType, not the label, such as Record Type.
-   Strings with trailing spaces aren’t supported.
-   The comments in these samples aren't meant to be valid JSON.

### Sample Input: Create a Practitioner


```javascript
{
    "providers": [{
        "type": "practitioner",
        "contact": {
            "fields": {
                "FirstName": "Rachel",
                "LastName": "Green",
                "Description" : "Rachel is a specialist surgeon."
            }
        },
        "healthcareProvider": {
            "fields": {
                "ProviderType": "Medical Doctor",
                "ProviderClass": "Solo Practitioner"
            }
        }
    }]
}
```

### Sample Input - Create a Practitioner from an Existing Contact

**note:** In the sample input, the reference field can be any unique field.


```javascript
{
    "providers": [{
        "type": "practitioner",
        "contact": {
            "id": {
                "value": "003RM000007FnBvYAK",
                "referenceField": "Id"
            }
        },
        "healthcareProvider": {
            "fields": {
                "ProviderType": "Physician",
                "EffectiveFrom": "2019-01-01 00:00:00"
            }
        }
    }]
}
```

### Sample Input - Create a Practitioner as a Person Account


```javascript
{
    "providers": [
        {
            "type": "practitioner",
            "account":{
                "fields":{
                    "FirstName":"Jimmy",
                    "LastName":"James",
                    "Email":"jj@newsradio.com",
                    "About": "Jimmy James is a doctor.",
                    "RecordType": "PersonAccount"
                }
            },
            "healthcareProvider":{
                "fields":{
                    "ProviderType":"Physician",
                    "EffectiveFrom":"2019-01-01",
                }
            }
     ]
}
```

### Sample Input - Create a Practitioner to Be Synced for Provider Search

**note:** To use the following code sample, ensure that the org has:

-   A facility Account record (Id 001RM000005J5UTYA0 in the code sample)
-   CareSpecialty records (SpecialtyCode 15 and 22 in the code sample)


```javascript
{
    "providers": [{
            "type": "practitioner",
            "contact": {
                "fields": {
                    "FirstName": "Will",
                    "LastName": "Doc",
                    "Email": "WillDoc@gmail.com",
                    "Description": "Will is a doctor."
                }
            },
            "healthcareProvider": {
                "fields": {
                    "ProviderType": "Medical Doctor",
                    "ProviderClass": "Solo Practitioner"
                }
            },
            "npis": [{
                "fields": {
                    "Npi": "WD-14",
                    "NpiType": "Individual",
                    "IsActive": true
                }
            }],
            "specialties": [{
                 "fields": {
                        "SpecialtyId": {
                            "value": "15",
                            "referenceField": "SpecialtyCode"
                        },
                        "SpecialtyRole": "Specialist",
                        "IsActive": true
                    }
                },
                {
                    "fields": {
                        "SpecialtyId": {
                            "value": "22",
                            "referenceField": "SpecialtyCode"
                        },
                        "SpecialtyRole": "Dual",
                        "IsActive": true
                    }
                }
            ],
            "practitionerFacilities": [{
                    "fields": {
                        "AccountId": {
                            "value": "001RM000005J5UTYA0",
                            "referenceField": "Id"
                        },
                        "IsActive": true
                    },
                    "facilityNetworks": [{
                            "fields": {
                                "PayerNetworkId": {
                                    "value": "PPO",
                                    "referenceField": "Code"
                                },
                                "IsActive": true,
                                "LowestValidAge": 0,
                                "PanelStatus": "Panel open",
                                "PanelLimit": 100
                            }
                        },
                        {
                            "fields": {
                                "PayerNetworkId": {
                                    "value": "HMO",
                                    "referenceField": "Code"
                                },
                                "IsActive": true,
                                "GenderRestriction": "Female",
                                "LowestValidAge": 0,
                                "PanelStatus": "Panel open",
                                "PanelLimit": 100
                            }
                        }
                    ],
                    "facilitySpecialties": [{
                        "fields": {
                            "SpecialtyId": {
                                "value": "15",
                                "referenceField": "SpecialtyCode"
                            },
                            "IsPrimarySpecialty": true,
                            "SpecialtyRole": "Specialist",
                            "IsActive": true
                        }
                    }]
                }
            ]
        }
    ]
}
```

### Sample Input - Create a Facility


```javascript
{
    "providers": [{
        "type": "facility",
        "account": {
            "fields": {
                "Name": "Geller Clinic",
                "Description": "Geller Clinic is an eye clinic.",
                "Website": "gellerclinic.com"
            },
            "operatingHours": {
                "fields": {
                    "Name": "GellerClinicHours",
                    "Description": "MWTF8-5"
                },
                "timeSlots": [{
                    "fields": {
                        "DayOfWeek": "Monday",
                        "StartTime": "09:00:00",
                        "EndTime": "17:30:00"
                    }
                }]
            }
        },
        "healthcareProvider": {
            "fields": {
                "ProviderType": "MedicalDoctor",
                "EffectiveFrom": "2019-01-01"
            }
        }
    }]
}
```

### Sample Input - Create a Facility from an Existing Account


```javascript
{
    "providers": [{
        "type": "facility",
        "account": {
            "id": {
                "value": "Geller Clinic",
                "referenceField": "Name"
            }
        },
        "healthcareProvider": {
            "fields": {
                "ProviderType": "MedicalDoctor",
                "EffectiveFrom": "2019-01-01"
            }
        }
    }]
}
```

### Sample Input - Create a Facility to Be Synced for Provider Search

**note:** To use the following code sample, ensure that the org has a Specialty record (SpecialtyCode 15 in the code sample).


```javascript
{
    "providers": [{
        "type": "facility",
        "account": {
            "fields": {
                "Name": "UCSF Hospital",
                "Description": "Test UCSF hospital",
                "Website": "UCSFHospital21@test.com"
            },
            "operatingHours": {
                "fields": {
                    "Name": "UCSF Hospital Hours",
                    "Description": "MWTF8-5"
                },
                "timeSlots": [{
                    "fields": {
                        "DayOfWeek": "Monday",
                        "StartTime": "09:00:00",
                        "EndTime": "17:30:00"
                    }
                }]
            }
        },
        "healthcareProvider": {
            "fields": {
                "ProviderType": "Hospital",
                "Status": "Active",
                "EffectiveFrom": "2019-01-01"
            }
        },  
         "npis": [{
             "fields": {
                "Npi": "UCSFH21",
                "NpiType": "Organization",
                "IsActive": true
            }
        }],
        "specialties": [{
            "fields": {
                "SpecialtyId": {
                    "value": "15",
                    "referenceField": "SpecialtyCode"
                },
                "IsPrimarySpecialty": true,
                "SpecialtyRole": "Specialist",
                "EffectiveFrom": "2019-01-01",
                "EffectiveTo": "2036-01-01",
                "IsActive": true
            }
        }],
        "boardCertifications": [{
            "fields": {
                "CertificationType": "Dermatology",
                "ExpirationDate": "2030-11-12",
                "Status": "Certified"
            }
        }]
    }]
}
```

### Sample Input - Create a Practitioner with All Possible Related Objects

**note:** Before you use the code sample, create existing lookup records in your org for the following objects:

-   Care Specialty
-   Care Taxonomy
-   Operating Hours
-   Healthcare Payer Network
-   Account for Healthcare Practitioner Facility


```javascript
[
  {
    "providers": [
      {
        "type": "practitioner",
        "contact": {
          "fields": {
            "FirstName": "Jimmy",
            "LastName": "James",
            "Email": "jj@newsradio.com",
            "Description": "Jimmy James is a doctor.",
            "AccountId": "001xx000003GbOJAA0"
          }
        },
        "contactProfile": {
          "fields": {
            "Ethnicity": "Asian.",
            "Race": "Asian"
          }
        },
        "healthcareProvider": {
          "fields": {
            "ProviderType": "Physician",
            "EffectiveFrom": "2019-01-01",
            "ProviderPhotoId": "069xx0000004CDsAAM"
          }
        },
        "providerAffiliations": [
          {
            "fields": {
              "AccountId": {
                "value": "001xx000003GbPvAAK",
                "referenceField": "Id"
              }
            }
          }
        ],
        "treatedConditions": [
          {
            "fields": {
              "ConditionId": {
                "value": "118xx000000MbKkAAK",
                "referenceField": "Id"
              },
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2029-01-01",
              "IsActive": true
            }
          }
        ],
        "providerServices": [
          {
            "fields": {
              "HealthcareServiceId": {
                "value": "13xxx0000004C92AAE",
                "referenceField": "Id"
              },
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2029-01-01",
              "IsActive": true
            }
          }
        ],
        "npis": [
          {
            "fields": {
              "Npi": "12345123",
              "NpiType": "Individual",
              "IsActive": true
            }
          }
        ],
        "specialties": [
          {
            "fields": {
              "SpecialtyId": {
                "value": "20",
                "referenceField": "SpecialtyCode"
              },
              "IsPrimarySpecialty": true,
              "SpecialtyRole": "Specialist",
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2020-01-01",
              "IsActive": true
            }
          },
          {
            "fields": {
              "SpecialtyId": {
                "value": "24",
                "referenceField": "SpecialtyCode"
              },
              "IsPrimarySpecialty": false,
              "SpecialtyRole": "Dual",
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2020-01-01",
              "IsActive": true
            }
          }
        ],
        "taxonomies": [
          {
            "fields": {
              "TaxonomyId": {
                "value": "207X00000X",
                "referenceField": "TaxonomyCode"
              },
              "IsPrimaryTaxonomy": true,
              "SourceSystemIdentifier": "",
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2020-01-01",
              "IsActive": true
            }
          },
          {
            "fields": {
              "TaxonomyId": {
                "value": "208200000X",
                "referenceField": "TaxonomyCode"
              },
              "IsPrimaryTaxonomy": false,
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2020-01-01",
              "IsActive": true
            }
          }
        ],
        "facilityNetworks": [
          {
            "fields": {
              "IsActive": true,
              "GenderRestriction": "None",
              "HighestValidAge": 99,
              "LowestValidAge": 10,
              "PanelStatus": "Panel open",
              "PanelLimit": 10
            }
          }
        ],
        "facilityServices": [
          {
            "fields": {
              "HealthcareServiceId": {
                "value": "13xxx0000004C92AAE",
                "referenceField": "Id"
              },
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2029-01-01",
              "IsActive": true
            }
          }
        ],
        "practitionerFacilities": [
          {
            "fields": {
              "AccountId": {
                "value": "001xx000003GdxzAAC",
                "referenceField": "Id"
              },
              "LowestValidAge": 12,
              "OperatingHoursId": {
                "value": "123",
                "referenceField": "phone__c"
              }
            },
            "providerFacilityServices": [
              {
                "fields": {
                  "HealthcareServiceId": {
                    "value": "13xxx0000004C92AAE",
                    "referenceField": "Id"
                  },
                  "EffectiveFrom": "2019-01-01",
                  "EffectiveTo": "2029-01-01",
                  "IsActive": true
                }
              }
            ],
            "facilityNetworks": [
              {
                "fields": {
                  "PayerNetworkId": {
                    "value": "EB0012397",
                    "referenceField": "Code"
                  },
                  "IsActive": true,
                  "GenderRestriction": "Male",
                  "HighestValidAge": 99,
                  "LowestValidAge": 5,
                  "PanelStatus": "Panel open",
                  "PanelLimit": 10
                }
              },
              {
                "fields": {
                  "PayerNetworkId": {
                    "value": "UH23029",
                    "referenceField": "Code"
                  },
                  "IsActive": true,
                  "GenderRestriction": "Female",
                  "HighestValidAge": 99,
                  "LowestValidAge": 5,
                  "PanelStatus": "Panel open",
                  "PanelLimit": 10
                }
              }
            ],
            "facilitySpecialties": [
              {
                "fields": {
                  "SpecialtyId": {
                    "value": "20",
                    "referenceField": "SpecialtyCode"
                  },
                  "IsPrimarySpecialty": true,
                  "SpecialtyRole": "Specialist"
                }
              }
            ]
          },
          {
            "fields": {
              "AccountId": {
                "value": "001xx000003GdxzAAC",
                "referenceField": "Id"
              },
              "InitialStartDate": "2018-05-12"
            },
            "facilityNetworks": [
              {
                "fields": {
                  "PayerNetworkId": {
                    "value": "UH23029",
                    "referenceField": "Code"
                  },
                  "IsActive": true,
                  "GenderRestriction": "Male",
                  "HighestValidAge": 99,
                  "LowestValidAge": 5,
                  "PanelStatus": "Panel open",
                  "PanelLimit": 10
                }
              },
              {
                "fields": {
                  "PayerNetworkId": {
                    "value": "UH23039",
                    "referenceField": "Code"
                  },
                  "IsActive": true,
                  "GenderRestriction": "Male",
                  "HighestValidAge": 99,
                  "LowestValidAge": 5,
                  "PanelStatus": "Panel open",
                  "PanelLimit": 10
                }
              }
            ],
            "facilitySpecialties": [
              {
                "fields": {
                  "SpecialtyId": {
                    "value": "28",
                    "referenceField": "SpecialtyCode"
                  },
                  "IsPrimarySpecialty": true,
                  "SpecialtyRole": "Dual"
                }
              }
            ]
          }
        ],
        "boardCertifications": [
          {
            "fields": {
              "CertificationType": "Dermatology",
              "Status": "Certified"
            }
          }
        ],
        "awards": [
          {
            "fields": {
              "AwardDate": "2019-08-15 17:30:00",
              "AwardedBy": "Barack Obama"
            }
          }
        ],
        "businessLicenses": [
          {
            "fields": {
              "Name": "Pediatric lab technician",
              "Status": "Draft"
            }
          }
        ],
        "accreditations": [
          {
            "fields": {
              "Type": "Hospital",
              "SubType": "Children's",
              "AccreditingBody": "Joint Commission",
              "Status": "Accreditated",
              "SourceSystem": "Aetna-SF",
              "SourceSystemIdentifier": "abcd1234"
            }
          },
          {
            "fields": {
              "Type": "Clinic",
              "SubType": "Children's",
              "AccreditingBody": "Joint Commission",
              "Status": "Verifying"
            }
          }
        ],
        "personEducations": [
          {
            "fields": {
              "Name": "MedicalDegree",
              "EducationLevel": "Masters",
              "IsActive": true
            }
          }
        ],
        "personEmployments": [
          {
            "fields": {
              "AnnualIncome": "400000",
              "EmployerPhone": "4148767000"
            }
          }
        ],
        "careProviderAdverseActions": [
          {
            "fields": {
              "AccreditationId": {
                "value": "123",
                "referenceField": "SourceSystemIdentifier"
              },
              "ActionType": "Disciplinary",
              "Status": "Verified"
            }
          },
          {
            "fields": {
              "AccreditationId": {
                "value": "123",
                "referenceField": "SourceSystemIdentifier"
              },
              "ActionType": "Disciplinary",
              "Status": "Verified"
            }
          }
        ]
      }
    ]
  },
  {
    "providers": [
      {
        "type": "practitioner",
        "contact": {
          "fields": {
            "FirstName": "Rachel",
            "LastName": "Green",
            "Description": "Rachel is a specialist surgeon."
          }
        },
        "contactProfile": {
          "fields": {
            "Ethnicity": "Asian.",
            "Race": "Asian"
          }
        },
        "healthcareProvider": {
          "fields": {
            "ProviderType": "Medical Doctor",
            "ProviderClass": "Solo Practitioner",
            "ProviderPhotoId": "069xx0000004CDsAAM"
          }
        },
        "providerAffiliations": [
          {
            "fields": {
              "AccountId": {
                "value": "001xx000003GbPvAAK",
                "referenceField": "Id"
              }
            }
          }
        ],
        "treatedConditions": [
          {
            "fields": {
              "ConditionId": {
                "value": "118xx000000MbKkAAK",
                "referenceField": "Id"
              },
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2029-01-01",
              "IsActive": true
            }
          }
        ],
        "providerServices": [
          {
            "fields": {
              "HealthcareServiceId": {
                "value": "13xxx0000004C92AAE",
                "referenceField": "Id"
              },
              "EffectiveFrom": "2019-01-01",
              "EffectiveTo": "2029-01-01",
              "IsActive": true
            }
          }
        ],
        "practitionerFacilities": [
          {
            "fields": {
              "AccountId": {
                "value": "001xx000003GYikAAG",
                "referenceField": "Id"
              },
              "IsActive": true
            },
            "facilityNetworks": [
              {
                "fields": {
                  "PayerNetworkId": {
                    "value": "PPO",
                    "referenceField": "Code"
                  },
                  "IsActive": true,
                  "LowestValidAge": 0,
                  "PanelStatus": "Panel open",
                  "PanelLimit": 100
                }
              },
              {
                "fields": {
                  "PayerNetworkId": {
                    "value": "HMO",
                    "referenceField": "Code"
                  },
                  "IsActive": true,
                  "GenderRestriction": "Female",
                  "LowestValidAge": 0,
                  "PanelStatus": "Panel open",
                  "PanelLimit": 100
                }
              }
            ],
            "providerFacilityServices": [
              {
                "fields": {
                  "HealthcareServiceId": {
                    "value": "13xxx0000004C92AAE",
                    "referenceField": "Id"
                  },
                  "EffectiveFrom": "2019-01-01",
                  "EffectiveTo": "2029-01-01",
                  "IsActive": true
                }
              }
            ],
            "facilitySpecialties": [
              {
                "fields": {
                  "SpecialtyId": {
                    "value": "15",
                    "referenceField": "SpecialtyCode"
                  },
                  "IsPrimarySpecialty": true,
                  "SpecialtyRole": "Specialist",
                  "IsActive": true
                }
              }
            ]
          }
        ]
      }
    ]
  }
]
```

### Sample Output Response for Creating a Practitioner with All Possible Related Objects


```javascript
{
  "providers": [
    {
      "code": "201",
      "isSuccess": true,
      "message": "1 successfully processed - 0 failed",
      "providers": [
        {
          "accreditations": [
            {
              "fields": {},
              "id": "0Vlxx0000004CSOCA2"
            },
            {
              "fields": {},
              "id": "0Vlxx0000004CSPCA2"
            }
          ],
          "awards": [
            {
              "fields": {},
              "id": "0cFxx00000000XtEAI"
            }
          ],
          "boardCertifications": [
            {
              "fields": {},
              "id": "0YSxx00000000b7GAA"
            }
          ],
          "businessLicenses": [
            {
              "fields": {},
              "id": "0cExx00000000BJEAY"
            }
          ],
          "careProviderAdverseActions": [
            {
              "fields": {},
              "id": "0etxx00000000HlAAI"
            },
            {
              "fields": {},
              "id": "0etxx00000000HmAAI"
            }
          ],
          "code": "201",
          "contact": {
            "fields": {},
            "id": "003xx000004WmIiAAK"
          },
          "contactProfile": {
            "fields": {},
            "id": "11Axx0000004bCTEAY"
          },
          "facilityNetworks": [
            {
              "fields": {},
              "id": "0bYxx00000000srEAA"
            }
          ],
          "healthcareProvider": {
            "fields": {},
            "id": "0cmxx00000003HFAAY"
          },
          "message": "SUCCESS",
          "npis": [
            {
              "fields": {},
              "id": "0bNxx00000000rFEAQ"
            }
          ],
          "personEducations": [
            {
              "fields": {},
              "id": "0Srxx0000004CIiCAM"
            }
          ],
          "personEmployments": [
            {
              "fields": {},
              "id": "0Stxx0000004CPACA2"
            }
          ],
          "practitionerFacilities": [
            {
              "facilityNetworks": [
                {
                  "fields": {},
                  "id": "0bYxx00000000ssEAA"
                },
                {
                  "fields": {},
                  "id": "0bYxx00000000stEAA"
                }
              ],
              "facilitySpecialties": [
                {
                  "fields": {},
                  "id": "0bXxx00000000ZVEAY"
                }
              ],
              "fields": {},
              "id": "0bSxx00000000srEAA",
              "identifiers": [],
              "providerFacilityServices": [
                {
                  "fields": {},
                  "id": "15Mxx0000004CgvEAE"
                }
              ]
            },
            {
              "facilityNetworks": [
                {
                  "fields": {},
                  "id": "0bYxx00000000suEAA"
                },
                {
                  "fields": {},
                  "id": "0bYxx00000000svEAA"
                }
              ],
              "facilitySpecialties": [
                {
                  "fields": {},
                  "id": "0bXxx00000000ZWEAY"
                }
              ],
              "fields": {},
              "id": "0bSxx00000000ssEAA",
              "identifiers": [],
              "providerFacilityServices": []
            }
          ],
          "providerAffiliations": [
            {
              "fields": {},
              "id": "07kxx0000004D0HAAU"
            }
          ],
          "providerServices": [
            {
              "fields": {},
              "id": "15Mxx0000004CguEAE"
            }
          ],
          "specialties": [
            {
              "fields": {},
              "id": "0bOxx00000000WHEAY"
            },
            {
              "fields": {},
              "id": "0bOxx00000000WIEAY"
            }
          ],
          "taxonomies": [
            {
              "fields": {},
              "id": "0bPxx00000000WHEAY"
            },
            {
              "fields": {},
              "id": "0bPxx00000000WIEAY"
            }
          ],
          "treatedConditions": [
            {
              "fields": {},
              "id": "1K4xx0000004D3UCAU"
            }
          ],
          "type": "practitioner"
        }
      ]
    },
    {
      "code": "201",
      "isSuccess": true,
      "message": "1 successfully processed - 0 failed",
      "providers": [
        {
          "accreditations": [],
          "awards": [],
          "boardCertifications": [],
          "businessLicenses": [],
          "careProviderAdverseActions": [],
          "code": "201",
          "contact": {
            "fields": {},
            "id": "003xx000004Wj6KAAS"
          },
          "contactProfile": {
            "fields": {},
            "id": "11Axx0000004aebEAA"
          },
          "facilityNetworks": [],
          "healthcareProvider": {
            "fields": {},
            "id": "0cmxx0000000149AAA",
            "providerServices": [
              {
                "fields": {},
                "id": "15Mxx0000004CLwEAM"
              }
            ],
            "treatedConditions": [
              {
                "fields": {},
                "id": "1K4xx0000004ClkCAE"
              }
            ]
          },
          "message": "SUCCESS",
          "npis": [],
          "personEducations": [],
          "personEmployments": [],
          "practitionerFacilities": [
            {
              "facilityNetworks": [
                {
                  "fields": {},
                  "id": "0bYxx00000000CvEAI"
                },
                {
                  "fields": {},
                  "id": "0bYxx00000000CwEAI"
                }
              ],
              "facilitySpecialties": [
                {
                  "fields": {},
                  "id": "0bXxx00000000BJEAY"
                }
              ],
              "fields": {},
              "id": "0bSxx00000000CvEAI",
              "identifiers": [],
              "providerFacilityServices": [
                {
                  "fields": {},
                  "id": "15Mxx0000004CLxEAM"
                }
              ]
            }
          ],
          "specialties": [],
          "taxonomies": [],
          "type": "practitioner"
        }
      ]
    }
  ]
}
```

### Sample Output Response - Partial Success


```javascript
{
    "code": "207",
    "message": "all good",
    "success": true,
    "providers": [
        {
            "type": "facility",
            "code" : "",
            "message" : "Specialty Code "409" not found"
            "success" : false,
            "healthcareProvider" : {
                "fields":{
                    "ProviderType":"Physician",
                    "EffectiveFrom":"2019-01-01"
                }
            }
        },
        {
            "type": "practitioner",
            "code": "200",
            "message": "all good",
            "success": true,
            "Contact":{
                "id": "<contact id>"
            },
            "healthcareProvider":{
                "id": "provider id"
                "fields":{
                    "ProviderType":"Physician",
                    "EffectiveFrom":"2019-01-01",
                    "Hc4a__language__c" : "Spanish",
                    "Hc4a__emergencyContactId__c" :  {
                        "value" : "SF21083209",
                        "referenceField" : "id"
                    }
                }
            },
            "npis":[{
                "id": "npi id"
            }],
            "specialties":[
                {
                    "id": "specialty id"
                }
            ],
            "taxonomies":[
                {
                    "id": "taxonomy id"
                }
            ],
            "practitionerFacilities":[
                {
                    "id": "pract. fac. id",
                    "facilityNetworks": [
                        {
                            "id": "payer. network id"
                        },
                        {
                            "id": "payer. network id"
                        }
                    ],
                    "facilitySpecialties": [
                        {
                            "id": "fac. spec. id"
                        }
                    ]
                }
            ],
            "boardCertifications" : [
                {
                    "id": "board certification id"
                }
            ],
            "awards" : [
                {
                    "id": "award id"
                }
            ]
        }
    ]
}
```

## Error Handling

This API supports bulk transactions, but Healthcare Provider records are committed one at a time. An input request can succeed in full or in part. Each provider included in the request succeeds or fails on its own.

For each record requested, HealthcareProvider creation is rolled back, along with any Account or Contact records created, at the first error for the request. If one related object fails, the remaining related objects are not attempted.

For example, if an input request contains 50 provider records and 10 of those records fail, the remaining 40 records are created. You only need to resubmit the failed providers, not the whole request.

### Response Codes

|Error Code|Http Status Code|Error Message|
|----------|----------------|-------------|
|Bad Request|400|Your request contains invalid data types. Correct the value in section \<section name>, field \<JSON key>.|
|INSUFFICIENT_ACCESS|403|You don't have permission to perform this action on \<object name> records. Contact your Salesforce admin for help.|
|"ResourceApiException CANNOT_INSERT_UPDATE_ACTIVATE_ENTITY"| |Account: bad field names on insert/update call: Namea|
|"ResourceApiException CANNOT_INSERT_UPDATE_ACTIVATE_ENTITY"| |sObject type 'HealthcareProvider' is not supported. If you are attempting to use a custom object, be sure to append the '\_\_c' after the entity|
|"ResourceApiException CANNOT_INSERT_UPDATE_ACTIVATE_ENTITY"| |Required fields are missing: [Name]|
|Exception| |Invalid format of the given date-time object \<input date/time>|
|Bad Request|400|There is no input in the request body. Resubmit the request with valid input in the request body.|
|Bad Request|400|We couldn't parse the JSON input. Restructure the JSON and try again.|
|Too Many Requests|429|Your request contains \<XXX> records. Reduce the number of records to fewer than \<YYY> and try again.|
|Wrong Record Type| |An Account record is required for a facility. Resubmit the request with an Account record.|
|Too Many Record Types| |Resubmit the request with an Account record or a Contact record but not both.|
|Specify Provider Type| |Provider type is not specified. Resubmit the request indicating provider type as facility or practitioner.|
|Bad Request|400|"Out of Array of allowed Values(picklist) - for static picklist"|
| | |PersonAccount isnt enabled in the org, if input request is for a PA|
| | |Lookup not found, Specialty Code for eg|
|Bad Request|400|Missing required fields on standard objects|

