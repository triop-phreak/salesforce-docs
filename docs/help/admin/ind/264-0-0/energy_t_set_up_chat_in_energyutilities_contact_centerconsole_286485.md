---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e878a0d04f1eddca24c36e3207961ef48a02797c39c14a8ce3997d75f998b11
title: Set up Chat in Energy & Utilities Contact Center Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_set_up_chat_in_energyutilities_contact_centerconsole_286485.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_chat_in_energyutilities_contact_centerconsole_286485.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67c712947305591ed5c6e7110904c158be256b9c83fd8a69f7134e2b4d5524a5
description: Set up the chat in your Energy & Utilities Contact Center Console and Utility Self Service Portal to allow customers to chat with service agents in real time or offline.
products:
  - Energy and Utilities
release: "264"
---
# Set up Chat in Energy & Utilities Contact Center Console

Set up the chat in your Energy & Utilities Contact Center Console and Utility Self Service Portal to allow customers to chat with service agents in real time or offline.

Before You Begin

The chat feature requires both Contact Center Console and the Utilities Self-Serve Portal. To set up the Utility Self Service Portal, see [Get Started with Utility Self Service Portal](https://help.salesforce.com/s/articleView?id=ind.energy_t_get_started_with_utility_self_serve_portal_298985.htm&release=264.0.0&type=5 "Setting up the Energy & Utilities Utility Self Service Portal requires that you configure your Salesforce org, download and deploy required components, and configure permissions.")

1. Enable the Chat User feature license:
    1. In Setup, enter Users in the **Quick Find** box, then select **Users**.
    2. Select a user from the list view.
    3. On the User Detail page, select the **Chat User** checkbox.
    4. Save your changes.
2. In the Setup menu (where you would access Salesforce Setup), select **Service Setup**.
3. In **Recommended Setup**, click the **View All** link.
4. Enter Chat in the search box then select **Chat with Customers**.
5. Click **Start**.
6. Enter a **Queue Name**, an agent group name in **Name This Group**, then select yourself as a member from the list and click **Next**.
7. Set the **Priority** of the chat to 1 to give it the highest priority, then click **Next**.
8. Set the **Work Item Size** and **Agent Capacity**, then click **Next**.
    
    For example, to set agents to handle a maximum of 4 chats at the same time, enter 1 in **Work Item Size** and 4 in **Agent Capacity**.
9. In **Website URL**, paste the Self Service Portal URL, then click **Next**.
    
    To find your Self Service Portal URL:
    
    1. From **Setup**, enter All Sites in the **Quick Find** box, then select **All Sites**.
    2. Copy the Self Service Portal URL up to `/service`. For example, `https://<MyDomainName>.my.site.com`.
10. Select **Service** to link the chat with cases and contacts, then click **Next**.
11. To create a support form that lets your customers log a case when your service agents are off-duty, follow these steps:
    
    - Set **Offline Support** to **On**.
    - In **Set Case Fields**, select the fields for display in the support form.
        
        You can add or remove fields, and even choose the order in which they appear on the support form.
    - Click **Next**.
    
    After the chat is created, a Salesforce displays a chat code snippet.
12. Copy the code snippet using **Copy to Clipboard**. Use the snippet to embed the chat in the Utility Self Service Portal. If you need to retrieve the code snippet later, go to **Embedded Service Deployments** in Setup and find the chat app there.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note The code snippet acts as a connector between the Utility Self Service Portal and the Contact Center Console. This ensures that utility customers using the Self-Serve Portal can send and receive messages to the service agents using the Console.
13. To finish setting up the Chat with Customers feature, click **Next**, then **Done**.

A chat box is now available in the org. However, to use the chat box, you must enable it in Energy & Utilities Contact Center Console and Utility Self Service Portal.

## Enable Chat in Energy & Utilities Contact Center Console

Enable the chat feature in the Energy & Utilities Contact Center Console application to allow customers to chat with your service agents in real time or offline.

1. From **Setup**, enter App Manager in the **Quick Find** box, then select **App Manager**.
2. On the **Energy Utility Console** app, click **Edit**.
3. Under **App Settings**, select **Utility Items**.
4. Click **Add Utility Item**.
5. Enter Omni in the search box, then select **Omni-Channel**.
    
    ![Add the Omni-Channel utility item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/console_chat_enable_omnichannel.png)
6. Click **Save**.
7. To display the chat feature with the Omni-Channel utility item set up chat in the Utility Self Service Portal. See [Set up Chat in the Utility Self Service Portal](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_chat_in_the_utility_self_serveportal_300348.htm&release=264.0.0&type=5 "Add the chat feature to the Utility Self Service Portal to enable your customers to chat with service agents in real time.").