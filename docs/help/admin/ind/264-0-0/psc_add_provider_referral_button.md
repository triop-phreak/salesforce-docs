---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 637cfdcb3114e08b9d5479eabd039f846a6daee0121ae170f919f5272917ec6e
title: Add a Create Referral Button to a Case or Referral Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_add_provider_referral_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_add_provider_referral_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23ecc42cdd035b3845809eb49c475387a079a44f55a66ae526c9e016f15a781e
description: Let caseworkers create an outbound referral from a case or an inbound referral by opening the provider referral guided flow on a record page.
products:
  - Public Sector
release: "264"
---
# Add a Create Referral Button to a Case or Referral Page

Let caseworkers create an outbound referral from a case or an inbound referral by opening the provider referral guided flow on a record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75813e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">To create custom buttons or links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">To access Create Outbound Referral Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">OmniStudio Admin AND Provider Management Access permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">To access cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 "> Public Sector Access permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">To access referrals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75813e63 ">Case Referral permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **Referral/OutboundReferral** and click **Create Outbound Referral (Version 1)**.
3. Click ![The action menu, a down-pointing arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png)and select **How To Launch**.
4. Find and copy the Lightning URL.
    
    You apply the URL when you configure the button.
5. From Setup, in Object Manager, select **Case** or **Referral**.
6. Click **Button, Links, and Actions**, and then click **New Button or Link**.
7. Configure the button.
    1. Enter a label for the button, for example, Create Referral. Then press Tab to populate the API name.
    2. For Display Type, select **Detail Page Button**.
    3. For Behavior, select **Display in existing window with sidebar**.
    4. For Content Source, select **URL**.
    5. In the Custom Button or Link Editor text box, for Case, enter the URL that you copied in this format: \[Lightning-URL\]&c\_\_ContextId={!Case.Id}. For Referral, enter the URL that you copied in this format: \[Lightning-URL\]&c\_\_ContextId={!Referral.Id}
        
        To change the title of the tab that the flow opens in, change the value of `omniscript__tabLabel` in the URL. For example, to set the tab title to Create Referral: omniscript\_\_tabLabel=Create%20Referral
        
        To change the tab icon, for Case, add the `omniscript__tabIcon` parameter to the URL with value that you want: \[Lightning-URL\]&omniscript\_\_tabIcon=standard:product\_transfer\_state&c\_\_ContextId={!Case.Id}. For Referral, add the parameter in this format: \[Lightning-URL\]&omniscript\_\_tabIcon=standard:product\_transfer\_state&c\_\_ContextId={!Referral.Id}
8. Save your changes.
    
    You can now add the button to the page layout.
9. On the Object Manager page for Case, select **Case Page Layouts**. Or on the Object Manager page for Referral, select **Page Layouts**
10. For the page that you want to add the button to, click ![more actions, down-pointing arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png) and select **Edit**.
11. Click **Buttons**.
12. For a Case page, drag the **Create Referral** button to the Custom Buttons list under Case Detail. For a Referral page, drag the **Create Referral** button to the Custom Buttons list under Referral Detail.
13. Save your changes.