---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2e0f2c35e5515290b2c98980a8b53e0a6cf71e11eb641f704fc9c927a2341c3d
title: submitTextClassificationsRequest(textClassificationsRequestInput, llmType)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_OMSAnalytics_submitTextClassificationsRequest.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_submitTextClassificationsRequest.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e394c48b0763e12561f83b96c1304a2c6517e8e18aed6d7fcf6565ed10a95a29
description: Submits a text classification request to Einstein
---
# submitTextClassificationsRequest(textClassificationsRequestInput, llmType)

Submits a text classification request to Einstein

## API Version

59.0

## Requires Chatter

No

## Signature

public static ConnectApi.TextClassificationsOutputRepresentation submitTextClassificationsRequest(ConnectApi.TextClassificationsInputRepresentation textClassificationsRequestInput, String llmType)

## Parameters

textClassificationsRequestInput

Type: [ConnectApi.TextClassificationsInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_text_classification_representation.htm "Text classification information associating classifiers and text to be classified.")

Text classification containing a list of text strings and classifiers. Each text string is classified into classifiers based on analysis.

llmType

Type: List )String)

The large language model that’s used for analysis. Supports Open AI only.

## Return Value

Type: [ConnectApi.TextClassificationsOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications.htm "HTTP headers containing URLs associating text strings and classifications.")

## Example

ConnectApi.TextClassificationsInputRepresentation textClassificationsInputRepresentation = new ConnectApi.TextClassificationsInputRepresentation();
textClassificationsInputRepresentation.textList = textList;
textClassificationsInputRepresentation.classifiers = classifiers;
List < String > requestIds = new List < String > ();