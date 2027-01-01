---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69ab219c1c6a00cc96d1735ea14b0648ab2d39147eed5d6fb65db1cdb6383923
title: Configure a Quick Access Card for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_add_quick_link_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_add_quick_link_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29c410cdcfa730492741fb5d81ff03af068f499a671b594caf97043fa9a5080
description: CG Cloud Offline Mobile app supports only outbound deep links to other apps. For example, you can open Salesforce apps such as Slack or external apps from CG Cloud Offline Mobile app. Configure a quick access card that your reps can use to open allowlisted Salesforce apps and third-party apps without leaving the Consumer Goods Offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Configure a Quick Access Card for the Consumer Goods Offline Mobile App

CG Cloud Offline Mobile app supports only outbound deep links to other apps. For example, you can open Salesforce apps such as Slack or external apps from CG Cloud Offline Mobile app. Configure a quick access card that your reps can use to open allowlisted Salesforce apps and third-party apps without leaving the Consumer Goods Offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55409e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55409e48 ">To configure quick access cards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55409e48 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>
          </tr>
        </tbody>
      </table>

Based on sales reps' usage, you can create separate quick access cards for the user and store cockpits. If a rep clicks a record in the quick access card, for an app that isn't installed on the device, the link opens in a browser.

Prerequisites:

- The URL scheme of the third-party app is allowlisted.
- The Salesforce app or third-party app URL is configured in the `Facade.startThirdPartyAsync(url)` method to call and invoke the app.

In mobile link configuration, you can define the URLs of Salesforce apps and third-party apps for deep links using macros. When a deep link URL is invoked from CG Cloud offline mobile app, the macros are dynamically populated with respective values. You can use any one of these macros in your custom URL scheme:

- `$ACCOUNTNUMBER$` is replaced by Account.Account\_Number in store cockpit
- `$ACCOUNTID$` is replaced by Account.Id in store cockpit
- `$EMPLOYEENUMBER$` is replaced by current User.EmployeeNumber
- `$SALESORG$` is replaced by User.Sales\_Org

The CG Cloud offline mobile app doesn’t support:

- Inbound communication from other apps to CG Cloud offline mobile app or deep links to a specific screen of the CG Cloud offline mobile app. For example, deep linking to the store cockpit screen from other apps.
- Deep link-based communication from CG Cloud mobile app doesn’t cater to authentication scenarios. Sales reps must log in to external apps based on the apps’ authentication policies.

Use these instructions to deep link a third-party app, such as MySample.

1. From Setup, go to Object Manager, and then find and select **Mobile Links**.
2. In Fields & Relationship, click **Scheme Name**.
3. Add a picklist value mysampleapp to the Quick Access record type for MySample app’s URL scheme.
4. From the App Launcher, find and select Mobile Links, and then click **New**.
5. Select **Quick Access**.
6. Enter the name and description of the mobile link, for example, MySample App.
7. Select the URL scheme to open. In Scheme Name, select the picklist value specified in the Mobile Link object, mysampleapp. You can add more values to this list from the Object Manager.
8. Select the Consumer Goods Offline mobile app screen to show the quick access card on: Your Day or Store Cockpit.
9. Select the sales org.
10. Enter the URL of the app screen to open. For example, to open the Account Detail page in the MySample app, enter accountId=$ACCOUNTID$. This configuration generates a deep link URL in this format: `mysampleapp://accountId=XXXX`.
11. Save your changes.

#### See Also

- [About Salesforce Mobile Apps](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/preface_arch.htm)
- [Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app.htm&type=5&language=en_US)
- [Trailhead: Salesforce Mobile App customization](https://trailhead.salesforce.com/content/learn/modules/salesforce1_mobile_app)