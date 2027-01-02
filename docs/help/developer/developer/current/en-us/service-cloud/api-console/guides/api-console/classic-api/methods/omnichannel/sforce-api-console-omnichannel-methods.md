---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dac4b315e6b7e2e423113709d0a31550ee490524cfa89e4159a46fbbab17ab1
title: Methods for Omni-Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/omnichannel/sforce-api-console-omnichannel-methods.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-omnichannel-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9909dabe6d74a6ed9a3af743e69669286cf4790c76ba7ac597f6618182ea0168
products:
  - Service Cloud
---

# Methods for Omni-Channel

Omni-Channel is a comprehensive customer service solution that lets your call center route any type of incoming work item—including cases, chats, phone calls, or leads—to the most qualified, available agents in your organization. Omni-Channel provides a customizable customer service solution that integrates seamlessly into the Salesforce console and benefits your customers and support agents.

For more information on Omni-Channel, see *Set Up Omni-Channel*.

-   **[acceptAgentWork](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-acceptagentwork.md)**  


    Accepts a work item that’s assigned to an agent. Available in API versions 32.0 and later.

-   **[closeAgentWork](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-closeagentwork.md)**  


    Changes the status of a work item to “Closed” and removes it from the list of work items in the Omni-Channel widget. Available in API versions 32.0 and later.

-   **[declineAgentWork](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-declineagentwork.md)**  


    Declines a work item that’s assigned to an agent. Available in API versions 32.0 and later.

-   **[getAgentWorks](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentworks.md)**  


    Returns a list of work items that are currently assigned to an agent and open in the agent’s workspace. Available in API versions 32.0 and later.

-   **[getAgentWorkload](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getagentworkload.md)**  


    In API version 35.0 and later, we can retrieve an agent’s currently assigned workload. Use this method for rerouting work to available agents.

-   **[getServicePresenceStatusChannels](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getservicepresencestatuschannels.md)**  


    Retrieves the service channels that are associated with an Omni-Channel user’s current presence status. Available in API versions 32.0 and later.

-   **[getServicePresenceStatusId](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getservicepresencestatusid.md)**  


    Retrieves an agent’s current presence status. Available in API versions 32.0 and later.

-   **[login](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-login.md)**  


    Logs an agent into Omni-Channel with a specific presence status. You also can use this method to reconnect to Omni-Channel after a connection error. Available in API versions 32.0 and later.

-   **[logout](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-logout.md)**  


    Logs an agent out of Omni-Channel. Available in API versions 32.0 and later.

-   **[setServicePresenceStatus](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setservicepresencestatus.md)**  


    Sets an agent's presence status to a status with a particular ID. In API version 35.0 and later, we log the user into presence if that user is not already logged in, so you don’t have to make additional calls. You also can use this method to reconnect to Omni-Channel after a connection error.

-   **[Methods for Omni-Channel Console Events](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-omnichannel-methods-events.md)**  


    JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. In addition to the standard methods for console events, there are a few events that are specific to Omni-Channel. These events apply to Salesforce Classic only.


