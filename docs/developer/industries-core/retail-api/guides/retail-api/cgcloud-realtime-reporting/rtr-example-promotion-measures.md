---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3f3b1c51c2a68084434d4cd17dc03dcd50bad4d04bb254f93ab5af65fc20c9e
title: Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-example-promotion-measures.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-example-promotion-measures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f12a0807a3e4727a649d66f04bbcc8c6c3f24e2c2d79505539e339deac5765c4
products:
  - Consumer Goods
---

# Example

This example provides details on the integration metadata JSON with data source.

**PromotionMeasures**


```nolang
{
  "datasources": [
    {
      "name": "PromotionMeasures"
    }
  ],
  "dimensions": {
    "accountdimension": {
      "attributes": [
        {
          "label": "ExternalId",
          "name": "externalid"
        },
        {
          "label": "Name",
          "name": "name"
        },
        {
          "label": "AccountNUmber",
          "name": "accountnumber"
        }
      ],
      "key": "externalid",
      "level": ""
    },
    "productdimension": {
      "attributes": [
        {
          "label": "Description",
          "name": "description"
        },
        {
          "label": "ExternalId",
          "name": "externalid"
        },
        {
          "label": "Category",
          "name": "category"
        }
      ],
      "key": "externalid",
      "level": "Product"
    },
    "timedimension": {
      "includetotal": false,
      "splitweeks": false,
      "periodtype": "custom"
    },
    "kpidimension": {
      "measures": [
        {
          "name": "ProPlanIncrVolume",
          "label": "Incremental Volume"
        }
      ]
    },
    "promotiondimension": {
      "attributes": [
        {
          "label": "id",
          "name": "id"
        },
        {
          "label": "datefrom",
          "name": "datefrom"
        },
        {
          "label": "templateName",
          "name": "templateName"
        },
        {
          "label": "accountid",
          "name": "accountid"
        },
        {
          "label": "accountplanrelevant",
          "name": "accountplanrelevant"
        },
        {
          "label": "accountexternalid",
          "name": "accountexternalid"
        }
      ],
      "key": "id",
      "level": ""
    }
  },
  "exportsettings": {
    "columns": [
      "accountdimension.externalid",
      "promotiondimension.id",
      "promotiondimension.datefrom",
      "promotiondimension.templateName",
      "productdimension.externalid",
      "productdimension.category",
      "productdimension.description",
      "kpidimension.label",
      "kpidimension.measurecode",
      "...timedimension.label"
    ],
    "csvseparator": ","
  },
  "exportfilters": {
    "conditions": [
      {
        "operator": "includes",
        "value": [
          "Kroger_Atlanta"
        ],
        "attribute": "externalid",
        "dimension": "accountdimension",
        "name": "cond1"
      }
    ]
  }
}
```

