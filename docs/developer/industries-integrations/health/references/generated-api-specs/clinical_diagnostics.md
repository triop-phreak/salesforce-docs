---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fceb07b3b3ebfc748ae4201c2ba9546355da86593c11f8747d2007eac972c9b0
title: Clinical Diagnostics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/health/references/generated-api-specs/clinical_diagnostics.md
canonical_url: https://developer.salesforce.com/docs/industries/health/references/clinical_diagnostics
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f4f4971a31e5e46a1121bee6a340c41393d4ecb12d7e11fc0e84290abae66a
products:
  - Health
---
Clinical Diagnostics

# Clinical Diagnostics

Use the FHIR R4 Clinical Diagnostics API to manage the Observation, DiagnosticReport, and DocumentReference resources. The Observation resource records details, such as clinical laboratory data and vital signs. The DiagnosticReport resource provides details related to a diagnostic service such as a Radiology report or Pathology report. The DocumentReference resource indexes a document, clinical note, and other binary objects to make them available to a healthcare system.

**Version:** v1

Protocols: https.

## Operations

### GET Retrieves all observations

`GET /Observation`

Retrieves a set of resources by using filters.

#### Parameters

*   `code` (query, string) The code of the observation type.
*   `patient` (query, string) The subject that the observation is about if subject is a patient.
*   `X-CORRELATION-ID` (header, string)

#### Responses

*   **200**
    
    Media type: `application/fhir+json`. Schema: `ObservationBundle`.
    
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
    
    _Example_
    
    ```
    {
        "resourceType": "Bundle",
        "id": "5410528a-15ed-45cc-b18a-fe87f65ca2b7",
        "meta": {
            "lastUpdated": "2023-08-08T10:03:38.569Z"
        },
        "type": "searchset",
        "total": 1,
        "link": [
            {
                "relation": "self",
                "url": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/Observation?code=http://loinc.org%7C57837-99&patient=001RO00000AzQZ9YAN"
            }
        ],
        "entry": [
            {
                "fullUrl": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/Observation/0hIRO00000006zf2AA",
                "search": {
                    "mode": "match"
                },
                "resource": {
                    "resourceType": "Observation",
                    "id": "0hIRO00000006zf2AA",
                    "name": "Observation Data",
                    "status": "final",
                    "category": [
                        {
                            "coding": [
                                {
                                    "code": "vital-sign",
                                    "system": "http://terminology.hl7.org/CodeSystem/observation-category"
                                }
                            ]
                        }
                    ],
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "57837-99",
                                "display": "Body weight"
                            }
                        ]
                    },
                    "subject": {
                        "reference": "Patient/001RO00000AzQZ9YAN"
                    },
                    "effectivePeriod": {
                        "start": "2008-07-17T23:23:00.000Z",
                        "end": "2009-07-17T23:23:00.000Z"
                    },
                    "issued": "2004-05-13T15:49:49.000Z",
                    "performer": [{
                        "reference": "Patient/001RO00000AzQZ9YAN",
                        "type": "Patient"
                    }],
                    "bodySite": {
                        "coding": [
                            {
                                "system": "http://snomed.info/sct",
                                "code": "65904435",
                                "display": "Left external ear structure"
                            }
                        ],
                        "text": "Left external ear structure"
                    },
                    "interpretation": [
                        {
                            "coding": [
                                {
                                    "code": "468359832"
                                }
                            ]
                        }
                    ],
                    "method": {
                        "coding": [
                            {
                                "system": "http://snomed.info/sct",
                                "code": "867859167",
                                "display": "Negative"
                            },
                            {
                                "system": "https://acme.lab/resultcodes",
                                "code": "KAG1",
                                "display": "Negative"
                            }
                        ],
                        "text": "Negative"
                    },
                    "referenceRange": [
                        {
                            "low": {
                                "value": 7.9
                            },
                            "high": {
                                "value": 72.95
                            },
                            "text": "Negative for Chlamydia Trachomatis rRNA"
                        }
                    ],
                    "component": [
                        {
                            "name": "Observatioon Component Data",
                            "code": {
                                "coding": [
                                    {
                                        "system": "http://loinc.org",
                                        "code": "745968-97",
                                        "display": "Body weight"
                                    }
                                ],
                                "text": "Body weight"
                            },
                            "dataAbsentReason": {
                                "coding": [
                                    {
                                        "code": "157183"
                                    }
                                ]
                            },
                            "interpretation": [
                                {
                                    "coding": [
                                        {
                                            "system": "http://snomed.info/sct",
                                            "code": "768976-09",
                                            "display": "Negative"
                                        },
                                        {
                                            "system": "https://acme.lab/resultcodes",
                                            "code": "DFG1",
                                            "display": "Negative"
                                        }
                                    ],
                                    "text": "Negative"
                                }
                            ],
                            "referenceRange": [
                                {
                                    "low": {
                                        "value": 7.81,
                                        "unit": "mm",
                                        "code": "mm[Hg]"
                                    },
                                    "high": {
                                        "value": 72.96,
                                        "unit": "mm",
                                        "code": "mm[Hg]"
                                    },
                                    "text": "Negative for Chlamydia Trachomatis rRNA"
                                }
                            ],
                            "valueQuantity": {
                                "value": 99.94,
                                "unit": "ratio",
                                "code": "ratio"
                            }
                        }
                    ],
                    "valueBoolean": "false"
                }
            }
        ]
    }
    ```
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example_
    
    ```
    {
        "resourceType": "OperationOutcome",
        "issue": [
            {
                "severity": "error",
                "code": "code-invalid",
                "details": {
                    "text": "DiagnosticReport details not found."
                }
            }
        ]
    }
    ```
    

### POST Creates an observation

`POST /Observation`

Creates an Observation, DiagnosticReport, or DocumentReference record.

#### Parameters

*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Request body

Media type: `application/fhir+json`. Schema: `Observation`.

Specifies the base resource.

_Example_

```
{
    "resourceType": "Observation",
    "name": "Observation Data",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-sign",
                    "display": "vital-sign"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "57837-99",
                "display": "Body weight"
            },
            {
                "system": "http://loinc.org",
                "code": "57067-96",
                "display": "Body weight"
            },
            {
                "system": "http://loinc.org",
                "code": "56877-97",
                "display": "Body weight"
            }
        ],
        "text": "Body weight"
    },
    "subject": {
        "reference": "Patient/001RO00000AzQZ9YAN"
    },
    
    "effectivePeriod": {
        "start": "2008-07-18T09:23:00+10:00",
        "end": "2009-07-18T09:23:00+10:00"
    },
    "issued": "2004-05-13T10:49:49.073-05:00",
    "performer": [
        {
            "reference": "Account/001RO00000AzQZ9YAN",
            "display": "Dr Henry Seven"
        }
    ],
    "valueQuantity": {
    "value": 99.97,
    "system": "http://unitsofmeasure.org",
    "code": "ratio"
  },
  
    "interpretation": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "468359832",
                    "display": "Negative"
                },
                {
                    "system": "https://acme.lab/resultcodes",
                    "code": "GTN",
                    "display": "Negative"
                }
            ],
            "text": "Negative for Chlamydia Trachomatis rRNA"
        }
    ],
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "65904435",
                "display": "Left external ear structure"
            }
        ],
        "text": "Left Ear"
    },
    "method": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "867859167",
                "display": "Negative"
            },
            {
                "system": "https://acme.lab/resultcodes",
                "code": "KAG1",
                "display": "Negative"
            }
        ],
        "text": "Negative for Chlamydia Trachomatis rRNA"
    },
    "referenceRange": [
        {
            "low": {
                "value": 7.9,
                "unit": "mm[Hg]",
                "code": "mm"
            },
            "high": {
                "value": 72.95,
                "unit": "mm[Hg]",
                "code": "mm"
            },
            "text": "Negative for Chlamydia Trachomatis rRNA"
        }
    ],
	"component": [{
        "name": "Observatioon Component Data",
		"code": {
			"coding": [{
				"system": "http://loinc.org",
				"code": "745968-97",
				"display": "Body weight"
			}],
			"text": "Body weight"
		},
	"valueQuantity": {
    "value": 99.94,
    "system": "http://unitsofmeasure.org",
    "code": "ratio"
  },
		
		"dataAbsentReason": {
			"coding": [{
				"system": "http://snomed.info/sct",
				"code": "157183",
				"display": "Negative"
			}, {
				"system": "https://acme.lab/resultcodes",
				"code": "FYA",
				"display": "Negative"
			}],
			"text": "Negative for Chlamydia Trachomatis rRNA"
		},
		"interpretation": [{
			"coding": [{
				"system": "http://snomed.info/sct",
				"code": "768976-09",
				"display": "Negative"
			}, {
				"system": "https://acme.lab/resultcodes",
				"code": "DFG1",
				"display": "Negative"
			}],
			"text": "Negative for Chlamydia Trachomatis rRNA"
		}],
		"referenceRange": [{
			"low": {
				"value": 7.81,
				"unit": "mm[Hg]",
				"code": "mm"
			},
			"high": {
				"value": 72.96,
				"unit": "mm[Hg]",
				"code": "mm"
			},
			"text": "Negative for Chlamydia Trachomatis rRNA"

		}]
	}]
}
```

#### Responses

*   **201** No match found. Resource created.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/Observation/123`.
    
    Media type: `application/fhir+json`. Schema: `Observation (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `Observation`.
    
    *   `id` (_string_) Specifies the ID of the created object.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example_
    
    ```
    {
        "resourceType": "Observation",
        "name": "Observation Data",
        "status": "final",
        "category": [
            {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                        "code": "vital-sign",
                        "display": "vital-sign"
                    }
                ]
            }
        ],
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "57837-99",
                    "display": "Body weight"
                },
                {
                    "system": "http://loinc.org",
                    "code": "57067-96",
                    "display": "Body weight"
                },
                {
                    "system": "http://loinc.org",
                    "code": "56877-97",
                    "display": "Body weight"
                }
            ],
            "text": "Body weight"
        },
        "subject": {
            "reference": "Patient/001RO00000AzQZ9YAN"
        },
        
        "effectivePeriod": {
            "start": "2008-07-18T09:23:00+10:00",
            "end": "2009-07-18T09:23:00+10:00"
        },
        "issued": "2004-05-13T10:49:49.073-05:00",
        "performer": [
            {
                "reference": "Account/001RO00000AzQZ9YAN",
                "display": "Dr Henry Seven"
            }
        ],
        "valueQuantity": {
        "value": 99.97,
        "system": "http://unitsofmeasure.org",
        "code": "ratio"
      },
      
        "interpretation": [
            {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "468359832",
                        "display": "Negative"
                    },
                    {
                        "system": "https://acme.lab/resultcodes",
                        "code": "GTN",
                        "display": "Negative"
                    }
                ],
                "text": "Negative for Chlamydia Trachomatis rRNA"
            }
        ],
        "bodySite": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "65904435",
                    "display": "Left external ear structure"
                }
            ],
            "text": "Left Ear"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "867859167",
                    "display": "Negative"
                },
                {
                    "system": "https://acme.lab/resultcodes",
                    "code": "KAG1",
                    "display": "Negative"
                }
            ],
            "text": "Negative for Chlamydia Trachomatis rRNA"
        },
        "referenceRange": [
            {
                "low": {
                    "value": 7.9,
                    "unit": "mm[Hg]",
                    "code": "mm"
                },
                "high": {
                    "value": 72.95,
                    "unit": "mm[Hg]",
                    "code": "mm"
                },
                "text": "Negative for Chlamydia Trachomatis rRNA"
            }
        ],
    	"component": [{
            "name": "Observatioon Component Data",
    		"code": {
    			"coding": [{
    				"system": "http://loinc.org",
    				"code": "745968-97",
    				"display": "Body weight"
    			}],
    			"text": "Body weight"
    		},
    	"valueQuantity": {
        "value": 99.94,
        "system": "http://unitsofmeasure.org",
        "code": "ratio"
      },
    		
    		"dataAbsentReason": {
    			"coding": [{
    				"system": "http://snomed.info/sct",
    				"code": "157183",
    				"display": "Negative"
    			}, {
    				"system": "https://acme.lab/resultcodes",
    				"code": "FYA",
    				"display": "Negative"
    			}],
    			"text": "Negative for Chlamydia Trachomatis rRNA"
    		},
    		"interpretation": [{
    			"coding": [{
    				"system": "http://snomed.info/sct",
    				"code": "768976-09",
    				"display": "Negative"
    			}, {
    				"system": "https://acme.lab/resultcodes",
    				"code": "DFG1",
    				"display": "Negative"
    			}],
    			"text": "Negative for Chlamydia Trachomatis rRNA"
    		}],
    		"referenceRange": [{
    			"low": {
    				"value": 7.81,
    				"unit": "mm[Hg]",
    				"code": "mm"
    			},
    			"high": {
    				"value": 72.96,
    				"unit": "mm[Hg]",
    				"code": "mm"
    			},
    			"text": "Negative for Chlamydia Trachomatis rRNA"
    
    		}]
    	}],
    "id": "123"
    }
    ```
    
*   **400** Precondition failed error indicating insufficient client criteria.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### GET Retrieves an observation by ID

`GET /Observation/{id}`

Retrieves the current content of a resource.

#### Parameters

*   `id` (path, id, required)
*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Responses

*   **200**
    
    Media type: `application/fhir+json`. Schema: `Observation`.
    
    Specifies the base resource.
    
    _Example_
    
    ```
    {
        "resourceType": "Observation",
        "id": "0hIRO000000072K2AQ",
        "name": "Observation Data",
        "status": "final",
        "category": [
            {
                "coding": [
                    {
                        "code": "vital-sign",
                        "system": "http://terminology.hl7.org/CodeSystem/observation-category"
                    }
                ]
            }
        ],
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "57837-99",
                    "display": "Body weight"
                }
            ]
        },
        "subject": {
            "reference": "Patient/001RO00000AzQZ9YAN"
        },
        "effectivePeriod": {
            "start": "2008-07-17T23:23:00.000Z",
            "end": "2009-07-17T23:23:00.000Z"
        },
        "issued": "2004-05-13T15:49:49.000Z",
        "performer": [{
            "reference": "Patient/001RO00000AzQZ9YAN",
            "type": "Patient"
        }],
        "bodySite": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "65904435",
                    "display": "Left external ear structure"
                }
            ],
            "text": "Left external ear structure"
        },
        "interpretation": [
            {
                "coding": [
                    {
                        "code": "468359832"
                    }
                ]
            }
        ],
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "867859167",
                    "display": "Negative"
                },
                {
                    "system": "https://acme.lab/resultcodes",
                    "code": "KAG1",
                    "display": "Negative"
                }
            ],
            "text": "Negative"
        },
        "referenceRange": [
            {
                "low": {
                    "value": 7.9,
                    "unit": "mm",
                    "code": "mm[Hg]"
                },
                "high": {
                    "value": 72.95,
                    "unit": "mm",
                    "code": "mm[Hg]"
                },
                "text": "Negative for Chlamydia Trachomatis rRNA"
            }
        ],
        "component": [
            {
                "name": "Observatioon Component Data",
                "code": {
                    "coding": [
                        {
                            "system": "http://loinc.org",
                            "code": "745968-97",
                            "display": "Body weight"
                        }
                    ],
                    "text": "Body weight"
                },
                "dataAbsentReason": {
                    "coding": [
                        {
                            "code": "157183"
                        }
                    ]
                },
                "interpretation": [
                    {
                        "coding": [
                            {
                                "system": "http://snomed.info/sct",
                                "code": "768976-09",
                                "display": "Negative"
                            },
                            {
                                "system": "https://acme.lab/resultcodes",
                                "code": "DFG1",
                                "display": "Negative"
                            }
                        ],
                        "text": "Negative"
                    }
                ],
                "referenceRange": [
                    {
                        "low": {
                            "value": 7.81,
                            "unit": "mm",
                            "code": "mm[Hg]"
                        },
                        "high": {
                            "value": 72.96,
                            "unit": "mm",
                            "code": "mm[Hg]"
                        },
                        "text": "Negative for Chlamydia Trachomatis rRNA"
                    }
                ],
                "valueQuantity": {
                    "value": 99.94,
                    "unit": "ratio",
                    "code": "ratio"
                }
            }
        ],
        "valueQuantity": {
            "value": 99.97,
            "unit": "ratio",
            "code": "ratio"
        }
    }
    ```
    
*   **404**
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### PUT Updates an observation by ID

`PUT /Observation/{id}`

Creates an Observation, DiagnosticReport, or DocumentReference record if no record exists for the specified ID or updates an existing record.

#### Parameters

*   `id` (path, id, required)
*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Request body

Media type: `application/fhir+json`. Schema: `Observation`.

Specifies the base resource.

_Example_

```
{
    "resourceType": "Observation",
    "name": "Observation Data",
	"id": "123",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-sign",
                    "display": "vital-sign"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "57837-99",
                "display": "Body weight"
            },
            {
                "system": "http://loinc.org",
                "code": "57067-96",
                "display": "Body weight"
            },
            {
                "system": "http://loinc.org",
                "code": "56877-97",
                "display": "Body weight"
            }
        ],
        "text": "Body weight"
    },
    "subject": {
        "reference": "Patient/001RO00000AzQZ9YAN"
    },
    
    "effectivePeriod": {
        "start": "2008-07-18T09:23:00+10:00",
        "end": "2009-07-18T09:23:00+10:00"
    },
    "issued": "2004-05-13T10:49:49.073-05:00",
    "performer": [
        {
            "reference": "Account/001RO00000AzQZ9YAN",
            "display": "Dr Henry Seven"
        }
    ],
    "valueQuantity": {
    "value": 99.97,
    "system": "http://unitsofmeasure.org",
    "code": "ratio"
  },
  
    "interpretation": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "468359832",
                    "display": "Negative"
                },
                {
                    "system": "https://acme.lab/resultcodes",
                    "code": "GTN",
                    "display": "Negative"
                }
            ],
            "text": "Negative for Chlamydia Trachomatis rRNA"
        }
    ],
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "65904435",
                "display": "Left external ear structure"
            }
        ],
        "text": "Left Ear"
    },
    "method": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "867859167",
                "display": "Negative"
            },
            {
                "system": "https://acme.lab/resultcodes",
                "code": "KAG1",
                "display": "Negative"
            }
        ],
        "text": "Negative for Chlamydia Trachomatis rRNA"
    },
    "referenceRange": [
        {
            "low": {
                "value": 7.9,
                "unit": "mm[Hg]",
                "code": "mm"
            },
            "high": {
                "value": 72.95,
                "unit": "mm[Hg]",
                "code": "mm"
            },
            "text": "Negative for Chlamydia Trachomatis rRNA"
        }
    ],
	"component": [{
        "name": "Observatioon Component Data",
		"code": {
			"coding": [{
				"system": "http://loinc.org",
				"code": "745968-97",
				"display": "Body weight"
			}],
			"text": "Body weight"
		},
	"valueQuantity": {
    "value": 99.94,
    "system": "http://unitsofmeasure.org",
    "code": "ratio"
  },
		
		"dataAbsentReason": {
			"coding": [{
				"system": "http://snomed.info/sct",
				"code": "157183",
				"display": "Negative"
			}, {
				"system": "https://acme.lab/resultcodes",
				"code": "FYA",
				"display": "Negative"
			}],
			"text": "Negative for Chlamydia Trachomatis rRNA"
		},
		"interpretation": [{
			"coding": [{
				"system": "http://snomed.info/sct",
				"code": "768976-09",
				"display": "Negative"
			}, {
				"system": "https://acme.lab/resultcodes",
				"code": "DFG1",
				"display": "Negative"
			}],
			"text": "Negative for Chlamydia Trachomatis rRNA"
		}],
		"referenceRange": [{
			"low": {
				"value": 7.81,
				"unit": "mm[Hg]",
				"code": "mm"
			},
			"high": {
				"value": 72.96,
				"unit": "mm[Hg]",
				"code": "mm"
			},
			"text": "Negative for Chlamydia Trachomatis rRNA"

		}]
	}]
}
```

#### Responses

*   **200** Request was successful.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/Observation/123`.
    
    Media type: `application/fhir+json`. Schema: `Observation (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `Observation`.
    
    *   `id` (_string_, required) Specifies the ID of the created or updated resource.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example_
    
    ```
    {
        "resourceType": "Observation",
        "id": "0hIRO000000072K2AQ",
        "name": "Observation Data",
        "status": "final",
        "category": [
            {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                        "code": "vital-sign",
                        "display": "vital-sign"
                    }
                ]
            }
        ],
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "57837-99",
                    "display": "Body weight"
                },
                {
                    "system": "http://loinc.org",
                    "code": "57067-96",
                    "display": "Body weight"
                },
                {
                    "system": "http://loinc.org",
                    "code": "56877-97",
                    "display": "Body weight"
                }
            ],
            "text": "Body weight"
        },
        "subject": {
            "reference": "Patient/001RO00000AzQZ9YAN"
        },
        
        "effectivePeriod": {
            "start": "2008-07-18T09:23:00+10:00",
            "end": "2009-07-18T09:23:00+10:00"
        },
        "issued": "2004-05-13T10:49:49.073-05:00",
        "performer": [
            {
                "reference": "Account/001RO00000AzQZ9YAN",
                "display": "Dr Henry Seven"
            }
        ],
        "valueQuantity": {
        "value": 99.97,
        "system": "http://unitsofmeasure.org",
        "code": "ratio"
      },
      
        "interpretation": [
            {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "468359832",
                        "display": "Negative"
                    },
                    {
                        "system": "https://acme.lab/resultcodes",
                        "code": "GTN",
                        "display": "Negative"
                    }
                ],
                "text": "Negative for Chlamydia Trachomatis rRNA"
            }
        ],
        "bodySite": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "65904435",
                    "display": "Left external ear structure"
                }
            ],
            "text": "Left Ear"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "867859167",
                    "display": "Negative"
                },
                {
                    "system": "https://acme.lab/resultcodes",
                    "code": "KAG1",
                    "display": "Negative"
                }
            ],
            "text": "Negative for Chlamydia Trachomatis rRNA"
        },
        "referenceRange": [
            {
                "low": {
                    "value": 7.9,
                    "unit": "mm[Hg]",
                    "code": "mm"
                },
                "high": {
                    "value": 72.95,
                    "unit": "mm[Hg]",
                    "code": "mm"
                },
                "text": "Negative for Chlamydia Trachomatis rRNA"
            }
        ],
    	"component": [{
            "name": "Observatioon Component Data",
    		"code": {
    			"coding": [{
    				"system": "http://loinc.org",
    				"code": "745968-97",
    				"display": "Body weight"
    			}],
    			"text": "Body weight"
    		},
    	"valueQuantity": {
        "value": 99.94,
        "system": "http://unitsofmeasure.org",
        "code": "ratio"
      },
    		
    		"dataAbsentReason": {
    			"coding": [{
    				"system": "http://snomed.info/sct",
    				"code": "157183",
    				"display": "Negative"
    			}, {
    				"system": "https://acme.lab/resultcodes",
    				"code": "FYA",
    				"display": "Negative"
    			}],
    			"text": "Negative for Chlamydia Trachomatis rRNA"
    		},
    		"interpretation": [{
    			"coding": [{
    				"system": "http://snomed.info/sct",
    				"code": "768976-09",
    				"display": "Negative"
    			}, {
    				"system": "https://acme.lab/resultcodes",
    				"code": "DFG1",
    				"display": "Negative"
    			}],
    			"text": "Negative for Chlamydia Trachomatis rRNA"
    		}],
    		"referenceRange": [{
    			"low": {
    				"value": 7.81,
    				"unit": "mm[Hg]",
    				"code": "mm"
    			},
    			"high": {
    				"value": 72.96,
    				"unit": "mm[Hg]",
    				"code": "mm"
    			},
    			"text": "Negative for Chlamydia Trachomatis rRNA"
    
    		}]
    	}]
    }
    ```
    
*   **201** Created.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/Observation/123`.
    
    Media type: `application/fhir+json`. Schema: `Observation (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `Observation`.
    
    *   `id` (_string_, required) Specifies the ID of the created or updated resource.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example: same as PUT /Observation/{id} 200 response._
    
*   **400** Resource can’t be parsed or failed basic FHIR validation rules.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### GET Retrieves all diagnostic reports

`GET /DiagnosticReport`

Retrieves a set of resources by using filters.

#### Parameters

*   `code` (query, string) Specifies the code for the report, as opposed to the codes for the atomic results, which are the names on the observation resource referred to from the result.
*   `patient` (query, string) Specifies the subject of the report if the subject is a patient.
*   `X-CORRELATION-ID` (header, string)

#### Responses

*   **200**
    
    Media type: `application/fhir+json`. Schema: `DiagnosticReportBundle`.
    
    An entry in the bundle includes a resource or information.
    
    *   Rule: The entry must be a resource unless there's a request or response.
    *   Rule: The fullUrl property can't be a version-specific reference. For bundles of the document and message types, the first resource must be Composition and MessageHeader resources, respectively. For all bundles, the meaning of the order of entries depends on the bundle type.
    
    _Example_
    
    ```
    {
        "resourceType": "Bundle",
        "id": "41c6ece8-e7d9-420c-9105-a0470079669b",
        "meta": {
            "lastUpdated": "2023-08-08T09:53:22.505Z"
        },
        "type": "searchset",
        "total": 4,
        "link": [
            {
                "relation": "self",
                "url": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/DiagnosticReport?patient=001RO00000AzQZ9YAN&code=urn:oid:1.2.840.114350.1.13.0.1.7.2.696580%7C1696"
            }
        ],
        "entry": [
            {
                "fullUrl": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/DiagnosticReport/0lQRO00000006ss2AA",
                "search": {
                    "mode": "match"
                },
                "resource": {
                    "resourceType": "DiagnosticReport",
                    "id": "0lQRO00000006ss2AA",
                    "status": "final",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "57567-99"
                            },
                            {
                                "system": "http://loinc.org",
                                "code": "57837-98"
                            },
                            {
                                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                                "code": "1696"
                            },
                            {
                                "system": "urn:oid:2.16.840.1.113883.6.96",
                                "code": "9564003"
                            }
                        ]
                    },
                    "subject": {
                        "reference": "Patient/001RO00000AzQZ9YAN"
                    }
                }
            },
            {
                "fullUrl": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/DiagnosticReport/0lQRO00000006sn2AA",
                "search": {
                    "mode": "match"
                },
                "resource": {
                    "resourceType": "DiagnosticReport",
                    "id": "0lQRO00000006sn2AA",
                    "status": "final",
                    "category": [
                        {
                            "coding": [
                                {
                                    "code": "Lab",
                                    "display": "Lab"
                                }
                            ]
                        }
                    ],
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "57567-99"
                            },
                            {
                                "system": "http://loinc.org",
                                "code": "57837-98"
                            },
                            {
                                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                                "code": "1696"
                            },
                            {
                                "system": "urn:oid:2.16.840.1.113883.6.96",
                                "code": "9564003"
                            }
                        ]
                    },
                    "subject": {
                        "reference": "Patient/001RO00000AzQZ9YAN"
                    },
                    "effectivePeriod": {
                        "start": "2008-06-17T23:23:00.000Z",
                        "end": "2009-06-17T23:23:00.000Z"
                    },
                    "issued": "2019-05-28T14:21:00.000Z",
                    "result": [
                        {
                            "reference": "Observation/0hIRO000000072A2AQ"
                        }
                    ]
                }
            },
            {
                "fullUrl": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/DiagnosticReport/0lQRO00000006sx2AA",
                "search": {
                    "mode": "match"
                },
                "resource": {
                    "resourceType": "DiagnosticReport",
                    "id": "0lQRO00000006sx2AA",
                    "identifier": [
                        {
                            "use": "usual",
                            "value": "1066900",
                            "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.798268"
                        }
                    ],
                    "status": "final",
                    "category": [
                        {
                            "coding": [
                                {
                                    "code": "Lab",
                                    "display": "Lab"
                                }
                            ]
                        }
                    ],
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "57567-99"
                            },
                            {
                                "system": "http://loinc.org",
                                "code": "57837-98"
                            },
                            {
                                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                                "code": "1696"
                            },
                            {
                                "system": "urn:oid:2.16.840.1.113883.6.96",
                                "code": "9564003"
                            }
                        ]
                    },
                    "subject": {
                        "reference": "Patient/001RO00000AzQZ9YAN"
                    },
                    "effectivePeriod": {
                        "start": "2008-06-17T23:23:00.000Z",
                        "end": "2009-06-17T23:23:00.000Z"
                    },
                    "issued": "2019-05-28T14:21:00.000Z",
                    "result": [
                        {
                            "reference": "Observation/0hIRO000000072A2AQ"
                        }
                    ]
                }
            },
            {
                "fullUrl": "https://healthcloud.lb.anypointdns.net/clinical-diagnostics/fhir-r4/v1/DiagnosticReport/0lQRO00000006si2AA",
                "search": {
                    "mode": "match"
                },
                "resource": {
                    "resourceType": "DiagnosticReport",
                    "id": "0lQRO00000006si2AA",
                    "status": "final",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "57567-99"
                            },
                            {
                                "system": "http://loinc.org",
                                "code": "57837-98"
                            },
                            {
                                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                                "code": "1696"
                            },
                            {
                                "system": "urn:oid:2.16.840.1.113883.6.96",
                                "code": "9564003"
                            }
                        ]
                    },
                    "subject": {
                        "reference": "Patient/001RO00000AzQZ9YAN"
                    }
                }
            }
        ]
    }
    ```
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### POST Creates a diagnostic report

`POST /DiagnosticReport`

Creates an Observation, DiagnosticReport, or DocumentReference record.

#### Parameters

*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Request body

Media type: `application/fhir+json`. Schema: `DiagnosticReport`.

Specifies the base resource.

_Example_

```
{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "use": "official",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "PLAC",
                        "display": "Placer Identifier"
                    }
                ],
                "text": "Placer Identifier"
            },
            "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.798268",
            "value": "1066900"
        },
        {
            "use": "usual",
            "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.798268",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "MOPA",
                        "display": "Misses"
                    }
                ]
            },
            "value": "18-4438749"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                },
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                }
            ],
            "text": "Lab"
        },
        {
            "coding": [
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                },
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                }
            ],
            "text": "Lab"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                "code": "1696",
                "display": "CBC AND DIFFERENTIAL"
            },
            {
                "system": "urn:oid:2.16.840.1.113883.6.96",
                "code": "9564003",
                "display": "CBC AND DIFFERENTIAL"
            }
        ],
        "text": "CBC and differential"
    },
    "subject": {
        "reference": "Patient/001RO00000AzQZ9YAN",
        "display": "Lopez, Camila Maria"
    },
    
    "effectivePeriod": {
        "start": "2008-06-18T09:23:00+10:00",
        "end": "2009-06-18T09:23:00+10:00"
    },
    "issued": "2019-05-28T14:21:00Z",
    "result": [
        {
            "reference": "Observation/0hIRO000000072A2AQ",
            "display": "Component (1): LEUKOCYTES(10*3/UL) IN BLOOD BY AUTOMATED COUNT"
        },
        {
            "reference": "Observation/0hIRO000000072A2AQ",
            "display": "Component (1): LEUKOCYTES(10*3/UL) IN BLOOD BY AUTOMATED COUNT"
        }
    ]
}
```

#### Responses

*   **201** No match found. Resource created.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/DiagnosticReport/123`.
    
    Media type: `application/fhir+json`. Schema: `DiagnosticReport (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `DiagnosticReport`.
    
    *   `id` (_string_) Specifies the ID of the created object.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example_
    
    ```
    {
        "resourceType": "DiagnosticReport",
        "id": "0lQRO00000006sx2AA",
        "identifier": [
            {
                "use": "usual",
                "value": "1066900",
                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.798268"
            }
        ],
        "status": "final",
        "category": [
            {
                "coding": [
                    {
                        "code": "Lab",
                        "display": "Lab"
                    }
                ]
            }
        ],
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "57567-99",
                    "display": "Body weight"
                },
                {
                    "system": "http://loinc.org",
                    "code": "57837-98",
                    "display": "Body weight"
                },
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                    "code": "1696",
                    "display": "CBC AND DIFFERENTIAL"
                },
                {
                    "system": "urn:oid:2.16.840.1.113883.6.96",
                    "code": "9564003",
                    "display": "CBC AND DIFFERENTIAL"
                }
            ],
            "text": "Body weight"
        },
        "subject": {
            "reference": "Patient/001RO00000AzQZ9YAN"
        },
        "effectivePeriod": {
            "start": "2008-06-17T23:23:00.000Z",
            "end": "2009-06-17T23:23:00.000Z"
        },
        "issued": "2019-05-28T14:21:00.000Z",
        "result": [
            {
                "reference": "Observation/0hIRO000000072A2AQ"
            }
        ]
    }
    ```
    
*   **400** Precondition failed error indicating insufficient client criteria.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### GET Retrieves a diagnostic report by ID

`GET /DiagnosticReport/{id}`

Retrieves the current content of a resource.

#### Parameters

*   `id` (path, id, required)
*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Responses

*   **200**
    
    Media type: `application/fhir+json`. Schema: `DiagnosticReport`.
    
    Specifies the base resource.
    
    _Example: same as POST /DiagnosticReport 201 response._
    
*   **404**
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### PUT Updates a diagnostic report by ID

`PUT /DiagnosticReport/{id}`

Creates an Observation, DiagnosticReport, or DocumentReference record if no record exists for the specified ID or updates an existing record.

#### Parameters

*   `id` (path, id, required)
*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Request body

Media type: `application/fhir+json`. Schema: `DiagnosticReport`.

Specifies the base resource.

_Example_

```
{
    "resourceType": "DiagnosticReport",
    "id": "123",
    "identifier": [
        {
            "use": "official",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "PLAC",
                        "display": "Placer Identifier"
                    }
                ],
                "text": "Placer Identifier"
            },
            "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.798268",
            "value": "1066900"
        },
        {
            "use": "usual",
            "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.798268",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "MOPA",
                        "display": "Misses"
                    }
                ]
            },
            "value": "18-4438749"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                },
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                }
            ],
            "text": "Lab"
        },
        {
            "coding": [
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                },
                {
                    "system": "urn:oid:1.2.840.114350.1.13.0.1.7.10.798268.30",
                    "code": "Lab"
                }
            ],
            "text": "Lab"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "urn:oid:1.2.840.114350.1.13.0.1.7.2.696580",
                "code": "1696",
                "display": "CBC AND DIFFERENTIAL"
            },
            {
                "system": "urn:oid:2.16.840.1.113883.6.96",
                "code": "9564003",
                "display": "CBC AND DIFFERENTIAL"
            }
        ],
        "text": "CBC and differential"
    },
    "subject": {
        "reference": "Patient/001RO00000AzQZ9YAN",
        "display": "Lopez, Camila Maria"
    },
    
    "effectivePeriod": {
        "start": "2008-06-18T09:23:00+10:00",
        "end": "2009-06-18T09:23:00+10:00"
    },
    "issued": "2019-05-28T14:21:00Z",
    "result": [
        {
            "reference": "Observation/0hIRO000000072A2AQ",
            "display": "Component (1): LEUKOCYTES(10*3/UL) IN BLOOD BY AUTOMATED COUNT"
        },
        {
            "reference": "Observation/0hIRO000000072A2AQ",
            "display": "Component (1): LEUKOCYTES(10*3/UL) IN BLOOD BY AUTOMATED COUNT"
        }
    ]
}
```

#### Responses

*   **200** Request was successful.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/DiagnosticReport/123`.
    
    Media type: `application/fhir+json`. Schema: `DiagnosticReport (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `DiagnosticReport`.
    
    *   `id` (_string_, required) Specifies the ID of the created or updated resource.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example: same as POST /DiagnosticReport 201 response._
    
*   **201** Created.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/DiagnosticReport/123`.
    
    Media type: `application/fhir+json`. Schema: `DiagnosticReport (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `DiagnosticReport`.
    
    *   `id` (_string_, required) Specifies the ID of the created or updated resource.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example: same as POST /DiagnosticReport 201 response._
    
*   **400** Resource can’t be parsed or failed basic FHIR validation rules.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### GET Retrieves all document references

`GET /DocumentReference`

Retrieves a set of resources by using filters.

#### Parameters

*   `date?` (query, string) Specifies when the document reference was created.
*   `patient` (query, string) Specifies the subject of the document.
*   `X-CORRELATION-ID` (header, string)

#### Responses

*   **200**
    
    Media type: `application/fhir+json`. Schema: `DocumentReferenceBundle (extended)`.
    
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
    
    Includes all fields of `DocumentReferenceBundle`.
    
    *   `entry` (_array of object_)
        
        An entry in the bundle includes a resource or information.
        
        *   Rule: must be a resource unless there's a request or response.
        *   Rule: fullUrl cannot be a version-specific reference. For bundles of the document and message types, the first resource must be Composition and MessageHeader resources, respectively. For all bundles, the meaning of the order of entries depends on the bundle type.
        
        Each item:
        
        An entry in the bundle includes a resource or information.
        
        *   Rule: The entry must be a resource unless there's a request or response.
        *   Rule: The fullUrl property can't be a version-specific reference. For bundles of the document and message types, the first resource must be Composition and MessageHeader resources, respectively. For all bundles, the meaning of the order of entries depends on the bundle type.
        
        *   `fullUrl` (_string_) Specifies the URI for the resource, which is the absolute URL server address, or the URI for UUID or OID.
        *   `resource` (_object_, required) Specifies the base resource.
            *   `securityLabel` (_array of object_) Specifies a set of security tag codes indicating the level of privacy and security of the document.
                
                Each item: Represents a value that's supplied by providing a reference to one or more terminologies or ontologies, but is also defined by the provision of text. The CodeableConcept type is a common pattern in healthcare data.
                
                *   `coding` (_array of object_) Specifies a code defined by a terminology system.
                    
                    Each item: Represents a defined concept using a symbol from a defined code system. See [Terminologies](http://hl7.org/fhir/STU3/terminologies.html).
                    
                    *   `system` (_string_) Specifies the identity of the terminology system.
                    *   `version` (_string_) Specifies the version of the system, if relevant.
                    *   `code` (_string_) Specifies the symbol in the syntax that's defined by the system.  
                        Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                    *   `display` (_string_) Specifies the representation defined by the system.
                *   `text` (_string_) Represents the meaning of the codeable concept as text.
            *   `subject` (_object_, required) Specifies who or what the document is about. It can be about a person, a device, or even a group of subjects that share common exposure.
                *   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.
                *   `id` (_string_) Specifies the internal ID of the element.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
            *   `authenticator` (_object_) Specifies the participant who has authenticated the document.
                *   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.
                *   `id` (_string_) Specifies the internal ID of the element.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
            *   `context` (_object_) Specifies the clinical encounter or care type that the document content is associated with.
                *   `modifierExtension` (_array of object_) Modifier Extensions
                    
                    Each item: Optional. Specifies the extensions element and rule. Must have either extensions or value\[x\], but not both elements defined in the ancestors ID or extension.
                    
                    *   `url` (_string_, required) Identifies the meaning of the extension.
                    *   `id` (_string_) Specifies the internal ID of the element.  
                        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                    *   `value` (_string_) Specifies the value of the extension.
                *   `id` (_string_) Specifies the internal ID of the element.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                *   `encounter` (_object_) Specifies the context of the document content.
                    *   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.
                    *   `id` (_string_) Specifies the internal ID of the element.  
                        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
            *   `identifier` (_array of object_) Specifies the business identifiers associated with the document, including version-independent identifiers.
                
                Each item: Represents a numeric or alphanumeric string that's associated with a single object or entity within a given system. Typically, identifiers are used to connect the content in the resources to external content available in other frameworks or protocols. Identifiers are associated with objects and can change or retire due to human or system processes and errors.
                
                *   `use` (_string_) usual | official | temp | secondary (If known)  
                    Allowed values: `usual`, `official`, `temp`, `secondary`, `old`. Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                *   `type` (_object_) Describes the identifier.
                    *   `coding` (_array of object_) Specifies a code defined by a terminology system.
                        
                        Each item: Represents a defined concept using a symbol from a defined code system. See [Terminologies](http://hl7.org/fhir/STU3/terminologies.html).
                        
                        *   `system` (_string_) Specifies the identity of the terminology system.
                        *   `version` (_string_) Specifies the version of the system, if relevant.
                        *   `code` (_string_) Specifies the symbol in the syntax that's defined by the system.  
                            Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                        *   `display` (_string_) Specifies the representation defined by the system.
                    *   `text` (_string_) Represents the meaning of the codeable concept as text.
                *   `system` (_string_) Provides the namespace for the identifier value.
                *   `value` (_string_) Specifies the ID value of the identifier.
            *   `id` (_string_) Specifies the ID of the base resource.  
                Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
            *   `docStatus` (_string_) Specifies the status of the underlying document.  
                Allowed values: `preliminary`, `final`, `amended`, `entered-in-error`. Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
            *   `date` (_string_) Specifies when the document reference was created.  
                Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\])(T(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?(Z|(\\+|-)((0\[0-9\]|1\[0-3\]):\[0-5\]\[0-9\]|14:00)))))$.
            *   `relatesTo` (_array of object_) Specifies the details of how the document relates to other document references that exist.
                *   `modifierExtension` (_array of object_) Modifier Extensions
                    
                    Each item: Optional. Specifies the extensions element and rule. Must have either extensions or value\[x\], but not both elements defined in the ancestors ID or extension.
                    
                    *   `url` (_string_, required) Identifies the meaning of the extension.
                    *   `id` (_string_) Specifies the internal ID of the element.  
                        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                    *   `value` (_string_) Specifies the value of the extension.
                *   `code` (_string_, required) Specifies how the document relates to another document.  
                    Allowed values: `replaces`, `transforms`, `signs`, `appends`. Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                *   `id` (_string_) Specifies the unique identifier for inter-element referencing.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                *   `target` (_object_, required) Specifies the target of the relationship.
                    *   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.
                    *   `id` (_string_) Specifies the internal ID of the element.  
                        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
            *   `custodian` (_object_) Specifies the organization or group that is responsible for the maintenance of the document.
                *   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.
                *   `id` (_string_) Specifies the internal ID of the element.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
            *   `category` (_array of object_, required) Specifies the categorization for the type of document referenced that helps with indexing and searching.
                
                Each item: Represents a value that's supplied by providing a reference to one or more terminologies or ontologies, but is also defined by the provision of text. The CodeableConcept type is a common pattern in healthcare data.
                
                *   `coding` (_array of object_) Specifies a code defined by a terminology system.
                    
                    Each item: Represents a defined concept using a symbol from a defined code system. See [Terminologies](http://hl7.org/fhir/STU3/terminologies.html).
                    
                    *   `system` (_string_) Specifies the identity of the terminology system.
                    *   `version` (_string_) Specifies the version of the system, if relevant.
                    *   `code` (_string_) Specifies the symbol in the syntax that's defined by the system.  
                        Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                    *   `display` (_string_) Specifies the representation defined by the system.
                *   `text` (_string_) Represents the meaning of the codeable concept as text.
            *   `type` (_object_, required) Specifies the type of document referenced, such as Discharge Summary and Progress Note.
                *   `coding` (_array of object_) Specifies a code defined by a terminology system.
                    
                    Each item: Represents a defined concept using a symbol from a defined code system. See [Terminologies](http://hl7.org/fhir/STU3/terminologies.html).
                    
                    *   `system` (_string_) Specifies the identity of the terminology system.
                    *   `version` (_string_) Specifies the version of the system, if relevant.
                    *   `code` (_string_) Specifies the symbol in the syntax that's defined by the system.  
                        Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                    *   `display` (_string_) Specifies the representation defined by the system.
                *   `text` (_string_) Represents the meaning of the codeable concept as text.
            *   `description` (_string_) Specifies the human-readable description of the source document.
            *   `content` (_array of object_, required) Specifies the document and format referenced.
                *   `format` (_object_) Specifies the format and content rules for the document.
                    *   `code` (_string_) Specifies the symbol in the syntax that's defined by the system.  
                        Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                    *   `version` (_string_) Specifies the version of the system, if relevant.
                    *   `display` (_string_) Specifies the representation defined by the system.
                    *   `system` (_string_) Specifies the identity of the terminology system.
                *   `modifierExtension` (_array of object_) Modifier Extensions
                    
                    Each item: Optional. Specifies the extensions element and rule. Must have either extensions or value\[x\], but not both elements defined in the ancestors ID or extension.
                    
                    *   `url` (_string_, required) Identifies the meaning of the extension.
                    *   `id` (_string_) Specifies the internal ID of the element.  
                        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                    *   `value` (_string_) Specifies the value of the extension.
                *   `id` (_string_) Specifies the internal ID of the element.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                *   `attachment` (_object_, required) Specifies the document or URL to access the content.
                    *   `creation` (_string_) Specifies the date when the attachment was created.  
                        Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\])(T(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?(Z|(\\+|-)((0\[0-9\]|1\[0-3\]):\[0-5\]\[0-9\]|14:00)))?)?)?$.
                    *   `size` (_integer_) Specifies the number of bytes of content if the URL is provided.  
                        Minimum: 0.
                    *   `contentType` (_string_) Specifies the type of data in the attachment and allows a method to interpret or render the data. Includes mime type parameters such as charset where appropriate.  
                        Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                    *   `id` (_string_) Specifies the internal ID of the element.  
                        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
                    *   `language` (_string_) Specifies the human language of the content (BCP 47).  
                        Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
                    *   `title` (_string_) Specifies a label to display in place of the data. The default value is Unknown.
                    *   `data` (_string_, required) Specifies the data of the attachment in a sequence of bytes, base64 encoded.  
                        Pattern: ^(\[A-Za-z0-9+/\]{4})\*(\[A-Za-z0-9+/\]{2}==|\[A-Za-z0-9+/\]{3}=)?$.
            *   `status` (_string_, required) Specifies the status of the document reference.  
                Allowed values: `current`, `superseded`, `entered-in-error`. Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
            *   `author` (_array of object_) Specifies the author of the document.
                
                Each item: Specifies the defined elements in a resource that are references to other resources. Using the references, the resources combine to build a web of information about healthcare.
                
                *   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.
                *   `id` (_string_) Specifies the internal ID of the element.  
                    Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
        *   `search` (_object_) Provides the search-related information.
            *   `mode` (_string_) Specifies the search mode and criteria. Possible values are match, include, and outcome.  
                Allowed values: `match`, `include`, `outcome`. Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.
    
    _Example_
    
    ```
    {
        "resourceType": "Bundle",
        "id": "abcb6829-0c86-4d35-b94f-65dd1750ae4f",
        "meta": {
            "lastUpdated": "2020-08-27T18:32:44.584+00:00"
        },
        "type": "searchset",
        "link": [
            {
                "relation": "self",
                "url": "http://hapi.fhir.org/baseR4/DocumentReference?_pretty=true"
            },
            {
                "relation": "next",
                "url": "http://hapi.fhir.org/baseR4?_getpages=abcb6829-0c86-4d35-b94f-65dd1750ae4f&_getpagesoffset=20&_count=20&_pretty=true&_bundletype=searchset"
            }
        ],
        "entry": [
            {
                "fullUrl": "http://hapi.fhir.org/baseR4/DocumentReference/101249",
                "resource": {
                    "resourceType": "DocumentReference",
                    "id": "101249",
                    "meta": {
                        "versionId": "1",
                        "lastUpdated": "2019-11-26T19:49:05.117+00:00",
                        "source": "#ByZ1qz2HcbcCS4xc",
                        "profile": [
                            "http://hl7.org/fhir/us/core/StructureDefinition/us-core-documentreference"
                        ]
                    },
                    "status": "superseded",
                    "type": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "34117-2",
                                "display": "History and physical note"
                            },
                            {
                                "system": "http://loinc.org",
                                "code": "51847-2",
                                "display": "Evaluation+Plan note"
                            }
                        ]
                    },
                    "category": [
                        {
                            "coding": [
                                {
                                    "system": "http://hl7.org/fhir/us/core/CodeSystem/us-core-documentreference-category",
                                    "code": "clinical-note",
                                    "display": "Clinical Note"
                                }
                            ]
                        }
                    ],
                    "subject": {
                        "reference": "Patient/101047"
                    },
                    "date": "2019-01-11T19:55:14.357-05:00",
                    "author": [
                        {
                            "reference": "Practitioner/101101",
                            "display": "Dr. Karl184 Nader710"
                        }
                    ],
                    "content": [
                        {
                            "attachment": {
                                "contentType": "text/plain",
                                "data": "CjIwMTktMDEtMTEKCiMgQ2hpZWYgQ29tcGxhaW50Ck5vIGNvbXBsYWludHMuCgojIEhpc3Rvcnkgb2YgUHJlc2VudCBJbGxuZXNzCkJyaWdpdHRlMzk0IGlzIGEgMTUgeWVhci1vbGQgbm9uLWhpc3BhbmljIGJsYWNrIGZlbWFsZS4gUGF0aWVudCBoYXMgYSBoaXN0b3J5IG9mIHN0cmVwdG9jb2NjYWwgc29yZSB0aHJvYXQgKGRpc29yZGVyKSwgYWN1dGUgdmlyYWwgcGhhcnluZ2l0aXMgKGRpc29yZGVyKSwgZnJhY3R1cmUgb2YgY2xhdmljbGUuCgojIFNvY2lhbCBIaXN0b3J5CiBQYXRpZW50IGhhcyBuZXZlciBzbW9rZWQuCgpQYXRpZW50IGNvbWVzIGZyb20gYSBsb3cgc29jaW9lY29ub21pYyBiYWNrZ3JvdW5kLiBQYXRpZW50IGN1cnJlbnRseSBoYXMgTWVkaWNhaWQuCgojIEFsbGVyZ2llcwpObyBLbm93biBBbGxlcmdpZXMuCgojIE1lZGljYXRpb25zCnBlbmljaWxsaW4gdiBwb3Rhc3NpdW0gMjUwIG1nIG9yYWwgdGFibGV0OyBzZWFzb25pcXVlIDkxIGRheSBwYWNrOyBhY2V0YW1pbm9waGVuIDMyNSBtZyAvIG94eWNvZG9uZSBoeWRyb2NobG9yaWRlIDUgbWcgb3JhbCB0YWJsZXQ7IGFjZXRhbWlub3BoZW4gMzAwIG1nIC8gaHlkcm9jb2RvbmUgYml0YXJ0cmF0ZSA1IG1nIG9yYWwgdGFibGV0OyBhYnVzZS1kZXRlcnJlbnQgMTIgaHIgb3h5Y29kb25lIGh5ZHJvY2hsb3JpZGUgMTUgbWcgZXh0ZW5kZWQgcmVsZWFzZSBvcmFsIHRhYmxldDsgYWNldGFtaW5vcGhlbiAxNjAgbWcgY2hld2FibGUgdGFibGV0CgojIEFzc2Vzc21lbnQgYW5kIFBsYW4KCgojIyBQbGFuCgpUaGUgcGF0aWVudCB3YXMgcHJlc2NyaWJlZCB0aGUgZm9sbG93aW5nIG1lZGljYXRpb25zOgotIGFidXNlLWRldGVycmVudCAxMiBociBveHljb2RvbmUgaHlkcm9jaGxvcmlkZSAxNSBtZyBleHRlbmRlZCByZWxlYXNlIG9yYWwgdGFibGV0Cg==",
                                "title": "Label to display in place of the data"
                            }
                        }
                    ],
                    "context": {
                        "encounter": 
                            {
                                "reference": "Encounter/101245"
                            }
                        ,
                        "period": {
                            "start": "2019-01-11T19:55:14-05:00",
                            "end": "2019-01-12T19:55:14-05:00"
                        }
                    }
                },
                "search": {
                    "mode": "match"
                }
            },
            {
                "fullUrl": "http://hapi.fhir.org/baseR4/DocumentReference/101244",
                "resource": {
                    "resourceType": "DocumentReference",
                    "id": "101244",
                    "meta": {
                        "versionId": "1",
                        "lastUpdated": "2019-11-26T19:49:05.117+00:00",
                        "source": "#ByZ1qz2HcbcCS4xc",
                        "profile": [
                            "http://hl7.org/fhir/us/core/StructureDefinition/us-core-documentreference"
                        ]
                    },
                    "status": "superseded",
                    "type": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "34117-2",
                                "display": "History and physical note"
                            },
                            {
                                "system": "http://loinc.org",
                                "code": "51847-2",
                                "display": "Evaluation+Plan note"
                            }
                        ]
                    },
                    "category": [
                        {
                            "coding": [
                                {
                                    "system": "http://hl7.org/fhir/us/core/CodeSystem/us-core-documentreference-category",
                                    "code": "clinical-note",
                                    "display": "Clinical Note"
                                }
                            ]
                        }
                    ],
                    "subject": {
                        "reference": "Patient/101047"
                    },
                    "date": "2018-10-06T20:55:14.357-04:00",
                    "author": [
                        {
                            "reference": "Practitioner/101101",
                            "display": "Dr. Karl184 Nader710"
                        }
                    ],
                    "content": [
                        {
                            "attachment": {
                                "contentType": "text/plain",
                                "title": "Label to display in place of the data",
                                "data": "CjIwMTgtMTAtMDYKCiMgQ2hpZWYgQ29tcGxhaW50Ck5vIGNvbXBsYWludHMuCgojIEhpc3Rvcnkgb2YgUHJlc2VudCBJbGxuZXNzCkJyaWdpdHRlMzk0IGlzIGEgMTUgeWVhci1vbGQgbm9uLWhpc3BhbmljIGJsYWNrIGZlbWFsZS4gUGF0aWVudCBoYXMgYSBoaXN0b3J5IG9mIHN0cmVwdG9jb2NjYWwgc29yZSB0aHJvYXQgKGRpc29yZGVyKSwgYWN1dGUgdmlyYWwgcGhhcnluZ2l0aXMgKGRpc29yZGVyKSwgZnJhY3R1cmUgb2YgY2xhdmljbGUuCgojIFNvY2lhbCBIaXN0b3J5CiBQYXRpZW50IGhhcyBuZXZlciBzbW9rZWQuCgpQYXRpZW50IGNvbWVzIGZyb20gYSBsb3cgc29jaW9lY29ub21pYyBiYWNrZ3JvdW5kLiBQYXRpZW50IGN1cnJlbnRseSBoYXMgTWVkaWNhaWQuCgojIEFsbGVyZ2llcwpObyBLbm93biBBbGxlcmdpZXMuCgojIE1lZGljYXRpb25zCnBlbmljaWxsaW4gdiBwb3Rhc3NpdW0gMjUwIG1nIG9yYWwgdGFibGV0OyBzZWFzb25pcXVlIDkxIGRheSBwYWNrOyBhY2V0YW1pbm9waGVuIDMyNSBtZyAvIG94eWNvZG9uZSBoeWRyb2NobG9yaWRlIDUgbWcgb3JhbCB0YWJsZXQ7IGFjZXRhbWlub3BoZW4gMzAwIG1nIC8gaHlkcm9jb2RvbmUgYml0YXJ0cmF0ZSA1IG1nIG9yYWwgdGFibGV0OyBhYnVzZS1kZXRlcnJlbnQgMTIgaHIgb3h5Y29kb25lIGh5ZHJvY2hsb3JpZGUgMTUgbWcgZXh0ZW5kZWQgcmVsZWFzZSBvcmFsIHRhYmxldDsgYWNldGFtaW5vcGhlbiAxNjAgbWcgY2hld2FibGUgdGFibGV0CgojIEFzc2Vzc21lbnQgYW5kIFBsYW4KCgojIyBQbGFuCgpUaGUgZm9sbG93aW5nIHByb2NlZHVyZXMgd2VyZSBjb25kdWN0ZWQ6Ci0gZXh0cmFjdGlvbiBvZiB3aXNkb20gdG9vdGgKVGhlIHBhdGllbnQgd2FzIHByZXNjcmliZWQgdGhlIGZvbGxvd2luZyBtZWRpY2F0aW9uczoKLSBhY2V0YW1pbm9waGVuIDMwMCBtZyAvIGh5ZHJvY29kb25lIGJpdGFydHJhdGUgNSBtZyBvcmFsIHRhYmxldAo="
                            }
                        }
                    ],
                    "context": {
                        "encounter": 
                            {
                                "reference": "Encounter/101239"
                            }
                        ,
                        "period": {
                            "start": "2018-10-06T20:55:14-04:00",
                            "end": "2018-10-07T21:10:14-04:00"
                        }
                    }
                },
                "search": {
                    "mode": "match"
                }
            }
        ]
    }
    ```
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### POST Creates a document reference

`POST /DocumentReference`

Creates an Observation, DiagnosticReport, or DocumentReference record.

#### Parameters

*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Request body

Media type: `application/fhir+json`. Schema: `DocumentReference`.

Specifies the base resource.

_Example_

```
{
    "resourceType": "DocumentReference",
    "identifier": [
        {
            "system": "http://snomed.info/sct",
            "value": "100898977709080901",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0204",
                        "code": "676705",
                        "display": "MisterKWOK9"
                    },
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0204",
                        "code": "676706",
                        "display": "MisterKWOK9"
                    },
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0204",
                        "code": "676707",
                        "display": "MisterKWOK9"
                    }
                ],
                "text": "Identifier Bundle"
            }
        },
        {
            "system": "http://snomed.info/sct",
            "value": "1008989777090804",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0204",
                        "code": "7879801",
                        "display": "MisterKWOK9"
                    }
                ],
                "text": "Identifier Bundle"
            }
        }
    ],
    "status": "current",
    "docStatus": "preliminary",
    "type": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "SR12343",
                "display": "VAG HYSTERECTOMY NEC/NOS"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "SR12344",
                "display": "VAG HYSTERECTOMY NEC/NOS"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "SR12346",
                    "display": "VAG HYSTERECTOMY NEC/NOS"
                }
            ]
        },
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "SR12347",
                    "display": "VAG HYSTERECTOMY NEC/NOS"
                }
            ]
        }
    ],
    "subject": {
        "reference": "Patient/001SG000004bPI5YAM"
    },
    "date": "2023-05-11T14:25:24.000Z",
    "author": [
        {
            "reference": "Patient/001SG000004bPI5YAM"
        },
        {
            "reference": "Practitioner/0cmSG0000000MrlYAE"
        }
    ],
    "authenticator": {
        "reference": "Practitioner/0cmSG0000000MrlYAE"
    },
    "custodian": {
        "reference": "Organization/001SG000004bYV3YAM"
    },
    "relatesTo": [
        {
            "code": "replaces",
            "target": {
                "reference": "DocumentReference/0lQSG00000000Kz2AI"
            }
        },
        {
            "code": "replaces",
            "target": {
                "reference": "DocumentReference/0lQSG00000000Kz2AI"
            }
        }
    ],
    "description": "Human-readable description",
    "securityLabel": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-9-cm",
                    "code": "6259",
                    "display": "FEM GENITAL SYMPTOMS NEC"
                }
            ]
        },
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-9-cm",
                    "code": "6260",
                    "display": "FEM GENITAL SYMPTOMS NEC"
                }
            ]
        }
    ],
    "content": [
        {
            "attachment": {
                "contentType": "MR245",
                "language": "ENG",
                "data": "ewogICAgInJlc291cmNlVHlwZSI6ICJEb2N1bWVudFJlZmVyZW5jZSIsCiAgICAiaWRlbnRpZmllciI6IFsKICAgICAgICB7CiAgICAgICAgICAgICJzeXN0ZW0iOiAiaHR0cDovL3Nub21lZC5pbmZvL3NjdCIsCiAgICAgICAgICAgICJ2YWx1ZSI6ICIxMDA4OTg5Nzc3MDkwODA5MDEiLAogICAgICAgICAgICAidHlwZSI6IHsKICAgICAgICAgICAgICAgICJjb2RpbmciOiBbCiAgICAgICAgICAgICAgICAgICAgewogICAgICAgICAgICAgICAgICAgICAgICAic3lzdGVtIjogImh0dHA6Ly90ZXJtaW5vbG9neS5obDcub3JnL0NvZGVTeXN0ZW0vdjItMDIwNCIsCiAgICAgICAgICAgICAgICAgICAgICAgICJjb2RlIjogIjY3NjcwNSIsCiAgICAgICAgICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIk1pc3RlcktXT0s5IgogICAgICAgICAgICAgICAgICAgIH0sCiAgICAgICAgICAgICAgICAgICAgewogICAgICAgICAgICAgICAgICAgICAgICAic3lzdGVtIjogImh0dHA6Ly90ZXJtaW5vbG9neS5obDcub3JnL0NvZGVTeXN0ZW0vdjItMDIwNCIsCiAgICAgICAgICAgICAgICAgICAgICAgICJjb2RlIjogIjY3NjcwNiIsCiAgICAgICAgICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIk1pc3RlcktXT0s5IgogICAgICAgICAgICAgICAgICAgIH0sCiAgICAgICAgICAgICAgICAgICAgewogICAgICAgICAgICAgICAgICAgICAgICAic3lzdGVtIjogImh0dHA6Ly90ZXJtaW5vbG9neS5obDcub3JnL0NvZGVTeXN0ZW0vdjItMDIwNCIsCiAgICAgICAgICAgICAgICAgICAgICAgICJjb2RlIjogIjY3NjcwNyIsCiAgICAgICAgICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIk1pc3RlcktXT0s5IgogICAgICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgICAgIF0sCiAgICAgICAgICAgICAgICAidGV4dCI6ICJJZGVudGlmaWVyIEJ1bmRsZSIKICAgICAgICAgICAgfQogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgICAic3lzdGVtIjogImh0dHA6Ly9zbm9tZWQuaW5mby9zY3QiLAogICAgICAgICAgICAidmFsdWUiOiAiMTAwODk4OTc3NzA5MDgwNCIsCiAgICAgICAgICAgICJ0eXBlIjogewogICAgICAgICAgICAgICAgImNvZGluZyI6IFsKICAgICAgICAgICAgICAgICAgICB7CiAgICAgICAgICAgICAgICAgICAgICAgICJzeXN0ZW0iOiAiaHR0cDovL3Rlcm1pbm9sb2d5LmhsNy5vcmcvQ29kZVN5c3RlbS92Mi0wMjA0IiwKICAgICAgICAgICAgICAgICAgICAgICAgImNvZGUiOiAiNzg3OTgwMSIsCiAgICAgICAgICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIk1pc3RlcktXT0s5IgogICAgICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgICAgIF0sCiAgICAgICAgICAgICAgICAidGV4dCI6ICJJZGVudGlmaWVyIEJ1bmRsZSIKICAgICAgICAgICAgfQogICAgICAgIH0KICAgIF0sCiAgICAic3RhdHVzIjogImN1cnJlbnQiLAogICAgImRvY1N0YXR1cyI6ICJwcmVsaW1pbmFyeSIsCiAgICAidHlwZSI6IHsKICAgICAgICAiY29kaW5nIjogWwogICAgICAgICAgICB7CiAgICAgICAgICAgICAgICAic3lzdGVtIjogImh0dHA6Ly9zbm9tZWQuaW5mby9zY3QiLAogICAgICAgICAgICAgICAgImNvZGUiOiAiU1IxMjM0MyIsCiAgICAgICAgICAgICAgICAiZGlzcGxheSI6ICJWQUcgSFlTVEVSRUNUT01ZIE5FQy9OT1MiCiAgICAgICAgICAgIH0sCiAgICAgICAgICAgIHsKICAgICAgICAgICAgICAgICJzeXN0ZW0iOiAiaHR0cDovL3Nub21lZC5pbmZvL3NjdCIsCiAgICAgICAgICAgICAgICAiY29kZSI6ICJTUjEyMzQ0IiwKICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIlZBRyBIWVNURVJFQ1RPTVkgTkVDL05PUyIKICAgICAgICAgICAgfQogICAgICAgIF0KICAgIH0sCiAgICAiY2F0ZWdvcnkiOiBbCiAgICAgICAgewogICAgICAgICAgICAiY29kaW5nIjogWwogICAgICAgICAgICAgICAgewogICAgICAgICAgICAgICAgICAgICJzeXN0ZW0iOiAiaHR0cDovL3Nub21lZC5pbmZvL3NjdCIsCiAgICAgICAgICAgICAgICAgICAgImNvZGUiOiAiU1IxMjM0NiIsCiAgICAgICAgICAgICAgICAgICAgImRpc3BsYXkiOiAiVkFHIEhZU1RFUkVDVE9NWSBORUMvTk9TIgogICAgICAgICAgICAgICAgfQogICAgICAgICAgICBdCiAgICAgICAgfSwKICAgICAgICB7CiAgICAgICAgICAgICJjb2RpbmciOiBbCiAgICAgICAgICAgICAgICB7CiAgICAgICAgICAgICAgICAgICAgInN5c3RlbSI6ICJodHRwOi8vc25vbWVkLmluZm8vc2N0IiwKICAgICAgICAgICAgICAgICAgICAiY29kZSI6ICJTUjEyMzQ3IiwKICAgICAgICAgICAgICAgICAgICAiZGlzcGxheSI6ICJWQUcgSFlTVEVSRUNUT01ZIE5FQy9OT1MiCiAgICAgICAgICAgICAgICB9CiAgICAgICAgICAgIF0KICAgICAgICB9CiAgICBdLAogICAgInN1YmplY3QiOiB7CiAgICAgICAgInJlZmVyZW5jZSI6ICJQYXRpZW50LzAwMVNHMDAwMDA0YlBJNVlBTSIKICAgIH0sCiAgICAiZGF0ZSI6ICIyMDIzLTA1LTExVDE0OjI1OjI0LjAwMFoiLAogICAgImF1dGhvciI6IFsKICAgICAgICB7CiAgICAgICAgICAgICJyZWZlcmVuY2UiOiAiUGF0aWVudC8wMDFTRzAwMDAwNGJQSTVZQU0iCiAgICAgICAgfSwKICAgICAgICB7CiAgICAgICAgICAgICJyZWZlcmVuY2UiOiAiUHJhY3RpdGlvbmVyLzBjbVNHMDAwMDAwME1ybFlBRSIKICAgICAgICB9CiAgICBdLAogICAgImF1dGhlbnRpY2F0b3IiOiB7CiAgICAgICAgInJlZmVyZW5jZSI6ICJQcmFjdGl0aW9uZXIvMGNtU0cwMDAwMDAwTXJsWUFFIgogICAgfSwKICAgICJjdXN0b2RpYW4iOiB7CiAgICAgICAgInJlZmVyZW5jZSI6ICJPcmdhbml6YXRpb24vMDAxU0cwMDAwMDRiWVYzWUFNIgogICAgfSwKICAgICJyZWxhdGVzVG8iOiBbCiAgICAgICAgewogICAgICAgICAgICAiY29kZSI6ICJyZXBsYWNlcyIsCiAgICAgICAgICAgICJ0YXJnZXQiOiB7CiAgICAgICAgICAgICAgICAicmVmZXJlbmNlIjogIkRvY3VtZW50UmVmZXJlbmNlLzBsUVNHMDAwMDAwMDBLejJBSSIKICAgICAgICAgICAgfQogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgICAiY29kZSI6ICJyZXBsYWNlcyIsCiAgICAgICAgICAgICJ0YXJnZXQiOiB7CiAgICAgICAgICAgICAgICAicmVmZXJlbmNlIjogIkRvY3VtZW50UmVmZXJlbmNlLzBsUVNHMDAwMDAwMDBLejJBSSIKICAgICAgICAgICAgfQogICAgICAgIH0KICAgIF0sCiAgICAiZGVzY3JpcHRpb24iOiAiSHVtYW4tcmVhZGFibGUgZGVzY3JpcHRpb24iLAogICAgInNlY3VyaXR5TGFiZWwiOiBbCiAgICAgICAgewogICAgICAgICAgICAiY29kaW5nIjogWwogICAgICAgICAgICAgICAgewogICAgICAgICAgICAgICAgICAgICJzeXN0ZW0iOiAiaHR0cDovL2hsNy5vcmcvZmhpci9zaWQvaWNkLTktY20iLAogICAgICAgICAgICAgICAgICAgICJjb2RlIjogIjYyNTkiLAogICAgICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIkZFTSBHRU5JVEFMIFNZTVBUT01TIE5FQyIKICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgXQogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgICAiY29kaW5nIjogWwogICAgICAgICAgICAgICAgewogICAgICAgICAgICAgICAgICAgICJzeXN0ZW0iOiAiaHR0cDovL2hsNy5vcmcvZmhpci9zaWQvaWNkLTktY20iLAogICAgICAgICAgICAgICAgICAgICJjb2RlIjogIjYyNjAiLAogICAgICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIkZFTSBHRU5JVEFMIFNZTVBUT01TIE5FQyIKICAgICAgICAgICAgICAgIH0KICAgICAgICAgICAgXQogICAgICAgIH0KICAgIF0sCiAgICAiY29udGVudCI6IFsKICAgICAgICB7CiAgICAgICAgICAgICJhdHRhY2htZW50IjogewogICAgICAgICAgICAgICAgImNvbnRlbnRUeXBlIjogIk1SMjQ1IiwKICAgICAgICAgICAgICAgICJsYW5ndWFnZSI6ICJFTkciLAogICAgICAgICAgICAgICAgImRhdGEiOiAiZXlKV2JHOWphWFI1VUhKcGJXRnllVk52ZFhKalpVbGtJam9pTUdwT1VrOHdNREF3TURBd1kxQnhNa0ZKSWl3aVZteHZZMmwwZVZCeVpYWnBiM1Z6VUdGblpVdGxlU0k2Ym5Wc2JDd2lWbXh2WTJsMGVVMTFiSFJwVUdGamExQmhjbVZ1ZEV0bGVTSTZiblZzYkN3aVZteHZZMmwwZVVSbGNIUm9Sbkp2YlZCeWFXMWhjbmtpT2pBc0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTFSNWNHVWlPaUpQYlc1cFUyTnlhWEIwSWl3aVZteHZZMmwwZVVSaGRHRlFZV05yVTNSaGRIVnpJam9pVTNWalkyVnpjeUlzSWxac2IyTnBkSGxFWVhSaFVHRmphMUpsYkdGMGFXOXVjMmhwY0ZSNWNHVWlPaUpRY21sdFlYSjVJaXdpVm14dlkybDBlVVJoZEdGUVlXTnJVbVZqYjNKa2N5STZXM3NpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YWs1U1R6QXdNREF3TURCalVIRXlRVWtpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemN5SXNJbFpzYjJOcGRIbFNaV052Y21SVFlXeGxjMlp2Y21ObFNXUWlPaUl3YWs1U1R6QXdNREF3TURCalVYa3lRVWtpTENKV2JHOWphWFI1VW1WamIzSmtUbUZ0WlNJNklraGxZV3gwYUVOc2IzVmtWWFJwYkdsNllYUnBiMjVOWVc1aFoyVnRaVzUwVUhKdmRtbGtaWEpRUVZOMVltMXBjM05wYjI0aUxDSldiRzlqYVhSNVVtVmpiM0prUlhKeWIzSWlPbTUxYkd3c0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTB0bGVTSTZJakZrTWpjNFlUWmtOMlF3WmpRd05tVm1aVGs0TUdZNE16RXhOak01TkdKaEluMHNleUpXYkc5amFYUjVVbVZqYjNKa1UzUmhkSFZ6SWpvaVUzVmpZMlZ6Y3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGtpT2lKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVPakJyUlZKUE1EQXdNREF3TVZOSmR6SkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUlRUMkpxWldOMFZIbHdaU0k2SWs5dGJtbFFjbTlqWlhOelJXeGxiV1Z1ZENJc0lsWnNiMk5wZEhsU1pXTnZjbVJUWVd4bGMyWnZjbU5sU1dRaU9pSXdhMFZTVHpBd01EQXdNREZUVDBzeVFUSWlMQ0pXYkc5amFYUjVVbVZqYjNKa1RtRnRaU0k2SW1OeVpXRjBaVkJ5YVc5eVFYVjBhQ0lzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMDgxTWtGTklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBWakpCTWlJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2ljSEpwYjNKcGRIbEVhWE53YkdGNUlpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFRrZ3lRVElpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5bk1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKVFpYUlFRVk5sYm1SRVlYUmhJaXdpVm14dlkybDBlVkpsWTI5eVpFVnljbTl5SWpwdWRXeHNMQ0pXYkc5amFYUjVSR0YwWVZCaFkydExaWGtpT2lJeFpESTNPR0UyWkRka01HWTBNRFpsWm1VNU9EQm1PRE14TVRZek9UUmlZU0o5TEhzaVZteHZZMmwwZVZKbFkyOXlaRk4wWVhSMWN5STZJbE4xWTJObGMzTWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2EwVlNUekF3TURBd01ERlRUbkV5UVUwaUxDSldiRzlqYVhSNVVtVmpiM0prVTA5aWFtVmpkRlI1Y0dVaU9pSlBiVzVwVUhKdlkyVnpjMFZzWlcxbGJuUWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyRnNaWE5tYjNKalpVbGtJam9pTUd0RlVrOHdNREF3TURBeFUwOXlNa0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRTVoYldVaU9pSjBlWEJsUTI5a1pTSXNJbFpzYjJOcGRIbFNaV052Y21SRmNuSnZjaUk2Ym5Wc2JDd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclMyVjVJam9pTVdReU56aGhObVEzWkRCbU5EQTJaV1psT1Rnd1pqZ3pNVEUyTXprMFltRWlmU3g3SWxac2IyTnBkSGxTWldOdmNtUlRkR0YwZFhNaU9pSlRkV05qWlhOeklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVNJNklsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGs2TUd0RlVrOHdNREF3TURBeFUwNW5Na0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5QWW1wbFkzUlVlWEJsSWpvaVQyMXVhVkJ5YjJObGMzTkZiR1Z0Wlc1MElpd2lWbXh2WTJsMGVWSmxZMjl5WkZOaGJHVnpabTl5WTJWSlpDSTZJakJyUlZKUE1EQXdNREF3TVZOUGVqSkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUk9ZVzFsSWpvaWRYTmxJaXdpVm14dlkybDBlVkpsWTI5eVpFVnljbTl5SWpwdWRXeHNMQ0pXYkc5amFYUjVSR0YwWVZCaFkydExaWGtpT2lJeFpESTNPR0UyWkRka01HWTBNRFpsWm1VNU9EQm1PRE14TVRZek9UUmlZU0o5TEhzaVZteHZZMmwwZVZKbFkyOXlaRk4wWVhSMWN5STZJbE4xWTJObGMzTWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2EwVlNUekF3TURBd01ERlRUMEV5UVRJaUxDSldiRzlqYVhSNVVtVmpiM0prVTA5aWFtVmpkRlI1Y0dVaU9pSlBiVzVwVUhKdlkyVnpjMFZzWlcxbGJuUWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyRnNaWE5tYjNKalpVbGtJam9pTUd0RlVrOHdNREF3TURBeFUxQXdNa0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRTVoYldVaU9pSndjbVZ3WVhKbFNXNXdkWFFpTENKV2JHOWphWFI1VW1WamIzSmtSWEp5YjNJaU9tNTFiR3dzSWxac2IyTnBkSGxFWVhSaFVHRmphMHRsZVNJNklqRmtNamM0WVRaa04yUXdaalF3Tm1WbVpUazRNR1k0TXpFeE5qTTVOR0poSW4wc2V5SldiRzlqYVhSNVVtVmpiM0prVTNSaGRIVnpJam9pVTNWalkyVnpjeUlzSWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYa2lPaUpXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNU9qQnJSVkpQTURBd01EQXdNVk5PVnpKQk1pSXNJbFpzYjJOcGRIbFNaV052Y21SVFQySnFaV04wVkhsd1pTSTZJazl0Ym1sUWNtOWpaWE56Uld4bGJXVnVkQ0lzSWxac2IyTnBkSGxTWldOdmNtUlRZV3hsYzJadmNtTmxTV1FpT2lJd2EwVlNUekF3TURBd01ERlRVREV5UVUwaUxDSldiRzlqYVhSNVVtVmpiM0prVG1GdFpTSTZJbTFsYldKbGNreGhjM1JPWVcxbElpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFR6QXlRVTBpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTFBeU1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKd2NtbHZjbWwwZVVOdlpHVWlMQ0pXYkc5amFYUjVVbVZqYjNKa1JYSnliM0lpT201MWJHd3NJbFpzYjJOcGRIbEVZWFJoVUdGamEwdGxlU0k2SWpGa01qYzRZVFprTjJRd1pqUXdObVZtWlRrNE1HWTRNekV4TmpNNU5HSmhJbjBzZXlKV2JHOWphWFI1VW1WamIzSmtVM1JoZEhWeklqb2lVM1ZqWTJWemN5SXNJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhraU9pSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1T2pCclJWSlBNREF3TURBd01WTk9UVEpCTWlJc0lsWnNiMk5wZEhsU1pXTnZjbVJUVDJKcVpXTjBWSGx3WlNJNklrOXRibWxRY205alpYTnpSV3hsYldWdWRDSXNJbFpzYjJOcGRIbFNaV052Y21SVFlXeGxjMlp2Y21ObFNXUWlPaUl3YTBWU1R6QXdNREF3TURGVFVETXlRVTBpTENKV2JHOWphWFI1VW1WamIzSmtUbUZ0WlNJNkluSmxZMjl5WkZSNWNHVkpaQ0lzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMGxNTWtFeUlpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBUREpCTWlJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2lTR1ZoYkhSb1EyeHZkV1JWZEdsc2FYcGhkR2x2YmsxaGJtRm5aVzFsYm5SUWNtOTJhV1JsY2xKbGRISnBaWFpsVW1WeGRXVnpkRWxrSWl3aVZteHZZMmwwZVZKbFkyOXlaRVZ5Y205eUlqcHVkV3hzTENKV2JHOWphWFI1UkdGMFlWQmhZMnRMWlhraU9pSXhaREkzT0dFMlpEZGtNR1kwTURabFptVTVPREJtT0RNeE1UWXpPVFJpWVNKOUxIc2lWbXh2WTJsMGVWSmxZMjl5WkZOMFlYUjFjeUk2SWxOMVkyTmxjM01pTENKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVJam9pVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVUb3dhMFZTVHpBd01EQXdNREZUU1UweVFUSWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UwOWlhbVZqZEZSNWNHVWlPaUpQYlc1cFVISnZZMlZ6YzBWc1pXMWxiblFpTENKV2JHOWphWFI1VW1WamIzSmtVMkZzWlhObWIzSmpaVWxrSWpvaU1HdEZVazh3TURBd01EQXhVMDlOTWtFeUlpd2lWbXh2WTJsMGVWSmxZMjl5WkU1aGJXVWlPaUpKYm1sMElpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFNVNHlRVElpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5T01rRXlJaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKR1pYUmphRkJoZEdsbGJuUnpJaXdpVm14dlkybDBlVkpsWTI5eVpFVnljbTl5SWpwdWRXeHNMQ0pXYkc5amFYUjVSR0YwWVZCaFkydExaWGtpT2lJeFpESTNPR0UyWkRka01HWTBNRFpsWm1VNU9EQm1PRE14TVRZek9UUmlZU0o5TEhzaVZteHZZMmwwZVZKbFkyOXlaRk4wWVhSMWN5STZJbE4xWTJObGMzTWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2EwVlNUekF3TURBd01ERlRTVTh5UVRJaUxDSldiRzlqYVhSNVVtVmpiM0prVTA5aWFtVmpkRlI1Y0dVaU9pSlBiVzVwVUhKdlkyVnpjMFZzWlcxbGJuUWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyRnNaWE5tYjNKalpVbGtJam9pTUd0RlVrOHdNREF3TURBeFUwOVBNa0V5SWl3aVZteHZZMmwwZVZKbFkyOXlaRTVoYldVaU9pSkdaWFJqYUZCaGRHbGxiblJDZVVsa0lpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFNWQXlRVElpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5UU1rRXlJaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKR1pYUmphRTl5WkdWeVVtVnhkV1Z6ZEhNaUxDSldiRzlqYVhSNVVtVmpiM0prUlhKeWIzSWlPbTUxYkd3c0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTB0bGVTSTZJakZrTWpjNFlUWmtOMlF3WmpRd05tVm1aVGs0TUdZNE16RXhOak01TkdKaEluMHNleUpXYkc5amFYUjVVbVZqYjNKa1UzUmhkSFZ6SWpvaVUzVmpZMlZ6Y3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGtpT2lKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVPakJyUlZKUE1EQXdNREF3TVZOSldUSkJNaUlzSWxac2IyTnBkSGxTWldOdmNtUlRUMkpxWldOMFZIbHdaU0k2SWs5dGJtbFFjbTlqWlhOelJXeGxiV1Z1ZENJc0lsWnNiMk5wZEhsU1pXTnZjbVJUWVd4bGMyWnZjbU5sU1dRaU9pSXdhMFZTVHpBd01EQXdNREZUVDFFeVFUSWlMQ0pXYkc5amFYUjVVbVZqYjNKa1RtRnRaU0k2SWt4cGJtVkNjbVZoYXpRaUxDSldiRzlqYVhSNVVtVmpiM0prUlhKeWIzSWlPbTUxYkd3c0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTB0bGVTSTZJakZrTWpjNFlUWmtOMlF3WmpRd05tVm1aVGs0TUdZNE16RXhOak01TkdKaEluMHNleUpXYkc5amFYUjVVbVZqYjNKa1UzUmhkSFZ6SWpvaVUzVmpZMlZ6Y3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGtpT2lKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVPakJyUlZKUE1EQXdNREF3TVZOSldqSkJNaUlzSWxac2IyTnBkSGxTWldOdmNtUlRUMkpxWldOMFZIbHdaU0k2SWs5dGJtbFFjbTlqWlhOelJXeGxiV1Z1ZENJc0lsWnNiMk5wZEhsU1pXTnZjbVJUWVd4bGMyWnZjbU5sU1dRaU9pSXdhMFZTVHpBd01EQXdNREZUVDFJeVFUSWlMQ0pXYkc5amFYUjVVbVZqYjNKa1RtRnRaU0k2SWxOMFlYUjFjeUlzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMGxoTWtGTklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBVekpCTWlJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2lUR2x1WlVKeVpXRnJNaUlzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMGxSTWtFeUlpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBWREpCTWlJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2lSbVYwWTJoSmJuTjFjbUZ1WTJWRVpYUmhhV3h6SWl3aVZteHZZMmwwZVZKbFkyOXlaRVZ5Y205eUlqcHVkV3hzTENKV2JHOWphWFI1UkdGMFlWQmhZMnRMWlhraU9pSXhaREkzT0dFMlpEZGtNR1kwTURabFptVTVPREJtT0RNeE1UWXpPVFJpWVNKOUxIc2lWbXh2WTJsMGVWSmxZMjl5WkZOMFlYUjFjeUk2SWxOMVkyTmxjM01pTENKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVJam9pVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVUb3dhMFZTVHpBd01EQXdNREZUU1ZJeVFUSWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UwOWlhbVZqZEZSNWNHVWlPaUpQYlc1cFVISnZZMlZ6YzBWc1pXMWxiblFpTENKV2JHOWphWFI1VW1WamIzSmtVMkZzWlhObWIzSmpaVWxrSWpvaU1HdEZVazh3TURBd01EQXhVMDlWTWtFeUlpd2lWbXh2WTJsMGVWSmxZMjl5WkU1aGJXVWlPaUpHWlhSamFFTnNhVzVwWTJGc1JHVjBZV2xzY3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJGY25KdmNpSTZiblZzYkN3aVZteHZZMmwwZVVSaGRHRlFZV05yUzJWNUlqb2lNV1F5TnpoaE5tUTNaREJtTkRBMlpXWmxPVGd3Wmpnek1URTJNemswWW1FaWZTeDdJbFpzYjJOcGRIbFNaV052Y21SVGRHRjBkWE1pT2lKVGRXTmpaWE56SWl3aVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlU0k2SWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYazZNR3RGVWs4d01EQXdNREF4VTBsVE1rRXlJaXdpVm14dlkybDBlVkpsWTI5eVpGTlBZbXBsWTNSVWVYQmxJam9pVDIxdWFWQnliMk5sYzNORmJHVnRaVzUwSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5oYkdWelptOXlZMlZKWkNJNklqQnJSVkpQTURBd01EQXdNVk5QVnpKQk1pSXNJbFpzYjJOcGRIbFNaV052Y21ST1lXMWxJam9pVEdsdVpVSnlaV0ZyTlNJc0lsWnNiMk5wZEhsU1pXTnZjbVJGY25KdmNpSTZiblZzYkN3aVZteHZZMmwwZVVSaGRHRlFZV05yUzJWNUlqb2lNV1F5TnpoaE5tUTNaREJtTkRBMlpXWmxPVGd3Wmpnek1URTJNemswWW1FaWZTeDdJbFpzYjJOcGRIbFNaV052Y21SVGRHRjBkWE1pT2lKVGRXTmpaWE56SWl3aVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlU0k2SWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYazZNR3RGVWs4d01EQXdNREF4VTBsaU1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpGTlBZbXBsWTNSVWVYQmxJam9pVDIxdWFWQnliMk5sYzNORmJHVnRaVzUwSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5oYkdWelptOXlZMlZKWkNJNklqQnJSVkpQTURBd01EQXdNVk5QV0RKQk1pSXNJbFpzYjJOcGRIbFNaV052Y21ST1lXMWxJam9pUm1GdGFXeDVJaXdpVm14dlkybDBlVkpsWTI5eVpFVnljbTl5SWpwdWRXeHNMQ0pXYkc5amFYUjVSR0YwWVZCaFkydExaWGtpT2lJeFpESTNPR0UyWkRka01HWTBNRFpsWm1VNU9EQm1PRE14TVRZek9UUmlZU0o5TEhzaVZteHZZMmwwZVZKbFkyOXlaRk4wWVhSMWN5STZJbE4xWTJObGMzTWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2EwVlNUekF3TURBd01ERlRTV015UVUwaUxDSldiRzlqYVhSNVVtVmpiM0prVTA5aWFtVmpkRlI1Y0dVaU9pSlBiVzVwVUhKdlkyVnpjMFZzWlcxbGJuUWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyRnNaWE5tYjNKalpVbGtJam9pTUd0RlVrOHdNREF3TURBeFUwOVpNa0V5SWl3aVZteHZZMmwwZVZKbFkyOXlaRTVoYldVaU9pSk1hVzVsUW5KbFlXczJJaXdpVm14dlkybDBlVkpsWTI5eVpFVnljbTl5SWpwdWRXeHNMQ0pXYkc5amFYUjVSR0YwWVZCaFkydExaWGtpT2lJeFpESTNPR0UyWkRka01HWTBNRFpsWm1VNU9EQm1PRE14TVRZek9UUmlZU0o5TEhzaVZteHZZMmwwZVZKbFkyOXlaRk4wWVhSMWN5STZJbE4xWTJObGMzTWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2EwVlNUekF3TURBd01ERlRTV1F5UVUwaUxDSldiRzlqYVhSNVVtVmpiM0prVTA5aWFtVmpkRlI1Y0dVaU9pSlBiVzVwVUhKdlkyVnpjMFZzWlcxbGJuUWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyRnNaWE5tYjNKalpVbGtJam9pTUd0RlVrOHdNREF3TURBeFUwOWFNa0V5SWl3aVZteHZZMmwwZVZKbFkyOXlaRTVoYldVaU9pSklaV0ZzZEdoRGJHOTFaRlZOVUhKdmRtbGtaWEpHWlhSamFFbHVjM1Z5WVc1alpVUmxkR0ZwYkhOR2NtOXRUMU1pTENKV2JHOWphWFI1VW1WamIzSmtSWEp5YjNJaU9tNTFiR3dzSWxac2IyTnBkSGxFWVhSaFVHRmphMHRsZVNJNklqRmtNamM0WVRaa04yUXdaalF3Tm1WbVpUazRNR1k0TXpFeE5qTTVOR0poSW4wc2V5SldiRzlqYVhSNVVtVmpiM0prVTNSaGRIVnpJam9pVTNWalkyVnpjeUlzSWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYa2lPaUpXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNU9qQnJSVkpQTURBd01EQXdNVk5KVkRKQk1pSXNJbFpzYjJOcGRIbFNaV052Y21SVFQySnFaV04wVkhsd1pTSTZJazl0Ym1sUWNtOWpaWE56Uld4bGJXVnVkQ0lzSWxac2IyTnBkSGxTWldOdmNtUlRZV3hsYzJadmNtTmxTV1FpT2lJd2EwVlNUekF3TURBd01ERlRUMkV5UVUwaUxDSldiRzlqYVhSNVVtVmpiM0prVG1GdFpTSTZJbEJoZEdsbGJuUkpaRVp2Y2tsdWMzVnlZVzVqWlVSbGRHRnBiSE1pTENKV2JHOWphWFI1VW1WamIzSmtSWEp5YjNJaU9tNTFiR3dzSWxac2IyTnBkSGxFWVhSaFVHRmphMHRsZVNJNklqRmtNamM0WVRaa04yUXdaalF3Tm1WbVpUazRNR1k0TXpFeE5qTTVOR0poSW4wc2V5SldiRzlqYVhSNVVtVmpiM0prVTNSaGRIVnpJam9pVTNWalkyVnpjeUlzSWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYa2lPaUpXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNU9qQnJSVkpQTURBd01EQXdNVk5KVlRKQk1pSXNJbFpzYjJOcGRIbFNaV052Y21SVFQySnFaV04wVkhsd1pTSTZJazl0Ym1sUWNtOWpaWE56Uld4bGJXVnVkQ0lzSWxac2IyTnBkSGxTWldOdmNtUlRZV3hsYzJadmNtTmxTV1FpT2lJd2EwVlNUekF3TURBd01ERlRUMkl5UVUwaUxDSldiRzlqYVhSNVVtVmpiM0prVG1GdFpTSTZJbEJoZEdsbGJuUkpaRVp2Y2s5eVpHVnlVbVZ4ZFdWemRDSXNJbFpzYjJOcGRIbFNaV052Y21SRmNuSnZjaUk2Ym5Wc2JDd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclMyVjVJam9pTVdReU56aGhObVEzWkRCbU5EQTJaV1psT1Rnd1pqZ3pNVEUyTXprMFltRWlmU3g3SWxac2IyTnBkSGxTWldOdmNtUlRkR0YwZFhNaU9pSlRkV05qWlhOeklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVNJNklsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGs2TUd0RlVrOHdNREF3TURBeFUwbFdNa0V5SWl3aVZteHZZMmwwZVZKbFkyOXlaRk5QWW1wbFkzUlVlWEJsSWpvaVQyMXVhVkJ5YjJObGMzTkZiR1Z0Wlc1MElpd2lWbXh2WTJsMGVWSmxZMjl5WkZOaGJHVnpabTl5WTJWSlpDSTZJakJyUlZKUE1EQXdNREF3TVZOUFl6SkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUk9ZVzFsSWpvaVVHRjBhV1Z1ZEVsa0lpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFNWY3lRVElpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5a01rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKSGFYWmxiaUlzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMGxZTWtFeUlpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBaVEpCVFNJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2lVR0Y1Ykc5aFpDSXNJbFpzYjJOcGRIbFNaV052Y21SRmNuSnZjaUk2Ym5Wc2JDd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclMyVjVJam9pTVdReU56aGhObVEzWkRCbU5EQTJaV1psT1Rnd1pqZ3pNVEUyTXprMFltRWlmU3g3SWxac2IyTnBkSGxTWldOdmNtUlRkR0YwZFhNaU9pSlRkV05qWlhOeklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVNJNklsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGs2TUd0RlVrOHdNREF3TURBeFUwbGxNa0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5QWW1wbFkzUlVlWEJsSWpvaVQyMXVhVkJ5YjJObGMzTkZiR1Z0Wlc1MElpd2lWbXh2WTJsMGVWSmxZMjl5WkZOaGJHVnpabTl5WTJWSlpDSTZJakJyUlZKUE1EQXdNREF3TVZOUFpqSkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUk9ZVzFsSWpvaVZIbHdaU0lzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMGxtTWtGTklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBhREpCVFNJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2lTR1ZoYkhSb1EyeHZkV1JWVFZCeWIzWnBaR1Z5Um1WMFkyaFFZWFJwWlc1MFFubEpaRVp5YjIxUFV5SXNJbFpzYjJOcGRIbFNaV052Y21SRmNuSnZjaUk2Ym5Wc2JDd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclMyVjVJam9pTVdReU56aGhObVEzWkRCbU5EQTJaV1psT1Rnd1pqZ3pNVEUyTXprMFltRWlmU3g3SWxac2IyTnBkSGxTWldOdmNtUlRkR0YwZFhNaU9pSlRkV05qWlhOeklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVNJNklsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGs2TUd0RlVrOHdNREF3TURBeFUwbG5Na0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5QWW1wbFkzUlVlWEJsSWpvaVQyMXVhVkJ5YjJObGMzTkZiR1Z0Wlc1MElpd2lWbXh2WTJsMGVWSmxZMjl5WkZOaGJHVnpabTl5WTJWSlpDSTZJakJyUlZKUE1EQXdNREF3TVZOUGFUSkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUk9ZVzFsSWpvaVFtbHlkR2hrWVhSbElpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFNXZ3lRVTBpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5cU1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKSVpXRnNkR2hEYkc5MVpGVk5VSEp2ZG1sa1pYSkdaWFJqYUVOc2FXNXBZMkZzUkdWMFlXbHNjMFp5YjIxUFV5SXNJbFpzYjJOcGRIbFNaV052Y21SRmNuSnZjaUk2Ym5Wc2JDd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclMyVjVJam9pTVdReU56aGhObVEzWkRCbU5EQTJaV1psT1Rnd1pqZ3pNVEUyTXprMFltRWlmU3g3SWxac2IyTnBkSGxTWldOdmNtUlRkR0YwZFhNaU9pSlRkV05qWlhOeklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVNJNklsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGs2TUd0RlVrOHdNREF3TURBeFUwbHBNa0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5QWW1wbFkzUlVlWEJsSWpvaVQyMXVhVkJ5YjJObGMzTkZiR1Z0Wlc1MElpd2lWbXh2WTJsMGVWSmxZMjl5WkZOaGJHVnpabTl5WTJWSlpDSTZJakJyUlZKUE1EQXdNREF3TVZOUGF6SkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUk9ZVzFsSWpvaVNXNXpkWEpoYm1ObFJHVjBZV2xzYzBGUVNWSmxjM0J2Ym5ObElpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFNXb3lRVTBpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5c01rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKTWFXNWxRbkpsWVdzeklpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFNXc3lRVTBpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5dE1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKUVlYUnBaVzUwUVZCSlVtVnpjRzl1YzJVaUxDSldiRzlqYVhSNVVtVmpiM0prUlhKeWIzSWlPbTUxYkd3c0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTB0bGVTSTZJakZrTWpjNFlUWmtOMlF3WmpRd05tVm1aVGs0TUdZNE16RXhOak01TkdKaEluMHNleUpXYkc5amFYUjVVbVZqYjNKa1UzUmhkSFZ6SWpvaVUzVmpZMlZ6Y3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGtpT2lKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVPakJyUlZKUE1EQXdNREF3TVZOSmJESkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUlRUMkpxWldOMFZIbHdaU0k2SWs5dGJtbFFjbTlqWlhOelJXeGxiV1Z1ZENJc0lsWnNiMk5wZEhsU1pXTnZjbVJUWVd4bGMyWnZjbU5sU1dRaU9pSXdhMFZTVHpBd01EQXdNREZUVDI0eVFVMGlMQ0pXYkc5amFYUjVVbVZqYjNKa1RtRnRaU0k2SWt4cGJtVkNjbVZoYXpFaUxDSldiRzlqYVhSNVVtVmpiM0prUlhKeWIzSWlPbTUxYkd3c0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTB0bGVTSTZJakZrTWpjNFlUWmtOMlF3WmpRd05tVm1aVGs0TUdZNE16RXhOak01TkdKaEluMHNleUpXYkc5amFYUjVVbVZqYjNKa1UzUmhkSFZ6SWpvaVUzVmpZMlZ6Y3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGtpT2lKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVPakJyUlZKUE1EQXdNREF3TVZOSmJUSkJUU0lzSWxac2IyTnBkSGxTWldOdmNtUlRUMkpxWldOMFZIbHdaU0k2SWs5dGJtbFFjbTlqWlhOelJXeGxiV1Z1ZENJc0lsWnNiMk5wZEhsU1pXTnZjbVJUWVd4bGMyWnZjbU5sU1dRaU9pSXdhMFZTVHpBd01EQXdNREZUVDI4eVFVMGlMQ0pXYkc5amFYUjVVbVZqYjNKa1RtRnRaU0k2SWtOc2FXNXBZMkZzUkdWMFlXbHNjMEZRU1ZKbGMzQnZibk5sSWl3aVZteHZZMmwwZVZKbFkyOXlaRVZ5Y205eUlqcHVkV3hzTENKV2JHOWphWFI1UkdGMFlWQmhZMnRMWlhraU9pSXhaREkzT0dFMlpEZGtNR1kwTURabFptVTVPREJtT0RNeE1UWXpPVFJpWVNKOUxIc2lWbXh2WTJsMGVWSmxZMjl5WkZOMFlYUjFjeUk2SWxOMVkyTmxjM01pTENKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVJam9pVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVUb3dhMFZTVHpBd01EQXdNREZUU1c0eVFVMGlMQ0pXYkc5amFYUjVVbVZqYjNKa1UwOWlhbVZqZEZSNWNHVWlPaUpQYlc1cFVISnZZMlZ6YzBWc1pXMWxiblFpTENKV2JHOWphWFI1VW1WamIzSmtVMkZzWlhObWIzSmpaVWxrSWpvaU1HdEZVazh3TURBd01EQXhVMDl3TWtGTklpd2lWbXh2WTJsMGVWSmxZMjl5WkU1aGJXVWlPaUpJWldGc2RHaERiRzkxWkZWTlVISnZkbWxrWlhKR1pYUmphRTl5WkdWeVVtVnhkV1Z6ZEVaeWIyMVBVeUlzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMGx2TWtGTklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBjVEpCVFNJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2lTR1ZoYkhSb1EyeHZkV1JWVFZCeWIzWnBaR1Z5Um1WMFkyaFFZWFJwWlc1MGMwWnliMjFQVXlJc0lsWnNiMk5wZEhsU1pXTnZjbVJGY25KdmNpSTZiblZzYkN3aVZteHZZMmwwZVVSaGRHRlFZV05yUzJWNUlqb2lNV1F5TnpoaE5tUTNaREJtTkRBMlpXWmxPVGd3Wmpnek1URTJNemswWW1FaWZTeDdJbFpzYjJOcGRIbFNaV052Y21SVGRHRjBkWE1pT2lKVGRXTmpaWE56SWl3aVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlU0k2SWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYazZNR3RGVWs4d01EQXdNREF4VTBsd01rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpGTlBZbXBsWTNSVWVYQmxJam9pVDIxdWFWQnliMk5sYzNORmJHVnRaVzUwSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5oYkdWelptOXlZMlZKWkNJNklqQnJSVkpQTURBd01EQXdNVk5QY3pKQlRTSXNJbFpzYjJOcGRIbFNaV052Y21ST1lXMWxJam9pVDNKa1pYSlNaWEYxWlhOMFFWQkpVbVZ6Y0c5dWMyVWlMQ0pXYkc5amFYUjVVbVZqYjNKa1JYSnliM0lpT201MWJHd3NJbFpzYjJOcGRIbEVZWFJoVUdGamEwdGxlU0k2SWpGa01qYzRZVFprTjJRd1pqUXdObVZtWlRrNE1HWTRNekV4TmpNNU5HSmhJbjBzZXlKV2JHOWphWFI1VW1WamIzSmtVM1JoZEhWeklqb2lVM1ZqWTJWemN5SXNJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhraU9pSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1T2pCclJWSlBNREF3TURBd01WTkpjVEpCVFNJc0lsWnNiMk5wZEhsU1pXTnZjbVJUVDJKcVpXTjBWSGx3WlNJNklrOXRibWxRY205alpYTnpSV3hsYldWdWRDSXNJbFpzYjJOcGRIbFNaV052Y21SVFlXeGxjMlp2Y21ObFNXUWlPaUl3YTBWU1R6QXdNREF3TURGVFQzUXlRVTBpTENKV2JHOWphWFI1VW1WamIzSmtUbUZ0WlNJNklsQmhkR2xsYm5SVFpXRnlZMmhCVUVsU1pYTndiMjV6WlNJc0lsWnNiMk5wZEhsU1pXTnZjbVJGY25KdmNpSTZiblZzYkN3aVZteHZZMmwwZVVSaGRHRlFZV05yUzJWNUlqb2lNV1F5TnpoaE5tUTNaREJtTkRBMlpXWmxPVGd3Wmpnek1URTJNemswWW1FaWZTeDdJbFpzYjJOcGRIbFNaV052Y21SVGRHRjBkWE1pT2lKVGRXTmpaWE56SWl3aVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlU0k2SWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYazZNR3RGVWs4d01EQXdNREF4VTA1aU1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpGTlBZbXBsWTNSVWVYQmxJam9pVDIxdWFWQnliMk5sYzNORmJHVnRaVzUwSWl3aVZteHZZMmwwZVZKbFkyOXlaRk5oYkdWelptOXlZMlZKWkNJNklqQnJSVkpQTURBd01EQXdNVk5QZFRKQlRTSXNJbFpzYjJOcGRIbFNaV052Y21ST1lXMWxJam9pYldWdFltVnlRbWx5ZEdoRVlYUmxJaXdpVm14dlkybDBlVkpsWTI5eVpFVnljbTl5SWpwdWRXeHNMQ0pXYkc5amFYUjVSR0YwWVZCaFkydExaWGtpT2lJeFpESTNPR0UyWkRka01HWTBNRFpsWm1VNU9EQm1PRE14TVRZek9UUmlZU0o5TEhzaVZteHZZMmwwZVZKbFkyOXlaRk4wWVhSMWN5STZJbE4xWTJObGMzTWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2EwVlNUekF3TURBd01ERlRUbEl5UVRJaUxDSldiRzlqYVhSNVVtVmpiM0prVTA5aWFtVmpkRlI1Y0dVaU9pSlBiVzVwVUhKdlkyVnpjMFZzWlcxbGJuUWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyRnNaWE5tYjNKalpVbGtJam9pTUd0RlVrOHdNREF3TURBeFUwOTJNa0ZOSWl3aVZteHZZMmwwZVZKbFkyOXlaRTVoYldVaU9pSnRaVzFpWlhKR2FYSnpkRTVoYldVaUxDSldiRzlqYVhSNVVtVmpiM0prUlhKeWIzSWlPbTUxYkd3c0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTB0bGVTSTZJakZrTWpjNFlUWmtOMlF3WmpRd05tVm1aVGs0TUdZNE16RXhOak01TkdKaEluMHNleUpXYkc5amFYUjVVbVZqYjNKa1UzUmhkSFZ6SWpvaVUzVmpZMlZ6Y3lJc0lsWnNiMk5wZEhsU1pXTnZjbVJUYjNWeVkyVkxaWGtpT2lKV2JHOWphWFI1VW1WamIzSmtVMjkxY21ObFMyVjVPakJyUlZKUE1EQXdNREF3TVZOUFJqSkJNaUlzSWxac2IyTnBkSGxTWldOdmNtUlRUMkpxWldOMFZIbHdaU0k2SWs5dGJtbFFjbTlqWlhOelJXeGxiV1Z1ZENJc0lsWnNiMk5wZEhsU1pXTnZjbVJUWVd4bGMyWnZjbU5sU1dRaU9pSXdhMFZTVHpBd01EQXdNREZUVDNjeVFVMGlMQ0pXYkc5amFYUjVVbVZqYjNKa1RtRnRaU0k2SWtOeVpXRjBaVkJ5YVc5eVFYVjBhQ0lzSWxac2IyTnBkSGxTWldOdmNtUkZjbkp2Y2lJNmJuVnNiQ3dpVm14dlkybDBlVVJoZEdGUVlXTnJTMlY1SWpvaU1XUXlOemhoTm1RM1pEQm1OREEyWldabE9UZ3daamd6TVRFMk16azBZbUVpZlN4N0lsWnNiMk5wZEhsU1pXTnZjbVJUZEdGMGRYTWlPaUpUZFdOalpYTnpJaXdpVm14dlkybDBlVkpsWTI5eVpGTnZkWEpqWlV0bGVTSTZJbFpzYjJOcGRIbFNaV052Y21SVGIzVnlZMlZMWlhrNk1HdEZVazh3TURBd01EQXhVMDUyTWtGTklpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM05GYkdWdFpXNTBJaXdpVm14dlkybDBlVkpsWTI5eVpGTmhiR1Z6Wm05eVkyVkpaQ0k2SWpCclJWSlBNREF3TURBd01WTlBlREpCVFNJc0lsWnNiMk5wZEhsU1pXTnZjbVJPWVcxbElqb2ljM1JoZEhWeklpd2lWbXh2WTJsMGVWSmxZMjl5WkVWeWNtOXlJanB1ZFd4c0xDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSjlMSHNpVm14dlkybDBlVkpsWTI5eVpGTjBZWFIxY3lJNklsTjFZMk5sYzNNaUxDSldiRzlqYVhSNVVtVmpiM0prVTI5MWNtTmxTMlY1SWpvaVZteHZZMmwwZVZKbFkyOXlaRk52ZFhKalpVdGxlVG93YTBWU1R6QXdNREF3TURGVFRtd3lRVTBpTENKV2JHOWphWFI1VW1WamIzSmtVMDlpYW1WamRGUjVjR1VpT2lKUGJXNXBVSEp2WTJWemMwVnNaVzFsYm5RaUxDSldiRzlqYVhSNVVtVmpiM0prVTJGc1pYTm1iM0pqWlVsa0lqb2lNR3RGVWs4d01EQXdNREF4VTA5NU1rRk5JaXdpVm14dlkybDBlVkpsWTI5eVpFNWhiV1VpT2lKcFpHVnVkR2xtYVdWeVJHbHpjR3hoZVU1aGJXVWlMQ0pXYkc5amFYUjVVbVZqYjNKa1JYSnliM0lpT201MWJHd3NJbFpzYjJOcGRIbEVZWFJoVUdGamEwdGxlU0k2SWpGa01qYzRZVFprTjJRd1pqUXdObVZtWlRrNE1HWTRNekV4TmpNNU5HSmhJbjFkTENKV2JHOWphWFI1UkdGMFlWQmhZMnRRWVhKbGJuUnpJanBiWFN3aVZteHZZMmwwZVVSaGRHRlFZV05yVG1GdFpTSTZJa2hsWVd4MGFFTnNiM1ZrVlhScGJHbDZZWFJwYjI1TllXNWhaMlZ0Wlc1MFVISnZkbWxrWlhKUVFWTjFZbTFwYzNOcGIyNGlMQ0pXYkc5amFYUjVSR0YwWVZCaFkydE5aWE56WVdkbElqcHVkV3hzTENKV2JHOWphWFI1UkdGMFlWQmhZMnRNWVdKbGJDSTZJazl0Ym1sVFkzSnBjSFFpTENKV2JHOWphWFI1UkdGMFlWQmhZMnRMWlhraU9pSXhaREkzT0dFMlpEZGtNR1kwTURabFptVTVPREJtT0RNeE1UWXpPVFJpWVNJc0lsWnNiMk5wZEhsRVlYUmhVR0ZqYTBselRtOTBVM1Z3Y0c5eWRHVmtJanBtWVd4elpTd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclNYTkpibU5zZFdSbFpDSTZkSEoxWlN3aVZteHZZMmwwZVVSaGRHRlFZV05yUkdGMFlTSTZleUpKWkNJNklqQnFUbEpQTURBd01EQXdNR05RY1RKQlNTSXNJbFpzYjJOcGRIbEVZWFJoVUdGamExSmxiR0YwYVc5dWMyaHBjRlI1Y0dVaU9pSlFjbWx0WVhKNUlpd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclRHRmlaV3dpT2lKUGJXNXBVMk55YVhCMElpd2lWbXh2WTJsMGVVUmhkR0ZRWVdOclZIbHdaU0k2SWs5dGJtbFRZM0pwY0hRaUxDSldiRzlqYVhSNVJHRjBZVkJoWTJ0TFpYa2lPaUl4WkRJM09HRTJaRGRrTUdZME1EWmxabVU1T0RCbU9ETXhNVFl6T1RSaVlTSXNJazl0Ym1sUWNtOWpaWE56SWpwYmV5SkpjMDFsZEdGa1lYUmhRMkZqYUdWRWFYTmhZbXhsWkNJNlptRnNjMlVzSWtselZHVnpkRkJ5YjJObFpIVnlaU0k2Wm1Gc2MyVXNJa1JsYzJOeWFYQjBhVzl1SWpvaUlpd2lUM1psY25KcFpHVkxaWGtpT2lKb1kzVnRjSEp2ZG1sa1pYSmZYMGhsWVd4MGFFTnNiM1ZrVlhScGJHbDZZWFJwYjI1TllXNWhaMlZ0Wlc1MFVISnZkbWxrWlhKZlVFRlRkV0p0YVhOemFXOXVYMFZ1WjJ4cGMyaGZNU0lzSWtselFXTjBhWFpsSWpwbVlXeHpaU3dpVm14dlkybDBlVVJoZEdGUVlXTnJWSGx3WlNJNklsTlBZbXBsWTNRaUxDSk9ZVzFsSWpvaVNHVmhiSFJvUTJ4dmRXUlZkR2xzYVhwaGRHbHZiazFoYm1GblpXMWxiblJRY205MmFXUmxjbEJCVTNWaWJXbHpjMmx2YmlJc0lrOXRibWxRY205alpYTnpTMlY1SWpvaUlpd2lWbXh2WTJsMGVWSmxZMjl5WkZOUFltcGxZM1JVZVhCbElqb2lUMjF1YVZCeWIyTmxjM01pTENKTVlXNW5kV0ZuWlNJNklrVnVaMnhwYzJnaUxDSlFjbTl3WlhKMGVWTmxkRU52Ym1acFp5STZJbnRjSW5CbGNuTnBjM1JsYm5SRGIyMXdiMjVsYm5SY0lqcGJlMXdpY21WdVpHVnlYQ0k2Wm1Gc2MyVXNYQ0pzWVdKbGJGd2lPbHdpWENJc1hDSnlaVzF2ZEdWRGJHRnpjMXdpT2x3aVhDSXNYQ0p5WlcxdmRHVk5aWFJvYjJSY0lqcGNJbHdpTEZ3aWNtVnRiM1JsVkdsdFpXOTFkRndpT2pNd01EQXdMRndpY21WdGIzUmxUM0IwYVc5dWMxd2lPbnRjSW5CeVpWUnlZVzV6Wm05eWJVSjFibVJzWlZ3aU9sd2lYQ0lzWENKd2IzTjBWSEpoYm5ObWIzSnRRblZ1Wkd4bFhDSTZYQ0pjSW4wc1hDSndjbVZVY21GdWMyWnZjbTFDZFc1a2JHVmNJanBjSWx3aUxGd2ljRzl6ZEZSeVlXNXpabTl5YlVKMWJtUnNaVndpT2x3aVhDSXNYQ0p6Wlc1a1NsTlBUbEJoZEdoY0lqcGNJbHdpTEZ3aWMyVnVaRXBUVDA1T2IyUmxYQ0k2WENKY0lpeGNJbkpsYzNCdmJuTmxTbE5QVGxCaGRHaGNJanBjSWx3aUxGd2ljbVZ6Y0c5dWMyVktVMDlPVG05a1pWd2lPbHdpWENJc1hDSnBaRndpT2x3aWRteGpRMkZ5ZEZ3aUxGd2lhWFJsYlhOTFpYbGNJanBjSW1OaGNuUkpkR1Z0YzF3aUxGd2liVzlrWVd4RGIyNW1hV2QxY21GMGFXOXVVMlYwZEdsdVoxd2lPbnRjSW0xdlpHRnNTRlJOVEZSbGJYQnNZWFJsU1dSY0lqcGNJblpzWTFCeWIyUjFZM1JEYjI1bWFXY3VhSFJ0YkZ3aUxGd2liVzlrWVd4RGIyNTBjbTlzYkdWeVhDSTZYQ0pOYjJSaGJGQnliMlIxWTNSRGRISnNYQ0lzWENKdGIyUmhiRk5wZW1WY0lqcGNJbXhuWENKOWZTeDdYQ0p5Wlc1a1pYSmNJanBtWVd4elpTeGNJbVJwYzNCUGRYUnphV1JsVDIxdWFWd2lPbVpoYkhObExGd2liR0ZpWld4Y0lqcGNJbHdpTEZ3aWNtVnRiM1JsUTJ4aGMzTmNJanBjSWx3aUxGd2ljbVZ0YjNSbFRXVjBhRzlrWENJNlhDSmNJaXhjSW5KbGJXOTBaVlJwYldWdmRYUmNJam96TURBd01DeGNJbkpsYlc5MFpVOXdkR2x2Ym5OY0lqcDdYQ0p3Y21WVWNtRnVjMlp2Y20xQ2RXNWtiR1ZjSWpwY0lsd2lMRndpY0c5emRGUnlZVzV6Wm05eWJVSjFibVJzWlZ3aU9sd2lYQ0o5TEZ3aWNISmxWSEpoYm5ObWIzSnRRblZ1Wkd4bFhDSTZYQ0pjSWl4Y0luQnZjM1JVY21GdWMyWnZjbTFDZFc1a2JHVmNJanBjSWx3aUxGd2lhV1JjSWpwY0luWnNZMHR1YjNkc1pXUm5aVndpTEZ3aWFYUmxiWE5MWlhsY0lqcGNJbXR1YjNkc1pXUm5aVWwwWlcxelhDSXNYQ0p0YjJSaGJFTnZibVpwWjNWeVlYUnBiMjVUWlhSMGFXNW5YQ0k2ZTF3aWJXOWtZV3hJVkUxTVZHVnRjR3hoZEdWSlpGd2lPbHdpWENJc1hDSnRiMlJoYkVOdmJuUnliMnhzWlhKY0lqcGNJbHdpTEZ3aWJXOWtZV3hUYVhwbFhDSTZYQ0pzWjF3aWZYMWRMRndpWVd4c2IzZFRZWFpsUm05eVRHRjBaWEpjSWpwbVlXeHpaU3hjSW5OaGRtVk9ZVzFsVkdWdGNHeGhkR1ZjSWpwdWRXeHNMRndpYzJGMlpVVjRjR2x5WlVsdVJHRjVjMXdpT201MWJHd3NYQ0p6WVhabFJtOXlUR0YwWlhKU1pXUnBjbVZqZEZCaFoyVk9ZVzFsWENJNlhDSnpabXhTWldScGNtVmpkRndpTEZ3aWMyRjJaVVp2Y2t4aGRHVnlVbVZrYVhKbFkzUlVaVzF3YkdGMFpWVnliRndpT2x3aWRteGpVMkYyWlVadmNreGhkR1Z5UVdOcmJtOTNiR1ZrWjJVdWFIUnRiRndpTEZ3aWMyRjJaVU52Ym5SbGJuUkZibU52WkdWa1hDSTZabUZzYzJVc1hDSnpZWFpsVDJKcVpXTjBTV1JjSWpwY0lpVkRiMjUwWlhoMFNXUWxYQ0lzWENKellYWmxWVkpNVUdGMGRHVnlibk5jSWpwN2ZTeGNJbUYxZEc5VFlYWmxUMjVUZEdWd1RtVjRkRndpT21aaGJITmxMRndpWld4bGJXVnVkRlI1Y0dWVWIwaFVUVXhVWlcxd2JHRjBaVTFoY0hCcGJtZGNJanA3ZlN4Y0luTmxaV1JFWVhSaFNsTlBUbHdpT250OUxGd2lkSEpoWTJ0cGJtZERkWE4wYjIxRVlYUmhYQ0k2ZTMwc1hDSmxibUZpYkdWTGJtOTNiR1ZrWjJWY0lqcG1ZV3h6WlN4Y0ltSk1TMXdpT21aaGJITmxMRndpYkd0UFltcE9ZVzFsWENJNmJuVnNiQ3hjSW10dWIzZHNaV1JuWlVGeWRHbGpiR1ZVZVhCbFVYVmxjbmxHYVdWc1pITk5ZWEJjSWpwN2ZTeGNJblJwYldWVWNtRmphMmx1WjF3aU9tWmhiSE5sTEZ3aWFHbGtaVk4wWlhCRGFHRnlkRndpT21aaGJITmxMRndpYldWeVoyVlRZWFpsWkVSaGRHRmNJanBtWVd4elpTeGNJblpwYzNWaGJHWnZjbU5sVUdGblpYTkJkbUZwYkdGaWJHVkpibEJ5WlhacFpYZGNJanA3ZlN4Y0ltTmhibU5sYkZSNWNHVmNJanBjSWxOUFltcGxZM1JjSWl4Y0ltRnNiRzkzUTJGdVkyVnNYQ0k2ZEhKMVpTeGNJbU5oYm1ObGJGTnZkWEpqWlZ3aU9sd2lKVU52Ym5SbGVIUkpaQ1ZjSWl4Y0ltTmhibU5sYkZKbFpHbHlaV04wVUdGblpVNWhiV1ZjSWpwY0lrOXRibWxUWTNKcGNIUkRZVzVqWld4c1pXUmNJaXhjSW1OaGJtTmxiRkpsWkdseVpXTjBWR1Z0Y0d4aGRHVlZjbXhjSWpwY0luWnNZME5oYm1ObGJHeGxaQzVvZEcxc1hDSXNYQ0pqYjI1emIyeGxWR0ZpVEdGaVpXeGNJanBjSWs1bGQxd2lMRndpZDNCdFhDSTZabUZzYzJVc1hDSnpjMjFjSWpwbVlXeHpaU3hjSW0xbGMzTmhaMlZjSWpwN2ZTeGNJbkIxWW5OMVlsd2lPbVpoYkhObExGd2lZWFYwYjBadlkzVnpYQ0k2Wm1Gc2MyVXNYQ0pqZFhKeVpXNWplVU52WkdWY0lqcGNJbHdpTEZ3aWMyaHZkMGx1Y0hWMFYybGtkR2hjSWpwbVlXeHpaU3hjSW5KMGNGTmxaV1JjSWpwbVlXeHpaU3hjSW1OdmJuTnZiR1ZVWVdKVWFYUnNaVndpT201MWJHd3NYQ0pqYjI1emIyeGxWR0ZpU1dOdmJsd2lPbHdpWTNWemRHOXRPbU4xYzNSdmJURTRYQ0lzWENKbGNuSnZjazFsYzNOaFoyVmNJanA3WENKamRYTjBiMjFjSWpwYlhYMHNYQ0p6ZEhsc1pYTm9aV1YwWENJNmUxd2libVYzY0c5eWRGd2lPbHdpWENJc1hDSnNhV2RvZEc1cGJtZGNJanBjSWx3aUxGd2libVYzY0c5eWRGSjBiRndpT2x3aVhDSXNYQ0pzYVdkb2RHNXBibWRTZEd4Y0lqcGNJbHdpZlN4Y0luTjBaWEJEYUdGeWRGQnNZV05sYldWdWRGd2lPbHdpZEc5d1hDSXNYQ0prYVhOaFlteGxWVzVzYjJGa1YyRnlibHdpT25SeWRXVXNYQ0p6WTNKdmJHeENaV2hoZG1sdmNsd2lPbHdpWVhWMGIxd2lMRndpWTNWeWNtVnVkRXhoYm1kMVlXZGxYQ0k2WENKbGJsOVZVMXdpZlNJc0lrUnBjMk52ZG1WeWVVWnlZVzFsZDI5eWExVnpZV2RsVkhsd1pTSTZJa1JsWm1GMWJIUWlMQ0pNWVhOMFVISmxkbWxsZDFCaFoyVWlPaUlpTENKUGJXNXBVSEp2WTJWemMxUjVjR1VpT2lKUGJXNXBVMk55YVhCMElpd2lSV3hsYldWdWRGUjVjR1ZEYjIxd2IyNWxiblJOWVhCd2FXNW5Jam9pZTF3aVJXeGxiV1Z1ZEZSNWNHVlViMGhVVFV4VVpXMXdiR0YwWlV4cGMzUmNJanBiWFgwaUxDSldiRzlqYVhSNVJHRjBZVkJoWTJ0SmMwbHVZMngxWkdWa0lqcDBjblZsTENKVGRXSlVlWEJsSWpvaVVFRlRkV0p0YVhOemFXOXVJaXdpVW1WemNHOXVjMlZEWVdOb1pWUjVjR1VpT2lJaUxDSkpjMDl0Ym1sVFkzSnBjSFJGYldKbFpHUmhZbXhsSWpwbVlXeHpaU3dpU1hOSmJuUmxaM0poZEdsdmJsQnliMk5sWkhWeVpTSTZabUZzYzJVc0lrTjFjM1J2YlVwaGRtRlRZM0pwY0hRaU9pSWlMQ0pXWlhKemFXOXVUblZ0WW1WeUlqb3lMQ0pFWlhOcFoyNWxja04xYzNSdmJXbDZZWFJwYjI1VWVYQmxJam9pSWl3aVRtRnRaWE53WVdObElqb2lJaXdpVkhsd1pTSTZJa2hsWVd4MGFFTnNiM1ZrVlhScGJHbDZZWFJwYjI1TllXNWhaMlZ0Wlc1MFVISnZkbWxrWlhJaUxDSlhaV0pEYjIxd2IyNWxiblJMWlhraU9pSTVaR014T1RFellTMDFZalEwTFRJMU1XRXRaall3WWkweU9USXhaalEzTlRnMlpEVWlMQ0pXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNUlqb2lWbXh2WTJsMGVWSmxZMjl5WkZOdmRYSmpaVXRsZVRvd2FrNVNUekF3TURBd01EQmpVSEV5UVVraUxDSlNaWEYxYVhKbFpGQmxjbTFwYzNOcGIyNGlPaUlpTENKSmMxZGxZa052YlhCRmJtRmliR1ZrSWpwMGNuVmxMQ0pQYlc1cFVISnZZMlZ6YzBWc1pXMWxiblFpT2x0N0lrUmxjMk55YVhCMGFXOXVJam9pSWl3aVNYTkJZM1JwZG1VaU9uUnlkV1VzSWxac2IyTnBkSGxFWVhSaFVHRmphMVI1Y0dVaU9pSlRUMkpxWldOMElpd2lTWE5QYlc1cFUyTnlhWEIwUlcxaVpXUmtZV0pzWlNJNlptRnNjMlVzSWtSbGMybG5ibVZ5UTNWemRHOXRhWHBoZEdsdmJsUjVjR1VpT2lJaUxDSk9ZVzFsSWpvaVkzSmxZWFJsVUhKcGIzSkJkWFJvSWl3aVVHRnlaVzUwUld4bGJXVnVkRTVoYldVaU9pSWlMQ0pGYldKbFpHUmxaRTl0Ym1sVFkzSnBjSFJMWlhraU9pSWlMQ0pVZVhCbElqb2lVM1JsY0NJc0lsWnNiMk5wZEhsU1pXTnZjbVJUVDJKcVpXTjBWSGx3WlNJNklrOXRibWxRY205alpYTnpSV3hsYldWdWRDSXNJbEJoY21WdWRFVnNaVzFsYm5SSlpDSTZJaUlzSWxac2IyTnBkSGxTWldOdmNtUlRiM1Z5WTJWTFpYa2lPaUpXYkc5amFYUjVVbVZqYjNKa1UyOTFjbU5sUzJWNU9qQnJSVkpQTURBd01EQXdNVk5KZHpKQlRTSXNJazl0Ym1sUWNtOWpaWE56Vm1WeWMybHZiazUxYldKbGNpSTZNaXdpVUhKdmNHVnlkSGxUWlhSRGIyNW1hV2NpT2lKN1hDSnNZV0psYkZ3aU9sd2lRM0psWVhSbElGQnlhVzl5SUVGMWRHaGNJaXhjSW5aaGJHbGtZWFJwYjI1U1pYRjFhWEpsWkZ3aU9uUnlkV1VzWENKd2NtVjJhVzkxYzB4aFltVnNYQ0k2WENKUWNtVjJhVzkxYzF3aUxGd2ljSEpsZG1sdmRYTlhhV1IwYUZ3aU9qTXNYQ0p1WlhoMFRHRmlaV3hjSWpwY0lrNWxlSFJjSWl4Y0ltNWxlSFJYYVdSMGFGd2lPak1zWENKallXNWpaV3hNWVdKbGJGd2lPbHdpUTJGdVkyVnNYQ0lzWENKallXNWpaV3hOWlhOellXZGxYQ0k2WENKQmNtVWdlVzkxSUhOMWNtVSIsCiAgICAgICAgICAgICAgICAic2l6ZSI6ICIxMTY1NSIsCiAgICAgICAgICAgICAgICAidGl0bGUiOiAiTGFiZWwgdG8gZGlzcGxheSBpbiBwbGFjZSBvZiB0aGUgZGF0YSIsCiAgICAgICAgICAgICAgICAiY3JlYXRpb24iOiAiMjAyMy0wNC0xMVQxNDoyNToyNC4wMDBaIgogICAgICAgICAgICB9LAogICAgICAgICAgICAiZm9ybWF0IjogewogICAgICAgICAgICAgICAgInN5c3RlbSI6ICJodHRwOi8vaGw3Lm9yZy9maGlyL3NpZC9pY2QtOS1jbSIsCiAgICAgICAgICAgICAgICAiY29kZSI6ICI2MjU4IiwKICAgICAgICAgICAgICAgICJkaXNwbGF5IjogIkZFTSBHRU5JVEFMIFNZTVBUT01TIE5FQyIKICAgICAgICAgICAgfQogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgICAiYXR0YWNobWVudCI6IHsKICAgICAgICAgICAgICAgICJjb250ZW50VHlwZSI6ICJNUjI0NiIsCiAgICAgICAgICAgICAgICAibGFuZ3VhZ2UiOiAiRU5HIiwKICAgICAgICAgICAgICAgICJkYXRhIjogImV3b2dJQ0FnSW0xbGMzTmhaMlVpT2lBaVNHVnNiRzhnZDI5eWJHUWhJZ3A5IiwKICAgICAgICAgICAgICAgICJzaXplIjogIjExNjU1IiwKICAgICAgICAgICAgICAgICJ0aXRsZSI6ICJMYWJlbCB0byBkaXNwbGF5IGluIHBsYWNlIG9mIHRoZSBkYXRhIiwKICAgICAgICAgICAgICAgICJjcmVhdGlvbiI6ICIyMDIzLTA0LTExVDE0OjI1OjI0LjAwMFoiCiAgICAgICAgICAgIH0sCiAgICAgICAgICAgICJmb3JtYXQiOiB7CiAgICAgICAgICAgICAgICAic3lzdGVtIjogImh0dHA6Ly9obDcub3JnL2ZoaXIvc2lkL2ljZC05LWNtIiwKICAgICAgICAgICAgICAgICJjb2RlIjogIjYyNzEiLAogICAgICAgICAgICAgICAgImRpc3BsYXkiOiAiRkVNIEdFTklUQUwgU1lNUFRPTVMgTkVDIgogICAgICAgICAgICB9CiAgICAgICAgfQogICAgXSwKICAgICJjb250ZXh0IjogewogICAgICAgICJlbmNvdW50ZXIiOiB7CiAgICAgICAgICAgICJyZWZlcmVuY2UiOiAiRW5jb3VudGVyLzBrR1NHMDAwMDAwMDA5aDJBQSIKICAgICAgICB9CiAgICB9Cn0=",
                
                "title": "Label to display in place of the data"
            },
            "format": {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "6258",
                "display": "FEM GENITAL SYMPTOMS NEC"
            }
        }
    ],
    "context": {
        "encounter": {
            "reference": "Encounter/0kGSG000000009h2AA"
        }
    }
}
```

#### Responses

*   **201** No match found. Resource created.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/DocumentReference/123`.
    
    Media type: `application/fhir+json`. Schema: `DocumentReference (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `DocumentReference`.
    
    *   `id` (_string_) Specifies the ID of the created object.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example_
    
    ```
    {
      "resourceType": "DocumentReference",
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"><p><b>Generated Narrative with Details</b></p><p><b>id</b>: example</p><p><b>contained</b>: </p><p><b>masterIdentifier</b>: urn:oid:1.3.6.1.4.1.21367.2005.3.7</p><p><b>identifier</b>: urn:oid:1.3.6.1.4.1.21367.2005.3.7.1234</p><p><b>status</b>: current</p><p><b>docStatus</b>: preliminary</p><p><b>type</b>: Outpatient Note <span>(Details : {LOINC code '34108-1' = 'Outpatient Note', given as 'Outpatient Note'})</span></p><p><b>category</b>: History and Physical <span>(Details : {http://ihe.net/xds/connectathon/classCodes code 'History and Physical' = 'History and Physical', given as 'History and Physical'})</span></p><p><b>subject</b>: <a>Patient/xcda</a></p><p><b>date</b>: 24/12/2005 9:43:41 AM</p><p><b>author</b>: </p><ul><li><a>Practitioner/xcda1</a></li><li>id: a2; Gerald Smitty </li></ul><p><b>authenticator</b>: <a>Organization/f001</a></p><p><b>custodian</b>: <a>Organization/f001</a></p><h3>RelatesTos</h3><table><tr><td>-</td><td><b>Code</b></td><td><b>Target</b></td></tr><tr><td>*</td><td>appends</td><td><a>DocumentReference/example</a></td></tr></table><p><b>description</b>: Physical</p><p><b>securityLabel</b>: very restricted <span>(Details : {http://terminology.hl7.org/CodeSystem/v3-Confidentiality code 'V' = 'very restricted', given as 'very restricted'})</span></p><h3>Contents</h3><table><tr><td>-</td><td><b>Attachment</b></td><td><b>Format</b></td></tr><tr><td>*</td><td/><td>History and Physical Specification (Details: urn:oid:1.3.6.1.4.1.19376.1.2.3 code urn:ihe:pcc:handp:2008 = 'urn:ihe:pcc:handp:2008', stated as 'History and Physical Specification')</td></tr></table><h3>Contexts</h3><table><tr><td>-</td><td><b>Encounter</b></td><td><b>Event</b></td><td><b>Period</b></td><td><b>FacilityType</b></td><td><b>PracticeSetting</b></td><td><b>SourcePatientInfo</b></td><td><b>Related</b></td></tr><tr><td>*</td><td><a>Encounter/xcda</a></td><td>Arm <span>(Details : {http://ihe.net/xds/connectathon/eventCodes code 'T-D8200' = 'T-D8200', given as 'Arm'})</span></td><td>23/12/2004 8:00:00 AM --&gt; 23/12/2004 8:01:00 AM</td><td>Outpatient <span>(Details : {http://www.ihe.net/xds/connectathon/healthcareFacilityTypeCodes code 'Outpatient' = 'Outpatient', given as 'Outpatient'})</span></td><td>General Medicine <span>(Details : {http://www.ihe.net/xds/connectathon/practiceSettingCodes code 'General Medicine' = 'General Medicine', given as 'General Medicine'})</span></td><td><a>Patient/xcda</a></td><td><a>Patient/xcda</a></td></tr></table></div>"},
      "contained": [
        {
          "resourceType": "Practitioner",
          "id": "a2",
          "name": [
            {
              "family": "Smitty",
              "given": [
                "Gerald"
              ]
            }
          ]
        }
      ],
      
      "masterIdentifier": {
        "system": "urn:ietf:rfc:3986",
        "value": "urn:oid:1.3.6.1.4.1.21367.2005.3.7"
      },
      "identifier": [
        {
          "system": "urn:ietf:rfc:3986",
          "value": "urn:oid:1.3.6.1.4.1.21367.2005.3.7.1234"
        }
      ],
      "status": "current",
      "docStatus": "preliminary",
      "type": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "34108-1",
            "display": "Outpatient Note"
          }
        ]
      },
      "category": [
        {
          "coding": [
            {
              "system": "http://ihe.net/xds/connectathon/classCodes",
              "code": "History and Physical",
              "display": "History and Physical"
            }
          ]
        }
      ],
      "subject": {
        "reference": "Patient/xcda"
      },
      "date": "2005-12-24T09:43:41+11:00",
      "author": [
        {
          "reference": "Practitioner/xcda1"
        },
        {
          "reference": "#a2"
        }
      ],
      "authenticator": {
        "reference": "Organization/f001"
      },
      "custodian": {
        "reference": "Organization/f001"
      },
      "relatesTo": [
        {
          "code": "appends",
          "target": {
            "reference": "DocumentReference/example"
          }
        }
      ],
      "description": "Physical",
      "securityLabel": [
        {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              "code": "V",
              "display": "very restricted"
            }
          ]
        }
      ],
      "content": [
        {
          "attachment": {
            "title": "Label to display in place of the data",
            "data": "ewogICAgIm1lc3NhZ2UiOiAiSGVsbG8gd29ybGQhIgp9"
          },
          "format": {
            "system": "urn:oid:1.3.6.1.4.1.19376.1.2.3",
            "code": "urn:ihe:pcc:handp:2008",
            "display": "History and Physical Specification"
          }
        }
      ],
      "context": {
        "encounter": 
          {
            "reference": "Encounter/xcda"
          }
        ,
        "event": [
          {
            "coding": [
              {
                "system": "http://ihe.net/xds/connectathon/eventCodes",
                "code": "T-D8200",
                "display": "Arm"
              }
            ]
          }
        ],
        "period": {
          "start": "2004-12-23T08:00:00+11:00",
          "end": "2004-12-23T08:01:00+11:00"
        },
        "facilityType": {
          "coding": [
            {
              "system": "http://www.ihe.net/xds/connectathon/healthcareFacilityTypeCodes",
              "code": "Outpatient",
              "display": "Outpatient"
            }
          ]
        },
        "practiceSetting": {
          "coding": [
            {
              "system": "http://www.ihe.net/xds/connectathon/practiceSettingCodes",
              "code": "General Medicine",
              "display": "General Medicine"
            }
          ]
        },
        "sourcePatientInfo": {
          "reference": "Patient/xcda"
        },
        "related": [
          {
            "reference": "Patient/xcda",
            "identifier": {
              "system": "urn:ietf:rfc:3986",
              "value": "urn:oid:1.3.6.1.4.1.21367.2005.3.7.2345"
            }
          }
        ]
      },
      "id": "123"
    }
    ```
    
*   **400** Precondition failed error indicating insufficient client criteria.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### GET Retrieves a document reference by ID

`GET /DocumentReference/{id}`

Retrieves the current content of a resource.

#### Parameters

*   `id` (path, id, required)
*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Responses

*   **200**
    
    Media type: `application/fhir+json`. Schema: `DocumentReference`.
    
    Specifies the base resource.
    
    _Example: same as POST /DocumentReference 201 response._
    
*   **404**
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

### PUT Updates a document reference by ID

`PUT /DocumentReference/{id}`

Creates an Observation, DiagnosticReport, or DocumentReference record if no record exists for the specified ID or updates an existing record.

#### Parameters

*   `id` (path, id, required)
*   `X-CORRELATION-ID` (header, string)
*   `Accept` (header, string)  
    Allowed values: `application/fhir+json`.

#### Request body

Media type: `application/fhir+json`. Schema: `DocumentReference`.

Specifies the base resource.

_Example: same as POST /DocumentReference 201 response._

#### Responses

*   **200** Request was successful.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/DocumentReference/123`.
    
    Media type: `application/fhir+json`. Schema: `DocumentReference (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `DocumentReference`.
    
    *   `id` (_string_, required) Specifies the ID of the created or updated resource.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example: same as POST /DocumentReference 201 response._
    
*   **201** Created.
    
    Headers:
    
    *   `Location` (string, required) Specifies the URL where the resource can be fetched in subsequent requests.  
        Example: `http://xxx/DocumentReference/123`.
    
    Media type: `application/fhir+json`. Schema: `DocumentReference (extended)`.
    
    Specifies the base resource.
    
    Includes all fields of `DocumentReference`.
    
    *   `id` (_string_, required) Specifies the ID of the created or updated resource.  
        Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.
    
    _Example: same as POST /DocumentReference 201 response._
    
*   **400** Resource can’t be parsed or failed basic FHIR validation rules.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    
*   **503** There was an error connecting to Salesforce.
    
    Media type: `application/fhir+json`. Schema: `OperationOutcome`.
    
    _Example: same as GET /Observation 503 response._
    

## Schemas

### ObservationBundle

Includes all fields of `Bundle`.

*   `entry` (_array of ObservationEntry_)

### OperationOutcome

Provides information about the success or failure of an action. Elements are defined in ancestors id, meta, implicitRules, language, text, contained, extension, and modifierExtension.

*   `issue` (_array of object_, required)
    *   `severity` (_code (string)_, required) Specifies the severity of the issue. Possible values are fatal, error, warning, and information.  
        Allowed values: `fatal`, `error`, `warning`, `information`.
    *   `code` (_code (string)_, required) Specifies the error or warning code.  
        Allowed values: `invalid`, `structure`, `required`, `value`, `invariant`, `security`, `login`, `unknown`, `expired`, `forbidden`, `suppressed`, `processing`, `not-supported`, `duplicate`, `multiple-matches`, `not-found`, `deleted`, `too-long`, `code-invalid`, `extension`, `too-costly`, `business-rule`, `conflict`, `transient`, `lock-error`, `no-store`, `exception`, `timeout`, `incomplete`, `throttled`, `informational`.
    *   `details` (_object_) Additional details about the error
        
        Includes all fields of `CodeableConcept`.
        

### Observation

Includes all fields of `Resource`.

*   `identifier` (_array of Identifier_) Specifies the business identifier for the observation.
*   `partOf` (_array of Reference_) Specifies the part of the referenced event.
*   `basedOn` (_array of Reference_) Specifies the reference that's used for the plan, proposal, or order.
*   `status` (_code (string)_, required) Specifies the observation status.  
    Allowed values: `registered`, `preliminary`, `final`, `ammended`, `corrected`, `cancelled`, `entered-in-error`, `unknown`.
*   `category` (_array of CodeableConcept_) Specifies the classification of type of observation.
*   `code` (_object_, required) Specifies the type of observation, such as a code or type.
    
    Includes all fields of `CodeableConcept`.
    
*   `subject` (_object_) Specifies the subject of the observation.
    
    Includes all fields of `Reference`.
    
*   `encounter` (_object_) Specifies the healthcare event when the observation was made.
    
    Includes all fields of `Reference`.
    
*   `effective` (_observationeffectiveDateTime | observationeffectivePeriod_) Specifies the clinically relevant time for the observation.
    
    One of: `observationeffectiveDateTime`, `observationeffectivePeriod`.
    
*   `issued` (_instant (string)_) Specifies the date or time when the observation was made available.
*   `performer` (_array of Reference_) Specifies the performer who is responsible for the observation.
*   `value` (_enumvalueQuantity | enumvalueCodeableConcept | enumvalueString | enumvalueBoolean | enumvalueDateTime | enumvaluePeriod_) Specifies the result of the observation.
    
    One of: `enumvalueQuantity`, `enumvalueCodeableConcept`, `enumvalueString`, `enumvalueBoolean`, `enumvalueDateTime`, `enumvaluePeriod`.
    
*   `interpretation` (_array of CodeableConcept_) Specifies the interpretation of the observation, such as high, low, normal.
*   `bodySite` (_object_) Specifies the observed body part.
    
    Includes all fields of `CodeableConcept`.
    
*   `method` (_object_) Specifies the method of observation.
    
    Includes all fields of `CodeableConcept`.
    
*   `device` (_object_) Specifies the measurement device.
    
    Includes all fields of `Reference`.
    
*   `referenceRange` (_array of object_) Provides a guide for interpretation. The reference range must have at least a low or high range or a text-based reference.
    
    Includes all fields of `BackboneElement`.
    
    *   `low` (_object_) Specifies the low range, if relevant.
        
        Includes all fields of `SimpleQuantity`.
        
    *   `high` (_object_) Specifies the high range, if relevant.
        
        Includes all fields of `SimpleQuantity`.
        
    *   `text` (_string_) Specifies the text-based reference range in an observation.
*   `hasMember` (_array of Reference_) Specifies the related resource that belongs to the observation group.
*   `derivedFrom` (_array of Reference_) Specifies the related measurements the observation is made from.
*   `component` (_array of object_) Provides the component results.
    
    Includes all fields of `BackboneElement`.
    
    *   `code` (_object_, required) Specifies the type of component observation, such as a code or type.
        
        Includes all fields of `CodeableConcept`.
        
    *   `value` (_enumvalueQuantity | enumvalueCodeableConcept | enumvalueString | enumvalueBoolean | enumvalueDateTime | enumvaluePeriod_) Specifies the component result.
        
        One of: `enumvalueQuantity`, `enumvalueCodeableConcept`, `enumvalueString`, `enumvalueBoolean`, `enumvalueDateTime`, `enumvaluePeriod`.
        
    *   `dataAbsentReason` (_object_) Specifies the reason for missing a component result.
        
        Includes all fields of `CodeableConcept`.
        
    *   `interpretation` (_array of CodeableConcept_) Specifies the interpretation of the component observation, such as high, low, normal.
    *   `referenceRange` (_array of object_) Provides a guide for interpretation of component results.
        
        Includes all fields of `BackboneElement`.
        
        *   `low` (_object_) Specifies the low range, if relevant.
            
            Includes all fields of `SimpleQuantity`.
            
        *   `high` (_object_) Specifies the high range, if relevant.
            
            Includes all fields of `SimpleQuantity`.
            
        *   `type` (_object_) Specifies the reference range qualifier.
            
            Includes all fields of `CodeableConcept`.
            
        *   `appliesTo` (_array of CodeableConcept_) Specifies the reference range population.
        *   `age` (_object_) Specifies the applicable age range, if relevant.
            
            Includes all fields of `Range`.
            
        *   `text` (_string_) Specifies the text-based reference range in an observation.

### id

Represents any combination of upper or lower case ASCII letters ('A'..'Z', and 'a'..'z'), numerals ('0'..'9'), '-', and '.', with a length limit of 64 characters. Possible patterns are integer, an unprefixed OID, UUID, or any other identifier pattern that meets the constraints.

Type: `string`.

Pattern: ^\[A-Za-z0-9\\-\\.\]{1,64}$.

### DiagnosticReportBundle

Includes all fields of `Entry`.

*   `entry` (_array of DiagnosticReportEntry_)

### DiagnosticReport

Includes all fields of `Resource`.

*   `identifier` (_array of Identifier_) Specifies the business identifier for the report.
*   `basedOn` (_array of Reference_) Specifies the reference that's used for the plan, proposal, or order.
*   `status` (_code (string)_, required) Specifies the status of the diagnostic report. Possible values are registered, partial, preliminary, final, amended, corrected, appended, canceled, entered-in-error, or unknown.  
    Allowed values: `registered`, `partial`, `preliminary`, `final`, `amended`, `corrected`, `appended`, `cancelled`, `entered-in-error`, `unknown`.
*   `category` (_array of CodeableConcept_) Specifies the service category.
*   `code` (_object_, required) Specifies the name or code of the diagnostic report.
    
    Includes all fields of `CodeableConcept`.
    
*   `subject` (_object_, required) Specifies the subject of the report, which is usually the patient.
    
    Includes all fields of `Reference`.
    
*   `encounter` (_object_) Specifies the healthcare event when a test is ordered.
    
    Includes all fields of `Reference`.
    
*   `effective` (_diagnosticReporteffectiveDateTime | diagnosticReporteffectivePeriod_) Specifies the clinically relevant time or time period for the report.
    
    One of: `diagnosticReporteffectiveDateTime`, `diagnosticReporteffectivePeriod`.
    
*   `issued` (_instant (string)_) Specifies the DateTime value when a version of the report was made.
*   `performer` (_array of Reference_) Specifies the responsible diagnostic service.
*   `resultsInterpreter` (_array of Reference_) Specifies the primary result interpreter.
*   `result` (_array of Reference_) Observations
*   `media` (_array of object_) Provides the key images associated with the report.
    
    Includes all fields of `BackboneElement`.
    
    *   `comment` (_string_) Specifies the comment about the image. For example, a description of the image.
    *   `link` (_object_, required) Specifies the reference to the image source.
        
        Includes all fields of `Reference`.
        
*   `conclusion` (_string_) Specifies the clinical conclusion or interpretation of the test results.
*   `conclusionCode` (_array of CodeableConcept_) Specifies the codes for the clinical conclusion of the test results.

### DocumentReferenceBundle

Includes all fields of `Bundle`.

*   `entry` (_array of DocumentReferenceEntry_)

### DocumentReference

Includes all fields of `Resource`.

*   `identifier` (_array of Identifier_) Specifies the business identifiers associated with the document, including version-independent identifiers.
*   `status` (_code (string)_, required) Specifies the status of the document reference.  
    Allowed values: `current`, `superseded`, `entered-in-error`.
*   `docStatus` (_code (string)_) Specifies the status of the underlying document.  
    Allowed values: `preliminary`, `final`, `amended`, `entered-in-error`.
*   `type` (_object_, required) Specifies the type of document referenced, such as Discharge Summary and Progress Note.
    
    Includes all fields of `CodeableConcept`.
    
*   `category` (_array of CodeableConcept_, required) Specifies the categorization for the type of document referenced that helps with indexing and searching.
*   `subject` (_object_, required) Specifies who or what the document is about. It can be about a person, a device, or even a group of subjects that share common exposure.
    
    Includes all fields of `Reference`.
    
*   `date` (_instant (string)_) Specifies when the document reference was created.
*   `author` (_array of Reference_) Specifies the author of the document.
*   `authenticator` (_object_) Specifies the participant who has authenticated the document.
    
    Includes all fields of `Reference`.
    
*   `custodian` (_object_) Specifies the organization or group that is responsible for the maintenance of the document.
    
    Includes all fields of `Reference`.
    
*   `relatesTo` (_array of object_) Specifies the details of how the document relates to other document references that exist.
    
    Includes all fields of `BackboneElement`.
    
    *   `id` (_string_) Specifies the unique identifier for inter-element referencing.
    *   `code` (_code (string)_, required) Specifies how the document relates to another document.  
        Allowed values: `replaces`, `transforms`, `signs`, `appends`.
    *   `target` (_object_, required) Specifies the target of the relationship.
        
        Includes all fields of `Reference`.
        
*   `description` (_string_) Specifies the human-readable description of the source document.
*   `securityLabel` (_array of CodeableConcept_) Specifies a set of security tag codes indicating the level of privacy and security of the document.
*   `content` (_array of object_, required) Specifies the document and format referenced.
    
    Includes all fields of `BackboneElement`.
    
    *   `attachment` (_object_, required) Specifies the document or URL to access the content.
        
        Includes all fields of `Attachment`.
        
    *   `format` (_object_) Specifies the format and content rules for the document.
        
        Includes all fields of `Coding`.
        
*   `context` (_object_) Specifies the clinical encounter or care type that the document content is associated with.
    
    Includes all fields of `BackboneElement`.
    
    *   `encounter` (_object_) Specifies the context of the document content.
        
        Includes all fields of `Reference`.
        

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

*   `type` (_object_, required) document | message | transaction | transaction-response | batch | batch-response | history | searchset | collection  
    Allowed values: `document`, `message`, `transaction`, `transaction-response`, `batch`, `batch-response`, `history`, `searchset`, `collection`.
    
    Includes all fields of `code`.
    
    Allowed values: `document`, `message`, `transaction`, `transaction-response`, `batch`, `batch-response`, `history`, `searchset`, `collection`.
    
*   `id` (_object_, required) Specifies the ID of the artifact.
    
    Includes all fields of `id`.
    
*   `total` (_object_) Specifies the number of matches with the search results.
    
    Includes all fields of `unsignedInt`.
    
*   `meta` (_object_, required) Holds the set of metadata (meta element) of the type Meta that each resource contains. Gives technical and workflow context to the resource. Though the metadata items are optional, some or all of the items are required in certain implementations or contexts.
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
    

### ObservationEntry

Includes all fields of `Entry`.

*   `resource` (_Observation_, required)

### code

Indicates that the value is taken from a set of controlled strings defined elsewhere. See [Using codes](http://hl7.org/fhir/STU3/terminologies.html). A code is restricted to a string, which has at least one character and no leading or trailing whitespace, and with no whitespace other than the single spaces in the content.

Type: `string`.

Pattern: ^(\[^\\s\]+(\[\\s\]+\[^\\s\]+)\*)?$.

### CodeableConcept

Represents a value that's supplied by providing a reference to one or more terminologies or ontologies, but is also defined by the provision of text. The CodeableConcept type is a common pattern in healthcare data.

*   `coding` (_array of Coding_) Specifies a code defined by a terminology system.
*   `text` (_string_) Represents the meaning of the codeable concept as text.

### Resource

Specifies the base resource.

*   `id` (_id (string)_) Specifies the ID of the base resource.

### Identifier

Represents a numeric or alphanumeric string that's associated with a single object or entity within a given system. Typically, identifiers are used to connect the content in the resources to external content available in other frameworks or protocols. Identifiers are associated with objects and can change or retire due to human or system processes and errors.

*   `use` (_code (string)_) usual | official | temp | secondary (If known)  
    Allowed values: `usual`, `official`, `temp`, `secondary`, `old`.
*   `type` (_object_) Describes the identifier.
    
    Includes all fields of `CodeableConcept`.
    
*   `system` (_object_) Provides the namespace for the identifier value.
    
    Includes all fields of `uri`.
    
*   `value` (_string_) Specifies the ID value of the identifier.

### Reference

Specifies the defined elements in a resource that are references to other resources. Using the references, the resources combine to build a web of information about healthcare.

Includes all fields of `Element`.

*   `reference` (_string_) Specifies a literal, relative, internal, or absolute URL reference.

### observationeffectiveDateTime

*   `effectiveDateTime` (_dateTime (string)_, required) Specifies the clinically relevant time for the observation.

### observationeffectivePeriod

*   `effectivePeriod` (_object_, required) Specifies the clinically relevant period for the observation.
    
    Includes all fields of `Period`.
    

### instant

Represents an instant in time that's known at least to the second and always includes a time zone. Note: An instant in time is intended for precisely observed times, such as system logs, and not human-reported times. Use date and dateTime for human-reported times. Instant is a more constrained dateTime. Note: An instant in time is for system times, not human-reported times, such as date and dateTime.

Type: `string`.

Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\])(T(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?(Z|(\\+|-)((0\[0-9\]|1\[0-3\]):\[0-5\]\[0-9\]|14:00)))))$.

### enumvalueQuantity

*   `valueQuantity` (_object_, required) Specifies the quantity value of extension.
    
    Includes all fields of `Quantity`.
    

### enumvalueCodeableConcept

*   `valueCodeableConcept` (_object_, required) Specifies the codeable concept value of extension.
    
    Includes all fields of `CodeableConcept`.
    

### enumvalueString

*   `valueString` (_string_, required) Specifies the enum value of extension represented as string.

### enumvalueBoolean

*   `valueBoolean` (_boolean_, required) Specifies the enum value of extension represented as boolean.

### enumvalueDateTime

*   `valueDateTime` (_dateTime (string)_, required) Specifies the enum value of extension represented as dateTime.

### enumvaluePeriod

*   `valuePeriod` (_object_, required) Specifies the enum value period of extension.
    
    Includes all fields of `Period`.
    

### BackboneElement

Includes all fields of `Element`.

*   `modifierExtension` (_array of Extension_) Modifier Extensions

### SimpleQuantity

The comparator is not used on a SimpleQuantity type.

Includes all fields of `Quantity`.

### Range

Specifies a set of ordered quantity values defined by low and high limits.

Includes all fields of `Element`.

*   `low` (_object_) Specifies the lower limit.
    
    Includes all fields of `Quantity`.
    
*   `high` (_object_) Specifies the higher limit.
    
    Includes all fields of `Quantity`.
    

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
    

### DiagnosticReportEntry

Includes all fields of `Entry`.

*   `resource` (_DiagnosticReport_, required)

### diagnosticReporteffectiveDateTime

*   `effectiveDateTime` (_dateTime (string)_, required) Specifies the clinically relevant date and time for the report.

### diagnosticReporteffectivePeriod

*   `effectivePeriod` (_object_, required) Specifies the clinically relevant period for the report.
    
    Includes all fields of `Period`.
    

### DocumentReferenceEntry

Includes all fields of `Entry`.

*   `resource` (_DocumentReference_, required)

### Attachment

Contains or references additional data content defined in other formats. For example, to include images or reports in report format such as PDF. However, it can contain or refer to any data that’s a MIME type.

Includes all fields of `Element`.

*   `contentType` (_code (string)_) Specifies the type of data in the attachment and allows a method to interpret or render the data. Includes mime type parameters such as charset where appropriate.
*   `language` (_code (string)_) Specifies the human language of the content (BCP 47).
*   `data` (_base64Binary (string)_, required) Specifies the data of the attachment in a sequence of bytes, base64 encoded.
*   `size` (_object_) Specifies the number of bytes of content if the URL is provided.
    
    Includes all fields of `unsignedInt`.
    
*   `title` (_string_) Specifies a label to display in place of the data. The default value is Unknown.
*   `creation` (_object_) Specifies the date when the attachment was created.
    
    Includes all fields of `dateTime`.
    

### Coding

Represents a defined concept using a symbol from a defined code system. See [Terminologies](http://hl7.org/fhir/STU3/terminologies.html).

*   `system` (_object_) Specifies the identity of the terminology system.
    
    Includes all fields of `uri`.
    
*   `version` (_string_) Specifies the version of the system, if relevant.
*   `code` (_code (string)_) Specifies the symbol in the syntax that's defined by the system.
*   `display` (_string_) Specifies the representation defined by the system.

### unsignedInt

Specifies any non-negative integer (>= 0) with regex - \[0\]|(\[1-9\]\[0-9\]\*).

Type: `integer`.

Minimum: 0.

### uri

Specifies the Uniform Resource Identifier reference. See [Uniform Resource Identifier](https://tools.ietf.org/html/rfc3986). Note: URIs are case-sensitive. For UUID (urn:uuid:53fefa32-fcbb-4ff8-8a92-55ee120877b7), use all lowercase. URIs can be absolute or relative, and can include an optional fragment identifier. Regex: \\S\*

Type: `string`.

### Element

*   `id` (_object_) Specifies the internal ID of the element.
    
    Includes all fields of `id`.
    

### dateTime

Specifies a date, date and time, or partial date (year or year with month). If hours and minutes are specified, a time zone is populated. Seconds must be provided due to schema type constraints but allows zero-filled values. Dates must be valid dates. The time, "24:00" isn't allowed.

Type: `string`.

Pattern: ^\[0-9\]{4}(-(0\[1-9\]|1\[0-2\])(-(0\[0-9\]|\[1-2\]\[0-9\]|3\[0-1\])(T(\[01\]\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]:\[0-5\]\[0-9\](https://./[0-9/]+)?(Z|(\\+|-)((0\[0-9\]|1\[0-3\]):\[0-5\]\[0-9\]|14:00)))?)?)?$.

### Period

Specifies a time period defined by a start and end date or time.

Includes all fields of `Element`.

*   `start` (_dateTime (string)_) Specifies the starting time with inclusive boundary.
*   `end` (_dateTime (string)_) Specifies the end time with inclusive boundary, if not ongoing.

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

### Extension

Optional. Specifies the extensions element and rule. Must have either extensions or value\[x\], but not both elements defined in the ancestors ID or extension.

Includes all fields of `Element`.

*   `url` (_object_, required) Identifies the meaning of the extension.
    
    Includes all fields of `uri`.
    
*   `value` (_string_) Specifies the value of the extension.

### base64Binary

Specifies base64ed content data up to 2 MB. There is performance degradation beyond that limit.

Type: `string`.

Pattern: ^(\[A-Za-z0-9+/\]{4})\*(\[A-Za-z0-9+/\]{2}==|\[A-Za-z0-9+/\]{3}=)?$.

### decimal

Specifies the rational numbers that have a decimal representation. See below about the precision of the number. Regex: -?(0|\[1-9\]\[0-9\]\*)(.\[0-9\]+)?(\[eE\]\[+-\]?\[0-9\]+)?

Type: `number`.