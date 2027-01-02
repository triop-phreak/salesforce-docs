---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dcbd7164a26e7616305c4467b6eaac55055da4df6b8b5877fc756b8ca4bd872
title: Create Actions from Apex Controller Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-auraenabled/agent-auraenabled.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-auraenabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98a40c7108877c8c8c23399e0a8dfa35cac02cdf96d34a19233d811cb455693a
products:
  - Agentforce
---
# Create Actions from Apex Controller Methods

Quickly create an OpenAPI document for your Apex controller methods and activate the API for use in Agentforce. Deploy the class, the OpenAPI document, and associated metadata to your org’s API catalog. Then create an agent action in Agentforce Builder in your org that’s based on methods in the class.

## Generate an OpenAPI Specification (OAS) for an Apex Class

Salesforce's OpenAPI Specification (OAS) generation feature uses the [Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-overview.html). Agentforce Vibes Extension is an AI-powered extension built using `CodeGen` and `xGen-Code`, secure, custom AI models from Salesforce. This feature generates OpenAPI v3 Specifications for Apex classes that define controller methods annotated with `@AuraEnabled`. You can then deploy the generated OAS to add it to the Salesforce API catalog. The API then becomes available to create custom actions and can be used by Agentforce agents to enhance their capabilities.

## See Also

- [Apex AuraEnabled Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_AuraEnabled.htm)
- [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_AuraEnabled.htm)
- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide)
