---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a645a14a3a34ae7ea4357e5e16bfe6757d7a85798845963b2b9b2598fe27c48e
title: BotVersionActivation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-botversionactivation-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-botversionactivation-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 330a65a68dc8be3558cd066fc51a62c124c1deec1a777d62eef7400a6178765f
products:
  - Salesforce Platform
---

# BotVersionActivation Class

Access and update activation information of a bot version.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## BotVersionActivation Methods

These methods are for `BotVersionActivation`. All methods are static.

-   **[getVersionActivationInfo(botVersionId)](#getversionactivationinfobotversionid)**  


    Get the active or inactive status of the bot version.

-   **[updateVersionStatus(botVersionId, status, postBody)](#updateversionstatusbotversionid-status-postbody)**  


    Update the status of the specified bot version.


### `getVersionActivationInfo(botVersionId)`

Get the active or inactive status of the bot version.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BotVersionActivationInfo getVersionActivationInfo(String botVersionId)`



#### Parameters

- _botVersionId_

    - : Type: String

      ID of the bot version.

#### Return Value

Type: [`ConnectApi.BotVersionActivationInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-bot-version-activation-info.md)

#### Usage

To access this method, enable the bot feature, and the user must be an admin or have the Manage Bots or Manage Bots Training Data user permissions.

### `updateVersionStatus(botVersionId, status, postBody)`

Update the status of the specified bot version.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BotVersionActivationInfo updateVersionStatus(String botVersionId, ConnectApi.BotVersionActivationStatus status, ConnectApi.BotVersionActivationInput postBody)`



#### Parameters

**_botVersionId_**

Type: String

ID of the bot version.

**_status_**

Type: [`ConnectApi.BotVersionActivationStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapibotversionactivationstatus)

Activation status of the bot version. Values are:

-   `Active`
-   `Inactive`

Activation status must be specified in the _status_ or _postBody_ parameter.

**_postBody_**

Type: [`ConnectApi.BotVersionActivationInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-bot-version-activation.md)

Parameters to update for the bot version. Activation status must be specified in the _status_ or _postBody_ parameter.

#### Return Value

Type: [`ConnectApi.BotVersionActivationInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-bot-version-activation-info.md)

#### Usage

To access this method, enable the bot feature, and the user must be an admin or have the Manage Bots or Manage Bots Training Data user permissions.

