---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0af5dc38cd6454824f7d7e2b21177a4353cdb601afd0b3869fb63d7733dea6e9
title: Multiply()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/math/mc-ampscript-reference-math-multiply.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-math/mc-ampscript-reference-math-multiply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 539843766270adc21e980860f38ac51955419cd46ee2041cb76c2515d68c1585
products:
  - Marketing Cloud Engagement
---
# Multiply()

Returns the product of two numbers.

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
Multiply(number1, number2)
```

The `Multiply()` function has two parameters:

- `number1` (number): Required. The first number to multiply.
- `number2` (number): Required. The second number to multiply.

## Usage

To use this function, pass it two numbers. The numbers can be positive or negative integer or decimal numbers.

```
%%=Multiply(512,256)=%%
```

The function returns the product of the two numbers: `131072`.
