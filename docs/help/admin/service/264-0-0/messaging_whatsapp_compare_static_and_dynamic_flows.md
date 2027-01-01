---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 220b7593a0a5e7b947914b1c63cf9c07d0b150f071648c8f0484a49082bac27d
title: Comparing Static and Dynamic Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_whatsapp_compare_static_and_dynamic_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_compare_static_and_dynamic_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddca5e69dbc1db1487dc883e5b26c959c5d8f5e98411ade83777e6eb9562c89b
description: With global-action-based or Apex-based forms, you can create a static Flow. With an Apex-based form, you can create a static or dynamic Flow. This table compares static and dynamic Flows.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Comparing Static and Dynamic Flows

With global-action-based or Apex-based forms, you can create a static Flow. With an Apex-based form, you can create a static or dynamic Flow. This table compares static and dynamic Flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
            Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for Business, Enhanced LINE,
            and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

  
|   | **Static Flows** | **Dynamic Flows (data & conditional)** |
| --- | --- | --- |
| Description | All customers receive the same message and navigate through the Flow using a fixed, predefined pathway. | The form content and user experience are dynamic, adapting based on the specific user, input data, and their real-time selections within the flow. |
| Number of elements per screen | 1 (field 1 appears on page 1, field 2 appears on page 2, and so on.) | Up to 3 |
| Number of screens supported | Multiple | Multiple |
| Supports input data | No | Yes |
| Supports data from external endpoints | No | Yes |
| Can show messaging content and screens based on conditional logic | No | Yes |
| Where to configure messaging content and layout | Global action | Messaging Component |

#### See Also

- [_Salesforce Help:_ Static WhatsApp Flows](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_static_flows.htm&language=en_US)
- [_Salesforce Help:_ Dynamic WhatsApp Flows](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_dynamic_flows.htm&language=en_US)