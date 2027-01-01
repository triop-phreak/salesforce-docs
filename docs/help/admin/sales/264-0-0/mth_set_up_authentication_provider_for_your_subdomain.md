---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306101b0df5d666638c347f8d4d3e9c0a91e60d1205537ede7306fe78066f7a1
title: Authentication Providers for Your Enablement Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_set_up_authentication_provider_for_your_subdomain.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_set_up_authentication_provider_for_your_subdomain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1298987eb69d0d728305ef332809860e201efdc14f44b0ffda9276618d1bb4b6
description: After you set up your enablement site's subdomain, select an authentication provider, which determines how all your users—learners, content creators, and release managers—log in to your site. You can select either Salesforce Identity for Enablement, which we recommend, or Trailblazer.me (TBID). The authentication provider that you select determines the login and navigation experience for all of your users.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Authentication Providers for Your Enablement Site

After you set up your enablement site's subdomain, select an authentication provider, which determines how all your users—learners, content creators, and release managers—log in to your site. You can select either Salesforce Identity for Enablement, which we recommend, or Trailblazer.me (TBID). The authentication provider that you select determines the login and navigation experience for all of your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2611e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d2611e61 ">This topic supports these enablement site roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2611e61 ">Salesforce Admins</td>

        </tr>
      </tbody>
    </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_warning.png)

Warning The option to select an authentication provider is available only when either of these conditions is true:

- You haven’t yet created an enablement site.
- You’ve created an enablement site, but no user has taken a quiz.

If you’ve created your enablement site and a user has taken a quiz, the option to select an authentication provider isn’t available.

- **[Considerations for Selecting an Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_considerations_for_choosing_mytrailhead_identity.htm&release=264.0.0&type=5)**  
    To help you determine which authentication provider is right for your company’s enablement site, review how each provider affects your learning and enablement strategy. We recommend that all new enablement sites choose Salesforce Identity for Enablement.
- **[Configure Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_configure_mytrailhead_identity.htm&release=264.0.0&type=5)**  
    To set up Salesforce Identity for Enablement for your enablement site, first create a connected app in Salesforce. The connected app handles data sharing between your enablement site and Salesforce using OpenID Connect and OAuth 2.0—protocols that authenticate users and authorize access to data in your org. Finally, enter your connected app details on your enablement site.
- **[Troubleshoot Login Issues with Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_sifm_troubleshoot.htm&release=264.0.0&type=5)**  
    If you configure your enablement site to use Salesforce Identity for Enablement authentication, users can sometimes encounter issues when they try to log in. Help resolve any issues your users encounter when they visit your site’s login URL and enter the credentials.
- **[Configure Trailblazer.me for Your Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_configure_trailblazer_me.htm&release=264.0.0&type=5)**  
    To set up Trailblazer.me (TBID) for your enablement site, select the appropriate option after you create the subdomain.
- **[Request to Switch Your Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_identity_change.htm&release=264.0.0&type=5)**  
    If you selected Trailblazer.me (TBID) for your enablement site’s authentication provider, you can submit a Salesforce Customer Support case to request to switch to Salesforce Identity for Enablement. If you already selected Salesforce Identity for Enablement for your enablement site’s authentication provider, you can’t request to switch it to TBID.

#### See Also

- [Enablement Site User Menu Items](https://help.salesforce.com/s/articleView?id=sales.mth_user_menu.htm&release=264.0.0&type=5 "The menu that appears when a user clicks their avatar contains items for navigating different parts of your enablement site.")