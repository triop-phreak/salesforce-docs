---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68cb63ed24dbf876a005dbceae1c6ea0067fa97d608e7f5653f5df228ae39024
title: CdpMachineLearning Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpmachinelearning-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpmachinelearning-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e12d3dc95a1775112cbc0503376d8045fb3466fd84fb299a1637d110cf906e
products:
  - Salesforce Platform
---

# CdpMachineLearning Class

Make a machine-learning prediction with Data 360.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpMachineLearning Methods

These methods are for `CdpMachineLearning`. All methods are static.

-   **[predict(predict)](#predictpredict)**  


    Make a prediction using a specified model and parameters. This request is synchronous.


### `predict(predict)`

Make a prediction using a specified model and parameters. This request is synchronous.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpMlPredictResult predict(ConnectApi.CdpMlBasePredictInput predict)`



#### Parameters

- _predict_

    - : Type: [`ConnectApi.CdpMlBasePredictInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-ml-predict-input-base-representatio.md)

      Input representation for a prediction.

#### Return Value

Type: [`ConnectApi.CdpMlPredictResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-ml-predict-result.md)

