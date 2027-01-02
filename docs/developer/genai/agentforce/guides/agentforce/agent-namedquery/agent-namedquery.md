---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 564b8d471d4e4f952011dd43501626412f6b0d1e0aebcd7f87b329f919b505c7
title: Create Actions from Named Query API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-namedquery/agent-namedquery.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-namedquery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22a5f9558c353b71f8002f6d63f9986323dc1bb5b9ce620b86d85aabf9b5ba63
products:
  - Agentforce
---
# Create Actions from Named Query API

| USER PERMISSIONS NEEDED                                 |                                                                             |
| ------------------------------------------------------- | --------------------------------------------------------------------------- |
| To work with Named Query API:                           | **Allows users to create, read, update and delete Named Query API records** |
| To use an agent with actions based on Named Query APIs: | Either **View Developer Name** or **View Setup and Configuration**          |

With Named Query API, you can create custom SOQL queries (Named Query APIs) in Setup, then expose them as agent actions in Agent Creator.

## Use Named Query APIs as Agent Actions

Create and save Named Query APIs to make them available as agent actions. See [Named Query API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_named_query.htm) in the _REST API Developer Guide_.

After you create a Named Query API, it appears in **Setup** > **[API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_view_apis.htm&type=5)**. You must manually activate the Named Query APIs in the API Catalog to make them available as agent actions.

To access a Named Query API in Agent Creator, follow these steps.

1. From Setup, in the Quick Find box, enter `assets`, and then select **Agentforce Assets**.
2. Click **Actions** in the Agentforce Asset Library.
3. Click **New Agent Action**.
4. Select **API** from Reference Action Type.
5. Select **Salesforce Named Query API** from Reference Action Category.
6. Select an action from Reference Action.

**note:** Users executing named queries must have read access to the data being queried.
