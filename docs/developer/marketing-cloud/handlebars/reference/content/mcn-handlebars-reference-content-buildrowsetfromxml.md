---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd0423bb4cf521c115704c64a70c6742add1ee343d3513ce9176bded07c5009d
title: "Handlebars Helper Function: buildRowSetFromXml"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/content/mcn-handlebars-reference-content-buildrowsetfromxml.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-content-references/mcn-handlebars-reference-content-buildrowsetfromxml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b0644acb1522f0cd855eac24afd209155034d87d366e2f8d311b9014e2f21c6
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: buildRowSetFromXml

Loads XML data into a rowset by using an XPath expression.

## Syntax

```handlebars
{{buildRowSetFromXml xmlData xpathExpression returnEmptyOnError=true|false}}
```

## Parameters

| Parameter            | Type    | Description                                                                                                                                         |
| -------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `xmlData`            | String  | Required. The XML data to parse.                                                                                                                    |
| `xpathExpression`    | String  | Required. The XPath expression that selects nodes from `xmlData`.                                                                                   |
| `returnEmptyOnError` | Boolean | Required. If `true`, returns an empty rowset when parsing or XPath evaluation fails. If `false`, throws an exception. Specify as a named parameter. |

## Return Value

The function returns a rowset that contains the XML nodes selected by `xpathExpression`. Each row includes the node value, XML, and any attributes found in the selected nodes.

## Usage Example

This example selects the `Flight` nodes from an XML string.


```handlebars
{{set flightsXml="<root><Flight origin='IND' dest='NYC'>100.00</Flight><Flight origin='IND' dest='LAX' carrier='UAL'>200.00</Flight><Flight origin='IND' dest='SEA'>500<PerBagSurcharge>25</PerBagSurcharge></Flight></root>"}}

{{#each (buildRowSetFromXml flightsXml "//Flight" returnEmptyOnError=false)}}
  Fare: {{this}}
{{/each}}
```

The example produces this output:

```text
Fare: 100.00
Fare: 200.00
Fare: 500
```

## Availability

This helper became available in Winter ’27.
