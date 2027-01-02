---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f2bb949adc4d33d1240db4ed92d3b1786c1fdbe7d2f51643ac8f5b978acc6e9
title: Deploy Data Kit Components Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-deploy-datakit-components.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-deploy-datakit-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 028c613048e7f71488b72c16f53f80ab3e6a8ad2e477ecb920330ad7ea9916a9
products:
  - Salesforce Platform
---

# Deploy Data Kit Components Action

Deploy data kit components sequentially in a subscriber org. The `deployDataKitComponents` invocable action is used in the `Deploy Data Kit Component` flow to invoke the deployment of each data kit component. This action is available for flows in API version 61.0 and later.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`dataKitComponentDeployInput`|Apex-defined sfdatakit__DeployComponentInput|Required. An Apex `sfdatakit__DeployComponentInput` payload that contains details about the components to deploy and their metadata.|
|`dataKitName`|text|Required. The data kit name that contains the components to get the status for.|
|`dataSpaceName`|text|The name of the data space to deploy the data kit to. If a data space isn't defined, the system deploys the components in the default data space.|

## Outputs

None.

## Example

The following examples show sample input payloads for the different data kit components.

`sfdatakit__DeployComponentInput.bundleConfig` (Apex-defined):

```json
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "DataStreamBundle",
                    "bundleConfig": {
                        "connectorType": "CRM", 
                        "bundleName": "hello", #full Qualified Bundle Name with namespace in datakit
                        "forceNoRefresh": true, 
                        "bundleCRMConfig": {
                            "orgId": "org123" #Data Org Id
                        }
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}
```

`sfdatakit__DeployComponentBundleConfig.bundleConnectorFrameworkConfig` (Apex-defined):

```json
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "DataStreamBundle",
                    "bundleConfig": {
                        "connectorType": "MORECONNECTORS",
                        "bundleName": "hello", #full Qualified Bundle Name with namespace in datakit
                        "forceNoRefresh": true,
                        "bundleConnectorFrameworkConfig": {
                            "connectionName": "name" 
                        }
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}
```

`sfdatakit__DeployComponentBundleConfig.bundleIngestApiConfig` (Apex-defined):

```json
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "DataStreamBundle",
                    "bundleConfig": {
                        "connectorType": "INGESTAPI",
                        "bundleName": "hello", #full Qualified Bundle Name with namespace in datakit
                        "forceNoRefresh": true,
                        "bundleIngestApiConfig": {
                            "connectorName": "name" #ingestion API connector name
                        }
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}

```

`sfdatakit__DeployComponentBundleConfig.bundleStreamingAppConfig` (Apex-defined):

```json
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "DataStreamBundle",
                    "bundleConfig": {
                        "connectorType": "STREAMINGAPP",
                        "bundleName": "hello", #full Qualified Bundle Name with namespace in datakit
                        "forceNoRefresh": true,
                        "bundleStreamingAppConfig": {
                            "connectorName": "name", #Streaming app connector name
                            "streamingAppDataConnectorType": "MobileApp" #MobileApp,WebApp
                        }
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}
```

`sfdatakit__DeployComponentInput.calculatedInsightsConfig` (Apex-defined):

```nolang
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "CalculatedInsight",
                    "calculatedInsightsConfig": {
                        "apiName": "crm",#full Qualified CI Name with namespace in datakit
                        "apiNameOverride": "hello", #api name of CI to be created on org
                        "label": "lab", #label of CI to be created on org
                        "publishInterval":"NotScheduled" #NotScheduled,One,Six,Twelve,TwentyFour
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}

```

`sfdatakit__DeployComponentInput.dloConfig` (Apex-defined):

```json
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "DataLakeObject",
                    "dloConfig": {
                        "dataSourceObjectDevName": "crm",#full Qualified DLO Name with namespace in datakit
                        "apiName": "hello",#api name of DLO to be created on org
                        "label": "lab"#label of DLO to be created on org
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}

```

`sfdatakit__DeployComponentInput.dataTransformConfig` (Apex-defined):

```json
{
    "inputs": [
        {
            "dataKitComponentsInput": [
                {
                    "componentType": "DataTransform",
                    "dataTransformConfig": {
                    "dataTransformType": "BATCH", #STREAMING,BATCH
                    "dataTransformDevName": "BatchTransformAccount",#full Qualified Transform Name with namespace in datakit
                    "apiName":"BatchTransformAccount",#api name of Transform to be created on org
                    "label" : "BatchTransformAccount"#label of Transform to be created on org
                    }
                }
            ],
            "dataKitNameInput": "datakit1",
            "dataKitDataSpaceInput" : "default"
        }
    ]
}
```

