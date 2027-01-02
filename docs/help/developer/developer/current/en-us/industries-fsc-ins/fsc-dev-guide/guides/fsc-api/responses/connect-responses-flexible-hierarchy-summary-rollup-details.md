---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1907f3cd9a93a52c1c6d44ed1ada0b1784c29b5610667b6c9776b51d86534f7
title: Flexible Hierarchy Summary Rollups Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-summary-rollup-details.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-summary-rollup-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4887f09c0cfe5b4ea849a8eb294db4237f06039177ef46a900c505995db8b82c
products:
  - Financial Services
---

# Flexible Hierarchy Summary Rollups Response

Output representation of the paginated summary rollup records for a flexible hierarchy and a rollup type.

## JSON Example




```nolang
{
  "metricDescription": "",
  "metricName": "Credit",
  "nodeMeasureType": "Credit",
  "pagination": {
    "hasNext": false,
    "returnedRecords": 5,
    "totalRecords": 10
  },
  "records": [
    {
      "childAggregateValue": 0,
      "currencyIsoCode": "USD",
      "entityType": "Contact",
      "id": "1hWxx00000008gfEAA",
      "lastModifiedDate": "Tue Sep 15 08:31:13 GMT 2026",
      "nodeId": "1aXxx000000040OEAQ",
      "nodeMeasureUnit": "Currency",
      "nodeName": "FHLOAD-C-06399",
      "nodeValue": 80545,
      "totalValue": 80545
    },
    {
      "childAggregateValue": 0,
      "currencyIsoCode": "USD",
      "entityType": "Contact",
      "id": "1hWxx0000000EcPEAU",
      "lastModifiedDate": "Tue Sep 15 08:31:37 GMT 2026",
      "nodeId": "1aXxx00000004V2EAI",
      "nodeMeasureUnit": "Currency",
      "nodeName": "FHLOAD-C-07299",
      "nodeValue": 63742.16,
      "totalValue": 63742.16
    },
    {
      "childAggregateValue": 0,
      "currencyIsoCode": "USD",
      "entityType": "Contact",
      "id": "1hWxx0000000IWLEA2",
      "lastModifiedDate": "Tue Sep 15 08:32:33 GMT 2026",
      "nodeId": "1aXxx00000004wSEAQ",
      "nodeMeasureUnit": "Currency",
      "nodeName": "FHLOAD-C-08199",
      "nodeValue": 26355.95,
      "totalValue": 26355.95
    },
    {
      "childAggregateValue": 0,
      "currencyIsoCode": "USD",
      "entityType": "Contact",
      "id": "1hWxx0000000HK9EAM",
      "lastModifiedDate": "Tue Sep 15 08:32:26 GMT 2026",
      "nodeId": "1aXxx00000005R6EAI",
      "nodeMeasureUnit": "Currency",
      "nodeName": "FHLOAD-C-09099",
      "nodeValue": 75875.36,
      "totalValue": 75875.36
    },
    {
      "childAggregateValue": 0,
      "currencyIsoCode": "USD",
      "entityType": "Contact",
      "id": "1hWxx0000000KrVEAU",
      "lastModifiedDate": "Tue Sep 15 08:32:49 GMT 2026",
      "nodeId": "1aXxx00000005sWEAQ",
      "nodeMeasureUnit": "Currency",
      "nodeName": "FHLOAD-C-09999",
      "nodeValue": 63810.18,
      "totalValue": 63810.18
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`metricDescription`|String|Description of the rollup metric from the flexible hierarchy configuration. This property isn't returned if no description is configured.|Big, 68.0|68.0|
|`metricName`|String|Display name of the rollup metric from the flexible hierarchy configuration.|Big, 68.0|68.0|
|`nodeMeasureType`|String|Type of rollup that was requested. The value matches a `NodeMeasureType` picklist value on the Flexible Hierarchy Node Summary object.|Big, 68.0|68.0|
|`pagination`|[Flexible Hierarchy Summary Rollup Pagination Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-summary-rollup-details-pagination.md)|Pagination details of the breadth-first window of summary rollup records.|Big, 68.0|68.0|
|`records`|[Flexible Hierarchy Summary Rollup Record Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-summary-rollup-record.md)[]|Summary rollup records on this page, in breadth-first order from the root.|Big, 68.0|68.0|
