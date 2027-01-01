---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fc14fc741fd1807a7e388cd4a7689d812fe3c46bf50e93f8d0b538284fff7cd
title: Map Your Salesforce Queues to Telephony Provider Queues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_map_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_map_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 579a674325b17732ad424cc6fbad81ce3d98e1193069bcf121893ccf30ef0604
description: To route calls to a contact center queue, map the Salesforce queue to the telephony provider queue. Although you can define the routing logic using Salesforce queues, the routing actually takes place in the telephony system using the telephony provider queues. To ensure that calls are routed correctly, map the queues. Calls assigned to an unmapped queue aren’t routed at runtime.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Map Your Salesforce Queues to Telephony Provider Queues

To route calls to a contact center queue, map the Salesforce queue to the telephony provider queue. Although you can define the routing logic using Salesforce queues, the routing actually takes place in the telephony system using the telephony provider queues. To ensure that calls are routed correctly, map the queues. Calls assigned to an unmapped queue aren’t routed at runtime.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63320e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63320e75 ">To map telephony provider queues to Salesforce queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63320e75 ">Customize Application or Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

If you haven’t already done so, create queues in Salesforce and in your telephony system before proceeding with this step.

1. In Setup, enter Contact Centers in the Quick Find box, then select **Amazon Contact Centers** or **Partner Telephony Contact Centers**, depending on your telephony provider.
2. Click the contact center name for which you want to map queues.
    
    ![The contact centers appear in the right pane of the Amazon Contact Centers screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/omnichannel_contact_centers1.png)
3. Under Queue Mapping, click **Add**.
4. Map the Salesforce queue to the telephony provider’s queue.
    
    The Salesforce Queue dropdown shows queues that support the VoiceCall , or MessagingSession or both objects, use a routing configuration with the external routing model, and aren’t already mapped. Each Salesforce queue can be mapped to one external queue.
    
    ![The Tier 1 Voice Queue in Salesforce is mapped to the Tech Support Queue in Amazon Connect.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/map_queues.png)
5. Click **Finish**.
    
    The mapping appears under the Queue Mapping section in the contact center details page. To edit or delete a mapping, click the dropdown to the right of the queue mapping and select **Edit** or **Delete**.
    
    ![The Edit and Remove options appear when you click the dropdown to the right of the queue mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_edit_remove_queue_mapping.png)

#### See Also

- [Manage External Routing Queues for a Partner Contact Center](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_partner_routing.htm&type=5&language=en_US)