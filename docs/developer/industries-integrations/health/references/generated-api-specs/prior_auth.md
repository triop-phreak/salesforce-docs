---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6da08de147d78587842d1220aa148521c162815a02a0739466dcb945785d6782
title: Prior Authorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/health/references/generated-api-specs/prior_auth.md
canonical_url: https://developer.salesforce.com/docs/industries/health/references/prior_auth
source_site: developer.salesforce.com
content_type: documentation
content_hash: 328b69327a71514dd1fa865ccc38996994ba1847ed7eb41c63a39fc6b4e08231
products:
  - Health
---
Prior Authorization

# Prior Authorization

Use the Prior Auth Request API to authorize the provisioning of products or services to a patient and manage healthcare processes, such as claim inquiry and claim submission.

**Version:** v1

Protocols: https.

## Operations

### POST Create a claim submission request

`POST /$submit`

Creates a resource to generate a claim submission or claim inquiry request with prior authorization.

#### Parameters

*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.
*   `Access-Token` (header, string, required) Salesforce org access token  
    Example: `Bearer asvg473tebdjebdsakl!jsjndkcmldcmdcmedj3o9.asd`.
*   `Instance-Domain-Name` (header, string, required) Instance domain name of the salesforce org  
    Example: `orgid.salesforce.com`.

#### Request body

Media type: `application/fhir+json`. Schema: `PASClaimRequestBundle (extended)`.

Contains a collection of resources.

*   Rule: total only for search results or history.
*   Rule: entry.search only for a search request.
*   Rule: entry.request mandatory for batch, transaction, or history, else prohibited.
*   Rule: entry.response mandatory for batch-response, transaction-response, or history, else prohibited.
*   Rule: FullUrl must be unique in a bundle, or else entries with the same fullUrl must have different meta.versionId (except in history bundles).
*   Rule: A document must have an identifier with a system and a value.
*   Rule: A document must have a date.
*   Rule: A document must have a Composition resource as the first resource.
*   Rule: A message must have a MessageHeader resource as the first resource. Elements defined in Ancestors: id, meta, implicitRules, and language.

Includes all fields of `PASClaimRequestBundle`.

*   `signature` (_Signature_) Represents an electronic representation of a signature and its supporting context in a FHIR accessible form. The signature can be a cryptographic type (XML DigSig or a JWT), which is able to provide a non-repudiation proof, or a graphical image that represents a signature or a signature process.

_Example_

```
{
  "resourceType": "Bundle",
  "type": "collection",
  "timestamp": "2005-05-02T11:01:00+05:00",
  "entry": [
    {
      "resource": {
        "resourceType": "Claim",
        "id": "00001001",
        "identifier": [
          {
            "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
            "value": "111099",
            "assigner": {
              "reference": "Organization/3"
            }
          }
        ],
        "status": "active",
        "type": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/claim-type",
              "code": "professional"
            }
          ]
        },
        "use": "preauthorization",
        "patient": {
          "reference": "Patient/1"
        },
        "created": "2019-07-20",
        "insurer": {
          "reference": "Organization/1"
        },
        "provider": {
          "reference": "Organization/2"
        },
        "item": [
          {
            "extension": [
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-serviceItemRequestType",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/1525",
                      "code": "IN",
                      "display": "Initial Medical Services Reservation"
                    }
                  ]
                }
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-certificationType",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/1322",
                      "code": "I",
                      "display": "Initial"
                    }
                  ]
                }
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-authorizationNumber",
                "valueString": "1122344"
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-administrationReferenceNumber",
                "valueString": "33441122"
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-requestedService",
                "valueReference": {
                  "reference": "ServiceRequest/1"
                }
              }
            ],
            "sequence": 1,
            "productOrService": {
              "coding": [
                {
                  "system": "CPT",
                  "code": "39334",
                  "display": "Established Office Visit"
                }
              ]
            },
            "servicedPeriod": {
              "start": "2005-05-10",
              "end": "2005-06-10"
            },
            "locationCodeableConcept": {
              "coding": [
                {
                  "system": "CPT1",
                  "code": "39334"
                }
              ]
            }
          }
        ],
        "priority": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/processpriority",
              "code": "normal",
              "display": "Normal"
            }
          ]
        },
        "facility": {
          "reference": "Location/1"
        },
        "careTeam": [
          {
            "extension": [
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-careTeamClaimScope",
                "valueBoolean": true
              }
            ],
            "sequence": 1,
            "provider": {
              "reference": "Practitioner/1"
            }
          }
        ],
        "diagnosis": [
          {
            "extension": [
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-diagnosisRecordedDate",
                "valueDate": "2021-05-10"
              }
            ],
            "sequence": 1,
            "diagnosisCodeableConcept": {
              "coding": [
                {
                  "system": "CPT",
                  "code": "39334"
                }
              ]
            }
          }
        ],
        "insurance": [
          {
            "sequence": 1,
            "focal": true,
            "coverage": {
              "reference": "Coverage/1"
            }
          }
        ],
        "supportingInfo": [
          {
            "sequence": 1,
            "category": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/claiminformationcategory",
                  "code": "info",
                  "display": "Information"
                }
              ]
            },
            "code": {
              "coding": [
                {
                  "system": "http://hl7.org/fhir/resource-types",
                  "code": "QuestionnaireResponse",
                  "display": "Questionnaire Response"
                }
              ]
            },
            "valueReference": {
              "reference": "QuestionnaireResponse/3141"
            }
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "QuestionnaireResponse",
        "id": "home-o2-questionnaireresponse",
        "questionnaire": "Questionnaire/0jNSG000000ByKD2A0",
        "status": "completed",
        "subject": {
          "reference": "Patient/examplepatient",
          "display": "Vlad"
        },
        "authored": "2023-08-21",
        "item": [
          {
            "linkId": "1",
            "text": "Patient Information",
            "item": [
              {
                "linkId": "1.1",
                "text": "Last Name but Different This Time",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "override"
                          },
                          {
                            "extension": [
                              {
                                "url": "role",
                                "valueCodeableConcept": {
                                  "coding": [
                                    {
                                      "system": "http://terminology.hl7.org/CodeSystem/practitioner-role",
                                      "code": "doctor",
                                      "display": "Doctor"
                                    }
                                  ]
                                }
                              },
                              {
                                "url": "practitioner",
                                "valueReference": {
                                  "reference": "Practitioner/PractitionerExample",
                                  "display": "Dr. Jane Doe"
                                }
                              }
                            ],
                            "url": "author"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "Quinton"
                  }
                ]
              },
              {
                "linkId": "1.2",
                "text": "First Name",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "Vlad"
                  }
                ]
              },
              {
                "linkId": "1.3",
                "text": "Middle Initial",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "A, N"
                  }
                ]
              },
              {
                "linkId": "1.4",
                "text": "Date Of Birth",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueDate": "1956-12-01"
                  }
                ]
              },
              {
                "linkId": "1.5",
                "text": "Gender",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueCoding": {
                      "system": "http://hl7.org/fhir/administrative-gender",
                      "code": "male",
                      "display": "Male"
                    }
                  }
                ]
              },
              {
                "linkId": "1.6",
                "text": "Medicare ID",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "10A3D58WH22"
                  }
                ]
              }
            ]
          },
          {
            "linkId": "2",
            "text": "Provider who is performing face-to-face evaluation",
            "item": [
              {
                "linkId": "2.1",
                "text": "Last Name",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "Doe"
                  }
                ]
              },
              {
                "linkId": "2.2",
                "text": "First Name",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "Jane"
                  }
                ]
              },
              {
                "linkId": "2.3",
                "text": "Middle Initial",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "B"
                  }
                ]
              },
              {
                "linkId": "2.4",
                "text": "NPI",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "1122334455"
                  }
                ]
              },
              {
                "linkId": "2.5",
                "text": "Date of Face-To-Face Evaluation",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "override"
                          },
                          {
                            "extension": [
                              {
                                "url": "role",
                                "valueCodeableConcept": {
                                  "coding": [
                                    {
                                      "system": "http://terminology.hl7.org/CodeSystem/practitioner-role",
                                      "code": "doctor",
                                      "display": "Doctor"
                                    }
                                  ]
                                }
                              },
                              {
                                "url": "practitioner",
                                "valueReference": {
                                  "reference": "Practitioner/PractitionerExample",
                                  "display": "Dr. Jane Doe"
                                }
                              }
                            ],
                            "url": "author"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueDate": "2019-07-18"
                  }
                ]
              },
              {
                "linkId": "2.6",
                "text": "Record",
                "answer": [
                  {
                    "extension": [
                      {
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/containedReference",
                        "valueBoolean": false
                      }
                    ],
                    "valueReference": {
                      "reference": "Patient/examplepatient",
                      "display": "Mr. Saul Moki"
                    }
                  }
                ]
              }
            ]
          },
          {
            "linkId": "3",
            "text": "Coverage Requirements",
            "item": [
              {
                "linkId": "3.1",
                "text": "Relevant Patient Diagnoses (conditions that might be expected to improve with oxygen therapy)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueCoding": {
                      "system": "http://snomed.info/sct",
                      "code": "313296004",
                      "display": "Mild chronic obstructive pulmonary disease"
                    }
                  }
                ]
              },
              {
                "linkId": "3.2",
                "text": "Arterial oxygen saturation (Patient on room air while at rest and awake when tested)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueQuantity": {
                      "value": 95,
                      "system": "http://unitsofmeasure.org",
                      "code": "mm[Hg]"
                    }
                  }
                ]
              },
              {
                "linkId": "3.3",
                "text": "Arterial Partial Pressure of Oxygen (PO2) (Patient on room air while at rest and awake when tested)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueQuantity": {
                      "value": 83,
                      "system": "http://unitsofmeasure.org",
                      "code": "mm[Hg]"
                    }
                  }
                ]
              },
              {
                "linkId": "3.4",
                "text": "Arterial oxygen saturation (Patient tested during exercise)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueQuantity": {
                      "value": 95,
                      "system": "http://unitsofmeasure.org",
                      "code": "mm[Hg]"
                    }
                  }
                ]
              },
              {
                "linkId": "3.5",
                "text": "Arterial Partial Pressure of Oxygen (PO2) (Patient tested during exercise)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueQuantity": {
                      "value": 78,
                      "system": "http://unitsofmeasure.org",
                      "code": "mm[Hg]"
                    }
                  }
                ]
              },
              {
                "linkId": "3.6",
                "text": "Is there a documented improvement of hypoxemia during exercise with oxygen?",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueBoolean": true
                  }
                ]
              }
            ]
          },
          {
            "linkId": "4",
            "text": "Prescribed Use",
            "item": [
              {
                "linkId": "4.1",
                "text": "Start date",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueDate": "2019-07-18"
                  }
                ]
              },
              {
                "linkId": "4.2",
                "text": "Length of need: (months) (99 = lifetime)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueQuantity": {
                      "value": 99
                    }
                  }
                ]
              },
              {
                "linkId": "4.3",
                "text": "Peak Flow Rate",
                "item": [
                  {
                    "linkId": "4.3.1",
                    "text": "LPM",
                    "answer": [
                      {
                        "extension": [
                          {
                            "extension": [
                              {
                                "url": "source",
                                "valueCode": "auto"
                              }
                            ],
                            "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                          }
                        ],
                        "valueQuantity": {
                          "value": 2
                        }
                      }
                    ]
                  },
                  {
                    "linkId": "4.3.2",
                    "text": "oxygen %",
                    "answer": [
                      {
                        "extension": [
                          {
                            "extension": [
                              {
                                "url": "source",
                                "valueCode": "auto"
                              }
                            ],
                            "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                          }
                        ],
                        "valueQuantity": {
                          "value": 98
                        }
                      }
                    ]
                  }
                ]
              },
              {
                "linkId": "4.4",
                "text": "Average Flow Rate",
                "item": [
                  {
                    "linkId": "4.4.1",
                    "text": "LPM",
                    "answer": [
                      {
                        "extension": [
                          {
                            "extension": [
                              {
                                "url": "source",
                                "valueCode": "auto"
                              }
                            ],
                            "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                          }
                        ],
                        "valueQuantity": {
                          "value": 2
                        }
                      }
                    ]
                  },
                  {
                    "linkId": "4.4.2",
                    "text": "oxygen %",
                    "answer": [
                      {
                        "extension": [
                          {
                            "extension": [
                              {
                                "url": "source",
                                "valueCode": "auto"
                              }
                            ],
                            "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                          }
                        ],
                        "valueQuantity": {
                          "value": 97
                        }
                      }
                    ]
                  }
                ]
              },
              {
                "linkId": "4.5",
                "text": "Frequency of use (choose all that apply)",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "At rest and awake"
                  }
                ]
              }
            ]
          },
          {
            "linkId": "5",
            "text": "Oxygen Supply Order Details",
            "item": [
              {
                "linkId": "5.1",
                "text": "Current Order Description",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueString": "HCPCS E0424 - Stationary Compressed Gaseous Oxygen System, Rental"
                  }
                ]
              },
              {
                "linkId": "5.1b",
                "text": "Current Order Is For A Portable Device"
              },
              {
                "linkId": "5.2",
                "text": "Type",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueCoding": {
                      "system": "http://example.org",
                      "code": "122",
                      "display": "Compressed Gas"
                    }
                  }
                ]
              },
              {
                "linkId": "5.3",
                "text": "Means of oxygen delivery and accessories",
                "answer": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "source",
                            "valueCode": "auto"
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                      }
                    ],
                    "valueCoding": {
                      "system": "http://example.org",
                      "code": "134",
                      "display": "Mask"
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Organization",
        "id": "1",
        "active": true,
        "identifier": [
          {
            "use": "official",
            "system": "http://hl7.org/fhir/sid/us-npi",
            "value": "1100399991"
          },
          {
            "use": "usual",
            "system": "urn:oid:2.16.840.1.113883.2.4.6.1",
            "value": "17-0112278"
          }
        ],
        "type": [
          {
            "coding": [
              {
                "system": "urn:oid:2.16.840.1.113883.2.4.15.1060",
                "code": "V6",
                "display": "University Medical Hospital"
              },
              {
                "system": "http://terminology.hl7.org/CodeSystem/organization-type",
                "code": "prov",
                "display": "Healthcare Provider"
              }
            ]
          }
        ],
        "name": "Burgers University Medical Center",
        "telecom": [
          {
            "system": "phone",
            "value": "022-655 2300",
            "use": "work"
          }
        ],
        "address": [
          {
            "use": "work",
            "line": [
              "Galapagosweg 91"
            ],
            "city": "Den Burg",
            "postalCode": "9105 PZ",
            "country": "NLD"
          },
          {
            "use": "work",
            "line": [
              "PO Box 2311"
            ],
            "city": "Den Burg",
            "postalCode": "9100 AA",
            "country": "NLD"
          }
        ],
        "contact": [
          {
            "purpose": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/contactentity-type",
                  "code": "PRESS"
                }
              ]
            },
            "telecom": [
              {
                "system": "phone",
                "value": "022-655 2334"
              }
            ]
          },
          {
            "purpose": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/contactentity-type",
                  "code": "PATINF"
                }
              ]
            },
            "telecom": [
              {
                "system": "phone",
                "value": "022-655 2335"
              }
            ]
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Organization",
        "id": "2",
        "active": true,
        "identifier": [
          {
            "use": "official",
            "system": "http://hl7.org/fhir/sid/us-npi",
            "value": "1100399991"
          },
          {
            "use": "usual",
            "system": "urn:oid:2.16.840.1.113883.2.4.6.1",
            "value": "17-0112278"
          }
        ],
        "type": [
          {
            "coding": [
              {
                "system": "urn:oid:2.16.840.1.113883.2.4.15.1060",
                "code": "V6",
                "display": "University Medical Hospital"
              },
              {
                "system": "http://terminology.hl7.org/CodeSystem/organization-type",
                "code": "prov",
                "display": "Healthcare Provider"
              }
            ]
          }
        ],
        "name": "Burgers University Medical Center",
        "telecom": [
          {
            "system": "phone",
            "value": "022-655 2300",
            "use": "work"
          }
        ],
        "address": [
          {
            "use": "work",
            "line": [
              "Galapagosweg 91"
            ],
            "city": "Den Burg",
            "postalCode": "9105 PZ",
            "country": "NLD"
          },
          {
            "use": "work",
            "line": [
              "PO Box 2311"
            ],
            "city": "Den Burg",
            "postalCode": "9100 AA",
            "country": "NLD"
          }
        ],
        "contact": [
          {
            "purpose": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/contactentity-type",
                  "code": "PRESS"
                }
              ]
            },
            "telecom": [
              {
                "system": "phone",
                "value": "022-655 2334"
              }
            ]
          },
          {
            "purpose": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/contactentity-type",
                  "code": "PATINF"
                }
              ]
            },
            "telecom": [
              {
                "system": "phone",
                "value": "022-655 2335"
              }
            ]
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Practitioner",
        "id": "1",
        "identifier": [
          {
            "use": "official",
            "system": "http://hl7.org/fhir/sid/us-npi",
            "value": "1100399991"
          }
        ],
        "active": true,
        "name": [
          {
            "family": "Careful",
            "given": [
              "Adam"
            ],
            "prefix": [
              "Dr"
            ]
          }
        ],
        "address": [
          {
            "use": "home",
            "line": [
              "534 Erewhon St"
            ],
            "city": "PleasantVille",
            "state": "Vic",
            "postalCode": "3999"
          }
        ],
        "qualification": [
          {
            "identifier": [
              {
                "system": "http://example.org/UniversityIdentifier",
                "value": "12345"
              }
            ],
            "code": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/v2-0360",
                  "code": "BS",
                  "display": "Bachelor of Science"
                }
              ],
              "text": "Bachelor of Science"
            },
            "period": {
              "start": "1995"
            },
            "issuer": {
              "display": "Example University"
            }
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Coverage",
        "id": "1",
        "identifier": [
          {
            "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
            "value": "1640000003",
            "assigner": {
              "reference": "Organization/3"
            }
          }
        ],
        "status": "active",
        "beneficiary": {
          "reference": "Patient/1"
        },
        "payor": [
          {
            "reference": "Organization/1"
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Patient",
        "id": "1",
        "identifier": [
          {
            "use": "usual",
            "type": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                  "code": "MR"
                }
              ]
            },
            "system": "urn:oid:1.2.36.146.595.217.0.1",
            "value": "001RO0000045Ni3YAE",
            "period": {
              "start": "2001-05-06"
            },
            "assigner": {
              "display": "Acme Healthcare"
            }
          }
        ],
        "active": true,
        "name": [
          {
            "use": "official",
            "family": "Mychart",
            "given": [
              "Theodore"
            ]
          }
        ],
        "telecom": [
          {
            "use": "home"
          },
          {
            "system": "phone",
            "value": "(03) 5555 6473",
            "use": "work",
            "rank": 1
          },
          {
            "system": "phone",
            "value": "(03) 3410 5613",
            "use": "mobile",
            "rank": 2
          },
          {
            "system": "phone",
            "value": "(03) 5555 8834",
            "use": "old",
            "period": {
              "end": "2014"
            }
          }
        ],
        "gender": "male",
        "birthDate": "1948-07-07",
        "_birthDate": {
          "extension": [
            {
              "url": "http://hl7.org/fhir/StructureDefinition/patient-birthTime",
              "valueDateTime": "1974-12-25T14:35:45-05:00"
            }
          ]
        },
        "deceasedBoolean": false,
        "address": [
          {
            "use": "home",
            "type": "both",
            "text": "534 Erewhon St PeasantVille, Rainbow, Vic  3999",
            "line": [
              "534 Erewhon St"
            ],
            "city": "PleasantVille",
            "district": "Rainbow",
            "state": "Vic",
            "postalCode": "3999",
            "period": {
              "start": "1974-12-25"
            }
          }
        ],
        "contact": [
          {
            "relationship": [
              {
                "coding": [
                  {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0131",
                    "code": "N"
                  }
                ]
              }
            ],
            "name": {
              "family": "du Marché",
              "_family": {
                "extension": [
                  {
                    "url": "http://hl7.org/fhir/StructureDefinition/humanname-own-prefix",
                    "valueString": "VV"
                  }
                ]
              },
              "given": [
                "Bénédicte"
              ]
            },
            "telecom": [
              {
                "system": "phone",
                "value": "+33 (237) 998327"
              }
            ],
            "address": {
              "use": "home",
              "type": "both",
              "line": [
                "534 Erewhon St"
              ],
              "city": "PleasantVille",
              "district": "Rainbow",
              "state": "Vic",
              "postalCode": "3999",
              "period": {
                "start": "1974-12-25"
              }
            },
            "gender": "female",
            "period": {
              "start": "2012"
            }
          }
        ],
        "managingOrganization": {
          "reference": "Organization/1"
        },
        "generalPractitioner": [
          {
            "reference": "Practitioner/1"
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "Location",
        "id": "1",
        "identifier": [
          {
            "use": "official",
            "system": "http://hl7.org/fhir/sid/us-npi",
            "value": "1100399991"
          }
        ],
        "status": "active",
        "name": "South Wing, second floor",
        "type": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v3-RoleCode",
              "code": "RNEU",
              "display": "Neuroradiology unit"
            }
          ]
        },
        "alias": [
          "BU MC, SW, F2",
          "Burgers University Medical Center, South Wing, second floor"
        ],
        "description": "Second floor of the Old South Wing, formerly in use by Psychiatry",
        "mode": "instance",
        "telecom": [
          {
            "system": "phone",
            "value": "2328",
            "use": "work"
          },
          {
            "system": "fax",
            "value": "2329",
            "use": "work"
          },
          {
            "system": "email",
            "value": "second wing admissions"
          },
          {
            "system": "url",
            "value": "http://sampleorg.com/southwing",
            "use": "work"
          }
        ],
        "address": {
          "use": "work",
          "line": [
            "Galapagosweg 91, Building A"
          ],
          "city": "Den Burg",
          "postalCode": "9105 PZ",
          "country": "NLD"
        },
        "physicalType": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/location-physical-type",
              "code": "wi",
              "display": "Wing"
            }
          ]
        },
        "position": {
          "longitude": -83.6945691,
          "latitude": 42.25475478,
          "altitude": 0
        },
        "managingOrganization": {
          "reference": "Organization/1"
        },
        "endpoint": [
          {
            "reference": "Endpoint/1"
          }
        ]
      }
    },
    {
      "resource": {
        "resourceType": "ServiceRequest",
        "id": "1",
        "status": "active",
        "intent": "order",
        "authoredOn": "2015-02-07T13:28:17-05:00",
        "code": {
          "coding": [
            {
              "system": "http://codesystem.x12.org/005010/1365",
              "code": "3",
              "display": "Consultation"
            }
          ]
        },
        "quantityQuantity": {
          "value": 1,
          "system": "http://unitsofmeasure.org",
          "code": "{visit}"
        },
        "subject": {
          "reference": "Patient/SubscriberExample"
        }
      }
    }
  ]
}
```

#### Responses

*   **201** No match was found. Resource created.
    
    Headers:
    
    *   `Location` (string, required)  
        Example: `http://xxx/\\$PriorAuthClaim`.
    
    Media type: `application/fhir+json`. Schema: `PASClaimResponseBundle (extended)`.
    
    Contains a collection of resources.
    
    *   Rule: total only for search results or history.
    *   Rule: entry.search only for a search request.
    *   Rule: entry.request mandatory for batch, transaction, or history, else prohibited.
    *   Rule: entry.response mandatory for batch-response, transaction-response, or history, else prohibited.
    *   Rule: FullUrl must be unique in a bundle, or else entries with the same fullUrl must have different meta.versionId (except in history bundles).
    *   Rule: A document must have an identifier with a system and a value.
    *   Rule: A document must have a date.
    *   Rule: A document must have a Composition resource as the first resource.
    *   Rule: A message must have a MessageHeader resource as the first resource. Elements defined in Ancestors: id, meta, implicitRules, and language.
    
    Includes all fields of `PASClaimResponseBundle`.
    
    *   `signature` (_Signature_) Represents an electronic representation of a signature and its supporting context in a FHIR accessible form. The signature can be a cryptographic type (XML DigSig or a JWT), which is able to provide a non-repudiation proof, or a graphical image that represents a signature or a signature process.
    
    _Example_
    
    ```
    {
        "resourceType": "Bundle",
        "type": "collection",
        "id": "PASClaimResponseExample",
        "meta": {
          "profile": [
            "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-claiminquiryresponse"
          ]
        },
        "timestamp": "2005-05-02T11:02:00+05:00",
        "entry": [
          {
            "resource": {
              "resourceType": "ClaimResponse",
              "id": "1",
              "identifier": [
                {
                  "system": "http://example.org/REVIEW_IDENTIFICATION_NUMBER",
                  "value": "AUTH0001"
                }
              ],
              "status": "active",
              "type": {
                "coding": [
                  {
                    "system": "http://terminology.hl7.org/CodeSystem/claim-type",
                    "code": "professional"
                  }
                ]
              },
              "use": "preauthorization",
              "patient": {
                "reference": "Patient/1"
              },
              "created": "2019-07-20",
              "insurer": {
                "reference": "Organization/1"
              },
              "outcome": "complete",
              "request": {
                "reference": "PASClaim/1"
              },
              "insurance": [
                {
                  "sequence": 1,
                  "focal": true,
                  "coverage": {
                    "reference": "Coverage/1"
                  }
                }
              ],
              "item": [
                {
                  "id": "123",
                  "extension": [
                    {
                      "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-itemAuthorizedDate",
                      "valuePeriod": {
                        "start": "2005-05-02",
                        "end": "2005-06-02"
                      }
                    },
                    {
                      "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewAction",
                      "valueCode": "A1"
                    },
                    {
                      "reviewActionReason": [
                        {
                          "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewActionReason",
                          "valueCode": "A2"
                        }
                      ]
                    },
                    {
                      "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-itemPreAuthIssueDate",
                      "valueDate": "2005-05-02"
                    }
                  ],
                  "itemSequence": 1,
                  "adjudication": [
                    {
                      "id": "12",
                      "reason": {
                        "coding": [
                          {
                            "system": "http://terminology.hl7.org/CodeSystem/adjudication-reason",
                            "code": "ar001",
                            "display": "Not covered"
                          }
                        ]
                      },
                      "category": {
                        "coding": [
                          {
                            "system": "http://terminology.hl7.org/CodeSystem/adjudication",
                            "code": "submitted"
                          }
                        ]
                      }
                    }
                  ]
                }
              ],
              "addItem": [
                {
                  "id": "123",
                  "productOrService": {
                    "coding": [
                      {
                        "system": "http://www.ama-assn.org/go/cpt",
                        "code": "99212",
                        "display": "Established Office Visit"
                      }
                    ]
                  },
                  "adjudication": [
                    {
                      "extension": [
                        {
                          "extension": [
                            {
                              "url": "number",
                              "valueString": "AUTH0001"
                            },
                            {
                              "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewActionCode",
                              "valueCodeableConcept": {
                                "coding": [
                                  {
                                    "system": "http://codesystem.x12.org/005010/306",
                                    "code": "A1",
                                    "display": "Certified in total"
                                  }
                                ]
                              }
                            }
                          ],
                          "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewAction"
                        }
                      ],
                      "category": {
                        "coding": [
                          {
                            "system": "http://terminology.hl7.org/CodeSystem/adjudication",
                            "code": "submitted"
                          }
                        ]
                      }
                    }
                  ],
                  "valueCodeableConcept": {
                    "coding": [
                      {
                        "system": "http://terminology.hl7.org/CodeSystem/ex-USCLS",
                        "code": "2141",
                        "display": "Radiograph, bitewing"
                      }
                    ],
                    "text": "Product Or Service"
                  }
                }
              ],
              "processNote": [
                {
                  "text": "sample Note explanatory text for the claim submitted"
                }
              ]
            }
          },
          {
            "resource": {
              "resourceType": "QuestionnaireResponse",
              "id": "home-o2-questionnaireresponse",
              "questionnaire": "Questionnaire/0jNSG000000ByKD2A0",
              "status": "completed",
              "subject": {
                "reference": "Patient/examplepatient",
                "display": "Vlad"
              },
              "authored": "2023-08-21",
              "item": [
                {
                  "linkId": "1",
                  "text": "Patient Information",
                  "item": [
                    {
                      "linkId": "1.1",
                      "text": "Last Name but Different This Time",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "override"
                                },
                                {
                                  "extension": [
                                    {
                                      "url": "role",
                                      "valueCodeableConcept": {
                                        "coding": [
                                          {
                                            "system": "http://terminology.hl7.org/CodeSystem/practitioner-role",
                                            "code": "doctor",
                                            "display": "Doctor"
                                          }
                                        ]
                                      }
                                    },
                                    {
                                      "url": "practitioner",
                                      "valueReference": {
                                        "reference": "Practitioner/PractitionerExample",
                                        "display": "Dr. Jane Doe"
                                      }
                                    }
                                  ],
                                  "url": "author"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "Quinton"
                        }
                      ]
                    },
                    {
                      "linkId": "1.2",
                      "text": "First Name",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "Vlad"
                        }
                      ]
                    },
                    {
                      "linkId": "1.3",
                      "text": "Middle Initial",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "A, N"
                        }
                      ]
                    },
                    {
                      "linkId": "1.4",
                      "text": "Date Of Birth",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueDate": "1956-12-01"
                        }
                      ]
                    },
                    {
                      "linkId": "1.5",
                      "text": "Gender",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueCoding": {
                            "system": "http://hl7.org/fhir/administrative-gender",
                            "code": "male",
                            "display": "Male"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "1.6",
                      "text": "Medicare ID",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "10A3D58WH22"
                        }
                      ]
                    }
                  ]
                },
                {
                  "linkId": "2",
                  "text": "Provider who is performing face-to-face evaluation",
                  "item": [
                    {
                      "linkId": "2.1",
                      "text": "Last Name",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "Doe"
                        }
                      ]
                    },
                    {
                      "linkId": "2.2",
                      "text": "First Name",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "Jane"
                        }
                      ]
                    },
                    {
                      "linkId": "2.3",
                      "text": "Middle Initial",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "B"
                        }
                      ]
                    },
                    {
                      "linkId": "2.4",
                      "text": "NPI",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "1122334455"
                        }
                      ]
                    },
                    {
                      "linkId": "2.5",
                      "text": "Date of Face-To-Face Evaluation",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "override"
                                },
                                {
                                  "extension": [
                                    {
                                      "url": "role",
                                      "valueCodeableConcept": {
                                        "coding": [
                                          {
                                            "system": "http://terminology.hl7.org/CodeSystem/practitioner-role",
                                            "code": "doctor",
                                            "display": "Doctor"
                                          }
                                        ]
                                      }
                                    },
                                    {
                                      "url": "practitioner",
                                      "valueReference": {
                                        "reference": "Practitioner/PractitionerExample",
                                        "display": "Dr. Jane Doe"
                                      }
                                    }
                                  ],
                                  "url": "author"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueDate": "2019-07-18"
                        }
                      ]
                    },
                    {
                      "linkId": "2.6",
                      "text": "Record",
                      "answer": [
                        {
                          "extension": [
                            {
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/containedReference",
                              "valueBoolean": false
                            }
                          ],
                          "valueReference": {
                            "reference": "Patient/examplepatient",
                            "display": "Mr. Saul Moki"
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  "linkId": "3",
                  "text": "Coverage Requirements",
                  "item": [
                    {
                      "linkId": "3.1",
                      "text": "Relevant Patient Diagnoses (conditions that might be expected to improve with oxygen therapy)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueCoding": {
                            "system": "http://snomed.info/sct",
                            "code": "313296004",
                            "display": "Mild chronic obstructive pulmonary disease"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "3.2",
                      "text": "Arterial oxygen saturation (Patient on room air while at rest and awake when tested)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueQuantity": {
                            "value": 95,
                            "system": "http://unitsofmeasure.org",
                            "code": "mm[Hg]"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "3.3",
                      "text": "Arterial Partial Pressure of Oxygen (PO2) (Patient on room air while at rest and awake when tested)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueQuantity": {
                            "value": 83,
                            "system": "http://unitsofmeasure.org",
                            "code": "mm[Hg]"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "3.4",
                      "text": "Arterial oxygen saturation (Patient tested during exercise)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueQuantity": {
                            "value": 95,
                            "system": "http://unitsofmeasure.org",
                            "code": "mm[Hg]"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "3.5",
                      "text": "Arterial Partial Pressure of Oxygen (PO2) (Patient tested during exercise)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueQuantity": {
                            "value": 78,
                            "system": "http://unitsofmeasure.org",
                            "code": "mm[Hg]"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "3.6",
                      "text": "Is there a documented improvement of hypoxemia during exercise with oxygen?",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueBoolean": true
                        }
                      ]
                    }
                  ]
                },
                {
                  "linkId": "4",
                  "text": "Prescribed Use",
                  "item": [
                    {
                      "linkId": "4.1",
                      "text": "Start date",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueDate": "2019-07-18"
                        }
                      ]
                    },
                    {
                      "linkId": "4.2",
                      "text": "Length of need: (months) (99 = lifetime)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueQuantity": {
                            "value": 99
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "4.3",
                      "text": "Peak Flow Rate",
                      "item": [
                        {
                          "linkId": "4.3.1",
                          "text": "LPM",
                          "answer": [
                            {
                              "extension": [
                                {
                                  "extension": [
                                    {
                                      "url": "source",
                                      "valueCode": "auto"
                                    }
                                  ],
                                  "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                                }
                              ],
                              "valueQuantity": {
                                "value": 2
                              }
                            }
                          ]
                        },
                        {
                          "linkId": "4.3.2",
                          "text": "oxygen %",
                          "answer": [
                            {
                              "extension": [
                                {
                                  "extension": [
                                    {
                                      "url": "source",
                                      "valueCode": "auto"
                                    }
                                  ],
                                  "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                                }
                              ],
                              "valueQuantity": {
                                "value": 98
                              }
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "linkId": "4.4",
                      "text": "Average Flow Rate",
                      "item": [
                        {
                          "linkId": "4.4.1",
                          "text": "LPM",
                          "answer": [
                            {
                              "extension": [
                                {
                                  "extension": [
                                    {
                                      "url": "source",
                                      "valueCode": "auto"
                                    }
                                  ],
                                  "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                                }
                              ],
                              "valueQuantity": {
                                "value": 2
                              }
                            }
                          ]
                        },
                        {
                          "linkId": "4.4.2",
                          "text": "oxygen %",
                          "answer": [
                            {
                              "extension": [
                                {
                                  "extension": [
                                    {
                                      "url": "source",
                                      "valueCode": "auto"
                                    }
                                  ],
                                  "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                                }
                              ],
                              "valueQuantity": {
                                "value": 97
                              }
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "linkId": "4.5",
                      "text": "Frequency of use (choose all that apply)",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "At rest and awake"
                        }
                      ]
                    }
                  ]
                },
                {
                  "linkId": "5",
                  "text": "Oxygen Supply Order Details",
                  "item": [
                    {
                      "linkId": "5.1",
                      "text": "Current Order Description",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueString": "HCPCS E0424 - Stationary Compressed Gaseous Oxygen System, Rental"
                        }
                      ]
                    },
                    {
                      "linkId": "5.1b",
                      "text": "Current Order Is For A Portable Device"
                    },
                    {
                      "linkId": "5.2",
                      "text": "Type",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueCoding": {
                            "system": "http://example.org",
                            "code": "122",
                            "display": "Compressed Gas"
                          }
                        }
                      ]
                    },
                    {
                      "linkId": "5.3",
                      "text": "Means of oxygen delivery and accessories",
                      "answer": [
                        {
                          "extension": [
                            {
                              "extension": [
                                {
                                  "url": "source",
                                  "valueCode": "auto"
                                }
                              ],
                              "url": "http://hl7.org/fhir/us/davinci-dtr/StructureDefinition/information-origin"
                            }
                          ],
                          "valueCoding": {
                            "system": "http://example.org",
                            "code": "134",
                            "display": "Mask"
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          },
          {
            "resource": {
              "resourceType": "Organization",
              "id": "1",
              "identifier": [
                {
                  "use": "official",
                  "system": "urn:oid:2.16.528.1",
                  "value": "91654"
                },
                {
                  "use": "usual",
                  "system": "urn:oid:2.16.840.1.113883.2.4.6.1",
                  "value": "17-0112278"
                }
              ],
              "type": [
                {
                  "coding": [
                    {
                      "system": "urn:oid:2.16.840.1.113883.2.4.15.1060",
                      "code": "V6",
                      "display": "University Medical Hospital"
                    },
                    {
                      "system": "http://terminology.hl7.org/CodeSystem/organization-type",
                      "code": "prov",
                      "display": "Healthcare Provider"
                    }
                  ]
                }
              ],
              "name": "Burgers University Medical Center",
              "active": true,
              "telecom": [
                {
                  "system": "phone",
                  "value": "022-655 2300",
                  "use": "work"
                }
              ],
              "address": [
                {
                  "use": "work",
                  "line": [
                    "Galapagosweg 91"
                  ],
                  "city": "Den Burg",
                  "postalCode": "9105 PZ",
                  "country": "NLD"
                },
                {
                  "use": "work",
                  "line": [
                    "PO Box 2311"
                  ],
                  "city": "Den Burg",
                  "postalCode": "9100 AA",
                  "country": "NLD"
                }
              ],
              "contact": [
                {
                  "purpose": {
                    "coding": [
                      {
                        "system": "http://terminology.hl7.org/CodeSystem/contactentity-type",
                        "code": "PRESS"
                      }
                    ]
                  },
                  "telecom": [
                    {
                      "system": "phone",
                      "value": "022-655 2334"
                    }
                  ]
                },
                {
                  "purpose": {
                    "coding": [
                      {
                        "system": "http://terminology.hl7.org/CodeSystem/contactentity-type",
                        "code": "PATINF"
                      }
                    ]
                  },
                  "telecom": [
                    {
                      "system": "phone",
                      "value": "022-655 2335"
                    }
                  ]
                }
              ]
            }
          },
          {
            "resource": {
              "resourceType": "Practitioner",
              "id": "1",
              "identifier": [
                {
                  "system": "http://www.acme.org/practitioners",
                  "value": "23"
                }
              ],
              "active": true,
              "name": [
                {
                  "family": "Careful",
                  "given": [
                    "Adam"
                  ],
                  "prefix": [
                    "Dr"
                  ]
                }
              ],
              "address": [
                {
                  "use": "home",
                  "line": [
                    "534 Erewhon St"
                  ],
                  "city": "PleasantVille",
                  "state": "Vic",
                  "postalCode": "3999"
                }
              ],
              "qualification": [
                {
                  "identifier": [
                    {
                      "system": "http://example.org/UniversityIdentifier",
                      "value": "12345"
                    }
                  ],
                  "code": {
                    "coding": [
                      {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0360",
                        "code": "BS",
                        "display": "Bachelor of Science"
                      }
                    ],
                    "text": "Bachelor of Science"
                  },
                  "period": {
                    "start": "1995"
                  },
                  "issuer": {
                    "display": "Example University"
                  }
                }
              ]
            }
          },
          {
            "resource": {
              "resourceType": "Coverage",
              "id": "1",
              "status": "active",
              "beneficiary": {
                "reference": "Patient/1"
              },
              "payor": [
                {
                  "reference": "Organization/1"
                }
              ]
            }
          },
          {
            "resource": {
              "resourceType": "Patient",
              "id": "1",
              "identifier": [
                {
                  "use": "usual",
                  "type": {
                    "coding": [
                      {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "MR"
                      }
                    ]
                  },
                  "system": "urn:oid:1.2.36.146.595.217.0.1",
                  "value": "12345",
                  "period": {
                    "start": "2001-05-06"
                  },
                  "assigner": {
                    "display": "Acme Healthcare"
                  }
                }
              ],
              "active": true,
              "name": [
                {
                  "use": "official",
                  "family": "Chalmers",
                  "given": [
                    "Peter",
                    "James"
                  ]
                },
                {
                  "use": "usual",
                  "family": "Rings",
                  "given": [
                    "Jim"
                  ]
                },
                {
                  "use": "maiden",
                  "family": "Windsor",
                  "given": [
                    "Peter",
                    "James"
                  ],
                  "period": {
                    "end": "2002"
                  }
                }
              ],
              "telecom": [
                {
                  "use": "home"
                },
                {
                  "system": "phone",
                  "value": "(03) 5555 6473",
                  "use": "work",
                  "rank": 1
                },
                {
                  "system": "phone",
                  "value": "(03) 3410 5613",
                  "use": "mobile",
                  "rank": 2
                },
                {
                  "system": "phone",
                  "value": "(03) 5555 8834",
                  "use": "old",
                  "period": {
                    "end": "2014"
                  }
                }
              ],
              "gender": "male",
              "birthDate": "1974-12-25",
              "_birthDate": {
                "extension": [
                  {
                    "url": "http://hl7.org/fhir/StructureDefinition/patient-birthTime",
                    "valueDateTime": "1974-12-25T14:35:45-05:00"
                  }
                ]
              },
              "deceasedBoolean": false,
              "address": [
                {
                  "use": "home",
                  "type": "both",
                  "text": "534 Erewhon St PeasantVille, Rainbow, Vic  3999",
                  "line": [
                    "534 Erewhon St"
                  ],
                  "city": "PleasantVille",
                  "district": "Rainbow",
                  "state": "Vic",
                  "postalCode": "3999",
                  "period": {
                    "start": "1974-12-25"
                  }
                }
              ],
              "contact": [
                {
                  "relationship": [
                    {
                      "coding": [
                        {
                          "system": "http://terminology.hl7.org/CodeSystem/v2-0131",
                          "code": "N"
                        }
                      ]
                    }
                  ],
                  "name": {
                    "family": "du Marché",
                    "_family": {
                      "extension": [
                        {
                          "url": "http://hl7.org/fhir/StructureDefinition/humanname-own-prefix",
                          "valueString": "VV"
                        }
                      ]
                    },
                    "given": [
                      "Bénédicte"
                    ]
                  },
                  "telecom": [
                    {
                      "system": "phone",
                      "value": "+33 (237) 998327"
                    }
                  ],
                  "address": {
                    "use": "home",
                    "type": "both",
                    "line": [
                      "534 Erewhon St"
                    ],
                    "city": "PleasantVille",
                    "district": "Rainbow",
                    "state": "Vic",
                    "postalCode": "3999",
                    "period": {
                      "start": "1974-12-25"
                    }
                  },
                  "gender": "female",
                  "period": {
                    "start": "2012"
                  }
                }
              ],
              "managingOrganization": {
                "reference": "Organization/1"
              },
              "generalPractitioner": [
                {
                  "reference": "Practitioner/1"
                }
              ]
            }
          }
        ]
      }
    ```
    
*   **500**
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example_
    
    ```
    {
        "resourceType": "OperationOutcome",
        "issue": [
            {
                "severity": "error",
                "code": "exception",
                "details": {
                    "text": "An unexpected error occured while submitting the claim. Failed for \"label\""
                }
            }
        ]
    }
    ```
    
*   **400**
    
    Media type: `application/fhir+json`. Schema: `any`.
    
    Type: `any`.
    
    _Example_
    
    ```
    {
     "resourceType": "Bundle",
     "type": "collection",
     "id": "PASClaimErrorExample",
     "timestamp": "2005-05-02T11:02:00+05:00",
     "entry": [
      {
        "resource": {
          "resourceType": "ClaimResponse",
       "id": "1",
       "identifier": [
        {
         "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
         "value": "111099"
        }
       ],
       "status": "active",
       "type": {
        "coding": [
         {
          "system": "http://terminology.hl7.org/CodeSystem/claim-type",
          "code": "professional"
         }
        ]
       },
       "use": "preauthorization",
       "patient": {
        "reference": "Patient/1"
       },
       "created": "2005-05-02T11:02:00+05:00",
       "insurer": {
        "reference": "Organization/1"
       },
       "outcome": "error",
       "error": [
        {
         "code": {
          "coding": [
           {
            "system": "http://terminology.hl7.org/CodeSystem/adjudication-error",
            "code": "a001",
            "display": "Missing Identifier"
           },
           {
            "display": "Missing Practitioner"
           },
           {
            "display": "Given Facility not found"
           }
          ]
         }
        }
       ]
        }
      }
     ]
    }
    ```
    
*   **404**
    
    Media type: `application/fhir+json`. Schema: `any`.
    
    Type: `any`.
    
    _Example_
    
    ```
    {
     "resourceType": "Bundle",
     "type": "collection",
     "id": "PASClaimErrorExample",
     "timestamp": "2005-05-02T11:02:00+05:00",
     "entry": [
      {
        "resource": {
          "resourceType": "ClaimResponse",
       "id": "1",
       "identifier": [
        {
         "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
         "value": "111099"
        }
       ],
       "status": "active",
       "type": {
        "coding": [
         {
          "system": "http://terminology.hl7.org/CodeSystem/claim-type",
          "code": "professional"
         }
        ]
       },
       "use": "preauthorization",
       "patient": {
        "reference": "Patient/1"
       },
       "created": "2005-05-02T11:02:00+05:00",
       "insurer": {
        "reference": "Organization/1"
       },
       "outcome": "error",
       "error": [
        {
         "code": {
          "coding": [
           {
            "system": "http://terminology.hl7.org/CodeSystem/adjudication-error",
            "code": "a001",
            "display": "Missing Identifier"
           },
           {
            "display": "Missing Practitioner"
           },
           {
            "display": "Given Facility not found"
           }
          ]
         }
        }
       ]
        }
      }
     ]
    }
    ```
    

### POST Create a claim inquiry request

`POST /$inquiry`

Creates a resource to generate a claim submission or claim inquiry request with prior authorization.

#### Parameters

*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.
*   `Access-Token` (header, string, required) Salesforce org access token  
    Example: `Bearer asvg473tebdjebdsakl!jsjndkcmldcmdcmedj3o9.asd`.
*   `Instance-Domain-Name` (header, string, required) Instance domain name of the salesforce org  
    Example: `orgid.salesforce.com`.

#### Request body

Media type: `application/fhir+json`. Schema: `PASClaimInquiryRequestBundle (extended)`.

Contains a collection of resources.

*   Rule: total only for search results or history.
*   Rule: entry.search only for a search request.
*   Rule: entry.request mandatory for batch, transaction, or history, else prohibited.
*   Rule: entry.response mandatory for batch-response, transaction-response, or history, else prohibited.
*   Rule: FullUrl must be unique in a bundle, or else entries with the same fullUrl must have different meta.versionId (except in history bundles).
*   Rule: A document must have an identifier with a system and a value.
*   Rule: A document must have a date.
*   Rule: A document must have a Composition resource as the first resource.
*   Rule: A message must have a MessageHeader resource as the first resource. Elements defined in Ancestors: id, meta, implicitRules, and language.

Includes all fields of `PASClaimInquiryRequestBundle`.

*   `signature` (_Signature_) Represents an electronic representation of a signature and its supporting context in a FHIR accessible form. The signature can be a cryptographic type (XML DigSig or a JWT), which is able to provide a non-repudiation proof, or a graphical image that represents a signature or a signature process.

_Example_

```
{
  "resourceType": "Bundle",
  "id": "PASClaimInquiryBundleExample",
  "meta": {
    "profile": [
      "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-pas-inquiry-request-bundle"
    ]
  },
  "identifier": {
    "system": "http://example.org/SUBMITTER_TRANSACTION_IDENTIFIER",
    "value": "5269367"
  },
  "type": "collection",
  "timestamp": "2005-05-02T11:01:00+05:00",
  "entry": [
    {
      "fullUrl": "http://example.org/fhir/Claim/PASClaimInquiryExample",
      "resource": {
        "resourceType": "Claim",
        "id": "PASClaimInquiryExample",
        "meta": {
          "profile": [
            "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-claim-inquiry"
          ]
        },
        "text": {
          "status": "extensions",
          "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"PASClaimInquiryExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-claim-inquiry.html\">PAS Claim Inquiry</a></p></div><p><b>identifier</b>: id: 111099</p><p><b>status</b>: active</p><p><b>type</b>: Professional <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-claim-type.html\">Claim Type Codes</a>#professional)</span></p><p><b>use</b>: preauthorization</p><p><b>patient</b>: <a href=\"#Patient_SubscriberExample\">See above (Patient/SubscriberExample)</a></p><p><b>created</b>: 2019-07-20 11:01:00+0500</p><p><b>insurer</b>: <a href=\"#Organization_InsurerExample\">See above (Organization/InsurerExample)</a></p><p><b>provider</b>: <a href=\"#Organization_UMOExample\">See above (Organization/UMOExample)</a></p><p><b>priority</b>: Normal <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-processpriority.html\">Process Priority Codes</a>#normal)</span></p><h3>Insurances</h3><table class=\"grid\"><tr><td>-</td><td><b>Sequence</b></td><td><b>Focal</b></td><td><b>Coverage</b></td></tr><tr><td>*</td><td>1</td><td>true</td><td><a href=\"#Coverage_InsuranceExample\">See above (Coverage/InsuranceExample)</a></td></tr></table><blockquote><p><b>item</b></p><p><b>ServiceItemRequestType</b>: Health Services Review <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (1525#HS)</span></p><p><b>CertificationType</b>: Initial <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (1322#I)</span></p><p><b>sequence</b>: 1</p><p><b>productOrService</b>: G0154 <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-CPT.html\">Current Procedural Terminology (CPT&reg;)</a>#G0154)</span></p></blockquote><blockquote><p><b>item</b></p><p><b>ServiceItemRequestType</b>: Health Services Review <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (1525#HS)</span></p><p><b>CertificationType</b>: Initial <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (1322#I)</span></p><p><b>CertificationIssueDate</b>: 2019-07-01</p><p><b>CertificationEffectiveDate</b>: 2019-07-01</p><p><b>CertificationExpirationDate</b>: 2019-07-31</p><p><b>ReviewActionCode</b>: Certified in total <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (306#A1)</span></p><p><b>ProductOrServiceCodeEnd</b>: B4190 <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-CPT.html\">Current Procedural Terminology (CPT&reg;)</a>#B4190)</span></p><p><b>sequence</b>: 2</p><p><b>productOrService</b>: B4184 <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-CPT.html\">Current Procedural Terminology (CPT&reg;)</a>#B4184)</span></p></blockquote></div>"
        },
        "identifier": [
          {
            "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
            "value": "111099",
            "assigner": {
              "identifier": {
                "system": "http://example.org/USER_ASSIGNED",
                "value": "9012345678"
              }
            }
          }
        ],
        "status": "active",
        "type": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/claim-type",
              "code": "professional"
            }
          ]
        },
        "use": "preauthorization",
        "patient": {
          "reference": "Patient/SubscriberExample"
        },
        "created": "2019-07-20T11:01:00+05:00",
        "insurer": {
          "reference": "Organization/InsurerExample"
        },
        "provider": {
          "reference": "Organization/UMOExample"
        },
        "priority": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/processpriority",
              "code": "normal"
            }
          ]
        },
        "insurance": [
          {
            "sequence": 1,
            "focal": true,
            "coverage": {
              "reference": "Coverage/InsuranceExample"
            }
          }
        ],
        "item": [
          {
            "extension": [
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-serviceItemRequestType",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/1525",
                      "code": "HS",
                      "display": "Health Services Review"
                    }
                  ]
                }
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-certificationType",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/1322",
                      "code": "I",
                      "display": "Initial"
                    }
                  ]
                }
              }
            ],
            "sequence": 1,
            "productOrService": {
              "coding": [
                {
                  "system": "http://www.ama-assn.org/go/cpt",
                  "code": "G0154"
                }
              ]
            }
          },
          {
            "extension": [
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-serviceItemRequestType",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/1525",
                      "code": "HS",
                      "display": "Health Services Review"
                    }
                  ]
                }
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-certificationType",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/1322",
                      "code": "I",
                      "display": "Initial"
                    }
                  ]
                }
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-itemCertificationIssueDate",
                "valueDate": "2019-07-01"
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-itemCertificationEffectiveDate",
                "valueDate": "2019-07-01"
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-itemCertificationExpirationDate",
                "valueDate": "2019-07-31"
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewActionCode",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://codesystem.x12.org/005010/306",
                      "code": "A1",
                      "display": "Certified in total"
                    }
                  ]
                }
              },
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-productOrServiceCodeEnd",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "http://www.ama-assn.org/go/cpt",
                      "code": "B4190"
                    }
                  ]
                }
              }
            ],
            "sequence": 2,
            "productOrService": {
              "coding": [
                {
                  "system": "http://www.ama-assn.org/go/cpt",
                  "code": "B4184"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "fullUrl": "http://example.org/fhir/Organization/UMOExample",
      "resource": {
        "resourceType": "Organization",
        "id": "UMOExample",
        "meta": {
          "profile": [
            "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-requestor"
          ]
        },
        "text": {
          "status": "generated",
          "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"UMOExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-requestor.html\">PAS Requestor Organization</a></p></div><p><b>identifier</b>: id: 8189991234</p><p><b>active</b>: true</p><p><b>type</b>: X3 <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (98#X3)</span></p><p><b>name</b>: DR. JOE SMITH CORPORATION</p><p><b>address</b>: 111 1ST STREET SAN DIEGO CA 92101 US </p></div>"
        },
        "identifier": [
          {
            "system": "http://hl7.org/fhir/sid/us-npi",
            "value": "8189991234"
          }
        ],
        "active": true,
        "type": [
          {
            "coding": [
              {
                "system": "https://codesystem.x12.org/005010/98",
                "code": "X3"
              }
            ]
          }
        ],
        "name": "DR. JOE SMITH CORPORATION",
        "address": [
          {
            "line": [
              "111 1ST STREET"
            ],
            "city": "SAN DIEGO",
            "state": "CA",
            "postalCode": "92101",
            "country": "US"
          }
        ]
      }
    },
    {
      "fullUrl": "http://example.org/fhir/Organization/InsurerExample",
      "resource": {
        "resourceType": "Organization",
        "id": "InsurerExample",
        "meta": {
          "profile": [
            "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-insurer"
          ]
        },
        "text": {
          "status": "generated",
          "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"InsurerExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-insurer.html\">PAS Insurer Organization</a></p></div><p><b>identifier</b>: id: 789312</p><p><b>active</b>: true</p><p><b>type</b>: PR <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (98#PR)</span></p><p><b>name</b>: MARYLAND CAPITAL INSURANCE COMPANY</p></div>"
        },
        "identifier": [
          {
            "system": "http://hl7.org/fhir/sid/us-npi",
            "value": "789312"
          }
        ],
        "active": true,
        "type": [
          {
            "coding": [
              {
                "system": "https://codesystem.x12.org/005010/98",
                "code": "PR"
              }
            ]
          }
        ],
        "name": "MARYLAND CAPITAL INSURANCE COMPANY"
      }
    },
    {
      "fullUrl": "http://example.org/fhir/Coverage/InsuranceExample",
      "resource": {
        "resourceType": "Coverage",
        "id": "InsuranceExample",
        "meta": {
          "profile": [
            "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-coverage"
          ]
        },
        "text": {
          "status": "generated",
          "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"InsuranceExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-coverage.html\">PAS Coverage</a></p></div><p><b>status</b>: active</p><p><b>beneficiary</b>: <a href=\"#Patient_SubscriberExample\">See above (Patient/SubscriberExample)</a></p><p><b>payor</b>: <a href=\"#Organization_InsurerExample\">See above (Organization/InsurerExample)</a></p></div>"
        },
        "status": "active",
        "beneficiary": {
          "reference": "Patient/SubscriberExample"
        },
        "payor": [
          {
            "reference": "Organization/InsurerExample"
          }
        ]
      }
    },
    {
      "fullUrl": "http://example.org/fhir/Patient/SubscriberExample",
      "resource": {
        "resourceType": "Patient",
        "id": "SubscriberExample",
        "meta": {
          "profile": [
            "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-subscriber"
          ]
        },
        "text": {
          "status": "extensions",
          "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"SubscriberExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-subscriber.html\">PAS Subscriber Patient</a></p></div><p><b>MilitaryStatus</b>: RU <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (584#RU)</span></p><p><b>identifier</b>: id: 12345678901</p><p><b>name</b>: JOE SMITH </p><p><b>gender</b>: male</p></div>"
        },
        "extension": [
          {
            "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-militaryStatus",
            "valueCodeableConcept": {
              "coding": [
                {
                  "system": "https://codesystem.x12.org/005010/584",
                  "code": "RU"
                }
              ]
            }
          }
        ],
        "identifier": [
          {
            "system": "http://example.org/MIN",
            "value": "12345678901"
          }
        ],
        "name": [
          {
            "family": "SMITH",
            "given": [
              "JOE"
            ]
          }
        ],
        "gender": "male"
      }
    }
  ]
}
```

#### Responses

*   **201** No match was found. Resource created.
    
    Headers:
    
    *   `Location` (string, required)  
        Example: `http://xxx/\\$PriorAuthClaimInquiry`.
    
    Media type: `application/fhir+json`. Schema: `PASClaimInquiryResponseBundle (extended)`.
    
    Contains a collection of resources.
    
    *   Rule: total only for search results or history.
    *   Rule: entry.search only for a search request.
    *   Rule: entry.request mandatory for batch, transaction, or history, else prohibited.
    *   Rule: entry.response mandatory for batch-response, transaction-response, or history, else prohibited.
    *   Rule: FullUrl must be unique in a bundle, or else entries with the same fullUrl must have different meta.versionId (except in history bundles).
    *   Rule: A document must have an identifier with a system and a value.
    *   Rule: A document must have a date.
    *   Rule: A document must have a Composition resource as the first resource.
    *   Rule: A message must have a MessageHeader resource as the first resource. Elements defined in Ancestors: id, meta, implicitRules, and language.
    
    Includes all fields of `PASClaimInquiryResponseBundle`.
    
    *   `signature` (_Signature_) Represents an electronic representation of a signature and its supporting context in a FHIR accessible form. The signature can be a cryptographic type (XML DigSig or a JWT), which is able to provide a non-repudiation proof, or a graphical image that represents a signature or a signature process.
    
    _Example_
    
    ```
    {
      "resourceType": "Bundle",
      "id": "PASClaimInquiryResponseBundleExample",
      "meta": {
        "profile": [
          "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-pas-inquiry-response-bundle"
        ]
      },
      "identifier": {
        "system": "http://example.org/SUBMITTER_TRANSACTION_IDENTIFIER",
        "value": "5269367"
      },
      "type": "collection",
      "timestamp": "2005-05-02T11:01:00+05:00",
      "entry": [
        {
          "fullUrl": "http://example.org/fhir/Claim/PASClaimInquiryResponseExample",
          "resource": {
            "resourceType": "ClaimResponse",
            "id": "PASClaimInquiryResponseExample",
            "meta": {
              "profile": [
                "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-claiminquiryresponse"
              ]
            },
            "text": {
              "status": "extensions",
              "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"PASClaimInquiryResponseExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-claiminquiryresponse.html\">PAS Claim Inquiry Response</a></p></div><p><b>identifier</b>: id: 111099</p><p><b>status</b>: active</p><p><b>type</b>: Professional <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-claim-type.html\">Claim Type Codes</a>#professional)</span></p><p><b>use</b>: preauthorization</p><p><b>patient</b>: <a href=\"#Patient_SubscriberExample\">See above (Patient/SubscriberExample)</a></p><p><b>created</b>: 2019-07-20 11:01:00+0500</p><p><b>insurer</b>: <a href=\"#Organization_InsurerExample\">See above (Organization/InsurerExample)</a></p><p><b>outcome</b>: complete</p><blockquote><p><b>item</b></p><p><b>ItemAuthorizedDate</b>: 2005-05-02 --&gt; 2005-06-02</p><p><b>itemSequence</b>: 1</p><h3>Adjudications</h3><table class=\"grid\"><tr><td>-</td><td><b>Extension</b></td><td><b>Category</b></td></tr><tr><td>*</td><td></td><td>Submitted Amount <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (<a href=\"http://terminology.hl7.org/3.0.0/CodeSystem-adjudication.html\">Adjudication Value Codes</a>#submitted)</span></td></tr></table></blockquote><h3>Insurances</h3><table class=\"grid\"><tr><td>-</td><td><b>Sequence</b></td><td><b>Focal</b></td><td><b>Coverage</b></td></tr><tr><td>*</td><td>1</td><td>true</td><td><a href=\"#Coverage_InsuranceExample\">See above (Coverage/InsuranceExample)</a></td></tr></table></div>"
            },
            "identifier": [
              {
                "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
                "value": "111099",
                "assigner": {
                  "identifier": {
                    "system": "http://example.org/USER_ASSIGNED",
                    "value": "9012345678"
                  }
                }
              }
            ],
            "status": "active",
            "type": {
              "coding": [
                {
                  "system": "http://terminology.hl7.org/CodeSystem/claim-type",
                  "code": "professional"
                }
              ]
            },
            "use": "preauthorization",
            "patient": {
              "reference": "Patient/SubscriberExample"
            },
            "created": "2019-07-20T11:01:00+05:00",
            "insurer": {
              "reference": "Organization/InsurerExample"
            },
            "outcome": "complete",
            "item": [
              {
                "extension": [
                  {
                    "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-itemAuthorizedDate",
                    "valuePeriod": {
                      "start": "2005-05-02",
                      "end": "2005-06-02"
                    }
                  }
                ],
                "itemSequence": 1,
                "adjudication": [
                  {
                    "extension": [
                      {
                        "extension": [
                          {
                            "url": "number",
                            "valueString": "AUTH0001"
                          },
                          {
                            "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewActionCode",
                            "valueCodeableConcept": {
                              "coding": [
                                {
                                  "system": "http://codesystem.x12.org/005010/306",
                                  "code": "A1",
                                  "display": "Certified in total"
                                }
                              ]
                            }
                          }
                        ],
                        "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-reviewAction"
                      }
                    ],
                    "category": {
                      "coding": [
                        {
                          "system": "http://terminology.hl7.org/CodeSystem/adjudication",
                          "code": "submitted"
                        }
                      ]
                    }
                  }
                ]
              }
            ],
            "insurance": [
              {
                "sequence": 1,
                "focal": true,
                "coverage": {
                  "reference": "Coverage/InsuranceExample"
                }
              }
            ]
          }
        },
        {
          "fullUrl": "http://example.org/fhir/Organization/UMOExample",
          "resource": {
            "resourceType": "Organization",
            "id": "UMOExample",
            "meta": {
              "profile": [
                "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-requestor"
              ]
            },
            "text": {
              "status": "generated",
              "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"UMOExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-requestor.html\">PAS Requestor Organization</a></p></div><p><b>identifier</b>: id: 8189991234</p><p><b>active</b>: true</p><p><b>type</b>: X3 <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (98#X3)</span></p><p><b>name</b>: DR. JOE SMITH CORPORATION</p><p><b>address</b>: 111 1ST STREET SAN DIEGO CA 92101 US </p></div>"
            },
            "identifier": [
              {
                "system": "http://hl7.org/fhir/sid/us-npi",
                "value": "8189991234"
              }
            ],
            "active": true,
            "type": [
              {
                "coding": [
                  {
                    "system": "https://codesystem.x12.org/005010/98",
                    "code": "X3"
                  }
                ]
              }
            ],
            "name": "DR. JOE SMITH CORPORATION",
            "address": [
              {
                "line": [
                  "111 1ST STREET"
                ],
                "city": "SAN DIEGO",
                "state": "CA",
                "postalCode": "92101",
                "country": "US"
              }
            ]
          }
        },
        {
          "fullUrl": "http://example.org/fhir/Organization/InsurerExample",
          "resource": {
            "resourceType": "Organization",
            "id": "InsurerExample",
            "meta": {
              "profile": [
                "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-insurer"
              ]
            },
            "text": {
              "status": "generated",
              "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"InsurerExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-insurer.html\">PAS Insurer Organization</a></p></div><p><b>identifier</b>: id: 789312</p><p><b>active</b>: true</p><p><b>type</b>: PR <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (98#PR)</span></p><p><b>name</b>: MARYLAND CAPITAL INSURANCE COMPANY</p></div>"
            },
            "identifier": [
              {
                "system": "http://hl7.org/fhir/sid/us-npi",
                "value": "789312"
              }
            ],
            "active": true,
            "type": [
              {
                "coding": [
                  {
                    "system": "https://codesystem.x12.org/005010/98",
                    "code": "PR"
                  }
                ]
              }
            ],
            "name": "MARYLAND CAPITAL INSURANCE COMPANY"
          }
        },
        {
          "fullUrl": "http://example.org/fhir/Coverage/InsuranceExample",
          "resource": {
            "resourceType": "Coverage",
            "id": "InsuranceExample",
            "meta": {
              "profile": [
                "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-coverage"
              ]
            },
            "text": {
              "status": "generated",
              "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"InsuranceExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-coverage.html\">PAS Coverage</a></p></div><p><b>status</b>: active</p><p><b>beneficiary</b>: <a href=\"#Patient_SubscriberExample\">See above (Patient/SubscriberExample)</a></p><p><b>payor</b>: <a href=\"#Organization_InsurerExample\">See above (Organization/InsurerExample)</a></p></div>"
            },
            "status": "active",
            "beneficiary": {
              "reference": "Patient/SubscriberExample"
            },
            "payor": [
              {
                "reference": "Organization/InsurerExample"
              }
            ]
          }
        },
        {
          "fullUrl": "http://example.org/fhir/Patient/SubscriberExample",
          "resource": {
            "resourceType": "Patient",
            "id": "SubscriberExample",
            "meta": {
              "profile": [
                "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/profile-subscriber"
              ]
            },
            "text": {
              "status": "extensions",
              "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative</b></p><div style=\"display: inline-block; background-color: #d9e0e7; padding: 6px; margin: 4px; border: 1px solid #8da1b4; border-radius: 5px; line-height: 60%\"><p style=\"margin-bottom: 0px\">Resource \"SubscriberExample\" </p><p style=\"margin-bottom: 0px\">Profile: <a href=\"StructureDefinition-profile-subscriber.html\">PAS Subscriber Patient</a></p></div><p><b>MilitaryStatus</b>: RU <span style=\"background: LightGoldenRodYellow; margin: 4px; border: 1px solid khaki\"> (584#RU)</span></p><p><b>identifier</b>: id: 12345678901</p><p><b>name</b>: JOE SMITH </p><p><b>gender</b>: male</p></div>"
            },
            "extension": [
              {
                "url": "http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-militaryStatus",
                "valueCodeableConcept": {
                  "coding": [
                    {
                      "system": "https://codesystem.x12.org/005010/584",
                      "code": "RU"
                    }
                  ]
                }
              }
            ],
            "identifier": [
              {
                "system": "http://example.org/MIN",
                "value": "12345678901"
              }
            ],
            "name": [
              {
                "family": "SMITH",
                "given": [
                  "JOE"
                ]
              }
            ],
            "gender": "male"
          }
        }
      ]
    }
    ```
    
*   **500**
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as POST /$submit 500 response._
    
*   **400**
    
    Media type: `application/fhir+json`. Schema: `any`.
    
    Type: `any`.
    
    _Example_
    
    ```
    {
     "resourceType": "Bundle",
     "type": "collection",
     "id": "PASClaimErrorExample",
     "timestamp": "2005-05-02T11:02:00+05:00",
     "entry": [
      {
        "resource": {
          "resourceType": "ClaimResponse",
       "id": "1",
       "identifier": [
        {
         "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
         "value": "111099"
        }
       ],
       "status": "active",
       "type": {
        "coding": [
         {
          "system": "http://terminology.hl7.org/CodeSystem/claim-type",
          "code": "professional"
         }
        ]
       },
       "use": "preauthorization",
       "patient": {
        "reference": "Patient/1"
       },
       "created": "2005-05-02T11:02:00+05:00",
       "insurer": {
        "reference": "Organization/1"
       },
       "outcome": "error",
       "error": [
        {
         "code": {
          "coding": [
           {
            "system": "http://terminology.hl7.org/CodeSystem/adjudication-error",
            "code": "a001",
            "display": "Missing Identifier"
           },
           {
            "display": "Missing Practitioner"
           },
           {
            "display": "Given Facility not found"
           }
          ]
         }
        }
       ]
        }
      }
     ]
    }
    ```
    
*   **404**
    
    Media type: `application/fhir+json`. Schema: `any`.
    
    Type: `any`.
    
    _Example_
    
    ```
    {
     "resourceType": "Bundle",
     "type": "collection",
     "id": "PASClaimErrorExample",
     "timestamp": "2005-05-02T11:02:00+05:00",
     "entry": [
      {
        "resource": {
          "resourceType": "ClaimResponse",
       "id": "1",
       "identifier": [
        {
         "system": "http://example.org/PATIENT_EVENT_TRACE_NUMBER",
         "value": "111099"
        }
       ],
       "status": "active",
       "type": {
        "coding": [
         {
          "system": "http://terminology.hl7.org/CodeSystem/claim-type",
          "code": "professional"
         }
        ]
       },
       "use": "preauthorization",
       "patient": {
        "reference": "Patient/1"
       },
       "created": "2005-05-02T11:02:00+05:00",
       "insurer": {
        "reference": "Organization/1"
       },
       "outcome": "error",
       "error": [
        {
         "code": {
          "coding": [
           {
            "system": "http://terminology.hl7.org/CodeSystem/adjudication-error",
            "code": "a001",
            "display": "Missing Identifier"
           },
           {
            "display": "Missing Practitioner"
           },
           {
            "display": "Given Facility not found"
           }
          ]
         }
        }
       ]
        }
      }
     ]
    }
    ```
    

## Schemas

### PASClaimRequestBundle

Includes all fields of `Bundle`.

*   `entry` (_PASQuestionnaireResponse | PASClaimRequestEntry | PASOrganizationEntry | PASPractitionerEntry | PASPatientEntry | PASCoverageEntry | PASLocationEntry | array of PASServiceRequestEntry | PASQuestionnaireResponseBundle_)
    
    One of: `PASQuestionnaireResponse`, `PASClaimRequestEntry`, `PASOrganizationEntry`, `PASPractitionerEntry`, `PASPatientEntry`, `PASCoverageEntry`, `PASLocationEntry`, `array of PASServiceRequestEntry | PASQuestionnaireResponseBundle`.
    

### Signature

Represents an electronic representation of a signature and its supporting context in a FHIR accessible form. The signature can be a cryptographic type (XML DigSig or a JWT), which is able to provide a non-repudiation proof, or a graphical image that represents a signature or a signature process.

*   `type` (_array of Coding_, required) Specifies the reason for the entity to sign the object(s).
*   `when` (_object_, required) Specifies when the signature was created.
    
    Includes all fields of `instant`.
    
*   `who` (_object_, required) Specifies who signed the object(s).
    
    Includes all fields of `Reference`.
    
*   `onBehalfOf` (_object_) Specifies the party that's represented.
    
    Includes all fields of `Reference`.
    
*   `targetFormat` (_code (string)_) Specifies the technical format of the signed resources.
*   `sigFormat` (_code (string)_) Specifies the technical format of the signature.
*   `data` (_object_) Specifies the actual signature content, such as XML DigSig. JWT, picture, and so on.
    
    Includes all fields of `base64Binary`.
    

### PASClaimResponseBundle

Includes all fields of `Bundle`.

*   `entry` (_PASQuestionnaireResponse | PASClaimResponseEntry | PASOrganizationEntry | PASPractitionerEntry | array of PASCoverageEntry | PASPatientEntry_)
    
    One of: `PASQuestionnaireResponse`, `PASClaimResponseEntry`, `PASOrganizationEntry`, `PASPractitionerEntry`, `array of PASCoverageEntry | PASPatientEntry`.
    

### OperationOutcome

Provides information about the success or failure of an action. Elements are defined in ancestors id, meta, implicitRules, language, text, contained, extension, and modifierExtension.

*   `issue` (_array of object_, required)
    *   `severity` (_code (string)_, required) Specifies the severity of the issue. Possible values are fatal, error, warning, and information.  
        Allowed values: `fatal`, `error`, `warning`, `information`.
    *   `code` (_code (string)_, required) Error or warning code  
        Allowed values: `invalid`, `structure`, `required`, `value`, `invariant`, `security`, `login`, `unknown`, `expired`, `forbidden`, `suppressed`, `processing`, `not-supported`, `duplicate`, `multiple-matches`, `not-found`, `deleted`, `too-long`, `code-invalid`, `extension`, `too-costly`, `business-rule`, `conflict`, `transient`, `lock-error`, `no-store`, `exception`, `timeout`, `incomplete`, `throttled`, `informational`.
    *   `details` (_object_) Additional details about the error
        
        Includes all fields of `CodeableConcept`.
        

### PASClaimInquiryRequestBundle

Includes all fields of `Bundle`.

*   `entry` (_PASClaimRequestEntry | PASOrganizationEntry | PASPractitionerEntry | PASPatientEntry | PASCoverageEntry | array of PASLocationEntry | PASServiceRequestEntry_)
    
    One of: `PASClaimRequestEntry`, `PASOrganizationEntry`, `PASPractitionerEntry`, `PASPatientEntry`, `PASCoverageEntry`, `array of PASLocationEntry | PASServiceRequestEntry`.
    

### PASClaimInquiryResponseBundle

Includes all fields of `Bundle`.

*   `entry` (_PASQuestionnaireResponse | PASClaimResponseEntry | PASOrganizationEntry | PASPractitionerEntry | array of PASCoverageEntry | PASPatientEntry_)
    
    One of: `PASQuestionnaireResponse`, `PASClaimResponseEntry`, `PASOrganizationEntry`, `PASPractitionerEntry`, `array of PASCoverageEntry | PASPatientEntry`.
    

### Bundle

Contains a collection of resources.

*   Rule: total only for search results or history.
*   Rule: entry.search only for a search request.
*   Rule: entry.request mandatory for batch, transaction, or history, else prohibited.
*   Rule: entry.response mandatory for batch-response, transaction-response, or history, else prohibited.
*   Rule: FullUrl must be unique in a bundle, or else entries with the same fullUrl must have different meta.versionId (except in history bundles).
*   Rule: A document must have an identifier with a system and a value.
*   Rule: A document must have a date.
*   Rule: A document must have a Composition resource as the first resource.
*   Rule: A message must have a MessageHeader resource as the first resource. Elements defined in Ancestors: id, meta, implicitRules, and language.

*   `type` (_code (string)_, required) document | message | transaction | transaction-response | batch | batch-response | history | searchset | collection  
    Allowed values: `document`, `message`, `transaction`, `transaction-response`, `batch`, `batch-response`, `history`, `searchset`, `collection`.
*   `id` (_id (string)_) Specifies the ID of the artifact.
*   `total` (_object_) Specifies the number of matches with the search results.
    
    Includes all fields of `unsignedInt`.
    
*   `meta` (_object_) Holds the set of metadata (meta element) of the type Meta that each resource contains. Gives technical and workflow context to the resource. Though the metadata items are optional, some or all of the items are required in certain implementations or contexts.
    *   `lastUpdated` (_object_) Specifies the date when the record was last updated.
        
        Includes all fields of `instant`.
        
*   `link` (_array of object_) Specifies the links related to the resource bundle.
    *   `relation` (_string_, required) Specifies how this resource bundle link relates at the parent level. To know more about link relations, see [Link relations](http://www.iana.org/assignments/link-relations/link-relations.xhtml#link-relations-1).
    *   `url` (_object_, required) Specifies the reference details of the link.
        
        Includes all fields of `uri`.
        
*   `entry` (_array of object_)
    
    An entry in the bundle includes a resource or information.
    
    *   Rule: must be a resource unless there's a request or response.
    *   Rule: fullUrl cannot be a version-specific reference. For bundles of the document and message types, the first resource must be Composition and MessageHeader resources, respectively. For all bundles, the meaning of the order of entries depends on the bundle type.
    
    Includes all fields of `Entry`.
    
*   `signature` (_object_)
    
    Includes all fields of `Signature`.
    

### PASQuestionnaireResponse

Includes all fields of `Entry`.

*   `resource` (_QuestionnaireResponse_, required)

### PASClaimRequestEntry

Includes all fields of `Entry`.

*   `resource` (_Claim_, required)

### PASOrganizationEntry

Includes all fields of `Entry`.

*   `resource` (_Organization_, required)

### PASPractitionerEntry

Includes all fields of `Entry`.

*   `resource` (_Practitioner_, required)

### PASPatientEntry

Includes all fields of `Entry`.

*   `resource` (_Patient_, required)

### PASCoverageEntry

Includes all fields of `Entry`.

*   `resource` (_Coverage_, required)

### PASLocationEntry

Includes all fields of `Entry`.

*   `resource` (_Location_, required)

### PASServiceRequestEntry

Includes all fields of `Entry`.

*   `resource` (_ServiceRequest_, required)

### PASQuestionnaireResponseBundle

Includes all fields of `Entry`.

*   `resource` (_object_, required)
    
    Includes all fields of `QuestionnaireResponseBundle`.
    

### Coding

Represents a defined concept using a symbol from a defined code system. See [Terminologies](http://hl7.org/fhir/STU3/terminologies.html).

*   `system` (_object_) Specifies the identity of the terminology system.
    
    Includes all fields of `uri`.
    
*   `version` (_string_) Specifies the version of the system, if relevant.
*   `code` (_code (string)_) Specifies the symbol in the syntax that's defined by the system.
*   `display` (_string_) Specifies the representation defined by the system.

### instant

Represents an instant in time that's known at least to the second and always includes a time zone. Note: An instant in time is intended for precisely observed times, such as system logs, and not human-reported times. Use date and dateTime for human-reported times. Instant is a more constrained dateTime. Note: An instant in time is for system times, not human-reported times, such as date and dateTime.

Type: `string`.

Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\])(T(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?(Z|(\\+|-)((0\[0-9\]|1\[0-3\]):\[0-5\]\[0-9\]|14:00)))))$.

### Reference

Specifies the defined elements in a resource that are references to other resources. Using the references, the resources combine to build a web of information about healthcare.

Includes all fields of `Element`.

*   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.

### code

Indicates that the value is taken from a set of controlled strings defined elsewhere. See [Using codes](http://hl7.org/fhir/STU3/terminologies.html). A code is restricted to a string, which has at least one character and no leading or trailing whitespace, and with no whitespace other than the single spaces in the content.

Type: `string`.

Pattern: ^\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*$.

### base64Binary

There's no specified upper limit to the size of a binary, but systems must impose some implementation-based limit to the supported size. This information requires clear documentation, though there's no computable for information at this time.

Type: `string`.

Pattern: ^(\\s\*(\[0-9a-zA-Z\\+\\=\]){4}\\s\*)+$.

### PASClaimResponseEntry

Includes all fields of `Entry`.

*   `resource` (_ClaimResponse_, required)

### CodeableConcept

Represents a value that's supplied by providing a reference to one or more terminologies or ontologies, but is also defined by the provision of text. The CodeableConcept type is a common pattern in healthcare data.

*   `coding` (_array of Coding_) Specifies the code defined by a terminology system.
*   `text` (_string_) Represents the meaning of the codeable concept as text.

### id

Represents any combination of upper or lower case ASCII letters ('A'..'Z', and 'a'..'z'), numerals ('0'..'9'), '-', and '.', with a length limit of 64 characters. Possible patterns are integer, an unprefixed OID, UUID, or any other identifier pattern that meets the constraints.

Type: `string`.

Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.

### unsignedInt

Specifies any non-negative integer (>= 0) with regex - \[0\]|(\[1-9\]\[0-9\]\*).

Type: `integer`.

Minimum: 0.

### uri

Specifies the Uniform Resource Identifier reference. See [Uniform Resource Identifier](https://tools.ietf.org/html/rfc3986). Note: URIs are case-sensitive. For UUID (urn:uuid:53fefa32-fcbb-4ff8-8a92-55ee120877b7), use all lowercase. URIs can be absolute or relative, and can include an optional fragment identifier. Regex: \\S\*

Type: `string`.

### Entry

An entry in the bundle includes a resource or information.

*   Rule: The entry must be a resource unless there's a request or response.
*   Rule: The fullUrl property can't be a version-specific reference. For bundles of the document and message types, the first resource must be Composition and MessageHeader resources, respectively. For all bundles, the meaning of the order of entries depends on the bundle type.

*   `fullUrl` (_object_) Specifies the URI for the resource, which is the absolute URL server address, or the URI for UUID or OID.
    
    Includes all fields of `uri`.
    
*   `search` (_object_) Provides the search-related information.
    *   `mode` (_code (string)_) Specifies the search mode and criteria. Possible values are match, include, and outcome.  
        Allowed values: `match`, `include`, `outcome`.
*   `resource` (_object_) Specifies a resource in the bundle.
    
    Includes all fields of `Resource`.
    

### QuestionnaireResponse

Includes all fields of `Resource`.

*   `id` (_string_, required)
*   `resourceType` (_string_, required)  
    Allowed values: `QuestionnaireResponse`.

### Claim

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Claim`.
*   `id` (_string_) An id for the claim
*   `identifier` (_array of Identifier_, required) An identifier for the claim  
    Minimum items: 1.
*   `status` (_code (string)_, required) active | cancelled | draft | entered-in-error  
    Allowed values: `active`, `cancelled`, `draft`, `entered-in-error`.
*   `type` (_object_, required) More granular claim type
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)
*   `use` (_code (string)_, required) claim | preauthorization | predetermination  
    Allowed values: `claim`, `preauthorization`, `predetermination`.
*   `extension-levelOfServiceCode` (_object_) A code specifying the level of service being requested (UM06)
    
    Includes all fields of `CodeableConcept`.
    
*   `patient` (_object_, required) The recipient of the products and services
    
    Includes all fields of `Reference`.
    
*   `created` (_object_, required) Response creation date
    
    Includes all fields of `dateTime`.
    
*   `insurer` (_object_) Party responsible for reimbursement
    
    Includes all fields of `Reference`.
    
*   `provider` (_object_, required) Party responsible for the claim
    
    Includes all fields of `Reference`.
    
*   `item` (_array of object_, required) Adjudication for claim line items
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `modifier` (_array of CodeableConcept_) Product or service billing modifiers
    *   `sequence` (_positiveInt (integer)_, required) Item instance identifier
    *   `extension-administrationReferenceNumber` (_string_) A string assigned by the UMO to the original disallowed review outcome associated with this service item
    *   `extension-authorizationNumber` (_string_) A string assigned by the UMO to an authorized review outcome associated with this service item.
    *   `extension-serviceItemRequestType` (_object_) A string assigned by the UMO to the original disallowed review outcome associated with this service item.
        
        Includes all fields of `CodeableConcept`.
        
    *   `extension-certificationType` (_object_) A code representing the type of certification being requested (UM02)
        
        Includes all fields of `CodeableConcept`.
        
    *   `extension-productOrServiceCodeEnd` (_object_) Used to provide the last code in a series of codes for the service being requested.
        
        Includes all fields of `CodeableConcept`.
        
    *   `extension-epsdtIndicator` (_boolean_) An indicator of whether early and periodic screen for diagnosis and treatment of children is involved.
    *   `extension-nursingHomeResidentialStatus` (_object_) A code specifying the status of a nursing home resident at the time of service. (SV209)
        
        Includes all fields of `CodeableConcept`.
        
        *   `id` (_string_) Unique id for inter-element referencing
        *   `url` (_object_, required) [http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-nursingHomeResidentialStatus](http://hl7.org/fhir/us/davinci-pas/StructureDefinition/extension-nursingHomeResidentialStatus)
            
            Includes all fields of `uri`.
            
    *   `careTeamSequence` (_array of positiveInt_) Applicable careTeam members
    *   `diagnosisSequence` (_array of positiveInt_) Applicable diagnoses
    *   `procedureSequence` (_array of positiveInt_) Applicable procedures
    *   `informationSequence` (_array of positiveInt_) Applicable exception and supporting information
    *   `revenue` (_object_) Revenue or cost center code
        
        Includes all fields of `CodeableConcept`.
        
    *   `category` (_object_) Benefit classification
        
        Includes all fields of `CodeableConcept`.
        
    *   `productOrService` (_object_, required) Billing, service, product, or drug code
        
        Includes all fields of `CodeableConcept`.
        
    *   `servicedPeriod` (_object_) Date or dates of service or product delivery
        
        Includes all fields of `Period`.
        
    *   `locationCodeableConcept` (_object_) Place of service or where product was supplied
        
        Includes all fields of `CodeableConcept`.
        
*   `priority` (_object_, required) Desired processing ugency
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `stat`, `normal`, `deferred`.
*   `accident` (_object_) Details of the event
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `date` (_object_, required) When the incident occurred
        
        Includes all fields of `date`.
        
    *   `type` (_object_) The nature of the accident
        
        Includes all fields of `CodeableConcept`.
        
    *   `location` (_object_) Where the event occurred
        
        Includes all fields of `Address`.
        
*   `procedure` (_array of object_) Clinical procedures performed
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `sequence` (_positiveInt (integer)_, required) Procedure instance identifier
    *   `type` (_array of object_) Category of Procedure
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `primary`, `secondary`.
    *   `date` (_object_) When the procedure was performed
        
        Includes all fields of `dateTime`.
        
    *   `udi` (_array of Reference_) Unique device identifier
    *   `procedureCodeableConcept` (_object_, required) Specific clinical procedure
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `primary`, `secondary`.
*   `diagnosis` (_array of object_) Pertinent diagnosis information
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `sequence` (_positiveInt (integer)_, required) Diagnosis instance identifier
    *   `type` (_object_) Timing or nature of the diagnosis
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `admitting`, `principal`, `patientreasonforvisit`.
    *   `onAdmission` (_object_) Timing or nature of the diagnosis
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `y`, `n`, `u`, `w`.
    *   `packageCode` (_object_) Timing or nature of the diagnosis
        
        Includes all fields of `CodeableConcept`.
        
    *   `diagnosisCodeableConcept` (_object_, required) Nature of illness or problem
        
        Includes all fields of `CodeableConcept`.
        
    *   `extension-diagnosisRecordedDate` (_object_) The date that a diagnosis was recorded.
        
        Includes all fields of `date`.
        
*   `careTeam` (_array of object_) Members of the care team
    
    Includes all fields of `BackboneElement`.
    
    *   `sequence` (_positiveInt (integer)_, required) Order of care team
    *   `responsible` (_boolean_) Indicator of the lead practitioner
    *   `role` (_object_) Function within the team
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `primary`, `assist`, `supervisor`, `other`.
    *   `qualification` (_object_) Practitioner credential or specialization
        
        Includes all fields of `CodeableConcept`.
        
    *   `provider` (_object_, required) Practitioner or organization
        
        Includes all fields of `Reference`.
        
*   `payee` (_object_) Recipient of benefits payable
    
    Includes all fields of `BackboneElement`.
    
    *   `type` (_object_, required) Category of recepient
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `subscriber`, `provider`, `other`.
    *   `party` (_object_) Recipient reference
        
        Includes all fields of `Reference`.
        
*   `facility` (_object_) Servicing facility
    
    Includes all fields of `Reference`.
    
*   `related` (_array of object_) Prior or corollary claims
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `claim` (_object_) Reference to the related claim
        
        Includes all fields of `Reference`.
        
    *   `relationship` (_object_) How the reference claim is related
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `prior`, `associated`.
    *   `reference` (_object_) File or case reference
        
        Includes all fields of `Identifier`.
        
*   `insurance` (_array of object_, required) Patient insurance information
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `sequence` (_positiveInt (integer)_, required) Insurance instance identifier
    *   `focal` (_boolean_, required) Coverage to be used for adjudication
    *   `identifier` (_object_) Pre-assigned Claim number
        
        Includes all fields of `Identifier`.
        
    *   `coverage` (_object_, required) Insurance information
        
        Includes all fields of `Reference`.
        
    *   `businessArrangement` (_string_) Additional provider contract number
    *   `preAuthRef` (_array of string_) Prior authorization reference number
    *   `claimResponse` (_object_) Adjudication results
        
        Includes all fields of `Reference`.
        

### Organization

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Organization`.
*   `id` (_id (string)_) Logical id of the organization
*   `meta` (_object_) Metadata about the resource
    
    Includes all fields of `Meta`.
    
*   `identifier` (_array of Identifier_) Identifies this organization across multiple systems
*   `active` (_boolean_, required) Whether the organization's record is still in active use
*   `type` (_array of CodeableConcept_) Kind of organization
*   `name` (_string_, required) Name used for the organization
*   `telecom` (_array of ContactPoint_) A contact detail for the organization
*   `address` (_array of Address_) An address for the organization
*   `contact` (_array of object_) Contact for the organization for a certain purpose
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `purpose` (_object_) The type of contact
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `BILL`, `ADMIN`, `HR`, `PAYOR`, `PATINF`, `PRESS`.
    *   `name` (_object_) A name associated with the contact
        
        Includes all fields of `HumanName`.
        
    *   `telecom` (_array of ContactPoint_) Contact details (telephone, email, etc.) for a contact
    *   `address` (_object_) Visiting or postal addresses for the contact
        
        Includes all fields of `Address`.
        

### Practitioner

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Practitioner`.
*   `id` (_id (string)_) Logical id of the organization
*   `text` (_object_) Text summary of the resource, for human interpretation
    
    Includes all fields of `Narrative`.
    
*   `contained` (_array of Resource_) Contained, inline Resources
*   `identifier` (_array of Identifier_, required) Identifies this organization across multiple systems
*   `active` (_boolean_) Whether this practitioner's record is in active use
*   `name` (_array of HumanName_) The name(s) associated with the practitioner
*   `telecom` (_array of ContactPoint_) A contact detail for the practitioner
*   `gender` (_code (string)_)  
    Allowed values: `male`, `female`, `other`, `unknown`.
*   `birthDate` (_object_) The date on which the practitioner was born
    
    Includes all fields of `date`.
    
*   `photo` (_array of Attachment_) Image of the person
*   `communication` (_array of CodeableConcept_) A language the practitioner can use in patient communication
*   `address` (_array of Address_) Address(es) of the practitioner that are not role specific
*   `qualification` (_array of object_) Certification, licenses, or training pertaining to the provision of care
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `identifier` (_array of Identifier_) An identifier for this qualification for the practitioner
    *   `code` (_object_, required) Coded representation of the qualification
        
        Includes all fields of `CodeableConcept`.
        
    *   `period` (_object_) Period during which the qualification is valid
        
        Includes all fields of `Period`.
        
    *   `issuer` (_object_) Organization that regulates and issues the qualification
        
        Includes all fields of `Reference`.
        

### Patient

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Patient`.
*   `id` (_id (string)_) Logical id of patient
*   `identifier` (_array of Identifier_, required) An identifier for this patient
*   `text` (_object_) Text summary of the resource, for human interpretation
    
    Includes all fields of `Narrative`.
    
*   `contained` (_array of Resource_) Contained, inline Resources
*   `active` (_boolean_) Whether this patient's record is in active use
*   `name` (_array of HumanName_, required) A name associated with the contact person
*   `telecom` (_array of ContactPoint_) A contact detail for the individual
*   `gender` (_code (string)_, required) male | female | other | unknown  
    Allowed values: `male`, `female`, `other`, `unknown`.
*   `birthDate` (_object_) The date of birth for the individual
    
    Includes all fields of `date`.
    
*   `deceasedBoolean` (_boolean_) Indicates if the individual is deceased or not
*   `address` (_array of Address_) An address for the individual
*   `photo` (_array of Attachment_) Image of the patient
*   `maritalStatus` (_object_) Marital (civil) status of a patient
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `A`, `D`, `I`, `L`, `M`, `P`, `S`, `T`, `U`, `W`, `UNK`.
*   `contact` (_array of object_) A contact party (e.g. guardian, partner, friend) for the patient
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `relationship` (_array of object_) The kind of relationship
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `C`, `E`, `F`, `I`, `N`, `S`, `U`.
    *   `name` (_object_) A name associated with the contact person
        
        Includes all fields of `HumanName`.
        
    *   `address` (_object_) Address for the contact person
        
        Includes all fields of `Address`.
        
    *   `telecom` (_array of ContactPoint_) A contact detail for the person
    *   `gender` (_code (string)_) male | female | other | unknown  
        Allowed values: `male`, `female`, `other`, `unknown`.
    *   `organization` (_object_) Organization that is associated with the contact
        
        Includes all fields of `Reference`.
        
    *   `period` (_object_) The period during which this contact person or organization is valid to be contacted relating to this patient
        
        Includes all fields of `Period`.
        
*   `managingOrganization` (_object_) Organization that is the custodian of the patient record
    
    Includes all fields of `Reference`.
    
*   `generalPractitioner` (_array of Reference_) Patient's nominated primary care provider
*   `communication` (_array of object_) A language which may be used to communicate with the patient about his or her health
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `language` (_object_, required) The language which can be used to communicate with the patient about his or her health
        
        Includes all fields of `CodeableConcept`.
        
    *   `preferred` (_boolean_) Language preference indicator
*   `link` (_array of object_) Link to another patient resource that concerns the same actual person
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `other` (_object_, required) The other patient or related person resource that the link refers to
        
        Includes all fields of `Reference`.
        
    *   `type` (_code (string)_, required) replaced-by | replaces | refer | seealso  
        Allowed values: `replaced-by`, `replaces`, `refer`, `seealso`.

### Coverage

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Coverage`.
*   `id` (_id (string)_) Logical id of the artifact
*   `identifier` (_array of Identifier_) Business Identifier for the coverage
*   `status` (_code (string)_, required) active | cancelled | draft | entered-in-error  
    Allowed values: `active`, `cancelled`, `draft`, `entered-in-error`.
*   `type` (_object_) Coverage category such as medical or accident
    
    Includes all fields of `CodeableConcept`.
    
*   `policyHolder` (_object_) Owner of the policy
    
    Includes all fields of `Reference`.
    
*   `subscriberId` (_string_) ID assigned to the subscriber
*   `beneficiary` (_object_, required) Plan beneficiary
    
    Includes all fields of `Reference`.
    
*   `dependent` (_string_) Dependent number
*   `relationship` (_object_) Beneficiary relationship to the subscriber
    
    Includes all fields of `CodeableConcept`.
    
*   `period` (_object_) Coverage start and end dates
    
    Includes all fields of `Period`.
    
*   `contract` (_array of Reference_) Contract details
*   `subrogation` (_boolean_) Reimbursement to insurer
*   `network` (_string_) Insurer network
*   `order` (_positiveInt (integer)_) Relative order of the coverage
*   `payor` (_array of Reference_, required) Issuer of the policy
*   `subscriber` (_object_) Subscriber to the policy
    
    Includes all fields of `Reference`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `extension-militaryStatus` (_array of code_) Military Status
    *   `reference` (_string_) Literal reference, Relative, internal or absolute URL
    *   `type` (_object_) Type the reference refers to
        
        Includes all fields of `uri`.
        
    *   `identifier` (_object_) Logical reference, when literal reference is not known
        
        Includes all fields of `Identifier`.
        
    *   `display` (_string_) Text alternative for the resource
*   `class` (_array of object_) Additional coverage classifications
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `type` (_object_, required) Type of class such as 'group' or 'plan'
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `group`, `subgroup`, `plan`, `subplan`, `class`, `subclass`, `sequence`, `rxbin`, `rxpcn`, `rxid`, `rxgroup`.
    *   `value` (_string_, required) Value associated with the type
    *   `name` (_string_) Human readable description of the type and value
*   `costToBeneficiary` (_array of object_) Patient payments for services/products
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `type` (_object_) Cost category
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `gpvisit`, `spvisit`, `emergency`, `inpthosp`, `televisit`, `urgentcare`, `copaypct`, `copay`, `deductible`, `maxoutofpocket`.
    *   `valueQuantity` (_object_, required) The amount or percentage due from the beneficiary
        
        Includes all fields of `Quantity`.
        
    *   `exception` (_array of object_) Exceptions for patient payments
        
        Includes all fields of `BackboneElement`.
        
        *   `id` (_string_) Unique id for inter-element referencing
        *   `type` (_object_, required) Exception category
            
            Includes all fields of `CodeableConcept`.
            
            *   `coding` (_array of object_) Code defined by a terminology system
                
                Includes all fields of `Coding`.
                
                *   `code` (_code (string)_)  
                    Allowed values: `retired`, `foster`.
        *   `period` (_object_) The effective period of the exception
            
            Includes all fields of `Period`.
            

### Location

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Location`.
*   `id` (_id (string)_) Logical id of the location
*   `identifier` (_array of Identifier_) Unique code or number identifying the location to its users
*   `text` (_object_) Text summary of the resource, for human interpretation
    
    Includes all fields of `Narrative`.
    
*   `contained` (_array of Resource_) Contained, inline Resources
*   `status` (_code (string)_) active | suspended | inactive  
    Allowed values: `active`, `suspended`, `inactive`.
*   `operationalStatus` (_object_) The operational status of the location (typically only for a bed/room)
    
    Includes all fields of `Coding`.
    
    *   `code` (_code (string)_)  
        Allowed values: `C`, `H`, `I`, `K`, `O`, `U`.
*   `name` (_string_) Name of the location as used by humans
*   `alias` (_array of string_) A list of alternate names that the location is known as, or was known as, in the past
*   `description` (_string_) Additional details about the location that could be displayed as further information to identify the location beyond its name
*   `mode` (_code (string)_) instance | kind  
    Allowed values: `instance`, `kind`.
*   `telecom` (_array of ContactPoint_) Contact details of the location
*   `address` (_object_) Physical location
    
    Includes all fields of `Address`.
    
*   `physicalType` (_object_) Physical form of the location
    
    Includes all fields of `CodeableConcept`.
    
*   `position` (_object_) The absolute geographic location
    
    Includes all fields of `BackboneElement`.
    
    *   `longitude` (_object_, required) Longitude with WGS84 datum
        
        Includes all fields of `decimal`.
        
    *   `latitude` (_object_, required) Latitude with WGS84 datum
        
        Includes all fields of `decimal`.
        
    *   `altitude` (_object_) Altitude with WGS84 datum
        
        Includes all fields of `decimal`.
        
*   `managingOrganization` (_object_) Organization responsible for provisioning and upkeep
    
    Includes all fields of `Reference`.
    
*   `endpoint` (_array of Reference_) Technical endpoints providing access to services operated for the location
*   `type` (_object_) Type of function performed
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `DX`, `CVDX`, `CATH`, `ECHO`, `GIDX`, `ENDOS`, `RADDX`, `RADO`, `RNEU`, `HOSP`, `CHR`, `GACH`, `MHSP`, `PSYCHF`, `RH`, `RHAT`, `RHII`, `RHMAD`, `RHPI`, `RHPIH`, `RHPIMS`, `RHPIVS`, `RHYAD`, `HU`, `BMTU`, `CCU`, `CHEST`, `EPIL`, `ER`, `ETU`, `HD`, `HLAB`, `INLAB`, `OUTLAB`, `HRAD`, `HUSCS`, `ICU`, `PEDICU`, `PEDNICU`, `INPHARM`, `MBL`, `NCCS`, `NS`, `OUTPHARM`, `PEDU`, `PHU`, `RHU`, `SLEEP`, `NCCF`, `SNF`, `OF`, `ALL`, `AMPUT`, `BMTC`, `BREAST`, `CANC`, `CAPC`, `CARD`, `PEDCARD`, `COAG`, `CRS`, `DERM`, `ENDO`, `PEDE`, `ENT`, `FMC`, `GI`, `PEDGI`, `GIM`, `GYN`, `HEM`, `PEDHEM`, `HTN`, `IEC`, `INFD`, `PEDID`, `INV`, `LYMPH`, `MGEN`, `NEPH`, `PEDNEPH`, `NEUR`, `OB`, `OMS`, `ONCL`, `PEDHO`, `OPH`, `OPTC`, `ORTHO`, `HAND`, `PAINCL`, `PC`, `PEDC`, `PEDRHEUM`, `POD`, `PREV`, `PROCTO`, `PROFF`, `PROS`, `PSI`, `PSY`, `RHEUM`, `SPMED`, `SU`, `PLS`, `URO`, `TR`, `TRAVEL`, `WND`, `RTF`, `PRC`, `SURF`, `DADDR`, `MOBL`, `AMB`, `PHARM`, `ACC`, `COMM`, `CSC`, `PTRES`, `SCHOOL`, `UPC`, `WORK`.
*   `partOf` (_object_) Another Location this one is physically a part of
    
    Includes all fields of `Reference`.
    
*   `hoursOfOperation` (_array of object_) What days/times during a week is this location usually open
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `daysOfWeek` (_array of code (string)_) mon | tue | wed | thu | fri | sat | sun  
        Items: Allowed values: `mon`, `tue`, `wed`, `thu`, `fri`, `sat`, `sun`.
    *   `allDay` (_boolean_) The Location is open all day
    *   `openingTime` (_object_) Time that the Location opens
        
        Includes all fields of `time`.
        
    *   `closingTime` (_object_) Time that the Location closes
        
        Includes all fields of `time`.
        
*   `availabilityExceptions` (_string_) Description of availability exceptions

### ServiceRequest

Includes all fields of `DomainResource`.

*   `resourceType` (_string_, required)  
    Allowed values: `ServiceRequest`.
*   `identifier` (_array of Identifier_) Identifiers assigned to this order
*   `instantiatesCanonical` (_array of object_) Instantiates FHIR protocol or definition
    
    Each item: A URI that refers to a resource by its canonical URL, which are the resources with a URL property. The canonical type differs from a URI and can have a version appended that's separated by a vertical bar (|). The type canonical isn't used for the actual canonical URLs that are the target of these references, but for the URIs that refer to them, and can have the version suffix in them. Like other URIs, elements of type canonical can also have #fragment references.
    
    Includes all fields of `uri`.
    
*   `instantiatesUri` (_array of uri_) Instantiates external protocol or definition
*   `basedOn` (_array of Reference_) What request fulfills
*   `replaces` (_array of Reference_) What request replaces
*   `requisition` (_object_) Composite Request ID
    
    Includes all fields of `Identifier`.
    
*   `status` (_code (string)_, required) draft | active | on-hold | revoked | completed | entered-in-error | unknown  
    Allowed values: `draft`, `active`, `on-hold`, `revoked`, `completed`, `entered-in-error`, `unknown`.
*   `intent` (_code (string)_, required) proposal | plan | directive | order | original-order | reflex-order | filler-order | instance-order | option  
    Allowed values: `proposal`, `plan`, `directive`, `order`, `original-order`, `reflex-order`, `filler-order`, `instance-order`, `option`.
*   `category` (_array of CodeableConcept_) Classification of service
*   `priority` (_code (string)_) routine | urgent | asap | stat  
    Allowed values: `routine`, `urgent`, `asap`, `stat`.
*   `doNotPerform` (_boolean_) True if service/procedure should not be performed
*   `quantityQuantity` (_object_) Service amount
    
    Includes all fields of `Quantity`.
    
*   `code` (_object_) What is being requested/ordered
    
    Includes all fields of `CodeableConcept`.
    
*   `orderDetail` (_array of CodeableConcept_) Additional order information
*   `occurencePeriod` (_object_) When service should occur
    
    Includes all fields of `Period`.
    
*   `subject` (_object_, required) Individual or Entity the service is ordered for
    
    Includes all fields of `Reference`.
    
*   `encounter` (_object_) Encounter in which the request was created
    
    Includes all fields of `Reference`.
    
*   `authoredOn` (_object_) Date request signed
    
    Includes all fields of `dateTime`.
    
*   `requester` (_object_) Who/what is requesting service
    
    Includes all fields of `Reference`.
    
*   `performerType` (_object_) Performer role
    
    Includes all fields of `CodeableConcept`.
    
*   `performer` (_array of Reference_) Requested performer
*   `locationCode` (_array of CodeableConcept_) Requested location
*   `locationReference` (_array of Reference_) Requested location
*   `reasonCode` (_array of CodeableConcept_) Explanation/Justification for procedure or service
*   `reasonReference` (_array of Reference_) Explanation/Justification for service or service
*   `insurance` (_array of Reference_) Associated insurance coverage
*   `supportingInfo` (_array of Reference_) Additional clinical information
*   `specimen` (_array of Reference_) Procedure Samples
*   `bodySite` (_array of CodeableConcept_) Location on Body
*   `note` (_array of Annotation_) Comments
*   `patientInstruction` (_string_) Patient or consumer-oriented instructions
*   `relevantHistory` (_array of Reference_) Request provenance

### QuestionnaireResponseBundle

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `Bundle`.
*   `type` (_string_, required)  
    Allowed values: `collection`.
*   `entry` (_array of object_)
    
    Includes all fields of `PASQuestionnaireResponse`.
    

### Element

*   `id` (_id (string)_) Specifies the internal ID of the element.

### ClaimResponse

Includes all fields of `Resource`.

*   `resourceType` (_string_, required)  
    Allowed values: `ClaimResponse`.
*   `id` (_id (string)_) An id for the claimresponse
*   `identifier` (_array of Identifier_) An identifier for the claimresponse
*   `text` (_object_) Text summary of the resource, for human interpretation
    
    Includes all fields of `Narrative`.
    
*   `contained` (_array of Resource_) Contained, inline Resources
*   `status` (_code (string)_, required) active | cancelled | draft | entered-in-error  
    Allowed values: `active`, `cancelled`, `draft`, `entered-in-error`.
*   `type` (_object_, required) More granular claim type
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `institutional`, `oral`, `pharmacy`, `professional`, `vision`.
*   `subType` (_object_) More granular claim type
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `ortho`, `emergency`.
*   `use` (_code (string)_, required) claim | preauthorization | predetermination  
    Allowed values: `claim`, `preauthorization`, `predetermination`.
*   `patient` (_object_, required) The recipient of the products and services
    
    Includes all fields of `Reference`.
    
*   `created` (_object_, required) Response creation date
    
    Includes all fields of `dateTime`.
    
*   `insurer` (_object_, required) Party responsible for reimbursement
    
    Includes all fields of `Reference`.
    
*   `requestor` (_object_) Party responsible for the claim
    
    Includes all fields of `Reference`.
    
*   `request` (_object_) Reference to PASClaim
    
    Includes all fields of `Reference`.
    
*   `outcome` (_code (string)_, required) queued | complete | error | partial  
    Allowed values: `queued`, `complete`, `error`, `partial`.
*   `disposition` (_string_) Disposition Message
*   `preAuthRef` (_string_) Preauthorization reference
*   `preAuthPeriod` (_object_) Preauthorization reference effective period
    
    Includes all fields of `Period`.
    
*   `payeeType` (_object_) Party to be paid any benefits payable
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `subscriber`, `provider`, `other`.
*   `error` (_array of object_) All insurances for order requests
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `itemSequence` (_positiveInt (integer)_) Item sequence number
    *   `detailSequence` (_positiveInt (integer)_) Detail sequence number
    *   `subDetailSequence` (_positiveInt (integer)_) Subdetail sequence number
    *   `code` (_object_, required) Error code detailing processing issues
        
        Includes all fields of `CodeableConcept`.
        
*   `insurance` (_array of object_) All insurances for order requests
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `businessArrangement` (_string_) Additional provider contract number
    *   `claimResponse` (_object_) Adjudication results
        
        Includes all fields of `Reference`.
        
    *   `sequence` (_positiveInt (integer)_, required) Insurance instance identifier
    *   `focal` (_boolean_, required) Coverage to be used for adjudication
    *   `coverage` (_object_, required) Reference to Coverage Resource
        
        Includes all fields of `Reference`.
        
*   `item` (_array of object_) Adjudication for claim line items
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `extension-itemPreAuthIssueDate` (_object_) review action
        
        Includes all fields of `date`.
        
    *   `extension-itemPreAuthPeriod` (_object_) Extension
        
        Includes all fields of `Period`.
        
    *   `extension-itemTraceNumber` (_array of Identifier_) Uniquely identifies this claim item.
    *   `extension-authorizationNumber` (_string_) A string assigned by the UMO to an authorized review outcome associated with this service item.
    *   `extension-administrationReferenceNumber` (_string_) A string assigned by the UMO to the original disallowed review outcome associated with this service item.
    *   `extension-itemAuthorizedDate` (_dateTime | Period_) The date/period by which the item that is pre-authorized must be completed.
        
        One of: `dateTime`, `Period`.
        
    *   `itemSequence` (_positiveInt (integer)_, required) Claim item instance identifier
    *   `noteNumber` (_array of positiveInt_) Applicable note numbers
    *   `adjudication` (_array of object_, required)
        
        Includes all fields of `BackboneElement`.
        
        *   `id` (_string_) Unique id for inter-element referencing
        *   `category` (_object_, required) Type of adjudication information
            
            Includes all fields of `CodeableConcept`.
            
            *   `coding` (_array of object_) Code defined by a terminology system
                
                Includes all fields of `Coding`.
                
                *   `code` (_code (string)_)  
                    Allowed values: `submitted`, `copay`, `eligible`, `deductible`, `unallocdeduct`, `eligpercent`, `tax`, `benefit`.
        *   `reason` (_object_) Explanation of adjudication outcome
            
            Includes all fields of `CodeableConcept`.
            
            *   `coding` (_array of object_) Code defined by a terminology system
                
                Includes all fields of `Coding`.
                
                *   `code` (_code (string)_)  
                    Allowed values: `ar001`, `ar002`.
        *   `amount` (_object_) Monetary amount
            
            Includes all fields of `Money`.
            
        *   `value` (_object_) Non-monetary value
            
            Includes all fields of `decimal`.
            
    *   `detail` (_array of object_)
        
        Includes all fields of `BackboneElement`.
        
        *   `id` (_string_) Unique id for inter-element referencing
        *   `detailSequence` (_positiveInt (integer)_, required) Claim detail instance identifier
        *   `noteNumber` (_array of positiveInt_) Applicable note numbers
        *   `subDetail` (_array of object_) Adjudication for claim sub-details
            
            Includes all fields of `BackboneElement`.
            
            *   `id` (_string_) Unique id for inter-element referencing
            *   `subDetailSequence` (_positiveInt (integer)_, required) Claim sub-detail instance identifier
            *   `noteNumber` (_array of positiveInt_) Applicable note numbers
            *   `adjudication` (_object_) Unknown reference to ClaimResponse.item.adjudication
                
                Includes all fields of `adjudication`.
                
*   `addItem` (_array of object_) Adjudication for claim line items
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `productOrService` (_object_, required) review action
        
        Includes all fields of `CodeableConcept`.
        
    *   `adjudication` (_object_, required) Added items adjudication
        
        Includes all fields of `adjudication`.
        
    *   `itemSequence` (_array of positiveInt_) Item sequence number
    *   `detailSequence` (_array of positiveInt_) Detail sequence number
    *   `subdetailSequence` (_array of positiveInt_) Subdetail sequence number
    *   `provider` (_array of Reference_) Authorized providers
    *   `modifier` (_array of object_) Service/Product billing modifiers
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `a`, `b`, `c`, `e`, `rooh`, `x`.
    *   `programCode` (_array of object_) Program the product or service is provided under
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `as`, `hd`, `auscr`, `none`.
    *   `locationCodeableConcept` (_object_) Place of service or where product was supplied
        
        Includes all fields of `CodeableConcept`.
        
    *   `servicedPeriod` (_object_) Date or dates of service or product delivery
        
        Includes all fields of `Period`.
        
    *   `quantity` (_object_) Count of products or services
        
        Includes all fields of `Quantity`.
        
    *   `unitPrice` (_object_) Fee, charge or cost per item
        
        Includes all fields of `Money`.
        
    *   `net` (_object_) Total item cost
        
        Includes all fields of `Money`.
        
    *   `factor` (_object_) Price scaling factor
        
        Includes all fields of `decimal`.
        
    *   `bodySite` (_object_) Anatomical location
        
        Includes all fields of `CodeableConcept`.
        
    *   `subSite` (_array of object_) Anatomical sub-location
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `M`, `O`, `I`, `D`, `B`, `V`, `L`, `MO`, `DO`, `DI`, `MOD`.
    *   `noteNumber` (_array of positiveInt_) Applicable note numbers
    *   `detail` (_array of object_)
        
        Includes all fields of `BackboneElement`.
        
        *   `id` (_string_) Unique id for inter-element referencing
        *   `productOrService` (_object_, required) Billing, service, product, or drug code
            
            Includes all fields of `CodeableConcept`.
            
        *   `modifier` (_array of object_) Service/Product billing modifiers
            
            Includes all fields of `CodeableConcept`.
            
            *   `coding` (_array of object_) Code defined by a terminology system
                
                Includes all fields of `Coding`.
                
                *   `code` (_code (string)_)  
                    Allowed values: `a`, `b`, `c`, `e`, `rooh`, `x`.
        *   `quantity` (_object_) Count of products or services
            
            Includes all fields of `Quantity`.
            
        *   `unitPrice` (_object_) Fee, charge or cost per item
            
            Includes all fields of `Money`.
            
        *   `factor` (_object_) Price scaling factor
            
            Includes all fields of `decimal`.
            
        *   `net` (_object_) Total item cost
            
            Includes all fields of `Money`.
            
        *   `noteNumber` (_array of positiveInt_) Applicable note numbers
        *   `adjudication` (_object_) Added items detail adjudication
            
            Includes all fields of `adjudication`.
            
        *   `subDetail` (_array of object_) Insurer added line items
            
            Includes all fields of `BackboneElement`.
            
            *   `id` (_string_) Unique id for inter-element referencing
            *   `productOrService` (_object_, required) Billing, service, product, or drug code
                
                Includes all fields of `CodeableConcept`.
                
            *   `modifier` (_array of object_) Service/Product billing modifiers
                
                Includes all fields of `CodeableConcept`.
                
                *   `coding` (_array of object_) Code defined by a terminology system
                    
                    Includes all fields of `Coding`.
                    
                    *   `code` (_code (string)_)  
                        Allowed values: `a`, `b`, `c`, `e`, `rooh`, `x`.
            *   `quantity` (_object_) Count of products or services
                
                Includes all fields of `Quantity`.
                
            *   `unitPrice` (_object_) Fee, charge or cost per item
                
                Includes all fields of `Money`.
                
            *   `factor` (_object_) Price scaling factor
                
                Includes all fields of `decimal`.
                
            *   `net` (_object_) Total item cost
                
                Includes all fields of `Money`.
                
            *   `noteNumber` (_array of positiveInt_) Applicable note numbers
            *   `adjudication` (_object_) Added items detail adjudication
                
                Includes all fields of `adjudication`.
                
*   `adjudication` (_object_) Header-level adjudication
    
    Includes all fields of `adjudication`.
    
*   `processNote` (_array of object_) Adjudication for claim line items
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `number` (_positiveInt (integer)_) Note instance identifier
    *   `type` (_code (string)_) display | print | printoper  
        Allowed values: `display`, `print`, `printoper`.
    *   `language` (_object_) Language of the text
        
        Includes all fields of `CodeableConcept`.
        
    *   `text` (_string_, required) reason of claim processing
*   `fundsReserve` (_object_) Funds reserved status
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `patient`, `provider`, `none`.
*   `form` (_object_) Printed reference or actual form
    
    Includes all fields of `Attachment`.
    
*   `communicationRequest` (_array of Reference_) Request for additional information
*   `payment` (_object_) Payment Details
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `adjustment` (_object_) Payment adjustment for non-claim issues
        
        Includes all fields of `Money`.
        
    *   `adjustmentReason` (_object_) Explanation for the adjustment
        
        Includes all fields of `CodeableConcept`.
        
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `a001`, `a002`.
    *   `date` (_object_) Expected date of payment
        
        Includes all fields of `date`.
        
    *   `identifier` (_object_) Business identifier for the payment
        
        Includes all fields of `Identifier`.
        
    *   `type` (_object_, required) Partial or complete payment
        
        Includes all fields of `CodeableConcept`.
        
        *   `coding` (_array of object_) Code defined by a terminology system
            
            Includes all fields of `Coding`.
            
            *   `code` (_code (string)_)  
                Allowed values: `complete`, `partial`.
    *   `amount` (_object_, required) Payable amount after adjustment
        
        Includes all fields of `Money`.
        
*   `formCode` (_object_) Printed form identifier
    
    Includes all fields of `CodeableConcept`.
    
*   `total` (_array of object_) Adjudication totals
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Unique id for inter-element referencing
    *   `category` (_object_, required) Type of adjudication information
        
        Includes all fields of `CodeableConcept`.
        
    *   `amount` (_object_, required) Financial total for the category
        
        Includes all fields of `Money`.
        

### Resource

Specifies the base resource.

*   `id` (_id (string)_) Specifies the ID of the base resource.
*   `meta` (_object_) Specifies the metadata about the resource.
    
    Includes all fields of `Meta`.
    
*   `implicitRules` (_object_) Specifies a set of rules that's used to create the content.
    
    Includes all fields of `uri`.
    
*   `language` (_code (string)_) Specifies the language of the resource content.

### Identifier

Represents a numeric or alphanumeric string that's associated with a single object or entity within a given system. Typically, identifiers are used to connect the content in the resources to external content available in other frameworks or protocols. Identifiers are associated with objects and can change or retire due to human or system processes and errors.

*   `use` (_code (string)_) usual | official | temp | secondary (If known)  
    Allowed values: `usual`, `official`, `temp`, `secondary`, `old`.
*   `type` (_object_) Describes the identifier.
    
    Includes all fields of `CodeableConcept`.
    
*   `system` (_object_) Provides the namespace for the identifier value.
    
    Includes all fields of `uri`.
    
*   `value` (_string_) Specifies the ID value of the identifier.
*   `period` (_object_) Specifies the time period when the ID is or was valid for use.
    
    Includes all fields of `Period`.
    
*   `assigner` (_object_) Specifies the organization that issued the ID.
    
    Includes all fields of `Reference`.
    

### dateTime

Specifies a date, date and time, or partial date (year or year with month). If hours and minutes are specified, a time zone is populated. Seconds must be provided due to schema type constraints but allows zero-filled values. Dates must be valid dates. The time, "24:00" isn't allowed.

Type: `string`.

Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\])(T(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?(Z|(\\+|-)((0\[0-9\]|1\[0-3\]):\[0-5\]\[0-9\]|14:00)))?)?)?$.

### BackboneElement

Includes all fields of `Element`.

*   `modifierExtension` (_array of Extension_) Specifies the modifier extensions.

### positiveInt

Specifies any positive integer (>= 1) with regex - +?\[1-9\]\[0-9\]\*.

Type: `integer`.

Minimum: 1.

### Period

Specifies a time period defined by a start and end date or time.

Includes all fields of `Element`.

*   `start` (_dateTime (string)_) Specifies the starting time with inclusive boundary.
*   `end` (_dateTime (string)_) Specifies the end time with inclusive boundary, if not ongoing.

### date

Specifies a date or partial date (year or year with month) without a time zone. Dates must be valid dates.

Type: `string`.

Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\]))?)?$. Example: `1970-08-07`.

### Address

Specifies an address that's expressed using postal conventions as opposed to GPS or other location definition formats. Usage of address data type can include delivering mail and visiting locations that aren't valid for mail delivery. There are a variety of postal address formats defined around the world.

Includes all fields of `Element`.

*   `use` (_code (string)_) Specifies the usage of the address. Possible values are home, work, temp, old, and billing.  
    Allowed values: `home`, `work`, `temp`, `old`, `billing`.
*   `type` (_code (string)_) Specifies the address type. Possible values are postal, physical, and both.  
    Allowed values: `postal`, `physical`, `both`.
*   `text` (_string_) Specifies the text representation of the address.
*   `line` (_array of string_) Specifies the street name, number, direction, and P.O. Box.
*   `city` (_string_) Specifies the name of city or town.
*   `district` (_string_) Specifies the district name (aka county).
*   `state` (_string_) Specifies the sub-unit of country (abbreviations are accepted).
*   `postalCode` (_string_) Specifies the postal code of the area.
*   `country` (_string_) Specifies the country, which can be an ISO 3166 2 or 3-letter code.
*   `period` (_object_) Specifies the time period for the usage of the address.
    
    Includes all fields of `Period`.
    

### Meta

Holds the set of metadata (meta element) of the type Meta that each resource contains. Gives technical and workflow context to the resource. Though the metadata items are optional, some or all of the items are required in certain implementations or contexts.

*   `profile` (_array of object_) Specifies the profiles that a resource claims to conform to.
    
    Each item: A URI that refers to a resource by its canonical URL, which are the resources with a URL property. The canonical type differs from a URI and can have a version appended that's separated by a vertical bar (|). The type canonical isn't used for the actual canonical URLs that are the target of these references, but for the URIs that refer to them, and can have the version suffix in them. Like other URIs, elements of type canonical can also have #fragment references.
    
    Includes all fields of `uri`.
    

### ContactPoint

Provides details for different technology-mediated contact points for a person or organization, including telephone or email.

Includes all fields of `Element`.

*   `system` (_code (string)_)  
    Allowed values: `phone`, `fax`, `email`, `sms`, `pager`, `url`, `other`.
*   `value` (_string_) Specifies the actual contact point details.
*   `use` (_code (string)_) Specifies the purpose of the contact point.  
    Allowed values: `home`, `work`, `temp`, `old`, `mobile`.
*   `rank` (_positiveInt (integer)_) Specifies the preferred order of use (1 = highest).
*   `period` (_object_) Specifies the time period when the contact point was or is in use
    
    Includes all fields of `Period`.
    

### HumanName

Specifies the name of a human with text, parts, and usage information.

Includes all fields of `Element`.

*   `use` (_code (string)_)  
    Allowed values: `usual`, `official`, `temp`, `nickname`, `anonymous`, `old`, `maiden`.
*   `text` (_string_) Specifies the text representation of the full name.
*   `family` (_string_) Specifies the family name or the surname.
*   `given` (_array of string_) Specifies the given names, which includes middle names and not always the first name.
*   `prefix` (_array of string_) Specifies the parts that come before the name.
*   `suffix` (_array of string_) Specifies the parts that come after the name.
*   `period` (_object_) Specifies the time period when the name was or is in use.
    
    Includes all fields of `Period`.
    

### Narrative

Includes all fields of `Element`.

*   `status` (_code (string)_, required) generated | extensions | additional | empty  
    Allowed values: `generated`, `extensions`, `additional`, `empty`.
*   `div` (_object_, required) Specifies the limited xhtml content.
    
    Includes all fields of `xhtml`.
    

### Attachment

Specifies the content in a format that's defined elsewhere.

Includes all fields of `Element`.

*   `contentType` (_code (string)_) Specifies the mime type of the content, such as a charset.
*   `language` (_code (string)_) Specifies the human language of the content (BCP-47).
*   `title` (_string_) Specifies the label to display in place of the data.
*   `creation` (_object_) Specifies the date when the attachment was first created.
    
    Includes all fields of `dateTime`.
    
*   `height` (_positiveInt (integer)_) Specifies the height of the image in pixels.
*   `width` (_positiveInt (integer)_) Specifies the width of the image in pixels.
*   `frames` (_positiveInt (integer)_) Specifies the number of frames if > 1.
*   `duration` (_decimal (number)_) Specifies the length in seconds.
*   `pages` (_positiveInt (integer)_) Specifies the number of printed pages.

### Quantity

Specifies a measured amount or an amount that can potentially be measured.

Includes all fields of `Element`.

*   `value` (_decimal (number)_) Specifies the numerical value with implicit precision.
*   `comparator` (_code (string)_) Specifies the method to understand the value.  
    Allowed values: `<`, `<=`, `>=`, `>`.
*   `unit` (_string_) Specifies the unit representation.
*   `system` (_object_) Specifies the system that defines the coded unit form.
    
    Includes all fields of `uri`.
    
*   `code` (_code (string)_) Specifies the coded form of the unit.

### decimal

Specifies the rational numbers that have a decimal representation. See below about the precision of the number. Regex: -?(0|\[1-9\]\[0-9\]\*)(.\[0-9\]+)?(\[eE\]\[+-\]?\[0-9\]+)?

Type: `number`.

### time

A time during the day with no date specified, which can be converted to a duration since midnight. Seconds must be provided due to schema type constraints but allows zero-filled values. The time, "24:00" is not allowed, and neither is a time zone.

Type: `string`.

Pattern: ^(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?$.

### DomainResource

A resource with narrative, extensions, and contained resources

Includes all fields of `Resource`.

*   `text` (_object_) Text summary of the resource, for human interpretation
    
    Includes all fields of `Narrative`.
    
*   `contained` (_array of Resource_) Contained, inline Resources

### Annotation

Text node with attribution

Includes all fields of `Element`.

*   `time` (_object_) When the annotation was made
    
    Includes all fields of `dateTime`.
    
*   `text` (_object_, required) The annotation - text content (as markdown)
    
    Includes all fields of `markdown`.
    

### Money

Includes all fields of `Element`.

*   `value` (_decimal (number)_) Specifies the numerical value with implicit precision.
*   `currency` (_code (string)_) Specifies the ISO 4217 currency code.

### adjudication

Specifies the adjudication for the claim line items.

Array of `object`.

Includes all fields of `BackboneElement`.

*   `id` (_string_) Specifies the unique ID for the inter-element referencing.
*   `category` (_object_, required) Specifies the category of the review action.
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `submitted`, `copay`, `eligible`, `deductible`, `unallocdeduct`, `eligpercent`, `tax`, `benefit`.
*   `reason` (_object_) Specifies the reason for the review action.
    
    Includes all fields of `CodeableConcept`.
    
    *   `coding` (_array of object_) Code defined by a terminology system
        
        Includes all fields of `Coding`.
        
        *   `code` (_code (string)_)  
            Allowed values: `ar001`, `ar002`.
*   `amount` (_object_) Specifies the monetary amount.
    
    Includes all fields of `Money`.
    
*   `value` (_decimal (number)_) Specifies the non-monetary value.

### Extension

Optional. Specifies the extensions element and rule. Must have either extensions or value\[x\], but not both elements defined in the ancestors ID or extension.

Includes all fields of `Element`.

*   `url` (_object_, required) Identifies the meaning of the extension.
    
    Includes all fields of `uri`.
    
*   `value` (_string_) Specifies the value of the extension.

### xhtml

Type: `string`.

### markdown

Includes all fields of `Extension`.

*   `url` (_uri_, required)