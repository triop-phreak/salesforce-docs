---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bbee4ce1531a5e8070b6289759c32e682892c7b90ba68822a4ea1dce18e087e
title: Connect Your Enablement Site to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_set_up_mytrailhead_in_your_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_set_up_mytrailhead_in_your_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c32dcae032948d81faf4d3992df751d3de39bf68694e510fab34c8ea09e97821
description: Give your Experience Cloud site members access to your enablement site content.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Connect Your Enablement Site to an Experience Cloud Site

Give your Experience Cloud site members access to your enablement site content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16181e63">User Roles and Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">To create, customize, or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16181e63 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p>View Setup and
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Membership in the Experience Cloud site</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable Experience Cloud site members for your enablement site, review the [impacts of some key decisions for your implementation](https://help.salesforce.com/s/articleView?id=sales.mth_community_user_experience_on_mth.htm&release=264.0.0&type=5 "Before you enable Experience Cloud site members for your enablement site, review the impacts of some key decisions on your implementation. Evaluate how connecting your enablement site to an Experience Cloud site and how your authentication provider affect the user experience for Experience Cloud site members.").

1. If your enablement site’s authentication provider is Salesforce Identity for Enablement, set up a connected app for authenticating Experience Cloud site members into your enablement site. Complete the steps in [Configure Salesforce Identity for Enablement](https://help.salesforce.com/s/articleView?id=sales.mth_configure_mytrailhead_identity.htm&release=264.0.0&type=5 "To set up Salesforce Identity for Enablement for your enablement site, first create a connected app in Salesforce. The connected app handles data sharing between your enablement site and Salesforce using OpenID Connect and OAuth 2.0—protocols that authenticate users and authorize access to data in your org. Finally, enter your connected app details on your enablement site.").
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_important.png)
    
    Important For the connected app’s login URL, use your Experience Cloud site URL.
2. Determine which content your Experience Cloud site members can access. Create content collections and permission sets that grant access to specific content. Complete the steps in [Allow Learners to Access Enablement Site Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions.htm&release=264.0.0&type=5 "Ensure that learners can access only the trails and modules that are relevant to their disciplines or job requirements. Create content collections for your different audiences, and then use permission sets to enable access to specific content collections. Only learners with permission to access a particular content collection can view and complete the trails and modules included in the collection.").
3. To run reports that include site members and their activity, [install the Trail Tracker app](https://help.salesforce.com/s/articleView?id=sales.mth_install_trail_tracker_app.htm&release=264.0.0&type=5 "Trail Tracker is a free app for assigning and reporting on content for your learners. The app, which is a managed package and not part of your enablement site, adds capabilities for assigning trailmixes, setting deadlines, tracking completion progress, and customizing assignment notifications. The app also provides reports and dashboards to help you get started.").
4. Link to enablement site content from your Experience Cloud site. See [Considerations for Connecting Your Enablement Site to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=sales.mth_community_user_experience_on_mth.htm&release=264.0.0&type=5 "Before you enable Experience Cloud site members for your enablement site, review the impacts of some key decisions on your implementation. Evaluate how connecting your enablement site to an Experience Cloud site and how your authentication provider affect the user experience for Experience Cloud site members.").

#### See Also

- [Enablement Site User Menu Items](https://help.salesforce.com/s/articleView?id=sales.mth_user_menu.htm&release=264.0.0&type=5 "The menu that appears when a user clicks their avatar contains items for navigating different parts of your enablement site.")
- [Assign Permissions for Enablement Site Users](https://help.salesforce.com/s/articleView?id=sales.mth_assign_permissions.htm&release=264.0.0&type=5 "All your users—release managers, content creators, and learners—need the appropriate user permissions to access the appropriate features and fulfill their roles. A Salesforce admin configures user permissions in Setup in Salesforce.")
- [Considerations for Getting Started with Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions_considerations.htm&release=264.0.0&type=5 "Content collections provide flexibility for your company’s learning experience, but they also introduce complexity forenablement sites that have published content. If your company already has an enablement site, you can expand your learning experience by using content collections.")
- [Examples of Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_collections_examples.htm&release=264.0.0&type=5 "Each company’s learning experience is different and supports unique groups of learners and a broad range of training and enablement requirements. Content collections can be simple or complex, depending on the size and learning requirements of your company. To help you generate ideas for fulfilling your company’s specific content strategy, explore examples of suggested content collection scenarios.")
- [Track and Assign Enablement Site Content with the Trail Tracker App](https://help.salesforce.com/s/articleView?id=sales.mth_install_trail_tracker_app.htm&release=264.0.0&type=5 "Trail Tracker is a free app for assigning and reporting on content for your learners. The app, which is a managed package and not part of your enablement site, adds capabilities for assigning trailmixes, setting deadlines, tracking completion progress, and customizing assignment notifications. The app also provides reports and dashboards to help you get started.")
- [Create SSO Links to Enablement Site Content (Trailblazer.me)](https://help.salesforce.com/s/articleView?id=sales.mth_build_sso_link_to_mytrailhead_content.htm&release=264.0.0&type=5 "If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).")