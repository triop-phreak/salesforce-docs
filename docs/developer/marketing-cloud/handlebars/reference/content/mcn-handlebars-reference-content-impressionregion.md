---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74b69c01ac1c7657c8d60bd4b450c24c8448d0e39085000c21d84016697a1b07
title: "Handlebars Block Helper: impressionRegion"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/content/mcn-handlebars-reference-content-impressionregion.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-content-references/mcn-handlebars-reference-content-impressionregion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc765e4de68f9a901d1077fe067ff5081efc0ed5be84e448bf469e112db562a2
products:
  - Marketing Cloud Next
---
# Handlebars Block Helper: impressionRegion

Use the `impressionRegion` block helper to define an impression region in a message.

Impression tracking helps you track the performance of messages that contain dynamic content. Use the name of an impression region to view reporting data for that region.

## Syntax

```handlebars
{{#impressionRegion name}}
  ...
{{/impressionRegion}}
```

## Parameters

| Parameter | Type   | Description                                                                             |
| --------- | ------ | --------------------------------------------------------------------------------------- |
| `name`    | String | Required. The name to assign to the impression region. Specify only in the opening tag. |

## Return Value

The block helper doesn’t produce any output.

## Usage Example

This example creates an impression region in the parent `div` element called Accessories. Within that parent element are two child `div` elements, each with its own impression region.

```handlebars
<div>
  {{#impressionRegion "Accessories"}}
    Want to get more out of your home system? Check out these upgrade options.
  {{/impressionRegion}}
    <div>
      {{#impressionRegion "BatteryPacks"}}
        <p>Bank your energy for a rainy day! Browse battery options to store excess
        energy from your system.</p>
        <a href="https://example.com/products/batteries">Browse Batteries</a>
      {{/impressionRegion}}
      {{#impressionRegion "EVChargers"}}
        <p>If you have or are considering an electric vehicle, take a look at the
        options for EV chargers that work with your system.</p>
        <a href="https://example.com/products/chargers">Browse Chargers</a>
      {{/impressionRegion}}
    </div>
</div>
```

**note:** Close each impression region before you open a new one.

## Availability

This helper became available in Winter ’27.

## See Also

- _Salesforce Help_: [Track Content Performance with Impression Regions](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_impression_regions.htm)
