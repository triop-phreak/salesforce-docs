---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc0d1b579318251debf9411f91ecb0da96f969652ccc681faa6562e593c7d079
title: Customizable Grids
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-customizable-grids.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-customizable-grids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 092fd87a2f78dbd577f6dafaf2866ea1ebde8542ab2b0363c402ebcd06c26cd4
products:
  - B2C Commerce
---
# Customizable Grids

A customizable grid lets the administrator define how the customer search result appears. Customizable grids consist of columns that define what appears in the particular grid.

The columns contain a title to define the column header manually. If the title is empty, the column header is generated based on the metadata of the attribute defined for that column. If the column contains multiple attributes, the column header remains empty. A layout is defined for each column containing an attribute or an array of attributes that define where the data comes from. Those attributes are resolved against the specific grid data source.

Supported customizable grids are listed in the remaining sections of this guide.

## Customer Search

Source: Customer

```json
{
  "columns": [
    {
      "label": "Name",
      "layout": {
        "layout": [
          { "attribute": "first_name" },
          { "attribute": "last_name", "suppress_new_column": true }
        ]
      }
    },
    {
      "layout": { "attribute": "email" }
    },
    {
      "layout": { "attribute": "company_name" }
    }
  ]
}
```

## Customer Baskets

Source: Basket

```json
{
  "columns": [
    {
      "layout": {
        "attribute": "last_modified"
      }
    },
    {
      "label": "Items",
      "layout": {
        "xpath": "replace(trim(concat(/product_items[1]/product_name , '\n' , /product_items[2]/product_name, '\n' , /product_items[3]/product_name )),'\n',', ')",
        "meta": { "type": "string" }
      }
    }
  ]
}
```

Admins can configure the Customer Baskets grid by defining both system and custom attributes. All columns can contain consolidated content and can have custom labels. The column can be defined with either attribute or xpath, for example:

```json
concat('First Product: ', /product_items[1]/product_name)
```

## Customer Orders

Source: Order

```json
{
  "columns": [
    {
      "label": "Items",
      "layout": {
        "xpath": "replace(trim(concat(/product_items[1]/product_name , '\n' , /product_items[2]/product_name, '\n' , /product_items[3]/product_name )),'\n',', ')",
        "meta": { "type": "string" }
      }
    },
    {
      "layout": {
        "attribute": "creation_date"
      }
    },
    {
      "layout": {
        "attribute": "status"
      }
    }
  ]
}
```

## Customer Address Book

Source: CustomerAddress

```json
{
  "columns": [
    {
      "layout": {
        "attribute": "preferred"
      }
    },
    {
      "layout": {
        "attribute": "full_name"
      }
    },
    {
      "layout": {
        "attribute": "postal_code"
      }
    },
    {
      "layout": {
        "attribute": "city"
      }
    },
    {
      "layout": {
        "attribute": "state_code"
      }
    },
    {
      "layout": {
        "attribute": "phone"
      }
    }
  ]
}
```

## Order Search

Source: Order

```json
{
  "columns": [
    {
      "layout": {
        "attribute": "customer_name"
      }
    },
    {
      "layout": {
        "attribute": "customer_info.customer_no"
      }
    },
    {
      "label": "Items",
      "layout": {
        "xpath": "replace(trim(concat(/product_items[1]/product_name , '\n' , /product_items[2]/product_name, '\n' , /product_items[3]/product_name )),'\n',', ')",
        "meta": { "type": "string" }
      }
    },
    {
      "layout": {
        "attribute": "creation_date"
      }
    },
    {
      "layout": {
        "attribute": "status"
      }
    }
  ]
}
```
