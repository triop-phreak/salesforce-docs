---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8606ad5a53c9e258e6809382a0fd833a03625c55988644f98dc8fd73a7e59f18
title: getTextClassificationsBulkResults(ids)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-gettextclassificationsbulkresults.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-gettextclassificationsbulkresults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66ca2417c237cf5edfdec03df4688121a52443cf7b659f5b08d1c6d875109285
products:
  - Salesforce Platform
---

# `getTextClassificationsBulkResults(ids)`

Gets text classification results for request IDs.

## API Version

59.0

## Requires Chatter

No

## Signature

`public static ConnectApi.TextClassificationsBulkResultsOutputRepresentation getTextClassificationsBulkResults(List<String> ids)`

## Parameters

- _ids_

    - : Type: List(String)

      List of request IDs.

## Return Value

Type: [`ConnectApi.TextClassificationsBulkResultsOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-text-classifications-bulk-results.md)

## Example


```apex
List <String> requestIds = new List <String> ();
        requestIds.add(requestId);
        ConnectApi.TextClassificationsBulkResultsOutputRepresentation output = ConnectApi.OMSAnalytics.getTextClassificationsBulkResults(requestIds);
```

