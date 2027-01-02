---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70b62bee123b8502eebfb6a8cbfefe0fde6c23bd9c61581163f3bf63a4ca673c
title: FieldService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-fieldservice-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-fieldservice-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e3ef3b2574f928a7840d453a53998eb946d9d521f29c7a0c5a71aad5b6fe517
products:
  - Salesforce Platform
---

# FieldService Class

Preview and create shifts from a pattern.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## FieldService Methods

These methods are for `FieldService`. All methods are static.

-   **[createShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)](#createshiftsfrompatternshiftsfrompatterninput-shiftpatternid)**  


    Create up to 2,000 shifts from a pattern.

-   **[previewShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)](#previewshiftsfrompatternshiftsfrompatterninput-shiftpatternid)**  


    Preview up to 2,000 shifts from a pattern.


### `createShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)`

Create up to 2,000 shifts from a pattern.

#### API Version

51.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ShiftsFromPattern createShiftsFromPattern(ConnectApi.ShiftsFromPatternInput shiftsFromPatternInput, String shiftPatternId)`



#### Parameters

- _shiftsFromPatternInput_

    - : Type: [`ConnectApi.ShiftsFromPatternInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-new-shifts-from-pattern.md)

      A `ConnectApi.ShiftsFromPatternInput` object providing the pattern.

- _shiftPatternId_

    - : Type: String

      ID of the shift pattern.

#### Return Value

Type: [`ConnectApi.ShiftsFromPattern`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-new-shifts-from-pattern.md)

### `previewShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)`

Preview up to 2,000 shifts from a pattern.

#### API Version

51.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ShiftsFromPattern previewShiftsFromPattern(ConnectApi.ShiftsFromPatternInput shiftsFromPatternInput, String shiftPatternId)`



#### Parameters

- _shiftsFromPatternInput_

    - : Type: [`ConnectApi.ShiftsFromPatternInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-new-shifts-from-pattern.md)

      A `ConnectApi.ShiftsFromPatternInput` object providing the pattern.

- _shiftPatternId_

    - : Type: String

      ID of the shift pattern.

#### Return Value

Type: [`ConnectApi.ShiftsFromPattern`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-new-shifts-from-pattern.md)

