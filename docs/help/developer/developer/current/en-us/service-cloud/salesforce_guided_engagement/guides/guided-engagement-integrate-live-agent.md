---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc11725dd8c4f84f791f0d22e41f495055af3e4e3212013c236259db1c34eeb4
title: Integrate Chat with Lightning Flow for Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-integrate-live-agent.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-integrate-live-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98f016d980a56493d7588c9c3bddf496c29f2dec89da040688114b86661fbf73
products:
  - Service Cloud
---

# Integrate Chat with Lightning Flow for Service

Customers who chat with you are often looking for quick and immediate resolutions to their problems. Lightning Flow for Service helps your agents provide consistent and efficient service. Agents can view your business processes in context of the customer chat because actions are presented as subtabs of the Chat Transcript primary tab. Agents see the appropriate actions to take right up front, without having to manually search for them.

Lightning Flow for Service supports Chat in Lightning Experience, which uses Omni-Channel routing.

## Steps

1.  Set up your actions.

    Use Flow Builder to create individual flows. Create quick actions, and add them to the record page layout so that they can appear in the component.

2.  Create an Actions & Recommendations deployment.

    In the settings for the Chat channel, specify the actions that agents see by default. Specify which actions you want agents to complete first and last, and whether to auto-launch the first flow in the list. Optionally, select the actions that you want agents to see when they click **Add**.

3.  Create a Lightning console record page.

    1.  In Lightning App Builder, create a record page for the Chat Transcript object using the Console: Pinned Left and Right Sidebars page template.

    2.  Add the Actions & Recommendations component to the left column, and specify the deployment name in component properties.

    3.  Place the Chat Body component in the right column.

## Example

This Chat Transcript page displays the Actions & Recommendations and Chat Body components.

![Screen shot of the Service Console set up with Lightning Flow for Service and Live Agent.](https://developer.salesforce.com/docs/media/guided_engagement_live_agent_runtime.png)

**See Also**

- [_Salesforce Help_: Set Up Chat in Lightning Experience](https://help.salesforce.com/articleView?id=live_agent_intro_lightning.htm)
