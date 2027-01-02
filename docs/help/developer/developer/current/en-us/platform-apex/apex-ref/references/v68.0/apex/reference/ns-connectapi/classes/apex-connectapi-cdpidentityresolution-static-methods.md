---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3c42ac0e8993d0f2aef5d9ff85045a6dbb6fd8def8eda2884275e3123c33e07
title: CdpIdentityResolution Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpidentityresolution-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpidentityresolution-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98bf44b428dc1264a65bfdfe3b2f129383822eedce577aeb15b5276460f7e132
products:
  - Salesforce Platform
---

# CdpIdentityResolution Class

Create, delete, get, run, and update Data 360 identity resolution rulesets.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpIdentityResolution Methods

These methods are for `CdpIdentityResolution`. All methods are static.

-   **[createIdentityResolution(input)](#createidentityresolutioninput)**  


    Create an identity resolution ruleset.

-   **[deleteIdentityResolution(identityResolution)](#deleteidentityresolutionidentityresolution)**  


    Delete an identity resolution ruleset.

-   **[getIdentityResolution(identityResolution)](#getidentityresolutionidentityresolution)**  


    Get an identity resolution ruleset.

-   **[getIdentityResolutions()](#getidentityresolutions)**  


    Get identity resolution rulesets.

-   **[runIdentityResolutionNow(identityResolution, input)](#runidentityresolutionnowidentityresolution-input)**  


    Trigger an immediate identity resolution ruleset job run.

-   **[updateIdentityResolution(identityResolution, input)](#updateidentityresolutionidentityresolution-input)**  


    Update an identity resolution ruleset.


### `createIdentityResolution(input)`

Create an identity resolution ruleset.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpIdentityResolutionOutput createIdentityResolution(ConnectApi.CdpIdentityResolutionConfigInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpIdentityResolutionConfigInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-identity-resolution-config-inpu.md)

      Input representation for creating an identity resolution ruleset.

#### Return Value

Type: [`ConnectApi.CdpIdentityResolutionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-identity-resolution-output.md)

### `deleteIdentityResolution(identityResolution)`

Delete an identity resolution ruleset.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static Void deleteIdentityResolution(String identityResolution)`



#### Parameters

- _identityResolution_

    - : Type: String

      Developer name or ID of the ruleset.

#### Return Value

Type: Void

### `getIdentityResolution(identityResolution)`

Get an identity resolution ruleset.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpIdentityResolutionOutput getIdentityResolution(String identityResolution)`



#### Parameters

- _identityResolution_

    - : Type: String

      Developer name or ID of the ruleset.

#### Return Value

Type: [`ConnectApi.CdpIdentityResolutionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-identity-resolution-output.md)

### `getIdentityResolutions()`

Get identity resolution rulesets.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpIdentityResolutionsOutput getIdentityResolutions()`



#### Return Value

Type: [`ConnectApi.CdpIdentityResolutionsOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-identity-resolutions-output.md)

### `runIdentityResolutionNow(identityResolution, input)`

Trigger an immediate identity resolution ruleset job run.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpIdentityResolutionRunNowOutput runIdentityResolutionNow(String identityResolution, ConnectApi.CdpIdentityResolutionRunNowInput input)`



#### Parameters

- _identityResolution_

    - : Type: String

      Developer name of the ruleset.

- _input_

    - : Type: [`ConnectApi.CdpIdentityResolutionRunNowInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-identity-resolution-run-now-inpu.md)

      Input representation for running an identity resolution ruleset job on demand.

#### Return Value

Type: [`ConnectApi.CdpIdentityResolutionRunNowOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-identity-resolution-run-now-output.md)

### `updateIdentityResolution(identityResolution, input)`

Update an identity resolution ruleset.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpIdentityResolutionOutput updateIdentityResolution(String identityResolution, ConnectApi.CdpIdentityResolutionConfigPatchInput input)`



#### Parameters

- _identityResolution_

    - : Type: String

      Developer name or ID of the ruleset.

- _input_

    - : Type: [`ConnectApi.CdpIdentityResolutionConfigPatchInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-identity-resolution-config-patch-inpu.md)

      Input representation for updating an identity resolution ruleset.

#### Return Value

Type: [`ConnectApi.CdpIdentityResolutionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-identity-resolution-output.md)

