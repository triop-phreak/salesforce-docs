---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c34918a0dc590e17d703d4ce9a20a465c19972a915f4d665d6c2c7c42eb2ccb0
title: Set up Chat in the Utility Self Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_set_up_chat_in_the_utility_self_serveportal_300348.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_chat_in_the_utility_self_serveportal_300348.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3c353d67f70e425cab2757f48369aba4ac1eb92d520d8da8f496d954e3a8659
description: Add the chat feature to the Utility Self Service Portal to enable your customers to chat with service agents in real time.
products:
  - Energy and Utilities
release: "264"
---
# Set up Chat in the Utility Self Service Portal

Add the chat feature to the Utility Self Service Portal to enable your customers to chat with service agents in real time.

Before You Begin

The chat feature requires both Contact Center Console and the Utilities Self-Serve Portal. To set up Contact Center Console, see:

- [Set Up Energy & Utilities Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_t_get_started_with_energyutilities_contact_centerconsole_283385.htm&release=264.0.0&type=5 "Setting up Energy & Utilities Contact Center Console requires that you configure your Salesforce Org, download and deploy Console components, and configure permissions.")
- [Set up Chat in Energy & Utilities Contact Center Console](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_chat_in_energyutilities_contact_centerconsole_286485.htm&release=264.0.0&type=5 "Set up the chat in your Energy & Utilities Contact Center Console and Utility Self Service Portal to allow customers to chat with service agents in real time or offline.")

To set up chat in the Utility Self Service Portal, follow these steps:

1. From **Setup**, enter All Sites in the **Quick Find** box, then select **All Sites**.
2. To open the portal in Experience Builder, click **Builder** next to the **Self Service Portal**.
3. Open the pages menu and select the page you wish to add the chat feature to. For example, Overview.
4. In **Components**, search for Embedded Service Chat.
5. Drag and drop the **Embedded Service Chat** component in the body of the portal.
6. In the **Embedded Service Chat** component, under **Chat Deployment**, select the correct agent group name.
    
    For example, select **sfiEnergySelfServiceChatAgents**.
7. In **Settings**, perform these steps:
    
    - Select **Security & Privacy**.
    - In **CSP Errors** section, click **Allow URL** for any visible chat URLs.
    
    ![CSP Errors under Security & Privacy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/ssp_chat_setup_securityprivacy.png)
8. In Salesforce Setup, enter cors in the **Quick Find** box, then select **CORS**.
9. Click **New** in **Allowed Origins List**.
10. In **Original URL Pattern**, enter https://<myDomain>.livepreview.salesforce-communities.com