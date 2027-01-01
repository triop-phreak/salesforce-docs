---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7dd3a7709a41299491e673630b96829a882942162019a6863d27317baa054dc
title: Understand Einstein Bot Dialogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_dialog_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_dialog_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f64a5deb53591a8d37059757a722224bb3cc34c66daadc12fa8d6c4ef96a7fd1
description: A dialog is the workhorse of your bot’s interaction with your customer.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Understand Einstein Bot Dialogs

A dialog is the workhorse of your bot’s interaction with your customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

Dialogs are conversation snippets that control what your bot can do. You can associate every dialog with a dialog intent which can be trained to understand variations in customer input. During a conversation with a customer, your bot moves between several different dialogs. Each dialog handles a portion of the conversation. For example, Welcome, Main Menu, Order Status, Location and Hours, and Transfer to Agent are individual dialogs that a customer might experience as part of a single conversation with your bot. Dialogs are specific to the version of the bot in which they’re created.

The following illustration gives you an overview of the Dialogs panel.

![Dialog panel overview with numbers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_dialog_overview.png)

- It’s handy to [organize your dialogs into groups](https://help.salesforce.com/s/articleView?id=service.bots_service_dialog_groups.htm&release=264.0.0&type=5 "Manage your bot’s dialogs with dialog groups.") (1). Plus, you can reorder your dialog list by dragging a dialog or dialog group to a new location in the list.
- Add dialogs and groups as needed (2).
- The first dialog you present to your customer is the Welcome dialog (3). The Einstein Bot Greeting Message that you write when you created the bot is saved as a message in the Welcome dialog. We provide a Welcome dialog to get you started but you can create your own and use the action menu (5) to set it to Welcome.
- The next step the bot performs after displaying the Welcome message is to display the Main Menu dialog (4). Use the Main Menu dialog to present the main capabilities of your bot to your customers. The menu items that you add when you create a bot are saved in the Main Menu dialog. We provide a Main Menu dialog to get you started but you can create your own and use the action menu (5) to set it to Main Menu.
- We provide some basic dialogs to get you started (6). Edit them as needed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note The Confused dialog helps you smoothly address requests that are out of scope for your bot. The messages displayed in this dialog, combined with intent training, are used by the bot to respond whenever it’s unable to resolve a customer’s input.

Design the way the dialog works by adding one or more of the following dialog steps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88346e116">Type of Dialog Step</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88346e119">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88346e122">Example</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Type of Dialog Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e116 ">Outbound Messages</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e119 ">Displays an outgoing message from the bot to your customer.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e122 ">Hi, I’m Fun Bot. My job is to suggest fun activities in your home town.</td>

        </tr>
        <tr class="">
          <td data-label="Type of Dialog Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e116 ">Questions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e119 ">Gathers information from your customer. Also, Question steps let you present choices
            for customer responses as buttons or menus.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e122 ">What town do you live in?</td>

        </tr>
        <tr class="">
          <td data-label="Type of Dialog Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e116 ">Actions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e119 ">Performs an action on your Salesforce data.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e122 ">
            <ul>
              <li>Create, read, update, delete Salesforce objects.</li>

              <li>Get data to present to the customer.</li>

              <li>Get external data (from third-party API).</li>

              <li>Start a flow.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Type of Dialog Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e116 ">Rules</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e119 ">Perform specific tasks based on certain conditions. Actions include: call a
            dialog from within the current dialog, redirect to a different dialog, clear a
            variable value, transfer to a service rep, and set a variable.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88346e122 ">
            <p>In a dialog, a question step asks whether a user is a new or existing customer. A rule
              step in the same dialog:</p>
            <ul>
              <li>Processes the user’s answer based on a condition using a custom variable (New or Not),
                an operator (Equals), and a value (New Customer).</li>
              <li>Redirects a new customer to a separate New Customer dialog based on a rule action.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

To add a step to your dialog, drag a step from the Dialog Component Library onto the canvas, or click ![Display dialog steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bot_service_dialog_element.png) on the canvas to select a type of step. Use the filter or list view to find your dialog step faster. Then configure the details in the Step Properties panel.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)

Tip Spot each conversation’s turns, references, and rule conditions with an easy-to-use visual representation. Build and create dialogs in Dialog Details, then switch to Map to see the conversation’s configuration and framework. Dialog Map is read-only, so you can’t create or update dialogs from it.

![Dialog panel with Map selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_dialog_map.png)

- **[Add a Dialog](https://help.salesforce.com/s/articleView?id=service.bots_service_new_dialog.htm&release=264.0.0&type=5)**  
    Name the dialog and decide whether to include it in the Bot Options menu that’s always available to your customers in the chat window.
- **[Set Up a Dialog](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog.htm&release=264.0.0&type=5)**  
    After you add a dialog, set it up by adding steps (outbound messages, questions, actions, rules) and tell the bot what to do after the dialog finishes. If you’re using intents, train the bot to understand the customer intent associated with the dialog.
- **[Clone a Dialog or Dialog Step](https://help.salesforce.com/s/articleView?id=service.bots_service_clone_dialog.htm&release=264.0.0&type=5)**  
    Cloning a dialog is a quick way to build your bot. Dialog step cloning helps you set up similar dialog steps with fewer clicks.
- **[Work with Dialog Groups](https://help.salesforce.com/s/articleView?id=service.bots_service_dialog_groups.htm&release=264.0.0&type=5)**  
    Manage your bot’s dialogs with dialog groups.
- **[Understand System Bot Dialogs](https://help.salesforce.com/s/articleView?id=service.bots_service_system_bot_dialog.htm&release=264.0.0&type=5)**  
    Einstein Bots are built for conversation. To make setup a breeze, some of the most common dialogs are included with each new bot. These dialogs allow you to quickly transfer conversations to a service rep, or gracefully end a chat. You can customize each message to your company’s voice and tone.
- **[Use Map View to Visualize Your Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_map_view.htm&release=264.0.0&type=5)**  
    You can use Map View to create a visual representation of how conversations move through your Einstein Bot.