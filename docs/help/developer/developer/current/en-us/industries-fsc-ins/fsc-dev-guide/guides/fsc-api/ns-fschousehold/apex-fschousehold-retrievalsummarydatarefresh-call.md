---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d691342c2804435eabf69dca7d6335a06277c4f5852b77096230134dcccf007
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-fschousehold-retrievalsummarydatarefresh-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fschousehold-retrievalsummarydatarefresh-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f8325ab6ad939a792320c2878e8dfef0cfbb26970236b294783c9e1da9e6725
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available RetrievalSummaryDataRefresh actions and passes arguments to that action.

## Signature

`public Map<String,Object> call(String action, Map<String,Object> args)`



## Parameters

- action

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      The action to call. The value must be one of these action names:

      -   `refreshRetrievalSummaryData`—Refreshes the data of the retrieval summary definition name and account ID.
      -   `fetchLastRefreshDetails`—Fetches the last refresh date of the retrieval summary definition name and account ID.

- args

    - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

      The first three keys must be input, output, and options. The required keys under input depend on the method the action invokes. None of the actions require input, so for all actions, provide empty input, output, and options keys. Input and output are required. Input must have `AccountId` and `RetrievalSummaryDefinitionDeveloperName`. The output can be empty, but it can’t be null.

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action. See the parameter descriptions.

## Usage

To use this method in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

