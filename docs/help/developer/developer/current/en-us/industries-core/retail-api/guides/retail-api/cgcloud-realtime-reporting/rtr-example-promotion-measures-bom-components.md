---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b18fc471ec15649e2a24bf9ba548e3ba5b1cce812ea6e3db4902d5baa4c35b34
title: Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-example-promotion-measures-bom-components.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-example-promotion-measures-bom-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6dd42ea622ff093a368f87f493a9039e0e28453ab7459a6439a24c8483f13db
products:
  - Consumer Goods
---

# Example

This sample integration metadata configuration specifies product data at the product part level, and defines the fields from the sObjects to be exported along with the KPIs.

**PromotionMeasuresWithBOMComponents**


```nolang
{
   "datasources":[
      {
         "name":"PromotionMeasuresWithBOMComponents"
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
      "kpidimension":{
         "measures":[
            {
               "name":"BOMPlanIncrVolAll",
               "label":"Planned Incremental Volume"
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
      }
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
   "exportsettings":{
      "columns":[
         "accountdimension.externalid",
         "promotiondimension.id",
         "promotiondimension.datefrom",
         "promotiondimension.templateName",
         "productdimension.externalid",
         "productdimension.category",
         "productdimension.description",
         "productpartdimension.id",
         "productpartdimension.externalid",
         "productpartdimension.quantity",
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

