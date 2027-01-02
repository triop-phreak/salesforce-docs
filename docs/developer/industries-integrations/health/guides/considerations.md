---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7e3738f0b2f60dd1332c3791e8d48f5b13781391e870856406c1db81772ab55
title: Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/health/guides/considerations.md
canonical_url: https://developer.salesforce.com/docs/industries/health/guide/considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 230b122fe9034cc79b333695ce11b594332d1fa8bd77d69e5d574b63a6ed0470
products:
  - Health
---
# Considerations

Keep these considerations in mind when using Salesforce Healthcare API.

- The expected response time when calling the Healthcare API is approximately 3 seconds.

  **important:** Salesforce recommends limiting the number of concurrent requests in your org to five. If you exceed this number, the API request can fail.

- Salesforce doesn't support FHIR semantic validation (codeset validation). The system calling the API is expected to send the right FHIR codes. For example, for the Procedure resource, the system should send the right CPT codes in the payload.
- The format of SMART on FHIR scopes is not supported because Salesforce doesn't allow usage of wildcard characters in the OAuth Scopes.
