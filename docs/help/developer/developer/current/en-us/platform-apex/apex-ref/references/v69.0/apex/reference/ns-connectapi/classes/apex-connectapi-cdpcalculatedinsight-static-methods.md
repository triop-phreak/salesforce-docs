---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2f45961b4eecd7d8892104c13872f916f5b5ed152666a7ab663d9b1bd2bc16e
title: CdpCalculatedInsight Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpcalculatedinsight-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpcalculatedinsight-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23ced31d77ed3ae059703225afc5891ca45771fa71cab6c0d8a735ff67597513
products:
  - Salesforce Platform
---

# CdpCalculatedInsight Class

Create, delete, get, run, and update Data 360 calculated insights.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpCalculatedInsight Methods

These methods are for `CdpCalculatedInsight`. All methods are static.

-   **[createCalculatedInsight(input)](#createcalculatedinsightinput)**  


    Create a calculated insight.

-   **[deleteCalculatedInsight(apiName)](#deletecalculatedinsightapiname)**  


    Delete a calculated insight.

-   **[getCalculatedInsight(apiName)](#getcalculatedinsightapiname)**  


    Get a calculated insight.

-   **[getCalculatedInsights(definitionType, batchSize, offset, orderby, dataspace)](#getcalculatedinsightsdefinitiontype-batchsize-offset-orderby-dataspace)**  


    Get calculated insights.

-   **[getCalculatedInsights(definitionType, batchSize, offset, orderby, dataspace, pageToken)](#getcalculatedinsightsdefinitiontype-batchsize-offset-orderby-dataspace-pagetoken)**  


    Get a page of calculated insights.

-   **[runCalculatedInsight(apiName)](#runcalculatedinsightapiname)**  


    Run a calculated insight.

-   **[updateCalculatedInsight(apiName, input)](#updatecalculatedinsightapiname-input)**  


    Update a calculated insight.


### `createCalculatedInsight(input)`

Create a calculated insight.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpCalculatedInsightOutput createCalculatedInsight(ConnectApi.CdpCalculatedInsightInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpCalculatedInsightInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-calculated-insight.md)

      Input representation for a calculated insight.

- _shouldCommitTransaction_

    - : Type: Boolean

      Indicates whether to commit the transaction (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.CdpCalculatedInsightOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-calculated-insight.md)

### `deleteCalculatedInsight(apiName)`

Delete a calculated insight.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCalculatedInsight(String apiName)`



#### Parameters

- _apiName_

    - : Type: String

      API name of the calculated insight to delete.

- _shouldCommitTransaction_

    - : Type: Boolean

      Indicates whether to commit the transaction (`true`) or not (`false`).

#### Return Value

Type: Void

### `getCalculatedInsight(apiName)`

Get a calculated insight.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpCalculatedInsightOutput getCalculatedInsight(String apiName)`



#### Parameters

- _apiName_

    - : Type: String

      API name of the calculated insight to get.

#### Return Value

Type: [`ConnectApi.CdpCalculatedInsightOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-calculated-insight.md)

### `getCalculatedInsights(definitionType, batchSize, offset, orderby, dataspace)`

Get calculated insights.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpCalculatedInsightPage getCalculatedInsights(String definitionType, Integer batchSize, Integer offset, String orderby, String dataspace)`



#### Parameters

**_definitionType_**

Type: String

Definition type of the calculated insight. Values are:

-   `CALCULATED_METRIC`
-   `CALCULATED_METRIC`
-   `CALCULATED_METRIC`

**_batchSize_**

Type: Integer

Number of items to return. Values are from 1–200. If unspecified, the default value is `25`.

**_offset_**

Type: Integer

Number of rows to skip before returning results. If unspecified, no rows are skipped.

**_orderby_**

Type: String

Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

**_dataspace_**

Type: String

Name of the data space.

#### Return Value

Type: [`ConnectApi.CdpCalculatedInsightPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-calculated-insight-collection.md)

### `getCalculatedInsights(definitionType, batchSize, offset, orderby, dataspace, pageToken)`

Get a page of calculated insights.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpCalculatedInsightPage getCalculatedInsights(String definitionType, Integer batchSize, Integer offset, String orderby, String dataspace, String pageToken)`



#### Parameters

**_definitionType_**

Type: String

Definition type of the calculated insight. Values are:

-   `CALCULATED_METRIC`
-   `CALCULATED_METRIC`
-   `CALCULATED_METRIC`

**_batchSize_**

Type: Integer

Number of items to return. Values are from 1–200. If unspecified, the default value is `25`.

**_offset_**

Type: Integer

Number of rows to skip before returning results. If unspecified, no rows are skipped.

**_orderby_**

Type: String

Sort order for the result set, such as `GenderId__c ASC,​Occupation__c DESC`. If unspecified, items are returned in the order they are retrieved.

**_dataspace_**

Type: String

Name of the data space.

**_pageToken_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.CdpCalculatedInsightPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-calculated-insight-collection.md)

### `runCalculatedInsight(apiName)`

Run a calculated insight.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpCalculatedInsightStandardActionesponseRepresentation runCalculatedInsight(String apiName)`



#### Parameters

- _apiName_

    - : Type: String

      API name of the calculated insight to run.

#### Return Value

Type: [`ConnectApi.CdpCalculatedInsightStandardActionResponseRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-calculated-insight-action-run-response.md)

### `updateCalculatedInsight(apiName, input)`

Update a calculated insight.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpCalculatedInsightOutput updateCalculatedInsight(String apiName, ConnectApi.CdpCalculatedInsightInput input)`



#### Parameters

- _apiName_

    - : Type: String

      API name of the calculated insight to update.

- _input_

    - : Type: [`ConnectApi.CdpCalculatedInsightInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-calculated-insight.md)

      Input representation for a calculated insight.

- _shouldCommitTransaction_

    - : Type: Boolean

      Indicates whether to commit the transaction (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.CdpCalculatedInsightOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-calculated-insight.md)

