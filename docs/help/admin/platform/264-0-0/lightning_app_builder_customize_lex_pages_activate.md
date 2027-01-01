---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b33a3cbfee9fc00fe376090a5d82dea159757fe36e840509508a71fb3057818
title: Activate Lightning Record or Home Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_customize_lex_pages_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dabd69a12698dd0ba671d1260562506a5f01e58c5fef8ecc317b569f2d162c5
description: Is your custom Lightning page ready for your users? Use the Activation function inside the Lightning App Builder to get the page out to them. You can make your custom page the default page for all users, assign it to specific Lightning apps, or assign it to record types and profiles. Assigning the page to a Lightning app, record type, or profile gives your users access to a page customized for the context they’re working in.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Activate Lightning Record or Home Pages

Is your custom Lightning page ready for your users? Use the Activation function inside the Lightning App Builder to get the page out to them. You can make your custom page the default page for all users, assign it to specific Lightning apps, or assign it to record types and profiles. Assigning the page to a Lightning app, record type, or profile gives your users access to a page customized for the context they’re working in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Home and utility bar pages available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app and record pages available in: both the Salesforce mobile app and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email application pane pages available in: both Salesforce Classic and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147221e106">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147221e106 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147221e106 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create a record or Home page, or open an existing one in the Lightning App Builder.
2. If you opened a page that is ready for your users, click **Activation**.
3. If you created a page or opened a page that needs adjustment, make the necessary changes, click **Save**, and then click **Activate**.
4. Choose how you want to activate the page.
    - Make the page the org default.
        
        After you activate a Lightning record page as the org default, it's selected as the Lightning Experience override for the View action in the Override Properties panel. Lightning record pages set as the org default become the default record page only for the object that they're associated with.
    - Make the page the default page for specific Lightning apps.
        
        If you activate a Lightning record page for specific Lightning apps only, the page takes precedence over the Lightning Experience Override setting for the View action on the object in those apps.
    - Assign the page to a combination of Lightning apps, record types, and profiles.
        
        Record type assignment is available only for record pages.
    - Assign the page to a form factor, such as a desktop or phone.
        
        This option isn't available for Home pages.
5. On the activation screen, click the tab for the option you’ve chosen, and follow the steps to activate the page.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip You can also assign home pages from Setup. Enter Home in the Quick Find box, and then select **Home**.
    
    - Classic apps can be viewed in Lightning Experience, but you can’t display different home pages assigned for specific apps and profiles. Upgrade Classic apps to Lightning apps from the App Manager to make home page assignments.
    - If you no longer want a page to be an app or org default, redo the activation process for the page, and select the option to remove it as the default.
    - If you activate a page and then return to make changes, you don’t have to activate it again. Clicking **Save** after you make your edits pushes the changes to your users.

#### See Also

- [Create and Configure Lightning Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&release=264.0.0&type=5 "Use the Lightning App Builder to add, remove, or reorder components on a record or Home page to give users a customized view.")
- [Lightning App Builder Considerations](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with Lightning pages and Lightning apps in the Lightning App Builder.")