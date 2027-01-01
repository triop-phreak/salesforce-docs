---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19ca45283925cdcdfe467c1d7a79be1f3f60f7e7ef88a2bdd696da20fc45b220
title: View Actions Related to an Interaction Launcher Search Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_view_actions_related_to_an_interaction_launcher_search_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_view_actions_related_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e6b38049b1dab2c964c1cf90d87e950ac3370592c60cf87904348556b2ace00
description: View Vlocity Actions associated with a Vlocity Interaction Launcher search widget. Actions associated with the search widget are visible in the widget such as the default Verify and Launch actions, and any new Vlocity Action you create and link to a widget.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Actions Related to an Interaction Launcher Search Widget

View Vlocity Actions associated with a Vlocity Interaction Launcher search widget. Actions associated with the search widget are visible in the widget such as the default Verify and Launch actions, and any new Vlocity Action you create and link to a widget.

Before You Begin

- Create an Interaction Launcher search widget. See [Create a Vlocity Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_a_vlocity_interaction_launcher.htm&release=264.0.0&type=5 "Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. For example, a customer service agent may launch a search to verify the information for the primary contact of an account. Once verified, the customer agent launches the interaction console tab to see a 360-degree view of that contact's interaction history, access all available actions, take notes about the interaction, and complete, cancel, or resume the interaction.").

1. From the Vlocity Interaction Launcher tab in your org, click a search widget to open.
2. Click the **Related** tab next to the **Details** tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note
    
    If you do not see a Related tab, see [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_customize_lex_pages_add_tabs.htm&amp;type=5&language=en_US).
3. If a **Vlocity Interaction Launcher Actions** list does not exist, click **Edit Page** from the Setup menu.
    
    1. Select the **Related** tab.
    2. Drag the **Related Lists** component inside the **Related** tab.
    3. Click **Save**.
    4. To view the list of Vlocity Actions associated with your search widget, click **Back**, and click the **Related** tab.
        
        ![Interaction Launcher Widget Vlocity Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_widget_vlocity_actions.png)

Add Vlocity Actions to an Interaction Launcher search widget. See [Add a Vlocity Action to an Interaction Launcher Search Widget](https://help.salesforce.com/s/articleView?id=ind.os_add_a_vlocity_action_to_an_interaction_launcher_search_widget.htm&release=264.0.0&type=5 "Add Vlocity Actions to a search widget in the Vlocity Interaction Launcher. For example, add an action to the Search Results pane, or create a new Verify action by cloning an existing one.").