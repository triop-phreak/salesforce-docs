---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe9cbc29e6b48153da30b81da3c5ab9a83fd74bda0633c981b30fafa2c1efe0c
title: Create an Experience Cloud App Pass for Apple Wallet or Google Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_apple_wallet.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_apple_wallet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64eb926c0569577ecb026cb0730892f0b710c21f9ca518eaba2f80fa5e049159
description: With an Apple Wallet or Google Wallet pass, you can create easily accessible digital tickets or cards for certain features of your Experience Cloud app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create an Experience Cloud App Pass for Apple Wallet or Google Wallet

With an Apple Wallet or Google Wallet pass, you can create easily accessible digital tickets or cards for certain features of your Experience Cloud app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22992e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22992e59 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22992e59 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22992e59 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22992e59 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. Create a pass for your Experience Cloud app on a site that hosts passes.
2. Configure a [Rich Content Editor component](https://help.salesforce.com/s/articleView?id=experience.community_builder_rich_text_component.htm&language=en_US) or create a custom Lightning web component with a link to your app’s pass.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_tip.png)
    
    Tip If the URL is static, we recommend using the Rich Content Editor component. If the URL is dynamic, we recommend creating a custom Lightning web component so that you can configure how the component handles the URL changes.
3. In Experience Builder, add the component with the pass link to the applicable page of your Experience Cloud site.
4. In the Setup for Mobile Publisher project for the app, review the URL Management settings. Verify that the Default Method for Opening URLs field is set to `In-App Browser` or `External Browser`.
    
    If the default method is set to another value, enter the pass URL in either the In-App Browser URLs exception field or the External Browser URLs exception field.
    
    Apple Wallet and Google Wallet pass links aren’t supported in other URL-management methods.

#### See Also

- [Manage How URLs Open from Your App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_url_manage.htm&release=264.0.0&type=5 "In your app’s Setup for Mobile Publisher project, use the URL Management section to configure how URLs open from your Mobile Publisher for Experience Cloud app.")