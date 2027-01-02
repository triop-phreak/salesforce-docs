---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40a9aed21a7e94d77f60186e1204ba11e3cdc63f866eb3eeb54c1329db272705
title: Building JSONPath Expressions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/building-jsonpath-expressions.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/building-jsonpath-expressions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f92a82874c31c5924f31130e326a0c882d9a339dbddb075b744c1460d9f9ecc7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Building JSONPath Expressions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

JSONPath expressions navigate through a JSON structure in a similar way that XPath expressions
reference parts of an XML document.

To simplify the process of creating JSONPath expressions, use the JSONPath Expression Builder
included in RPA Builder. Open this tool by clicking
(![2.5%](/mulesoft/current/en-us/rpa-builder/latest/_images/jsonpath-expression-builder-button.png)) in the top menu bar or inside action steps
that support JSONPath expressions (JSON Query, REST Call, and AWS action steps).

Opening the JSONPath Expression Builder from the top menu bar enables you to copy the resulting
JSONPath expression for further use, instead of assigning it directly within an action step.

## Build an Expression Using the JSONPath Expression Builder

To create a JSONPath expression using the JSONPath Expression Builder:

1.  Click the **Build JSONPath Expression**
    (![2.5%](/mulesoft/current/en-us/rpa-builder/latest/_images/jsonpath-expression-builder-button.png)) button.

2.  Click **Import from file** to explore and select a JSON file to open or paste the JSON directly
    in the textbox.

    ![The import file window of the JSONPath Expression Builder tool.](/mulesoft/current/en-us/rpa-builder/latest/_images/jsonpath-expression-builder-import.png)

3.  Click **Next**.

4.  Click an object in the **JSON** panel to extract the object’s JSONPath Expression.

    ![The JSONPath Expression Builder tool.](/mulesoft/current/en-us/rpa-builder/latest/_images/jsonpath-expression-builder.png)

    After clicking a JSON element, the **Result** panel updates to show what values the expression
    extracts and the **JSONPath expression** field updates to show the expression built to extract
    the specified value.

5.  Click **Next**.

6.  You can set filters for the expression at this point. See
    [Set Filters for a JSONPath Expression](#set-filters) for details.

7.  Click **Apply** to confirm and use the built JSONPath expression in the current action step.

    Optionally, you can click the **Copy JsonPath expression to clipboard**
    (![2%](/mulesoft/current/en-us/rpa-builder/latest/_images/copy-filter-icon.png)) button to copy the expression.

For more information about JSONPath, see [XPath for JSON](https://goessner.net/articles/JsonPath/).

## Set Filters for a JSONPath Expression

During the last step of creating a JSONPath expression, you can set filters by specifying the
conditions before applying the expression created using the builder:

![The JSONPath Expression Builder tool showing the filter screen.](/mulesoft/current/en-us/rpa-builder/latest/_images/jsonpath-expression-builder-filter.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Click on any array element (<code>[*]</code>) of the resulting expression.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Select the conditions for the filter.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Click the <strong>Add new filter</strong> (<span><img src="https://docs.mulesoft.com/rpa-builder/latest/_images/check-circle.png" alt="2.5%" width="2.5%" height="Accept button."></span>) button.</td></tr></tbody></table>

## See Also

- [JSON Online Editor](https://jsoneditoronline.org/)

- [JSONPath Evaluator](https://jsonpath.com/)
