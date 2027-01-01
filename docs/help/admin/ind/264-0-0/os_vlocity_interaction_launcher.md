---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476040ba61d1de3737d8bf3f7eb044af9c61930438786747ccd7a1fa18838590
title: Vlocity Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_vlocity_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_vlocity_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd039f5f2509589d4e4f8bfc3781d260b1b61811f536153b856cbc16b447131d
description: The Interaction Launcher is a component of a Vlocity Interaction Console app. Contact center agents use the Interaction Console to display a full view of the customer and perform authorized actions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Vlocity Interaction Launcher

The Interaction Launcher is a component of a Vlocity Interaction Console app. Contact center agents use the Interaction Console to display a full view of the customer and perform authorized actions.

The Vlocity Interaction Launcher opens when you click its label in the Utility Bar of a Console. The Vlocity Interaction Launcher enables an agent to launch a search that starts the customer interaction. Call service agents use the Interaction Launcher to search and verify the identity of a caller. The console displays only the data and transactions that the caller is permitted to see. The Interaction Launcher supports LEX console navigation to primary tabs or sub-tabs.

![Interaction Launcher Initial Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_initial_search.png)

There are three types of Interaction Launchers:

- A class-based Interaction Launcher uses an Apex class to retrieve a search request and search response.
- A object-based Interaction Launcher uses the fields specified in the setup to query.
- A Omniscript-based Interaction Launcher uses an Omniscript to launch an interaction flow.

From the Vlocity Interaction Launcher tab, you can create, edit, and activate the widgets that are displayed on your Interaction Launcher. To display details about an Interaction Launcher, click its name.

![Vlocity Interaction Launcher Account search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/account.png)

![Vlocity Interaction Launcher Policy Holder search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/policyholder_1_.png)

- **[Create a Vlocity Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_a_vlocity_interaction_launcher.htm&release=264.0.0&type=5)**  
    Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. For example, a customer service agent may launch a search to verify the information for the primary contact of an account. Once verified, the customer agent launches the interaction console tab to see a 360-degree view of that contact's interaction history, access all available actions, take notes about the interaction, and complete, cancel, or resume the interaction.
- **[Update the Layout of an Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_update_the_layout_of_an_interaction_launcher.htm&release=264.0.0&type=5)**  
    The Interaction Launcher is a utility component in the Vlocity Interaction Launcher Console app. Change the look of the Interaction Launcher component by configuring its settings.
- **[Create a Customer Interaction Record With Data Mapper](https://help.salesforce.com/s/articleView?id=ind.os_create_a_customer_interaction_record_with_dataraptor.htm&release=264.0.0&type=5)**  
    Create records once a customer interaction is complete by configuring a Data Mapper to run after users click the **Launch Console** button. For example, you can create a new record from any object and populate data collected from the interaction launcher into the record.
- **[Add a Vlocity Action to an Interaction Launcher Search Widget](https://help.salesforce.com/s/articleView?id=ind.os_add_a_vlocity_action_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5)**  
    Add Vlocity Actions to a search widget in the Vlocity Interaction Launcher. For example, add an action to the Search Results pane, or create a new Verify action by cloning an existing one.
- **[Set Up the Vlocity Interaction Console](https://help.salesforce.com/s/articleView?id=ind.os_set_up_the_vlocity_interaction_console.htm&release=264.0.0&type=5)**  
    With the Interaction Console, display a 360-degree view of a customer, including the authorized transactions that a verified customer is allowed to complete. Create customer interactions from the Interaction Console with the Vlocity Interaction Launcher.
- **[Create a Class-Based Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_a_class_based_interaction_launcher.htm&release=264.0.0&type=5)**  
    Create a class-based interaction launcher, which uses an Apex class to get a search request and search response.
- **[Create an OmniScript-Based Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_an_omniscript_based_interaction_launcher.htm&release=264.0.0&type=5)**  
    Create an OmniScript-based Interaction Launcher to enable an OmniScript to launch an Interaction Launcher flow. Clone the sample OmniScript included with the Customer Interaction DataPack.
- **[Configure Object-Based Widget Properties for the Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_configure_object_based_widget_properties_for_the_interaction_launcher.htm&release=264.0.0&type=5)**  
    Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. Configure an object-based widget for your Interaction launcher to retrieve a search request and search response from specified fields of an sObject, such as Account.
- **[Download and Install an Interaction Launcher DataPack](https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5)**  
    Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.
- **[Verify Caller Identity in an Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_verify_caller_identity_in_an_interaction_launcher.htm&release=264.0.0&type=5)**  
    Verify the identity of a caller in the Vlocity Interaction Launcher with the Verify Vlocity Action. Create a new Vlocity Action or use the Verify action from the Customer Interaction Launcher datapack.
- **[Add the Vlocity Interaction Launcher to a Console App](https://help.salesforce.com/s/articleView?id=ind.os_add_the_vlocity_interaction_launcher_to_a_console_app_1.htm&release=264.0.0&type=5)**  
    Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.
- **[Access Actions and Manage Interactions with the Vlocity Interaction Wrapper](https://help.salesforce.com/s/articleView?id=ind.os_access_actions_and_manage_interactions_with_the_vlocity_interaction_wrapper.htm&release=264.0.0&type=5)**  
    Customer Interactions support accessing all available actions on a customer interaction and completing, canceling, or resuming customer interactions with the Vlocity Interaction Wrapper component.
- **[Configure a Secondary Search in an Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_secondary_search_in_an_interaction_launcher.htm&release=264.0.0&type=5)**  
    Configure the Vlocity Interaction Launcher to perform secondary searches determined by an initial search. Enable the initial search widget to continue searching after verification and then specify the name of the initial search in the secondary search widget.
- **[View Actions Related to an Interaction Launcher Search Widget](https://help.salesforce.com/s/articleView?id=ind.os_view_actions_related_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5)**  
    View Vlocity Actions associated with a Vlocity Interaction Launcher search widget. Actions associated with the search widget are visible in the widget such as the default Verify and Launch actions, and any new Vlocity Action you create and link to a widget.

#### See Also

- [Set Up the Vlocity Interaction Console](https://help.salesforce.com/s/articleView?id=ind.os_set_up_the_vlocity_interaction_console.htm&release=264.0.0&type=5 "With the Interaction Console, display a 360-degree view of a customer, including the authorized transactions that a verified customer is allowed to complete. Create customer interactions from the Interaction Console with the Vlocity Interaction Launcher.")