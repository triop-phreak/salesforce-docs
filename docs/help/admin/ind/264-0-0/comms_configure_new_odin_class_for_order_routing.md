---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e788c5ee27315c9581a75dab30a513b4903927f12b06de80eae9aa498a64b58e
title: Configure New ODIN Class for Order Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_new_odin_class_for_order_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_new_odin_class_for_order_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68a32007ad2cf4db302b620717a5cad988a827055167ababd679beba4bc6e21c
description: After the CME org permissions and licenses are active, configure a new ODIN class in the DRO system to route the incoming requests.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure New ODIN Class for Order Routing

After the CME org permissions and licenses are active, configure a new ODIN class in the DRO system to route the incoming requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d174330e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174330e70 ">Permission required to configure New Odin Class:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174330e70 ">RevenueLifecycleManagementAddOn</td>

          </tr>
        </tbody>
      </table>

The class routes orders to DRO rather than legacy OM systems. The steps to make sure that orders route correctly.

1. Go to Interface Implementation.
2. Select the **OdinAPIhandler** interface.
3. Select the **DroOdinImplementation** and set it as the default setting.