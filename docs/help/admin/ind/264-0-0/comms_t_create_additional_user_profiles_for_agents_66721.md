---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81478534fd9af13d60d6fd24b90630968a16c89f038a820d3ae9b10f3730c07e
title: Create Additional User Profiles for Agents in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_additional_user_profiles_for_agents_66721.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_additional_user_profiles_for_agents_66721.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a3b96f309c60689a16bca105b20cd6b16d283d0ab2164cb829808bee4ab63f0
description: Create your own user profiles for agents that match the default user profile. You must also create or update the VPL metadata for the user profile to ensure that the profile can run workflows.
products:
  - Communications
release: "264"
---
# Create Additional User Profiles for Agents in Multiplay Subscription Management (Managed Package)

Create your own user profiles for agents that match the default user profile. You must also create or update the VPL metadata for the user profile to ensure that the profile can run workflows.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Create User Profiles

To create your own user profiles for agents:

1. Go to **Setup**.
2. In **Quick Find**, enter Profiles and then under **Users** click **Profiles**.
3. On the Profiles page, click **New Profile**.
4. New profiles are created based on an existing user profile. In **Existing Profile**, select **System Administrator**.
5. In Profile Name enter Service Agent. This is the profile that you'll assign to agents when you create agent users later on.
6. Click **Save**.
    
    The Profile details page displays all the permissions of the new profile. While you can edit the Service Agent profile on this page, it is recommended that you retain all the default settings. Modifying the permissions of this profile could result in agents being unable to complete certain workflows.

## Create New Metadata for the Service Agent Profile

The profile that grants permissions to service agents also needs metadata.

1. Go to **Setup**.
2. In **Quick Find**, enter Custom metadata and click **Custom Metadata Types**.
3. Go to **VPL Metadata Config** and click **Manage Records**.
4. On the VPL Metadata Config page, click **New**.
5. In **Quick Find**, enter Profiles and right click **Profiles** to open it in a separate browser tab or window.
6. In the Profiles page, click the profile that you created for service agents.
7. Copy the record ID from the end of the profile URL.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    When you view the profile in Lightning Experience, you might notice that the record ID appears to begin with "2F00e6..." Disregard the "2F" that is prepended to the record ID whenever you need to provide the record ID. This isn't part of the record ID. Record IDs for profiles start with "00e".
8. Switch back to the VPL Metadata Config page and in **Label**, paste the copied characters.
9. In **VPL Config Value**, enter Agent.
10. In **VPL Metadata Config Name**, enter the name of your profile.
11. Click **Save**.

## Update the Existing Metadata for the Service Agent Profile

Use the record ID of the profile you created for service agents to update its metadata.

To go to the Setup Home page, click the gear icon labeled **Setup** and then click **Setup**

1. In **Quick Find**, enter Custom metadata and click **Custom Metadata Types**.
2. Go to **VPL Metadata Config** and click **Manage Records**.
3. On the VPL Metadata Config page, go to **Service\_Agent** and click **Edit**.
4. In **Quick Find**, enter Profiles and right click **Profiles** to open it in a separate browser tab or window.
5. In the Profiles page, click the profile that you created for service agents.
6. Copy the record ID from the end of the profile URL.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    When you view the profile in Lightning Experience, you might notice that the record ID appears to begin with "2F00e6..." Disregard the "2F" that is prepended to the record ID whenever you need to provide the record ID. This isn't part of the record ID. Record IDs for profiles start with "00e".
7. Switch back to the VPL Metadata Config Edit page and in **Label**, paste the copied characters.
8. Click **Save**.