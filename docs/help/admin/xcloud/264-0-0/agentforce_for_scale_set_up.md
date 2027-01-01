---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9fd7f0f1d22bf11dd982dcca2ec049d46af9f3efbc67c1c47006c8f4b01c0ad
title: Set Up Agentforce for Scale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/agentforce_for_scale_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.agentforce_for_scale_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a84a388651e19f109269c2e2b582f7230174b4af3ef16a06a90b4a178dccffbe
description: Configure and activate Agentforce for Scale to use AI-powered performance analysis in Scale Test, Scale Center, and ApexGuru.
products:
  - Cross Cloud
release: "264"
---
# Set Up Agentforce for Scale

Configure and activate Agentforce for Scale to use AI-powered performance analysis in Scale Test, Scale Center, and ApexGuru.

Before setting up Agentforce for Scale, confirm that your org has:

- A Scale Center or Scale Test license
- The **PlatformAiAppDevAddOn** SKU, which includes the AgentforceScale org and user permissions
- The Foundations add-on, which enables Agentforce Platform features

1. Turn on Einstein.
    1. From Setup, in the Quick Find box, enter Einstein Setup, then select **Einstein Setup**.
    2. Set the **Turn on Einstein** toggle to **On**.
2. Turn on Agentforce.
    1. From Setup, in the Quick Find box, enter Agentforce Agents, then select **Agentforce Agents**.
    2. Set the global **Agentforce** toggle in the top-right corner to **On**.
3. Assign the required permission set license and permission set to each user.
    1. From Setup, go to **Users**, then click **Users**.
    2. Select a user, then click **Permission Set License Assignments** and add **Agentforce Platform Developer and Admin**.
    3. For the same user, click **Permission Sets** and add **Agentforce Developer and Admin Tools**.
4. From the **Agentforce Agents** page, enable **Setup with Agentforce**.
    
    Setup with Agentforce enables the Agentforce button on performance-related setup pages, including Scale Test and Scale Center.
5. In Agent Builder, create and activate Agentforce for Scale.
    1. From the **Agentforce Agents** page, click **New Agent**.
    2. Select the **Agentforce for Scale** template, then click **Next**.
    3. Click **Activate**. If activation warnings appear, click **Ignore and Activate** to complete the deployment.
6. Manage employee agent access.
    
    To give users access to an Agentforce Employee agent, add the agent to a permission set or profile in Setup.
    
    1. From Setup, in the Quick Find box, enter **Permission Sets**, then select **Permission Sets**. Or, enter **Profiles**, and then select **Profiles**.
    2. Select a permission set or profile.
    3. Edit the **Enabled Agent Access** settings.
    4. Select the Agentforce Employee agents that you want to give users access to, and then click **Save**.