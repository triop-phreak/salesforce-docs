---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a6b15fecce636ba84f39186f9754d53493831e79e676a8499e6d94dfe7a0346
title: Format Measures
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/concept/bi-xmd-format-currency.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-format-currency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: accca4e2fb93df041e8ebd01c3a0b8d4e0ec887db5e6b1e7c25b0a73cb09f650
products:
  - CRM Analytics
---

# Format Measures

You can apply letters or symbols before or after the numeric value, such as for currency, perform decimal rounding, and add grouping and decimal separators.

**note:** XMD doesn't update formatting for user input or context-driven fields. Formatting can only be applied to a static or preset value.

## Formatting a Measure

In this example lens, the values in the Sales column don’t include decimals or currency symbols.

![The values table shows the Sales field values without any formatting.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_format_currency_before.png)

To relabel the Sales field and format its values, modify the XMD as indicated in the bold text.

```nolang
"measures" : [
    {
      "field": "Sales",
      "format": {
        "customFormat": "[\"$#,###,###.##\",1]"
      },
      "label": "Sales (USD)",
      "showInExplorer": true
    }
],
```

The field now has the label “Sales (USD)” and its values include a currency symbol and two decimal places.

![The values table shows the Sales field with the new label and formatted values.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_format_currency_after.png)

## Formatting a Derived Measure

The following SAQL query contains a derived measure that calculates the average revenue per employee. As shown, the values in this derived field aren’t formatted.

![The values table shows the RevPerEmployee derived field values with no formatting.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_format_derived_measure_query.png)

To relabel the RevPerEmployee field and format its values, modify the XMD as indicated in the bold text.

```nolang
"derivedMeasures": [
  {
    "field": "RevPerEmployee",
    "format": {
      "customFormat": "[\"$#,###.##\",1]"
    },
    "label": "Revenue Per Employee",
    "showInExplorer": true
  }
],
```

The field now has the label “Revenue Per Employee” and its values include a currency symbol and a grouping separator.

![The values table shows the RevPerEmployee field with the new label and formatted values.](https://developer.salesforce.com/media/bi_dev_guide_xmd/bi_xmd_format_derived_measure_display.png)

## More Formatting Examples

Check out these examples that illustrate how to use symbols to format measures and derived measures.

For information about using symbols in the `customFormat` field, see [Measures and Derived Measures in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/reference/bi-xmd-reference-measures.md).

| Goal                                                                                                                          | XMD                 |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Display 500000 as $500,000   (prefix with "$")                                                                                | See Example 1 below |
| Display 500000 as $500,000   (prefix with "$", include grouping separator)                                                    | See Example 2 below |
| Display 500000 as $500,000.00   (prefix with "$", include grouping separator, apply 2 decimal places)                         | See Example 3 below |
| Display 500000 as –$500,000.00USD   (prefix with "–$", include grouping separator, apply 2 decimal places, suffix with "USD") | See Example 4 below |
| Display Canadian currency code as a suffix (include grouping separator, apply 2 decimal places, suffix with "CAD")            | See Example 5 below |
| Display -1,234.56 as `–$1,234.56` (use a semi-colon delimiter for negatives, `pos;neg`)                                       | See Example 6 below |
| Display -1,234.56 as `($1,234.56)` (Optional. Use a semi-colon delimiter, parenthesis for negatives, `pos;(neg)`)             | See Example 7 below |

## Example 1: Display 500000 as $500,000 (prefix with "$")

```nolang
"measures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"$###0\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 2: Display 500000 as $500,000 (prefix with "$", include grouping separator)

```nolang
"derivedMeasures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"$###,#00\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 3: Display 500000 as $500,000.00 (prefix with "$", include grouping separator, apply 2 decimal places)

```nolang
"measures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"$###,#00.00\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 4: Display 500000 as -$500,000.00USD (prefix with "-$", include grouping separator, apply 2 decimal places, suffix with "USD")

```nolang
"measures": [
  {
  "description" : "Negative dollar amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"-$###,#00.00USD\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 5: Display Canadian currency code as a suffix (include grouping separator, apply 2 decimal places, suffix with "CAD")

```nolang
"measures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"#,##0.00CAD\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 6: Display -1,234.56 as -$1,234.56

(Use a semi-colon delimiter for negatives, `pos;neg`)

```nolang
"measures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"$#,###.##;-$#,###.##\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 7: Display -1,234.56 as ($1,234.56)

(Optional. Use a semi-colon delimiter, parenthesis for negatives, `pos;(neg)`)

```nolang
"measures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"$#,###.##;($#,###.##)\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```

## Example 8: Display -1,234.56 as $1,234.56-

(Optional. Use a semi-colon delimiter, '-' after the second delimiter, `pos;neg;zero`)

```nolang
"measures": [
  {
  "description" : "Amount",
  "field" : "Amount",
  "format" : {
  "customFormat": "[\"$#,###.##;$#,###.##;-\",1]"
  },
  "label" : "Amount",
  "showInExplorer" : true
  }
  ],
```
