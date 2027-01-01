---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3002f9c91adad3929c1dec1dd11b1d42e5f22b3b438c0734c3d2f47426cba7c7
title: Request to Switch Your Authentication Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_identity_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_identity_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abc073b14614bd8506810db0b407ca141a4ccdf98369177d2775d03731f41a32
description: If you selected Trailblazer.me (TBID) for your enablement site’s authentication provider, you can submit a Salesforce Customer Support case to request to switch to Salesforce Identity for Enablement. If you already selected Salesforce Identity for Enablement for your enablement site’s authentication provider, you can’t request to switch it to TBID.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Request to Switch Your Authentication Provider

If you selected Trailblazer.me (TBID) for your enablement site’s authentication provider, you can submit a Salesforce Customer Support case to request to switch to Salesforce Identity for Enablement. If you already selected Salesforce Identity for Enablement for your enablement site’s authentication provider, you can’t request to switch it to TBID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7448e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">To configure the authentication provider:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7448e63 ">Manage Site Settings</td>

          </tr>
        </tbody>
      </table>

How does switching your authentication provider affect the login and navigation experience for your enablement site’s users?

- Because of caching, it can take up to an hour for Salesforce Identity for Enablement to become effective on your enablement site.
- Until the cache clears, the TBID experience remains effective. For learners that earned points and badges from both Trailhead content and enablement site content, their profile continues to reflect activity from both platforms.
- After the cache clears and Salesforce Identity for Enablement becomes effective, the profile page is no longer available for a learner who’s logged in to your enablement site. Earned points remain associated with the learner’s account, but they don’t appear on the enablement site. The next time the learner logs in to Trailhead, their Trailhead profile reflects only the points and badges that they earned from Trailhead content.
- If a learner is using the Trailhead GO mobile app when the switch to Salesforce Identity for Enablement becomes effective, the learner can notice issues with the org picker in the app.
    
      
    | Operating System | User Context | Org Picker Behavior after the Switch Occurs |
    | --- | --- | --- |
    | iOS | Logged in with TBID credentials and viewing an enablement site | Shows redundant entries for the Trailhead domain |
    | Android™ | Logged in with TBID credentials and viewing Trailhead | Shows an entry for the enablement site, but prompts the user to log out when they select it |

1. Complete the steps in [Configure Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_configure_mytrailhead_identity.htm&release=264.0.0&type=5 "To set up Salesforce Identity for Enablement for your enablement site, first create a connected app in Salesforce. The connected app handles data sharing between your enablement site and Salesforce using OpenID Connect and OAuth 2.0—protocols that authenticate users and authorize access to data in your org. Finally, enter your connected app details on your enablement site.") for creating a connected app in Salesforce that handles data sharing between your enablement site and your org.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_important.png)
    
    Important Stop when you reach step [9](https://help.salesforce.com/s/articleView?id=sales.mth_configure_mytrailhead_identity.htm&release=264.0.0&type=5) in [Configure Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_configure_mytrailhead_identity.htm&release=264.0.0&type=5 "To set up Salesforce Identity for Enablement for your enablement site, first create a connected app in Salesforce. The connected app handles data sharing between your enablement site and Salesforce using OpenID Connect and OAuth 2.0—protocols that authenticate users and authorize access to data in your org. Finally, enter your connected app details on your enablement site."). If you’ve already set up TBID for your enablement site, the Identity Setup page for Salesforce Identity for Enablement isn’t available.
2. Access the Salesforce Customer Support page.
    1. Log in to the Trailblazer Community.
    2. From the Community tab, select **Salesforce Help**.
    3. From [Salesforce Help](https://help.salesforce.com/home), click the **Contact Support** tab.
3. Create a case.
    1. On the Salesforce Customer Support page, click **Create a Case**.
    2. Select **Product or Technical Support**.
    3. For Product, select **Other Salesforce**.
    4. For Topic, select **myTrailhead**, and then click **Next**.
    5. Enter your org ID, and then select **Production** for Instance Type.
    6. In the Details section, include this information.
        
        - Specify that you want to request to change your enablement site’s authentication provider from TBID to Salesforce Identity for Enablement.
        - Include the URL for your enablement site’s login page.
        
        The login page URL isn’t the same as the callback URL that you created for your connected app. Your login page URL depends on whether your enablement site supports internal users from your Salesforce org or external users who are Experience Cloud site members.
        
         
        | Enablement Site Audience | URL to Enter |
        | --- | --- |
        | Internal users | Your Salesforce My Domain login URL, such as https://purealoe.my.salesforce.com. |
        | External users | Your Experience Cloud site URL, such as https://fixcoffee.com/community. |
    7. Complete the remaining fields, and then click **Create Case**.

When your case is processed, a support agent asks for your permission to log in to your org. Then, they update the appropriate settings with your connected app’s Consumer Key and Consumer Secret.

#### See Also

- [Considerations for Selecting an Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_considerations_for_choosing_mytrailhead_identity.htm&release=264.0.0&type=5 "To help you determine which authentication provider is right for your company’s enablement site, review how each provider affects your learning and enablement strategy. We recommend that all new enablement sites choose Salesforce Identity for Enablement.")
- [Troubleshoot Login Issues with Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_sifm_troubleshoot.htm&release=264.0.0&type=5 "If you configure your enablement site to use Salesforce Identity for Enablement authentication, users can sometimes encounter issues when they try to log in. Help resolve any issues your users encounter when they visit your site’s login URL and enter the credentials.")
- [Enablement Site User Menu Items](https://help.salesforce.com/s/articleView?id=sales.mth_user_menu.htm&release=264.0.0&type=5 "The menu that appears when a user clicks their avatar contains items for navigating different parts of your enablement site.")