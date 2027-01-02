---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cbd183d88873e35326bec4d35718ba480a17521206a1a8aa1c709aa3ef06167
title: Get Context Data Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-get-context-data.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-get-context-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3326fa4497754bb2fd2cead0def7665e481f0e1d25e2ae88878823e5e19c9e5
products:
  - Life Sciences
---

# Get Context Data Action

Retrieves the context data that is passed as an input to a prompt template that generates a summary of the data.

This action is available in API version 62.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getContextData`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextInputRepresentation`|List\<Apex>|Required<br/>A collection of Apex `embeddedai__ContextInputRep` records that contain details of the hierarchical data of the sObjects to get the context data for.|
|`contextDefinitionName`|String|Required<br/>The name of the context definition to use to get the context data.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`recordApexRepresentation`|List\<Apex>|A collection of Apex `embeddedai__RecordApexRepresentation`records that contain the context data.|

## Example

Sample Request


```nolang
{
    "inputs": [
        {
            "contextInputRepresentation": [
                {
                    "mappingName": "OutcomeSummaryMapping",
                    "ids": [
                        "9OCxx0000004C92GAE"
                    ],
                    "objectName": "Outcome",
                    "nodeName": "SummaryContext"
                }
            ],
            "contextDefinitionName": "CareProgramOutcomeSummary__stdctx"
        }
    ]
}

```

Sample Response


```nolang
[
    {
        "recordApexRepresentation": [
            {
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
        ]
    }
]

```

