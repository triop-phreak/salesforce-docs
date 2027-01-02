---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdbf0c4ef35946ef4f4aaf086b6aef5e9eab3f0dec618313dc88e4da5d394a23
title: Serialize Hierarchical Context Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-serialize-hierarchical-context-data.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-serialize-hierarchical-context-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 801de64e474a33b80cad6f13d3ddc23f3cd9a6cc7a027bd251e9096ced926de8
products:
  - Life Sciences
---

# Serialize Hierarchical Context Data

Serializes the hierarchical context data from the Apex `embeddedai__RecordApexRepresentation` records that are passed as input to a prompt template that generates a summary of the data.

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/serializeHierarchicalContextData`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordApexRepresentation`|Apex type|Required<br/>A collection of Apex `embeddedai__RecordApexRepresentation` records that contain the details of the hierarchical data to serialize context data|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`serializedContextData`|String|A JSON string of serialized hierarchical context data.|

## Example

Sample Request


```nolang
{
    "inputs": [
        {
            "recordApexRepresentation": {
                "relatedRecordData": [
                    {
                        "relatedRecordData": [
                            {
                                "recordData": [
                                    {
                                        "value": "Percentage",
                                        "key": "UnitOfMeasureName"
                                    },
                                    {
                                        "value": "Symptom Monitoring",
                                        "key": "IndicatorDefinitionName"
                                    }
                                ],
                                "objectType": "IndicatorAssignment"
                            }
                        ],
                        "recordData": [
                            {
                                "value": "Reduced Symptoms",
                                "key": "Name"
                            }
                        ],
                        "objectType": "Outcome"
                    }
                ],
                "recordData": [
                    {
                        "value": "Drug Use Satisfaction Improvement Program",
                        "key": "Name"
                    }
                ],
                "objectType": "CareProgram"
            }
        }
    ]
}
```

Sample Response


```nolang

    {
        "serializedContextData": {
            "CareProgram": {
                "Name": "Drug Use Satisfaction Improvement Program",
                "Outcome": [
                    {
                        "Name": "Reduced Symptoms",
                        "IndicatorAssignment": [
                            {
                                "IndicatorDefinitionName": "Symptom Monitoring",
                                "UnitOfMeasureName": "Percentage"
                            }
                        ]
                    }
                ]
            }
        }
    }

```

