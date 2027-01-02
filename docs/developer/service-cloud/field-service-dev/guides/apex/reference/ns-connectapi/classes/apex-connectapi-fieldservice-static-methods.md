---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04b47bf70fe376119ed3d409f640b77f2cc87842f612bae1a736b2bc1541ff0d
title: FieldService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/apex/reference/ns-connectapi/classes/apex-connectapi-fieldservice-static-methods.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-connectapi-fieldservice-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07bb379f14f2f48331984c820a6e1f89ba6370afaa9ce18db89c73b5e76d1aab
products:
  - Field Service
---

# FieldService Class

Preview and create shifts from a pattern.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/service/field-service-dev/apex-classes-connect-api.md)

## FieldService Methods

These methods are for `FieldService`. All methods are static.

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

    - : Type: [`ConnectApi.ShiftsFromPatternInput`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_new_shifts_from_pattern.htm)

      A `ConnectApi.ShiftsFromPatternInput` object providing the pattern.

- _shiftPatternId_

    - : Type: String

      ID of the shift pattern.

#### Return Value

Type: [`ConnectApi.ShiftsFromPattern`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_new_shifts_from_pattern.htm)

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

    - : Type: [`ConnectApi.ShiftsFromPatternInput`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_new_shifts_from_pattern.htm)

      A `ConnectApi.ShiftsFromPatternInput` object providing the pattern.

- _shiftPatternId_

    - : Type: String

      ID of the shift pattern.

#### Return Value

Type: [`ConnectApi.ShiftsFromPattern`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_new_shifts_from_pattern.htm)

