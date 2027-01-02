---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ff961df372583cdae4bdc5fad14dfa3911dad05dc910063df3140987362e4dd
title: Flexible Hierarchy Node Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-node-details.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f44bd3a75eb2f35fcce38bfbd284a925080c076b1ec4dcd87c4a657ea06d6ef4
products:
  - Financial Services
---

# Flexible Hierarchy Node Details Response

Output representation of a flexible hierarchy node, including its child nodes, ancestor nodes, the relations between them, and the hierarchy configuration.

## JSON Example




```nolang
{
  "hierarchyConfiguration": {
    "id": "06Jxx0000004C92EAE",
    "name": "Global Account Hierarchy",
    "viewerContext": "graph",
    "entityDisplayFields": [
      {
        "entityName": "Account",
        "fieldsToDisplay": [
          "Name",
          "BillingCity"
        ],
        "showRelatedContacts": false
      }
    ],
    "relationshipList": [
      {
        "parentNodeEntityApiName": "Account",
        "childNodeEntityApiName": "Account"
      }
    ],
    "summaryRollupList": [
      {
        "metricName": "Credit",
        "metricDescription": "",
        "nodeMeasureType": "Credit",
        "isPrimaryMetric": true
      }
    ],
    "isActive": true,
    "isRuleBased": false,
    "displayOrder": []
  },
  "contextNode": {
    "id": "1aXxx0000004N02EAM",
    "role": "Region",
    "extensionEntityFields": [],
    "referenceRecord": {
      "entityType": "Account",
      "fields": [
        {
          "fieldName": "Name",
          "fieldValue": "EMEA Region"
        },
        {
          "fieldName": "BillingCity",
          "fieldValue": "London"
        }
      ]
    },
    "summaries": [
      {
        "nodeMeasureType": "Credit",
        "nodeMeasureUnit": "Currency",
        "nodeValue": 1000000.0,
        "childAggregateValue": 2500000.0,
        "totalValue": 3500000.0,
        "lastModifiedDate": "2026-01-15T10:30:00.000Z"
      }
    ],
    "totalChildrenCount": 2
  },
  "pathToRoot": [
    "1aXxx0000004N01EAM/1aXxx0000004N02EAM"
  ],
  "pagination": {
    "hasNext": false,
    "offset": 0,
    "pageSize": 20,
    "totalChildNodes": 2
  },
  "childNodes": [
    {
      "id": "1aXxx0000004N03EAM",
      "role": "Subsidiary",
      "extensionEntityFields": [],
      "referenceRecord": {
        "entityType": "Account",
        "fields": [
          {
            "fieldName": "Name",
            "fieldValue": "Acme UK Ltd"
          },
          {
            "fieldName": "BillingCity",
            "fieldValue": "Manchester"
          }
        ]
      },
      "summaries": [
        {
          "nodeMeasureType": "Credit",
          "nodeMeasureUnit": "Currency",
          "nodeValue": 1500000.0,
          "childAggregateValue": 0.0,
          "totalValue": 1500000.0,
          "lastModifiedDate": "2026-01-15T10:30:00.000Z"
        }
      ],
      "totalChildrenCount": 0
    },
    {
      "id": "1aXxx0000004N04EAM",
      "role": "Subsidiary",
      "extensionEntityFields": [],
      "referenceRecord": {
        "entityType": "Account",
        "fields": [
          {
            "fieldName": "Name",
            "fieldValue": "Acme France SAS"
          },
          {
            "fieldName": "BillingCity",
            "fieldValue": "Paris"
          }
        ]
      },
      "summaries": [
        {
          "nodeMeasureType": "Credit",
          "nodeMeasureUnit": "Currency",
          "nodeValue": 1000000.0,
          "childAggregateValue": 0.0,
          "totalValue": 1000000.0,
          "lastModifiedDate": "2026-01-15T10:30:00.000Z"
        }
      ],
      "totalChildrenCount": 0
    }
  ],
  "childRelations": [
    {
      "id": "1aYxx0000004R02EAM",
      "predecessorId": "1aXxx0000004N02EAM",
      "successorId": "1aXxx0000004N03EAM"
    },
    {
      "id": "1aYxx0000004R03EAM",
      "predecessorId": "1aXxx0000004N02EAM",
      "successorId": "1aXxx0000004N04EAM"
    }
  ],
  "ancestorNodes": [
    {
      "id": "1aXxx0000004N01EAM",
      "role": "Global Parent",
      "extensionEntityFields": [],
      "referenceRecord": {
        "entityType": "Account",
        "fields": [
          {
            "fieldName": "Name",
            "fieldValue": "Acme Corporation"
          },
          {
            "fieldName": "BillingCity",
            "fieldValue": "San Francisco"
          }
        ]
      },
      "summaries": [
        {
          "nodeMeasureType": "Credit",
          "nodeMeasureUnit": "Currency",
          "nodeValue": 5000000.0,
          "childAggregateValue": 3500000.0,
          "totalValue": 8500000.0,
          "lastModifiedDate": "2026-01-15T10:30:00.000Z"
        }
      ],
      "totalChildrenCount": 1
    }
  ],
  "ancestorRelations": [
    {
      "id": "1aYxx0000004R01EAM",
      "predecessorId": "1aXxx0000004N01EAM",
      "successorId": "1aXxx0000004N02EAM"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`ancestorNodes`|[Flexible Hierarchy Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-output.md)[]|Details of the ancestor nodes in the path from the root node to the context node.|Big, 68.0|68.0|
|`ancestorRelations`|[Flexible Hierarchy Node Relation Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-relation-output.md)[]|Details of the relations between the ancestor nodes in the path from the root node to the context node.|Big, 68.0|68.0|
|`childNodes`|[Flexible Hierarchy Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-output.md)[]|Details of the child nodes of the context node on the current page.|Big, 68.0|68.0|
|`childRelations`|[Flexible Hierarchy Node Relation Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-relation-output.md)[]|Details of the relations between the context node and its child nodes on the current page.|Big, 68.0|68.0|
|`contextNode`|[Flexible Hierarchy Node Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-node-output.md)|Details of the context node. This node is the node specified in the `nodeId` query parameter, or the root node if `nodeId` isn't specified.|Big, 68.0|68.0|
|`hierarchyConfiguration`|[Flexible Hierarchy Configuration Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-output.md)|Configuration of the flexible hierarchy, such as the fields to display for each entity, based on the `context` query parameter.|Big, 68.0|68.0|
|`pagination`|[Flexible Hierarchy Pagination Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-paginated-output.md)|Pagination details of the child nodes on the current page.|Big, 68.0|68.0|
|`pathToRoot`|String[]|Path from the root node to the context node. Each item is one full path, with node IDs joined by `/`, in the format `RootNodeId/.../ParentNodeId/ContextNodeId`.|Big, 68.0|68.0|
