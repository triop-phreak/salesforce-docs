---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d979acf950f395a79e85e6992a9eceef0f96a656be2db7f1f70a8f5b45e656
title: Create Agent Users with a Custom Profile (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_agent_users_with_a_custom_profile_71644.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_agent_users_with_a_custom_profile_71644.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c46e768f75b595d12d3e55dbb01ac367ff97b89d6d6e52fef98aa3c8a720993
description: When you get started with Multiplay Subscription Management, the recommended default configuration sets you up to create agent users with the Service Agent profile. In your org, workflows are executed based on the permissions associated with that profile. However, depending on your business requirements, you might want to associate a different profile with the agent users in your org. Here's how you can do that.
products:
  - Communications
release: "264"
---
# Create Agent Users with a Custom Profile (Managed Package)

When you get started with Multiplay Subscription Management, the recommended default configuration sets you up to create agent users with the Service Agent profile. In your org, workflows are executed based on the permissions associated with that profile. However, depending on your business requirements, you might want to associate a different profile with the agent users in your org. Here's how you can do that.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To associate a custom profile with agent users:

1. Create the profile that you want to use, if required.
    1. In **Quick Find**, enter Profiles and then click **Profiles**.
    2. Click **New Profile**.
    3. Select the profile that you want to clone to create a new profile. It is recommended that you select the System Administrator, because this profile has all the permissions required to run the workflows.
    4. Enter a name for the new profile and then click **Save**.
    5. On the Profile Details page, you can update the profile as required. If you need to make changes to permissions, keep in mind that your changes could have an impact on workflows that agents might need to run. Keep changes to a minimum and test the impact of the changes on an agent user before applying the profile to multiple users.
2. Create a custom metadata record to provide the record ID of the new profile. Creating this custom metadata record allows the Multiplay Subscription Management workflows to be executed by users associated with the specified profile.
    1. In **Quick Find**, enter Custom metadata and click **Custom metadata types**.
    2. On the All Custom Metadata Types page, go to **VPL Metadata Config** and click **Manage Records**.
    3. On the VPL Metadata Config page, click **New**.
    4. In **Quick Find**, enter Profiles and right click **Profiles** to open it in a separate browser tab or window.
    5. In the Profiles page, click the profile that you want to use for agent users.
    6. Copy the record ID from the end of the profile URL.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note When you view the profile in Lightning Experience, you might notice that the record ID appears to begin with "2F00e6..." Disregard the "2F" that is prepended to the record ID whenever you need to provide the record ID. This isn't part of the record ID. Record IDs for profiles start with "00e".
    7. Switch back to the VPL Metadata Config Edit page and in **Label**, paste the copied record ID
    8. In **VPL Metadata Config Name**, enter a name for this record.
    9. In **VPL Config Value**, enter Agent. Make sure that you enter this value as-is. This is the value Multiplay Subscription Management looks for to allow users with the associated profile to execute workflows.
3. Create agent users and associate the profile that you want to use.
    1. In **Quick Find**, enter Users and then click **Users**.
    2. Click **New User**.
    3. Enter all the required information.
    4. In **User License**, select **Salesforce**.
    5. In **Profile**, select the profile for which you created the custom metadata record.
    6. In **Role**, select **Advisor** or **Supervisor**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note The role you select here determines the level of access that the user has to perform various workflows. You can create and assign different roles to agent users. In that case, ensure that you update the SFI-AccessCheckMatrix with the new roles. The SFI-AccessCheckMatrix is used in the SFI-AccessBasedOnRoles Integration Procedures, which is used in many workflows to determine if a user is permitted to perform a workflow for a given subscription. By default, users with the role Advisor and Supervisor are permitted to perform workflows.
    7. Click **Save**.
4. Reset the agent user's password.
    
    When you create a new user, an email with an activation link is sent to the user's email ID. The user clicks the link to activate their account and set their password.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)
    
    Tip
    
    If you want to create a dummy agent user for testing purposes, ensure that you don't provide an email ID that is already in use in the org. You can provide a dummy email ID. In that case, you can use the Developer Console to set the user's password.
5. Verify that you can log in as the agent user and run the workflows.