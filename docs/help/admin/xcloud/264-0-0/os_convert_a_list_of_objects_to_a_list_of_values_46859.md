---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c37dbcaf5b3f1b7b562e8e89125543d097416df6d0fd704a1cdc14952072633
title: Convert a List of Objects to a List of Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_convert_a_list_of_objects_to_a_list_of_values_46859.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_convert_a_list_of_objects_to_a_list_of_values_46859.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 583c18b7b4c80086e24da0717c202b0e9ce3781b9aba3aa146ca6ad23989898a
description: You can convert a list of JSON objects (key-value pairs in braces) to a list of single values, regardless of the length of the list. The trick is to use a formula to remove the second level of the hierarchy.
products:
  - Omnistudio
release: "264"
---
# Convert a List of Objects to a List of Values

You can convert a list of JSON objects (key-value pairs in braces) to a list of single values, regardless of the length of the list. The trick is to use a formula to remove the second level of the hierarchy.

## Create Settings

| Field | value | notes |
| --- | --- | --- |
| Interface Type | Transform |   |
| Input Type | JSON | In this example, the input is provided as JSON and not pulled from another source. |
| Output Type | JSON |   |

## Formula Settings

| Field | value | notes |
| --- | --- | --- |
| Formula | `ObjectList:Property` |   |
| Formula Result Path | `FormulaList` |   |

## Transform Settings

In the Manage Input/Output Type window, use these values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d97703e131">Field</th>
          <th class="slds-cell-wrap" scope="col" id="d97703e134">value</th>
          <th class="slds-cell-wrap" scope="col" id="d97703e137">notes</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d97703e131">Input JSON </td>
          <td class="slds-cell-wrap" data-label="value" headers="d97703e134">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
   "ObjectList": [
      {
        "Property": "P9034"
      }
   ]
}
            </code></pre>
          </td>
          <td class="slds-cell-wrap" data-label="notes" headers="d97703e137">&nbsp;</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d97703e131">Expected JSON Ouput</td>
          <td class="slds-cell-wrap" data-label="value" headers="d97703e134">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
   "PropertyValueList": [
     "P9034"
   ]
}
            </code></pre>
          </td>
          <td class="slds-cell-wrap" data-label="notes" headers="d97703e137">&nbsp;</td>
        </tr>
      </tbody></table>

Then, create a mapping for the top-level nodes.

| Field | value | notes |
| --- | --- | --- |
| Input JSON Path | FormulaList |   |
| Output JSON Path | PropertyValueList |   |

If you check the **Current JSON Output** view, the content is similar to this example:

```json
{
  "PropertyValueList": "Text"
}
```

## Transformation Preview

In Preview, enter the sample JSON as input.

```json
{
  "ObjectList": [
    {
      "Property": "P9034"
    },
    {
      "Property": "P6538"
    },
    {
      "Property": "P1234"
    },
    {
      "Property": "P5678"
    },
    {
      "Property": "P2345"
    },
    {
      "Property": "P7654"
    }
  ]
}

```

After you execute the sample Data Mapper in Preview, the input is transformed into a list, as indicated by the square brackets.

```json
{
  "PropertyValueList": [
    "P9034",
    "P6538",
    "P1234",
    "P5678",
    "P2345",
    "P7654"
  ]
}
```

Add or subtract list items in the JSON data in the Input pane and click **Execute** again. The output changes accordingly.