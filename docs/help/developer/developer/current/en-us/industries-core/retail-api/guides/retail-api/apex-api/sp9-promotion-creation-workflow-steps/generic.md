---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca657cb57451d5bfc74a3de8e6caefd35ae80fd41ed4204e0bbd5592847a4195
title: Generic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/sp9-promotion-creation-workflow-steps/generic.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/generic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f082de1364117b19cdfed9e9399840dd6d6d528cda2047f7294be15d4c900e3
products:
  - Consumer Goods
---

# Generic

This section provides information about the `mapValues`.

## mapValues

This rule reads the `Maps_To__c ` property of the workflow input structure records in order to map the input attribute described into the output field in the `Maps_To__c` property.

-   Description: Maps values from the input to the output structure without any processing.
-   Classname: Promotion2BoApiCoreWorkflowSteps
-   Method: `mapValues`.

