---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 222e0b391b40cbbcd4b785e302b65da09800c4a2e68f22937613744941560cab
title: Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-example-promotion-and-tactic-measures-bom-components.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-example-promotion-and-tactic-measures-bom-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f560768afc94050750d74eb8bd48a71664d319b1c6aba1f91a0a776ca58a0f0
products:
  - Consumer Goods
---

# Example

This sample integration metadata configuration specifies product data at the product part level.

**PromotionAndTacticMeasuresWithBOMComponents**


```nolang
{
   "datasources":[
      {
         "name":"PromotionAndTacticMeasuresWithBOMComponents"
      }
   ],
   "dimensions":{
      "accountdimension":{
         "attributes":[
            {
               "label":"ExternalId",
               "name":"externalid"
            },
            {
               "label":"Name",
               "name":"name"
            },
            {
               "label":"AccountNUmber",
               "name":"accountnumber"
            }
         ],
         "key":"externalid",
         "level":""
      },
      "productdimension":{
         "attributes":[
            {
               "label":"Description",
               "name":"description"
            },
            {
               "label":"ExternalId",
               "name":"externalid"
            },
            {
               "label":"Category",
               "name":"category"
            }
         ],
         "key":"externalid",
         "level":"Product"
      },
      "timedimension":{
         "includetotal":false,
         "splitweeks":false,
         "periodtype":"custom"
      },
      "productpartdimension":{
         "attributes":[
            {
               "label":"id",
               "name":"id"
            },
            {
               "label":"quantity",
               "name":"quantity"
            },
            {
               "label":"externalid",
               "name":"externalid"
            }
         ],
         "key":"id",
         "level":""
      },
      "kpidimension":{
         "measures":[
            {
               "label":"Incremental Volume",
               "name":"ProPlanIncrVolume"
            },
            {
               "label":"Tactic Spend",
               "name":"PlanTotalPromoCosts"
            },
            {
               "label":"Lump Sum",
               "name":"FixedAmountLumpSum"
            }
         ]
      },
      "promotiondimension":{
         "attributes":[
            {
               "label":"id",
               "name":"id"
            },
            {
               "label":"datefrom",
               "name":"datefrom"
            },
            {
               "label":"templateName",
               "name":"templateName"
            },
            {
               "label":"accountid",
               "name":"accountid"
            },
            {
               "label":"accountplanrelevant",
               "name":"accountplanrelevant"
            },
            {
               "label":"accountexternalid",
               "name":"accountexternalid"
            }
         ],
         "key":"id",
         "level":""
      },
      "tacticdimension":{
         "attributes":[
            {
               "name":"lifttype",
               "label":"lifttype"
            },
            {
               "name":"name",
               "label":"name"
            },
            {
               "name":"liftvalue",
               "label":"liftvalue"
            },
            {
               "name":"compensationmodel",
               "label":"compensationmodel"
            }
         ],
         "key":"name",
         "level":""
      }
   },
   "exportsettings":{
      "columns":[
         "accountdimension.externalid",
         "promotiondimension.id",
         "promotiondimension.datefrom",
         "promotiondimension.templateName",
         "tacticdimension.name",
         "tacticdimension.compensationmodel",
         "productdimension.externalid",
         "productdimension.category",
         "productdimension.description",
         "productpartdimension.id",
         "productpartdimension.externalid",
         "kpidimension.label",
         "kpidimension.measurecode",
         "timedimension.label"
      ],
      "csvseparator":","
   },
   "exportfilters":{
      "conditions":[
         {
            "operator":"includes",
            "value":[
               "Kroger_Atlanta"
            ],
            "attribute":"externalid",
            "dimension":"accountdimension",
            "name":"cond1"
         }
      ]
   }
}
```

