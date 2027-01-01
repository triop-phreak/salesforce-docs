---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f2de13e3b26257c1815c1cd92ef09f1d251688bcb5506b6d11a3482d5bca1d6
title: Quick Actions Card Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_lwc_quick_actions_card_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_lwc_quick_actions_card_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfbed8bc732295f11bf4b7898e44528d88837c25290e0e1b29f4efc7404a9ca2
description: The Quick Actions card shows on all cockpit pages by default when the Consumer Goods Cloud mobile app is online. Review the limits, quick action naming convention, and visibility considerations for the Quick Actions card.
products:
  - Consumer Goods
release: "264"
---
# Quick Actions Card Considerations

The Quick Actions card shows on all cockpit pages by default when the Consumer Goods Cloud mobile app is online. Review the limits, quick action naming convention, and visibility considerations for the Quick Actions card.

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

- After you [activate the LWC quick actions integration](https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_integrate_lwc_with_cgcloud_offline_mobile_app.htm&language=en_US), then launch the mobile app and log in, the global and object-specific quick actions appear on the Quick Actions card. You can view them after you complete the first sync of the day.
- The Quick Actions card shows the global quick actions of type `LightningWebComponent` and contains `CGCloud_Mobile` in the name. For exampl: CGCloud\_Mobile\_<quick\_action\_name\>, <quick\_action\_name\>\_CGCloud\_Mobile.
- The global quick action labels on the Quick Actions card are sorted in ascending order by name.
- The Quick Actions card shows up to 10 quick actions. If there are more than 10 quick actions on the card, only the first 10 quick actions are shown.
- Quick Actions card visibility considerations:
    - The Quick Actions card shows quick actions and enables for providing real-time data, so you must be online to use the global quick actions. If the app loses network connectivity, the Quick Actions card appears blank.
    - If there are no quick actions configured for a cockpit, the Quick Actions card doesn't appear.
- The Quick Actions card is collapsible but doesn’t maintain its collapsed state during page rotation or orientation changes on mobile devices.
- Context passing in quick actions: When you launch global quick actions from the Quick Actions card, the mobile app includes your user ID as part of the context. For example, platform actions support `recordId` and `objectApiName`. You can fetch them using the `@api` decorator directly inside LWC. Therefore, the userId should be fetched from the current page reference. Here's a sample LWC to read the userId property from the passed context.
    
    ```
    import { LightningElement, api, wire } from 'lwc';
    import { CurrentPageReference } from "lightning/navigation";
    export default class <component name> extends LightningElement {
        @wire(CurrentPageReference)
        currentPageRef;
        @api userId;
        get userId() {
            return this.currentPageRef.state.userId;
          }
    }
    ```
- Quick Actions card loading considerations: The mobile app loads quick actions upon app start when the feature is activated and you log in. After a regular or First Sync of the Day (FSOD) sync, the app verifies if quick actions for the current day are retrieved (auto-fetch on day change). If not, the app loads and stores the quick action data. The quick actions don't load in these scenarios:
    - Start the mobile app in offline mode: The mobile app monitors the connectivity status and loads the quick action when the device is online.
    - Start the mobile app in online mode and skip authentication: Authentication is required when you start the app the first time. If you skip authentication, the app defers loading of quick actions until user authentication is complete.
    - Start the mobile app in offline mode and skip authentication: The mobile app defers loading the quick actions until the device is online and user authentication is complete.