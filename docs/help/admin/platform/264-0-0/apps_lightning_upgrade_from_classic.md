---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a8202c5ab4b9f095a0d72e36d89cca0b8b79692d1d6b2e17360cb2c0f6f65eb
title: Upgrade Classic Apps to Lightning Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_lightning_upgrade_from_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_lightning_upgrade_from_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65bf2dfd1b5b4a104a1ead8c16906e2cad1d08c4737f676e88504cd8c35ad628
description: You can upgrade a Classic app to a Lightning app in Lightning Experience, enhancing it for your Lightning Experience users with a customized color, logo, utility bar, and more items like Lightning pages supported in the navigation bar.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Upgrade Classic Apps to Lightning Apps

You can upgrade a Classic app to a Lightning app in Lightning Experience, enhancing it for your Lightning Experience users with a customized color, logo, utility bar, and more items like Lightning pages supported in the navigation bar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142942e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142942e82 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142942e82 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142942e82 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142942e82 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can’t upgrade a Salesforce Classic console app to Lightning Experience. You can choose to display or hide the app in the Lightning Experience App Launcher, but you can’t edit the app from the App Manager page in Lightning Experience Setup. To get started in Lightning Experience, customize these Salesforce-provided Lightning console apps: Service Console and Sales Console. You can also recreate your Salesforce Classic console app in Lightning Experience, but using the Salesforce out-of-the-box app is faster and easier.

1. From the Home tab in Setup, enter App in the Quick Find box, then select **App Manager**.
2. Find the Classic app that you want to upgrade in the apps list. A checkmark in the Visible in Lightning Experience column means that the app is accessible in Lightning Experience via the App Launcher and is fully functional. Even though a Classic app works in Lightning Experience, it doesn’t take advantage of all the benefits of being a Lightning app. That’s why we recommend that you upgrade it.
3. Click ![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png), and select **Upgrade**.
4. Review the app properties and update them if necessary.
    
    If you have custom Lightning Home pages assigned to profiles in your org, and the app you’re upgrading is visible in Lightning Experience, you see a checkbox that lets you apply those Home page profile assignments to the upgraded app. Selecting the checkbox ensures that users see the custom Home page assigned to their profile when they're working in the upgraded app, and that you can modify those Home page assignments if you need to.
5. Click **Upgrade**.
    
    Your Classic app is copied and upgraded for Lightning Experience. You now have two versions of the app: a Classic version, and a Lightning version. After you upgrade it, the Classic app is no longer accessible in Lightning Experience via the App Launcher. You still see the Classic app in the apps list, but with the Visible in Lightning column deselected.

The two versions of your app now must be managed separately. Future changes you make to the Classic app won’t be reflected in the Lightning version of the app, and vice versa. You can toggle the availability of your Classic apps in Lightning Experience by selecting or deselecting **Show in Lightning Experience** on the Classic app’s detail page.

#### See Also

- [Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_overview_lightning.htm&release=264.0.0&type=5 "With apps in Lightning Experience, members of your org can work more efficiently by easily switching between apps. Users can open apps you’ve created from the App Launcher. What’s most important to sales reps? Accounts, events, and organizations. How about sales managers? Reports and dashboards make the top of the list. Lightning apps take things to another level past Classic apps by letting you brand your apps with a custom color, logo, and utility bar.")
- [Salesforce App Considerations](https://help.salesforce.com/s/articleView?id=platform.apps_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with apps in either Lightning Experience or Salesforce Classic.")