---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca958257cfc0aa5b80f17896c9561bfb3e57704ce0c66768469a236f8aa0f95d
title: CdpActivation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpactivation-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42ba68b59ab553d762be9436b6d96e5d902fa8c3ba5eae8dccea11a11fd31e49
products:
  - Salesforce Platform
---

# CdpActivation Class

Get, create, update, and delete Data 360 activations.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpActivation Methods

These methods are for `CdpActivation`. All methods are static.

-   **[getActivations()](#getactivations)**  


    Get activations.

-   **[getActivationsPaginated(batchSize, offset, orderBy, filters)](#getactivationspaginatedbatchsize-offset-orderby-filters)**  


    Get a paginated list of activations.

-   **[createActivation(input)](#createactivationinput)**  


    Create an activation.

-   **[deleteActivation(activationId)](#deleteactivationactivationid)**  


    Delete an activation.

-   **[getActivation(activationId)](#getactivationactivationid)**  


    Get an activation by ID.

-   **[updateActivation(activationId, input)](#updateactivationactivationid-input)**  


    Update an activation by ID.


### `getActivations()`

Get activations.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationCollection getActivations()`



#### Return Value

Type: [`ConnectApi.ActivationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-collection.md)

### `getActivationsPaginated(batchSize, offset, orderBy, filters)`

Get a paginated list of activations.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ActivationCollection getActivationsPaginated(Integer batchSize, Integer offset, String orderBy, String filters)`



#### Parameters

- _batchSize_

    - : Type: Integer

      Number of results to return. Values are from `1` through `200`. If unspecified, the default value is `20`.

- _offset_

    - : Type: Integer

      Number of rows to skip before returning results. Must be greater than or equal to `0`. If unspecified, no rows are skipped.

- _orderBy_

    - : Type: String

      Specify `createdDate` to sort results by creation date. If unspecified, items are returned by ID in ascending order.

- _filters_

    - : Type: String

      Filter the result set to a more narrow scope or specific type. These filters are supported:

      -   name (field name: name; description: name of the activation)
      -   marketSegmentId (field name: segmentId; description: segment ID of the activation)
      -   activationTargetId (field name: activationTarget.id; description: activation target ID of the activation)
      -   activationRefreshType (field name: refreshType; description: refresh type of the activation; example: incremental)
      -   activationStatus (field name: status; description: status of the activation, which accepts only the values in the status response field; example: active)

#### Return Value

Type: [`ConnectApi.ActivationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation-collection.md)

### `createActivation(input)`

Create an activation.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Activation createActivation(ConnectApi.ActivationDefinitionInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.ActivationDefinitionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-activation-definition.md)

      Input representation for an activation.

#### Return Value

Type: [`ConnectApi.Activation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation.md)

### `deleteActivation(activationId)`

Delete an activation.

#### API Version

**note:** Before deleting an activation, ensure there are no downstream systems that expect data from it. After you delete an activation, Data 360 stops sending data to any downstream systems that are associated with the deleted activation. To identify the downstream system (activation target) that's associated with the activation, use the getActivation(activationId) resource. It provides the activation target details needed to evaluate the impact before deleting the activation.

60.0

#### Requires Chatter

No

#### Signature

`public static Void deleteActivation(String activationId)`



#### Parameters

- _activationId_

    - : Type: String

      The unique identifier (ID) or developer name of a specific activation target.

#### Return Value

Type: Void

### `getActivation(activationId)`

Get an activation by ID.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Activation getActivation(String activationId)`



#### Parameters

- _activationId_

    - : Type: String

      The unique identifier (ID) or developer name of a specific activation target.

#### Return Value

Type: [`ConnectApi.Activation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation.md)

### `updateActivation(activationId, input)`

Update an activation by ID.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Activation updateActivation(String activationId, ConnectApi.ActivationDefinitionInput input)`



#### Parameters

- _activationId_

    - : Type: String

      The unique identifier (ID) or developer name of a specific activation target.

- _input_

    - : Type: [`ConnectApi.ActivationDefinitionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-activation-definition.md)

      Input representation for an activation.

#### Return Value

Type: [`ConnectApi.Activation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-activation.md)

