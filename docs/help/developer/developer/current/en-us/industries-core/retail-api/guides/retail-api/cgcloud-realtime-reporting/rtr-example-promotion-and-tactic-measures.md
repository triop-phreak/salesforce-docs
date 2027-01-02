---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6b6ce83f8f5a18ad5b4b8fa01ca666a425f7bb3f0d8734a18b5d8b5f573c263
title: Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-example-promotion-and-tactic-measures.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-example-promotion-and-tactic-measures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0bc8f90efa4a026b6c06606545ac5bdb1c1f725eb4870c9901484fdf9e1a801
products:
  - Consumer Goods
---

# Example

This example provides details on the integration metadata JSON with data source.

**PromotionandTacticMeasures**


```nolang
{
  "datasources": [
    {
      "name": "PromotionAndTacticMeasures"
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
          "label": "Incremental Volume",
          "name": "ProPlanIncrVolume"
        },
        {
          "label": "Tactic Spend",
          "name": "PlanTotalPromoCosts"
        },
        {
          "label": "Lump Sum",
          "name": "FixedAmountLumpSum"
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
    },
    "tacticdimension": {
      "attributes": [
        {
          "name": "lifttype",
          "label": "lifttype"
        },
        {
          "name": "name",
          "label": "name"
        },
        {
          "name": "liftvalue",
          "label": "liftvalue"
        },
        {
          "name": "compensationmodel",
          "label": "compensationmodel"
        }
      ],
      "key": "name",
      "level": ""
    }
  },
  "exportsettings": {
    "columns": [
      "accountdimension.externalid",
      "promotiondimension.id",
      "promotiondimension.datefrom",
      "promotiondimension.templateName",
      "tacticdimension.name",
      "tacticdimension.compensationmodel",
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

