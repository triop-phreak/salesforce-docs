---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 874532bc0ca2a7b5a2889b635b345af2a9b36278dd90ad6416a17d38d3606420
title: Show Enablement Site Content in Salesforce with Guidance Center and Learning Home
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_incorporate_mth_into_in_app_learning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_incorporate_mth_into_in_app_learning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4f03640b176b1703689ffeb3190996ebb6910673d439ee679b44b9dcbe86499
description: In Lightning Experience, Learning Paths in the Guidance Center panel and Learning Home enable users to find and complete content that’s personalized to their role and activity. This content is available directly in Salesforce, which helps users learn in the flow of work and boosts Salesforce adoption and productivity. Admins can assign modules published on your enablement site to users, and then users can find and complete assigned content directly in Salesforce.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Show Enablement Site Content in Salesforce with Guidance Center and Learning Home

In Lightning Experience, Learning Paths in the Guidance Center panel and Learning Home enable users to find and complete content that’s personalized to their role and activity. This content is available directly in Salesforce, which helps users learn in the flow of work and boosts Salesforce adoption and productivity. Admins can assign modules published on your enablement site to users, and then users can find and complete assigned content directly in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17664e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d17664e61 ">This topic supports these enablement site
            roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17664e61 ">
            <ul>
              <li>Salesforce Admins</li>

              <li>Content Creators</li>

              <li>Learners</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note Learning Paths in the Guidance Center panel and Learning Home aren’t available in Salesforce Classic or Experience Cloud sites.

## For Admins

Admins and designated superusers can assign relevant modules to users, matching the content to the location in Salesforce where users encounter it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)

Tip Make sure that a learner who’s assigned a module can access the content collection that contains the module.

## For Learners

A user’s assigned modules appear in the Guidance Center panel and the Learning Home app in Salesforce. Learners can access the content, complete quizzes, and earn badges right in Salesforce.

![Guidance Center panel in Lightning Experience, showing a module assigned to the user](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/learning_paths.png)

A user can discover assigned content by clicking the Guidance Center icon (1) in the global header. The Guidance Center panel (2) shows content related to the page they’re on and other modules that the admin assigned to them. A user can also click **Go to Learning Home** (3), which navigates them to Learning Home in Salesforce.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)

Tip You can also get to Learning Home using the App Launcher. For easy access, add Learning Home to your navigation bar.

![Learning Home in Lightning Experience, showing a module assigned to the user](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/learning_home.png)

Learning Home shows content on these tabs:

- The Required tab (1) shows assigned modules with a due date.
- The Suggested tab (2) shows assigned modules with no due date.
- The In Progress tab (3) shows modules that a user has started.
- The Completed tab (4) shows modules that a user has finished.

In both the Guidance Center panel and Learning Home, the user doesn’t navigate to your enablement site. They can complete your content, including quizzes, directly in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note Your enablement site’s selected authentication provider can affect how learners view points and badges that they earn by completing content in the Guidance Center panel and Learning Home. For more information, see [Considerations for Selecting an Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_considerations_for_choosing_mytrailhead_identity.htm&release=264.0.0&type=5 "To help you determine which authentication provider is right for your company’s enablement site, review how each provider affects your learning and enablement strategy. We recommend that all new enablement sites choose Salesforce Identity for Enablement.").

#### See Also

- [Considerations for Selecting an Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_considerations_for_choosing_mytrailhead_identity.htm&release=264.0.0&type=5 "To help you determine which authentication provider is right for your company’s enablement site, review how each provider affects your learning and enablement strategy. We recommend that all new enablement sites choose Salesforce Identity for Enablement.")
- [Allow Learners to Access Enablement Site Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions.htm&release=264.0.0&type=5 "Ensure that learners can access only the trails and modules that are relevant to their disciplines or job requirements. Create content collections for your different audiences, and then use permission sets to enable access to specific content collections. Only learners with permission to access a particular content collection can view and complete the trails and modules included in the collection.")
- [Considerations for Getting Started with Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions_considerations.htm&release=264.0.0&type=5 "Content collections provide flexibility for your company’s learning experience, but they also introduce complexity forenablement sites that have published content. If your company already has an enablement site, you can expand your learning experience by using content collections.")
- [Personalize the Navigation Bar in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_tabs_lex.htm&language=en_US)
- [Personalized Navigation Considerations](https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_tabs_lex_considerations.htm&language=en_US)