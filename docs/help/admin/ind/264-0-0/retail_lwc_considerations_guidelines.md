---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a17a03bd5262aedb35a46eaf2c6f81f0f52435888c3ac9bc5a5cf984139fdc
title: Considerations for LWC Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_lwc_considerations_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_lwc_considerations_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c658d232680fec0ac987e6e3bff20217ea99e8b9f1259c4a7ec582b3d1f2e5ac
description: Lightning Web Components (LWCs) launch and appear on the Quick Actions card in the Consumer Goods Cloud (CG Cloud) mobile app. You can model global and object-specific quick actions to integrate LWCs. LWCs are made using Salesforce SDKs so ensure that you understand the LWC offline rules and limits that apply to their integration with CG Cloud mobile app. Understand the Quick Actions card loading behavior, limits, and modeling and localization considerations before you set up and use the Quick Actions card.
products:
  - Consumer Goods
release: "264"
---
# Considerations for LWC Quick Actions

Lightning Web Components (LWCs) launch and appear on the Quick Actions card in the Consumer Goods Cloud (CG Cloud) mobile app. You can model global and object-specific quick actions to integrate LWCs. LWCs are made using Salesforce SDKs so ensure that you understand the LWC offline rules and limits that apply to their integration with CG Cloud mobile app. Understand the Quick Actions card loading behavior, limits, and modeling and localization considerations before you set up and use the Quick Actions card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Quick Actions Card Considerations](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_quick_actions_card_considerations.htm&release=264.0.0&type=5)**  
    The Quick Actions card shows on all cockpit pages by default when the Consumer Goods Cloud mobile app is online. Review the limits, quick action naming convention, and visibility considerations for the Quick Actions card.
- **[Quick Actions Card Localization and Modeling Considerations](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_qa_card_modeling_styling_considerations.htm&release=264.0.0&type=5)**  
    Before you model the Quick Actions card, review the use of custom icons, access rights, and UI elements. Understand the user profile language and locale settings, custom labels, and message settings to use for the Quick Actions card.
- **[LWC Quick Actions Considerations](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_quick_actions_considerations.htm&release=264.0.0&type=5)**  
    You can open and view an LWC related to quick actions in the Consumer Good Cloud mobile app. LWCs are built using Salesforce SDKs, ensure that you review the LWC offline considerations and limitations that apply to the LWC integration with the CG Cloud mobile app. Use the supported LWC components in the CG Cloud mobile app and desktop app.
- **[Object-Specific Quick Actions Considerations](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_object_specific_qa_considerations.htm&release=264.0.0&type=5)**  
    Object-specific quick actions are supported only for standard and custom objects. Understand the behavior, limits, and modeling options for object-based quick actions.