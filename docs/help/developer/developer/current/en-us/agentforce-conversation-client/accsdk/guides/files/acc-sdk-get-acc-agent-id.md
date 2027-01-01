---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdee52b13095f0712ad8b9255465311ccd7f8ff704f1188cb77b571a464d6901
title: Untitled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-conversation-client/accsdk/guides/files/acc-sdk-get-acc-agent-id.md
canonical_url: https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-get-acc-agent-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d8b482d3082e3348fa4db1572f09b21d8b3f026bf8ef2ab1e930bc0280bc71a
products:
  - Agentforce
---
## Get Your Employee Agent ID

To deploy a specific Employee Agent via the Web SDK, configure the correct integration user permissions and retrieve the unique identifier for your Agent.

1. From **Setup**, in the **Quick Find** box, enter `Agentforce Agents`, and then select **Agentforce Employee Agent**.
2. Locate the Employee Agent that you want to embed in your external application.
3. Open the Agent record and copy its 18-character Salesforce record ID from the URL. You must provide this `agentId` during the ACC SDK initialization.

---

#### See Also

[Integrate the Agentforce Conversation Client Web SDK](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-integrate.md)
