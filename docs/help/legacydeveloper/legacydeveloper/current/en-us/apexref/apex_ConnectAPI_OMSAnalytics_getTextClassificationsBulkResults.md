---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8fafbf0bbf34ae02ad37b4d94c70ff1dbe37e735e02e840947bf7cc95b626430
title: getTextClassificationsBulkResults(ids)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_OMSAnalytics_getTextClassificationsBulkResults.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_getTextClassificationsBulkResults.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffacee99ac9b86af6a8df99ee4aa4b67bba035f3dbc7fa76119521796285dc92
description: Gets text classification results for request IDs.
---
# getTextClassificationsBulkResults(ids)

Gets text classification results for request IDs.

## API Version

59.0

## Requires Chatter

No

## Signature

public static ConnectApi.TextClassificationsBulkResultsOutputRepresentation getTextClassificationsBulkResults(List<String\> ids)

## Parameters

ids

Type: List(String)

List of request IDs.

## Return Value

Type: [ConnectApi.TextClassificationsBulkResultsOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications_bulk_results.htm "Text classification to get results for multiple text classification request IDs.")

## Example

List <String\> requestIds = new List <String\> ();
        requestIds.add(requestId);
        ConnectApi.TextClassificationsBulkResultsOutputRepresentation output = ConnectApi.OMSAnalytics.getTextClassificationsBulkResults(requestIds);