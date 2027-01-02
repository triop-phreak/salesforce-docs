---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7857ebbc911d4b5724d3d1c3769049d9a55fb7db8689ed1a0969339e48ece140
title: Use HXL Widgets in Enhanced Chat v2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-enhanced-chat.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-enhanced-chat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8c628bcea6cc5fa575321e97eeb852e41ef7b635944486e16922d9e2d0133a5
products:
  - Salesforce Platform
---
# Use HXL Widgets in Enhanced Chat v2

Present structured output from an Agentforce Service Agent action as a Headless Experience Layer (HXL) widget in an Enhanced Chat v2 conversation.

Agentforce Service Agent actions can return structured output from Flow, Apex, a Prompt Template, or another supported action type. Enhanced Chat v2 displays that output through the configured HXL widget, with localization, formulas, and button actions applied. For action types and data sources, see [Use an Agent Action](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md#use-an-agent-action).

With HXL, you can reuse the action, custom Lightning type (CLT), and widget configured for [agent action output](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md). The CLT connects the structured output to the widget, and its renderer maps output properties to widget attributes.

Let’s use the Apex-backed `Get Hotel List` action to display hotels in San Francisco as a hotel-list widget. Then use the `Book Hotel` and `Cancel Reservation` actions to confirm and cancel a reservation from the conversation. The example uses sample hotel data, illustrative photos, and simulated reservations. The same process applies to other supported Agentforce Service Agent actions that return structured output.

**note:** The widgets in this example use default HXL styling. For widget branding and theming, see [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands.md).

## Before You Begin

Complete these tasks in order. If a component is already configured, verify it against the linked section before you continue.

1. **Prepare your development environment.**

   Complete [Prerequisites](https://developer.salesforce.com/docs/platform/hxl/prerequisites.md), including [Set Up a Salesforce DX Project](https://developer.salesforce.com/docs/platform/hxl/prerequisites.md#set-up-a-salesforce-dx-project). Use the same authorized org for the agent, actions, widgets, and chat deployment.

2. **Create or open an Agentforce Service Agent.**

   To create an agent, follow [Create an Agent from an Agentforce Service Agent Template](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US&type=5) in Salesforce Help. Use this agent for the remaining tasks.

3. **Create agent actions that return structured output.**

   For Apex-backed actions, follow [Create an Apex Class](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-apex.html) in the Salesforce DX Developer Guide to implement and deploy the invocable Apex classes. Then follow [Use an Agent Action](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md#use-an-agent-action) to create the actions. Apply the configuration pattern to the action outputs in the example below.

4. **Create HXL widgets and connect them to CLTs.**

   Follow [Understand the UiWidgetBundle Structure](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.md#understand-the-uiwidgetbundle-structure) to prepare each widget bundle. For each action output, use the Apex-based configuration in [Choose the Custom Lightning Type Configuration](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.md#choose-the-custom-lightning-type-configuration), then follow [Reference the Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.md#reference-the-widget) and [Map Agent Action Output](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.md#map-agent-action-output).

5. **Deploy the widgets and CLTs.**

   Follow [Package Deployment Management](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-example-mapping.md#package-deployment-management) and [Deployment Order](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-example-mapping.md#deployment-order), using the component names for your implementation. Complete deployment before configuring output rendering.

6. **Create a subagent and make the actions available to it.**

   Follow [Create a Custom Subagent](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_custom.htm&language=en_US&type=5) and [Add an Action to a Subagent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&language=en_US&type=5) in Salesforce Help. Then follow [Use an Agentforce Subagent](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md#use-an-agentforce-subagent) to configure routing and reasoning instructions for the actions.

7. **Configure output rendering.**

   Apply [Configure Output Rendering](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md#configure-output-rendering) to each action output. Enable **Show in conversation** and select the corresponding CLT for **Output Rendering**.

8. **Set up Messaging for In-App and Web.**

   Follow [Set Up Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&type=5) in Salesforce Help to set up Messaging, Omni-Channel, a fallback queue, and a Web deployment. Then continue with [Configure the Service Agent](#configure-the-service-agent) on this page to connect and publish the widgets.

The hotel-list example uses these action outputs, CLTs, and widgets.

| Action and Output                                  | Custom Lightning Type (CLT)  | HXL Widget                     |
| -------------------------------------------------- | ---------------------------- | ------------------------------ |
| `Get Hotel List` (Hotel List Response)               | `getHotelListResponse`        | `hotelListCard`                 |
| `Book Hotel` (Book Hotel Response)                   | `bookHotelResponse`           | `bookingConfirmationCard`       |
| `Cancel Reservation` (Cancel Reservation Response)   | `cancelReservationResponse`   | `cancellationConfirmationCard`  |

For this example, configure the `Hotel Search` subagent to:

- Invoke `Get Hotel List` with city `San Francisco` and a result limit of `4` for the example request. This sample action doesn't require dates.
- Invoke `Book Hotel` for the hotel identified by the **Confirm Reservation** button message.
- Invoke `Cancel Reservation` with the hotel name and confirmation number from the booking confirmation.

Configure widget buttons to open a URL or send a message:

- [`action/openLink`](https://developer.salesforce.com/docs/platform/reference/hxl-lightning-types.md#actionopenlink) opens the configured URL in the browser.
- [`action/sendMessage`](https://developer.salesforce.com/docs/platform/reference/hxl-lightning-types.md#actionsendmessage) sends the configured message to the agent.

For a button that sends a follow-up request, use the shared [button-action pattern](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md#add-button-actions-to-the-hotel-card). For image requirements, see [Image](https://developer.salesforce.com/docs/platform/reference/components/image.md).

## Configure the Service Agent

Use an Agentforce Service Agent to connect to the Messaging channel.

1. Open the agent in Agentforce Builder. Add a connection and select **Enhanced Chat v2**.
2. From Setup, in the **Quick Find** box, enter `Permission Sets`, and then select **Permission Sets**.
3. Open a permission set assigned to the agent user. In **Apex Class Access**, click **Edit**, add `GetHotelList`, `BookHotel`, and `CancelReservation`, and save.
4. Confirm that the permission set is assigned to the user configured for the Service Agent.
5. Save and commit the agent changes, then activate the version that contains the subagent, actions, and connection.

## Connect and Publish the Chat Deployment

Connect the Messaging channel to the agent, and publish the deployment to make the widgets available in the chat client.

1. From Setup, in the **Quick Find** box, enter `Messaging Settings`, and then select **Messaging Settings**.
2. Open your Web Messaging channel.
3. Set the routing type to **Agentforce Service Agent**, select your agent, and then select a fallback queue.
4. From Setup, in the **Quick Find** box, enter `Embedded Service Deployments`, and then select **Embedded Service Deployments**.
5. Open the deployment for your Messaging channel. If the deployment isn't on v2, click **Switch to V2**.
6. Click **Publish**. Publishing can take about 10 minutes. Confirm that the publication time updates before you test.

   ![The Web v2 deployment settings include the Publish button.](https://developer.salesforce.com/media/ecv2-deployment-publish.png '{"class": "image-xl"}')

**note:** Publishing packages the widgets and CLTs into the chat client. After you change a widget, a CLT, or the agent configuration, publish the deployment again and start a new conversation to test the changes.

## Test the Hotel List and Reservation Flow

Test the published widgets in the web chat. Use **Test Enhanced Web Chat** rather than Agentforce Builder's conversation preview for this connection.

1. In the Embedded Service deployment, click **Test Enhanced Web Chat**.

   The **Test Your Enhanced Web Chat Deployment** page opens. Open the chat window. If a conversation was open before you published, end it and start a new conversation.

2. Enter `Get me list of hotels in San Francisco.`

   Confirm that the hotel-list widget shows four hotel cards with photos, nightly rates, ratings, and availability. Available hotels have a **Confirm Reservation** button. The sold-out hotel doesn't offer this button.

3. On an available hotel card, click **Confirm Reservation**.

   The button sends the selected hotel to the agent. The `Book Hotel` action returns a booking confirmation widget with the hotel name, confirmation number, **Confirmed** status, and a **Cancel Reservation** button.

4. In the booking confirmation widget, click **Cancel Reservation**.

   The `Cancel Reservation` action returns a cancellation widget. Confirm that it shows **Cancelled** and the same hotel name and confirmation number as the booking confirmation.

The animation shows the complete hotel-list, confirmation, and cancellation flow.

![The web chat displays four hotel photo cards, confirms a reservation, and cancels it with the same confirmation number.](https://developer.salesforce.com/media/ecv2-hotel-list-widget.gif '{"class": "image-xl"}')

If the expected widget doesn't appear, check the agent user's Apex class access and the active agent version. Review the shared [output-rendering configuration](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md#configure-output-rendering), then republish the deployment and test in a new conversation. If a photo doesn't load, check its source and trusted URL configuration in [Image Source](https://developer.salesforce.com/docs/platform/reference/components/image.md#image-source).

**See Also**

- [Use HXL Widgets as Agent Action Output](https://developer.salesforce.com/docs/platform/hxl/guide/agentforce-action-output.md)
- [Use Salesforce Formulas in Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-composition.md#use-salesforce-formulas-in-widgets)
- [Salesforce Help: Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5)
