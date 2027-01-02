---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 613c05d55c7ed2fc6192a6d10a62fff15053e6352eaae5605ab022a5e1508584
title: SuggestedResponseAssessmentService Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/suggestedresponseassessmentservice/apex-healthcloudext-suggestedresponseassessmentservice-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-healthcloudext-suggestedresponseassessmentservice-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae33f89a42b7902f60a167a4e6c751e5929479ace88c88ac96be89b56d6584b1
products:
  - Health
---

# SuggestedResponseAssessmentService Methods

The following are methods for `SuggestedResponseAssessmentService`.

- **[processPastAssessmentResponses](#processpastassessmentresponses)**


    Calls the PreviousAssessmentResponses Connect API to retrieve suggestions based on prior responses.

- **[processSuggestedResponses](#processsuggestedresponses)**


    Calls the prompt service to get the suggested responses.

- **[mergeSuggestedResponses](#mergesuggestedresponses)**


    Merges suggestion from both sources.

## `processPastAssessmentResponses`

Calls the PreviousAssessmentResponses Connect API to retrieve suggestions based on prior responses.

### Signature

`public healthcloudext.SuggestedResponseAssessmentService processPastAssessmentResponses(healthcloudext.SuggestedResponseAssessmentService request)`


### Parameters

**input:** Type: Map\<String,String>

A map of key-value pairs that contains assessment details provided as input from Integration Procedure.

**output:** Type: Map\<String,String>

A map output that is sent back to Integration Procedure.

**options:** Type: Map\<String,String>

Configuration options from Integration Procedure.

## `processSuggestedResponses`

Calls the prompt service to get the suggested responses.

### Signature

`public healthcloudext.SuggestedResponseAssessmentService processSuggestedResponses(healthcloudext.SuggestedResponseAssessmentService request)`


### Parameters

**input:** Type: Map\<String,String>

A map of key-value pairs that contains assessment details provided as input from Integration Procedure.

**output:** Type: Map\<String,String>

A map output that is sent back to Integration Procedure.

**options:** Type: Map\<String,String>

Configuration options from Integration Procedure.

## `mergeSuggestedResponses`

Merges suggestion from both sources.

### Signature

`public healthcloudext.SuggestedResponseAssessmentService mergeSuggestedResponses(healthcloudext.SuggestedResponseAssessmentService request)`


### Parameters

**input:** Type: Map\<String,String>

A map of key-value pairs that contains assessment details provided as input from Integration Procedure.

**output:** Type: Map\<String,String>

A map output that is sent back to IP.

**options:** Type: Map\<String,String>

Configuration options from Integration Procedure.
