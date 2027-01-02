---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d51803b17fb5ee132a42ee075d3c7769cedf88f0e2207b220849da3895d1bcb7
title: Identity Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/identity-verification/identity-verification-api-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/identity-verification-api-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0f8f8a14428e5daa2744317dca2077b016eb3d257df8d7ea26bb679a05f194
products:
  - Health
---

# Identity Verification

Use these resources to verify the caller's identity. For example, the call center agent can ask the person to confirm their social security number, birth date, insurance details, or driver’s license number.

The person contacting the call center could be a patient, a parent or guardian if the patient’s a minor, the authorized representative of a patient, or a provider. No matter who the caller is, if they want sensitive information, an agent must verify the caller’s identity first. If the inquiry concerns information in the public domain (for example, the location of a hospital), then verification isn’t required.

Available resources are:

|Resource|Description|
|--------|-----------|
|[/connect/identity-verification/build-context/${processDefinitionName}](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-build-verification-context.md)|Build the context required to perform identity verification.|
|[/connect/identity-verification/verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-identity-verification.md)|Verify the caller's identity.|
|[/connect/identity-verification/search](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-search-identity-record.md)|Search the Salesforce record to verify a caller’s identity.|

-   **[Build Identity Verification Context](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-build-verification-context.md)**  


    Build the context required to perform identity verification.

-   **[Identity Verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-identity-verification.md)**  


    Verify the caller's identity.

-   **[Identity Verification Search](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-search-identity-record.md)**  


    Search the Salesforce record to verify a caller’s identity.


