---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe25ff393655eecbd357d49a06a070a44c05db6ff929d7bf2d66ac1f2cbe91d0
title: Tenant-Specific API Endpoints
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/your-subdomain-tenant-specific-endpoints.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b40ab731b6f7b164dbd12381f8e906c2a434eb68a0529a3f643fb83065fd19fb
products:
  - Marketing Cloud Engagement
---
# Tenant-Specific API Endpoints

Marketing Cloud Engagement assigns a unique, system-generated subdomain to each of its tenants. A tenant represents your top-level Enterprise account and its business units, your core account, your top-level agency account, or your client account, [depending on your tenant type](https://help.salesforce.com/articleView?id=mktg.mc_overview_tenant_types.htm).

Your subdomain is a 28-character string that begins with the letters `mc`. When your subdomain is appended to API endpoints, it creates endpoints that are unique to your tenant. For security and performance reasons, you must use your tenant-specific endpoint to interact with the APIs.

For example, Northern Trail Outfitters’ tenant has the subdomain `mc563885gzs27c5t9-63k636ttgm`. The endpoint that they use depends on which API they want to interact with.

- To use REST API, they use the endpoint `mc563885gzs27c5t9-63k636ttgm.rest.marketingcloudapis.com`.
- To use SOAP API, they use the endpoint `mc563885gzs27c5t9-63k636ttgm.soap.marketingcloudapis.com`.

## Locate Your Subdomain and Endpoints

Locate your tenant’s endpoints and use them in your API requests. Only your tenant can use your endpoints.

**note:** You can use your tenant-specific subdomain only with the marketingcloudapis.com domain. You can’t use the exacttargetapis.com or exacttarget.com domains.

### API Integrations with an Access Token

For SOAP and REST API integrations that use access tokens for authorization, locate your tenant’s SOAP, REST, and Authentication Base URIs on the API Integration component of packages created in Installed Packages.

### API Integrations with a Username and Password

For SOAP API integrations that use a username and password for authentication, locate your tenant’s SOAP WSDL and SOAP Service Endpoint either under Account Settings in Setup or under User Settings in Cloud Preferences. API User must be enabled.

## See Also

- [Tenant Types](https://help.salesforce.com/articleView?id=mktg.mc_overview_tenant_types.htm)
- [Server-to-Server Integrations](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/integration-s2s-client-credentials.md)
- [Web and Public App Integrations](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/integration-app-auth-code.md)
