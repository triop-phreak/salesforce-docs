---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c2b8af780457616ffab09cf014fdd4617628ef44d9c8abc9ad07b8b78cb7646
title: Get Started with API Catalog Connect REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/api-catalog/api-catalog-connectapi/guides/get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/api-catalog-connectapi/guide/get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7efd7a5a4de4cb425846ea922074bbdeb508e88088c2010394f76a0db820c9aa
products:
  - Salesforce Platform
---
# Get Started with API Catalog Connect REST API

Salesforce API Catalog Connect REST API organizes and simplifies programmatic management of REST APIs and Model Context Protocol (MCP) servers in your org. Use the REST API resource to retrieve REST API details, versions, and operations without knowing an API's source. You can also manage MuleSoft Anypoint connections and register external MCP servers or create custom Salesforce-hosted MCP servers.

## Considerations

- The supported REST API sources are MuleSoft Anypoint, Connect APIs, Heroku, Apex REST, Aura Enabled methods, External Services, Commerce, and Named Query API.
- Not every supported REST API source supports deletion. You can delete APIs and versions from MuleSoft Anypoint, Heroku, Apex REST, Aura Enabled methods, External Services, and Commerce. To delete a Named Query API, use Setup. Other sources return a 400 error.
- Delete operations aren't idempotent. The REST API, REST API-version, and connection delete operations return 404 on a repeat request.
- `/api-catalog/apis` remains supported for existing integrations. For new integrations, use `/api-catalog/rest-apis`. IDs returned by the two resources aren't interchangeable.
- Fetching an external MCP server doesn't persist changes. `POST /mcp-servers/{id}/fetch` returns a read-through view of available assets and locally stored overrides.
- Connection responses don't include secrets.

For information about using Connect REST API, see
[Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm).

For information about using API Catalog through the UI, see
[API Catalog for Salesforce Help](https://help.salesforce.com/s/articleView?id=platform.api_catalog.htm).
