---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5fccd7160f0f5c80fc6aab7fd0603f068979df90d3ec5ffb698bfb75ed6eb4a
title: Methods for Omni-Channel in Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/omnitoolkitapi/sforce-api-console-methods-lightning-omnitoolkitapi.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning-omnitoolkitapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9ab24043da81810128ff187b0e771babef3464b747e60b0db5db88b4a9b5424
products:
  - Service Cloud
---

# Methods for Omni-Channel in Lightning Experience

Omni-Channel lets your call center route any type of incoming work item to the most qualified, available agents.

For more information about Omni-Channel, see *Omni-Channel for Administrators* in Salesforce Help.

-   **[acceptAgentWork for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-acceptagentwork.md)**  


    Accepts a work item that’s assigned to an agent.

-   **[closeAgentWork for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-closeagentwork.md)**  


    Changes the status of a work item to *Closed* and removes it from the list of work items in the Omni-Channel utility.

-   **[declineAgentWork for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-declineagentwork.md)**  


    Declines a work item that’s assigned to an agent.

-   **[getAgentWorkload for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-getagentworkload.md)**  


    Retrieves an agent’s currently assigned workload. Use this method to reroute work to available agents.

-   **[getAgentWorks for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-getagentworks.md)**  


    Returns a list of work items that are assigned to an agent and open in the agent’s workspace.

-   **[getServicePresenceStatusChannels for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-getservicepresencestatuschannels.md)**  


    Retrieves the service channels that are associated with an Omni-Channel user’s current presence status.

-   **[getServicePresenceStatusId for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-getservicepresencestatusid.md)**  


    Retrieves an agent’s current presence status.

-   **[login for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-login.md)**  


    Logs an agent in to Omni-Channel with a specific presence status.

-   **[logout for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-logout.md)**  


    Logs an agent out of Omni-Channel.

-   **[lowerAgentWorkFlag for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-loweragentworkflag.md)**  


    Lowers a flag for this agent work item.

-   **[raiseAgentWorkFlag for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-raiseagentworkflag.md)**  


    Raises a flag for this agent work item.

-   **[setServicePresenceStatus for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/omnitoolkitapi/sforce-api-console-lightning-setservicepresencestatus.md)**  


    Sets an agent's presence status to a status with a particular ID. If the specified agent is not already logged in, we log in the agent with the presence status. This method removes the need for you to make more calls.


