---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb81807f334d1b4fdaa46922d2e91e326e9ebac359ce355a740291771493ffff
title: Flexible Hierarchy Configuration Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-config.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a2a69ccb4965228d34d99fc9456c11c7f8445884396165c90131315d083f696
products:
  - Financial Services
---

# Flexible Hierarchy Configuration Response

Output representation of the configuration of a flexible hierarchy.

## JSON Example


```nolang
{
  "hierarchyConfiguration": {
    "id": "06Jxx0000004C92EAE",
    "name": "Account Hierarchy",
    "viewerContext": "graph",
    "isActive": true,
    "isRuleBased": false,
    "entityDisplayFields": [
      {
        "entityName": "Account",
        "fieldsToDisplay": [
          "Name",
          "CreatedDate",
          "Id"
        ],
        "showRelatedContacts": false
      },
      {
        "entityName": "Opportunity",
        "fieldsToDisplay": [
          "Name",
          "Amount",
          "Id"
        ],
        "showRelatedContacts": false
      },
      {
        "entityName": "Contact",
        "fieldsToDisplay": [
          "Name",
          "CreatedDate",
          "Id"
        ],
        "showRelatedContacts": false
      }
    ],
    "relationshipList": [
      {
        "parentNodeEntityApiName": "Account",
        "childNodeEntityApiName": "Contact",
        "junctionObjectProperties": {
          "junctionEntityApiName": "AccountContactRelation",
          "parentFieldApiName": "AccountId",
          "childFieldApiName": "ContactId",
          "titleFieldApiName": "Roles"
        }
      },
      {
        "parentNodeEntityApiName": "Account",
        "childNodeEntityApiName": "Opportunity"
      }
    ],
    "summaryRollupList": [
      {
        "isPrimaryMetric": true,
        "metricDescription": "",
        "metricName": "Credit",
        "nodeMeasureType": "Credit"
      },
      {
        "isPrimaryMetric": false,
        "metricDescription": "",
        "metricName": "Cases",
        "nodeMeasureType": "Cases"
      },
      {
        "isPrimaryMetric": false,
        "metricDescription": "",
        "metricName": "Product",
        "nodeMeasureType": "Product"
      },
      {
        "isPrimaryMetric": false,
        "metricDescription": "",
        "metricName": "Last Contact",
        "nodeMeasureType": "Last_Contact"
      }
    ]
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hierarchyConfiguration`|[Flexible Hierarchy Configuration Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-output.md)|Configuration for the hierarchy, including which fields to show for which objects, based on the `context` query parameter.|Big, 68.0|68.0|
