---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec01fc0c6cf2557a26955562eaf61691410eb16eb67e8fa680c70d3d2095f149
title: Mod()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/math/mc-ampscript-reference-math-mod.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-math/mc-ampscript-reference-math-mod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cc200e04e588a3564505205abda5fd26ebae55986e437f3cb130970329b3310
products:
  - Marketing Cloud Engagement
---
# Mod()

Returns the remainder after dividing the first parameter by the second parameter.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>✅ Yes</td>
  </tr>
</table>

This function became available in Marketing Cloud Next in Summer ’26.

## Syntax

```
Mod(dividend, divisor)
```

The `Mod()` function has two parameters:

- `dividend` (number): Required. The initial number.
- `divisor` (number): Required. The number to divide the dividend by.

## Usage

To use this function, pass it two numbers. The numbers can be positive or negative integer or decimal numbers.

```
%%=Mod(500,12)=%%
```

The function returns the modulus of the two numbers: `8` (500 divided by 12 is 41 with a remainder of 8).

This function also works with decimal and negative numbers.

```
%%=Mod(-500.123,12.456)=%%
```

This example returns the remainder: `-1.88300000000001`.
