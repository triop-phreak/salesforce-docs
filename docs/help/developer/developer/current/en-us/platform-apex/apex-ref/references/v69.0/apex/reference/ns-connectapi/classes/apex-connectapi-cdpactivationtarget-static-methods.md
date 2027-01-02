---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b846138afcaac9c00752c06d02a352e15c81e4242226400e9af66f0213dcf21e
title: CdpActivationTarget Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpactivationtarget-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpactivationtarget-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0e5c31c71fe6d4b5432199c614b150b83f0055b4bd190f284d837c2a1d8d0a8
products:
  - Salesforce Platform
---

# CdpActivationTarget Class

Get, create, and update Data 360 activation targets.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpActivationTarget Methods

These methods are for `CdpActivationTarget`. All methods are static.

-   **[createActivationTarget(input)](#createactivationtargetinput)**  


    Create an activation target.

-   **[getActivationTarget(activationTargetId)](#getactivationtargetactivationtargetid)**  


    Get an activation target by ID.

-   **[getActivationTargets()](#getactivationtargets)**  


    Get a list of activation targets.

-   **[getActivationTargetsPaginated(batchSize, offset, orderBy, filters)](#getactivationtargetspaginatedbatchsize-offset-orderby-filters)**  


    Get a paginated list of activation targets.

-   **[updateActivationTarget(activationTargetId, input)](#updateactivationtargetactivationtargetid-input)**  


    Update an activation target.


### `createActivationTarget(input)`

Create an activation target.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationTarget createActivationTarget(ConnectApi.ActivationTargetInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.ActivationTargetInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-activation-target.md)

      Input details for the activation target.

#### Return Value

Type: [`ConnectApi.ActivationTarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-target.md)

### `getActivationTarget(activationTargetId)`

Get an activation target by ID.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationTarget getActivationTarget(String activationTargetId)`



#### Parameters

- _activationTargetId_

    - : Type: String

      ID of the activation target.

#### Return Value

Type: [`ConnectApi.ActivationTarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-target.md)

### `getActivationTargets()`

Get a list of activation targets.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationTargetCollection getActivationTargets()`



#### Return Value

Type: [`ConnectApi.ActivationTargetCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-target-collection.md)

### `getActivationTargetsPaginated(batchSize, offset, orderBy, filters)`

Get a paginated list of activation targets.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationTargetCollection getActivationTargetsPaginated(Integer batchSize, Integer offset, String orderBy, String filters)`



#### Parameters

- _batchSize_

    - : Type: Integer

      Number of results to return. Values are from `1` through `200`. For example, specify `20` to return 20 results.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. Must be greater than or equal to `0`. For example, specify `0` to skip no rows.

- _orderBy_

    - : Type: String

      Sort order for the result set. Results are ordered by creation date. Specify `createddate` to order results in ascending order. Specify `createddate desc` to order results in descending order.

- _filters_

    - : Type: String

      Filter the result set to a more narrow scope or specific type. These filters are supported:

      -   `masterLabel` - Matches the field `name`, which is a string that identifies the name of the activation target.
      -   `targetStatus` - Matches the field `status`, which is an enum that indicates the status of the activation target. Values must match those listed in the `status` response field.
      -   `connectionType` - Matches the field `platformType`, which is an enum that indicates the platform type of the activation target. Values must match those listed in the `platformType` response field.
      -   `platformName` - Matches the field `platformName`, which is a string that indentifies the platform name of the activation target.

      These are examples of filter specifications:

      -   `masterLabel in Target002`
      -   `targetStatus in active`
      -   `platformName in Customer Data Platform`
      -   `targetStatus in active AND platformName in Amazon S3`

#### Return Value

Type: [`ConnectApi.ActivationTargetCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-target-collection.md)

### `updateActivationTarget(activationTargetId, input)`

Update an activation target.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationTarget updateActivationTarget(String activationTargetId, ConnectApi.ActivationTargetInput input)`



#### Parameters

- _activationTargetId_

    - : Type: String

      ID of the activation target.

- _input_

    - : Type: [`ConnectApi.ActivationTargetInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-activation-target.md)

      Input details for the activation target.

#### Return Value

Type: [`ConnectApi.ActivationTarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-target.md)

