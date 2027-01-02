---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 779c019503f31faf7b33e475c619b0dbd544542186848fa6989621d69f3048f8
title: Subtract()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/math/mc-ampscript-reference-math-subtract.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-math/mc-ampscript-reference-math-subtract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3afe5ae739854b45dd10466711b1b23a5e4102a4094bb5abe98c1f7d8037fe9e
products:
  - Marketing Cloud Engagement
---
# Subtract()

Returns the result of subtracting the second parameter from the first parameter.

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
Subtract(minuend, subtrahend)
```

The `Subtract()` function has two parameters:

- `minuend` (number): Required. The initial number.
- `subtrahend` (number): Required. The number to subtract from the minuend.

## Usage

To use this function, pass it two numbers. The numbers can be positive or negative integer or decimal numbers.

```
%%=Subtract(512,256)=%%
```

The function returns the difference of the two numbers: `256`.
