---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5acb2a00214078fb2c034537e1cc54fee894a27a7458b03b4ffb6c043b02be4a
title: Create Omni-Channel Queues for Workforce Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f38b6a76006cd9c2d55819759f18904bb0303454a7a4d546d95c3089cc0f5424
description: Route assignments to your agent teams so that they can share the incoming work. Set up a routing configuration and Omni-Channel queues. Then add your agents to each queue.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Omni-Channel Queues for Workforce Management

Route assignments to your agent teams so that they can share the incoming work. Set up a routing configuration and Omni-Channel queues. Then add your agents to each queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15479e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15479e63 ">To create or change queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15479e63 ">Customize Application AND Manage Public List Views</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Workforce Management supports Omni-Channel queue-based routing, not Omni-Channel skills-based routing.

To set up Omni-Channel queue-based routing, you can use the Omni-Channel setup flow. Or follow these steps and check that your configuration is ready for Workforce Management.

1. Enable Omni-Channel. From Setup, in the Quick Find box, enter Omni-Channel Settings, and then select **Omni-Channel Settings**. Turn on Omni-Channel.
2. Create the service channel that you want to associate with the queue. From Setup, in the Quick Find box, enter Service Channels, and then select **Service Channels**. Although it’s possible to link a queue to more than one channel, we recommend only one channel per queue.
3. Create a routing configuration. From Setup, in the Quick Find box, enter Routing Configurations, and then select **Routing Configurations**. Specify the settings for queue-based routing. To use Omni-Channel queue-based routing in Workforce Engagement, make sure to deselect **Use with Skills-Based Routing Rules**.
4. Create a presence configuration. From Setup, in the Quick Find box, enter Presence Configurations, and then select **Presence Configurations**.
5. Create a queue for the incoming work. From Setup, in the Quick Find box, enter Queues, and then select **Queues**. Name the queue, associate a routing configuration, and select an object to assign to the queue. For example, you can associate the queue with standard supported Salesforce objects, either case, chat transcript, messaging session, or voice call, or with a custom object for your channel. Add the agents who can receive work from each queue as queue members.