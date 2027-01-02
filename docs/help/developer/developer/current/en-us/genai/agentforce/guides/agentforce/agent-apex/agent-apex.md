---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a86e96c5f04e8d9e598e36760818b15012ad933dddebf77a13badaecf01868e
title: Build Custom Agent Actions using Apex REST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-apex/agent-apex.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 544f71639305ae3ffed9732a02195a14a6cfe4c295fed3a7cfa144b4277e611b
products:
  - Agentforce
---
# Build Custom Agent Actions using Apex REST

Use generative AI to quickly create an OpenAPI document for your Apex REST class and activate the API for use in Agentforce. Deploy the class, the OpenAPI document, and associated metadata to your org’s API catalog. Then create an agent action in Agentforce Builder in your org that’s based on methods in the class.

## Generate an OpenAPI Specification (OAS) for an Apex REST Class

Salesforce's OpenAPI Specification (OAS) generation feature uses the [Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-overview.html). Agentforce Vibes Extension is an AI-powered extension built using `CodeGen` and `xGen-Code`, secure, custom AI models from Salesforce. This feature generates OpenAPI v3 Specifications for Apex classes that define a REST resource. You can then deploy the generated OAS to add it to the Salesforce API catalog. The API then becomes available as custom actions and can be used by Agentforce agents to enhance their capabilities.

## Terms of Use

See these [Additional Terms of Use](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-termsofuse.html).

## See Also

- [Exposing Apex Classes as REST Web Services](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest.htm)
- [Apex REST Code Samples](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_rest_code_samples.htm)
- _Salesforce Help_: [API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog.htm&type=5)
- _Trailhead_: [Apex Fundamentals for Developers](https://trailhead.salesforce.com/content/learn/modules/apex-fundamentals)
- _Trailhead_: [Apex Integration Services](https://trailhead.salesforce.com/content/learn/modules/apex_integration_services)
- _OpenAPI_: [OpenAPI Specification 3.0.0](https://spec.openapis.org/oas/v3.0.0.html)
