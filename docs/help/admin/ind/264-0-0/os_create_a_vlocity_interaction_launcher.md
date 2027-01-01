---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2afce498e7655ad4a2343b1e9d3f56b9911bb70ae1ecb3b21ea2142462d56df9
title: Create a Vlocity Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_a_vlocity_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_a_vlocity_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5cab95f1dd2ab279b045b27cb4de2d416e7526f2fe83d6327e4e308eab2c26d
description: Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. For example, a customer service agent may launch a search to verify the information for the primary contact of an account. Once verified, the customer agent launches the interaction console tab to see a 360-degree view of that contact's interaction history, access all available actions, take notes about the interaction, and complete, cancel, or resume the interaction.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Vlocity Interaction Launcher

Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. For example, a customer service agent may launch a search to verify the information for the primary contact of an account. Once verified, the customer agent launches the interaction console tab to see a 360-degree view of that contact's interaction history, access all available actions, take notes about the interaction, and complete, cancel, or resume the interaction.

See [Access Actions and Manage Interactions with the Vlocity Interaction Wrapper](https://help.salesforce.com/s/articleView?id=ind.os_access_actions_and_manage_interactions_with_the_vlocity_interaction_wrapper.htm&release=264.0.0&type=5 "Customer Interactions support accessing all available actions on a customer interaction and completing, canceling, or resuming customer interactions with the Vlocity Interaction Wrapper component.").

Before You Begin

You must first download and install the Vlocity Interaction Launcher DataPack. See [Download and Install an Interaction Launcher DataPack](https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5 "Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.").

1. In your org, go to the Vlocity Interaction Launcher app. Clone an existing widget or click the **New** button to create a new widget.
2. In the **Record Type** field:
    
    - Select **Object Based** to retrieve a search request and search response from specified fields of an sObject, such as Account. See [Configure Object-Based Widget Properties for the Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_configure_object_based_widget_properties_for_the_interaction_launcher.htm&release=264.0.0&type=5 "Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. Configure an object-based widget for your Interaction launcher to retrieve a search request and search response from specified fields of an sObject, such as Account.").
    - Select **Class Based** to enable an Apex class to retrieve a search request and search response. See [Create a Class-Based Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_a_class_based_interaction_launcher.htm&release=264.0.0&type=5 "Create a class-based interaction launcher, which uses an Apex class to get a search request and search response.").
3. In the **Name** field, enter the name for the widget in upper camel case. For example, InteractionAccount.
4. In the **Label** field, enter the visible name of the widget, such as Account.
5. To control the order widgets display when there is more than one widget, enter a number in the **Display Sequence** field.
6. To make the widget visible in the Interaction Launcher, check the **Active** checkbox.
7. To enable secondary searches, configure three properties for the initial search and the secondary search:
    
    - In the initial search widget, check the **Continue Search** checkbox to indicate that a secondary search will follow this one.
    - In the secondary search widget, in the **Previous Search Widget Name** field, enter the name of the initial search widget.
    
    For example, if the initial search widget is named InteractionAccount, and the secondary search widget is named InteractionContact, check the **Continue Search** checkbox for the InteractionAccount widget and enter InteractionAccount in the **Previous Search Widget Name** field in the InteractionContact widget.
8. In the **Interaction Object Name** field, enter an interaction record name. When the interaction between customer agent and customer is complete, the interaction object name + 'Id', such as CustomerInteractionId is sent to the UI to launch a console tab or sub-tab. For best practice, use CustomerInteraction. To trigger another API name object name, enter that name.
9. In the **Interaction Creation Bundle Name** field, enter the name of the DataRaptor that launches once the interaction is complete and the customer agent clicks the **Launch Console** button. See [Create a Customer Interaction Record With Data Mapper](https://help.salesforce.com/s/articleView?id=ind.os_create_a_customer_interaction_record_with_dataraptor.htm&release=264.0.0&type=5 "Create records once a customer interaction is complete by configuring a Data Mapper to run after users click the Launch Console button. For example, you can create a new record from any object and populate data collected from the interaction launcher into the record.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note
    
    To configure the VerifyAction that launches the Interaction Creation DataRaptor, see [Verifying Caller Identity Using the Verify Action](https://help.salesforce.com/s/articleView?id=ind.os_verify_caller_identity_in_an_interaction_launcher.htm&release=264.0.0&type=5 "Verify the identity of a caller in the Vlocity Interaction Launcher with the Verify Vlocity Action. Create a new Vlocity Action or use the Verify action from the Customer Interaction Launcher datapack.").
10. To determine the minimum number of fields to verify from a list of optional verification fields, enter a number in the **Min # of Optional Verification Fields** input field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note
    
    If this is a class based widget, the optional verification fields are set in the class. If this is an object based widget, see the **Optional Verification Fields** property on this page.

To add your Interaction Launcher to a Console app, see [Add the Vlocity Interaction Launcher to a Console App](https://help.salesforce.com/s/articleView?id=ind.os_add_the_vlocity_interaction_launcher_to_a_console_app_1.htm&release=264.0.0&type=5 "Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.").