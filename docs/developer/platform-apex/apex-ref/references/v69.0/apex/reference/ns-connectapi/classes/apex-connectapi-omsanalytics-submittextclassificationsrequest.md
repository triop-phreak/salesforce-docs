---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14c4a969a3ad0523ab44b567483acca04ad3c8e089408df0022d69fac8380365
title: submitTextClassificationsRequest(textClassificationsRequestInput, llmType)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-submittextclassificationsrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-submittextclassificationsrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a807b940da9eafea1bedc21992b66e578481ee798aacb69efbf8e143933da522
products:
  - Salesforce Platform
---

# `submitTextClassificationsRequest(textClassificationsRequestInput, llmType)`

Submits a text classification request to Einstein

## API Version

59.0

## Requires Chatter

No

## Signature

`public static ConnectApi.TextClassificationsOutputRepresentation submitTextClassificationsRequest(ConnectApi.TextClassificationsInputRepresentation textClassificationsRequestInput, String llmType)`

## Parameters

- _textClassificationsRequestInput_

    - : Type: [ConnectApi.TextClassificationsInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-text-classification-representation.md)

      Text classification containing a list of text strings and classifiers. Each text string is classified into classifiers based on analysis.

- _llmType_

    - : Type: List )String)

      The large language model that’s used for analysis. Supports Open AI only.

## Return Value

Type: [ConnectApi.TextClassificationsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-text-classifications.md)

## Example


```nolang
ConnectApi.TextClassificationsInputRepresentation textClassificationsInputRepresentation = new ConnectApi.TextClassificationsInputRepresentation();
textClassificationsInputRepresentation.textList = textList;
textClassificationsInputRepresentation.classifiers = classifiers;
List < String > requestIds = new List < String > ();
```

