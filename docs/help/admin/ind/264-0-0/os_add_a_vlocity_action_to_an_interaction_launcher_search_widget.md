---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6969ade9a5f35bc4278aac55162f42e3ea11fae5fe648501fbed857a82f23c6
title: Add a Vlocity Action to an Interaction Launcher Search Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_add_a_vlocity_action_to_an_interaction_launcher_search_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_add_a_vlocity_action_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d54818c56fe74b4f1c0c45c0535686448720c7019fa848c04f58ea23ba57b02
description: Add Vlocity Actions to a search widget in the Vlocity Interaction Launcher. For example, add an action to the Search Results pane, or create a new Verify action by cloning an existing one.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a Vlocity Action to an Interaction Launcher Search Widget

Add Vlocity Actions to a search widget in the Vlocity Interaction Launcher. For example, add an action to the Search Results pane, or create a new Verify action by cloning an existing one.

![Interaction Launcher Add Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_add_actions.png)

Before you begin:

- Confirm that the **Vlocity Interaction Launcher Actions** component is visible. See [View Actions Related to an Interaction Launcher Search Widget](https://help.salesforce.com/s/articleView?id=ind.os_view_actions_related_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5 "View Vlocity Actions associated with a Vlocity Interaction Launcher search widget. Actions associated with the search widget are visible in the widget such as the default Verify and Launch actions, and any new Vlocity Action you create and link to a widget.").
- Create a Vlocity Action to execute from a search widget in the Interaction Launcher. See [Vlocity Actions](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_actions.htm&type=5&language=en_US).

Follow these steps to add an action:

1. From the Vlocity Interaction Launcher tab, click an Interaction Launcher search widget to edit.
2. Click **Related**.
    
    ![Interaction Launcher Widget Related tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_widget_related_tab.png)
3. In the **Vlocity Interaction Launcher Actions** section, click **New**.
4. In the **Name** field, enter a visible name for the action, such as View Account.
5. (Optional) In the **Vlocity Interaction Launcher** field, update the search widget associated with the action. By default, the current widget is selected.
6. (Optional) Enter a number in the **Display Sequence** field to indicate the sequence in which the action gets displayed in the widget.
7. Click into the **Vlocity Action** field, and select the action to execute.
8. From the **Applicable Condition** dropdown, select when to display the action.
9. From the **Action Type** dropdown, select where to display the action. For example, select **Launch** to perform the action on click of the Launch Console button after verification.
    
    - **Launch**: Execute action on click of the **Launch Console** button after verification.
    - **ResultPane**: Display action on the **Search Results** panel.
    - **SecondResultPane**: Display action on secondary search results panel. See [Configuring a Secondary Search](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_secondary_search_in_an_interaction_launcher.htm&release=264.0.0&type=5 "Configure the Vlocity Interaction Launcher to perform secondary searches determined by an initial search. Enable the initial search widget to continue searching after verification and then specify the name of the initial search in the secondary search widget.").
    - **VerificationPane**: Display action on **Verify Caller** panel.
    - **VerifyAction**: Execute action on click of the **Verify** button.

Add the Interaction Launcher to a Console app. See [Add the Vlocity Interaction Launcher to a Console App](https://help.salesforce.com/s/articleView?id=ind.os_add_the_vlocity_interaction_launcher_to_a_console_app_1.htm&release=264.0.0&type=5 "Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.").