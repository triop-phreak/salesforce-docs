---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3290c19ad28d695633aa852ba0616cfc771bf9c961d8bbc0db6217fea51d9630
title: Lightning Web Components (LWC) Quick Actions in Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_lwc_cg_mobile_app_integration_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_lwc_cg_mobile_app_integration_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb19df98af2ce2f233ac76a3e28bd36c9f01ce6727bf60bc70c9c7b03947b1ab
description: Access and interact with Salesforce Lightning Web Components (LWCs) directly from the Consumer Goods Cloud (CG Cloud) mobile app in online mode using quick actions. Design customizations for online scenarios easily with LWCs and integrate them with global actions and object-specific quick actions. LWCs appear on the Quick Actions card on all cockpit pages when the mobile app is online.
products:
  - Consumer Goods
release: "264"
---
# Lightning Web Components (LWC) Quick Actions in Consumer Goods Cloud Mobile App

Access and interact with Salesforce Lightning Web Components (LWCs) directly from the Consumer Goods Cloud (CG Cloud) mobile app in online mode using quick actions. Design customizations for online scenarios easily with LWCs and integrate them with global actions and object-specific quick actions. LWCs appear on the Quick Actions card on all cockpit pages when the mobile app is online.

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

The Consumer Goods Cloud mobile app is evolving into a hybrid app, offering enhanced online and offline capabilities. You can implement custom mobile processes, such as contract management and case handling, without needing to model the app offline or synchronize data. The custom actions appear on the Quick Actions card on all cockpits when the mobile app is online. You can configure the Quick Actions card to add object-specific quick actions and global actions.

You need these skills and expertise to successfully configure and use custom LWC actions in the CG mobile app.

- [Developing custom Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html), including how to create, test, and deploy LWC within your Salesforce environment for mobile devices.
- [Creating global quick actions](https://help.salesforce.com/s/articleView?id=platform.creating_global_actions.htm&language=en_US). You know how to create global quick actions and launch custom LWC pages from these actions. You understand how to set up the actions in Salesforce and ensuring that they’re properly configured to work within the mobile app.

## Quick Actions Card Setup

Activate the Quick Actions card by turning on the [Integrate LWC With CG Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?language=en_US&id=ind.se_sync_setting_integrate_lwc_with_cgcloud_offline_mobile_app.htm) setting in [Sync Settings](https://help.salesforce.com/s/articleView?id=ind.se_syncconfig_sync_settings_page.htm&language=en_US). Design your LWC page with [standard components and Salesforce mobile capabilities](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_supported_components.htm&type=5&language=en_US) that are supported in CG Cloud mobile app. Then, add global and object-specific quick actions for each LWC that you want to show in the mobile app. When you create a global actions, ensure that these criteria are met. The mobile app framework filters out any other type of quick actions when rendering the LWCs on the Quick Actions card.

- Use the `LightningWebComponent` type of global action.
- Name the global action in this format: CGCloud\_Mobile\_<quick\_action\_name\>. For example, CGCloud\_Mobile\_CaseLWC.

Review the considerations and guidelines to understand, configure, and troubleshoot the Quick Actions card.

After a successful integration of the LWC with the mobile app, the global and object-specific quick actions appear on the Quick Actions card when the mobile device is online.

![View of the store cockpit page containing the quick actions card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_lwc_integration_quick_actions_card.png)

- **[Considerations for LWC Quick Actions](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_considerations_guidelines.htm&release=264.0.0&type=5)**  
    Lightning Web Components (LWCs) launch and appear on the Quick Actions card in the Consumer Goods Cloud (CG Cloud) mobile app. You can model global and object-specific quick actions to integrate LWCs. LWCs are made using Salesforce SDKs so ensure that you understand the LWC offline rules and limits that apply to their integration with CG Cloud mobile app. Understand the Quick Actions card loading behavior, limits, and modeling and localization considerations before you set up and use the Quick Actions card.
- **[LWC Components and Mobile Capabilities Supported in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_supported_components.htm&release=264.0.0&type=5)**  
    Build compatible and functional mobile experiences with the components, modules, and mobile capabilities that are supported in the Consumer Goods Cloud mobile app and desktop app.