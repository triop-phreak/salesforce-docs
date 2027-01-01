---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5262b9d2e0950d4cb8dc7afeba7adc29176bf6f455274e6cfe484c5a147c916
title: Sandbox Support for Enablement Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b6743e10ffd49d46d1fd844bca08961003d823d37ed3ef37c759fc519e45253
description: Enablement sites and associated tools, such as the Trail Tracker app, have limited support in a sandbox.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Sandbox Support for Enablement Sites

Enablement sites and associated tools, such as the Trail Tracker app, have limited support in a sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11071e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d11071e61 ">This topic supports these enablement site roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11071e61 ">Salesforce Admins</td>

        </tr>
      </tbody>
    </table>

## Enablement Site Setup and Content

Setting up an enablement site and publishing content is supported only with user licenses in production. These steps aren’t supported for user licenses in a sandbox.

However, you can effectively test workflows before rolling out an enablement site by limiting the users who have permission to access site functionality. For example, you can create a content collection that only a small number of acceptance testing users can access. You can also use the content preview and release preview capabilities to validate content before learners can access it.

## Trail Tracker App

You can install the Trail Tracker app in a sandbox with these limitations.

- The user IDs in the sandbox must match user IDs in production.
- The user who sets up Trail Tracker must have a valid user ID in production.
- The app can sync data only with content that’s published in production.
- You can build and test workflows in a sandbox by simulating trigger actions. For example, if you want to notify a manager when a user completes an assigned module, create a User Badge record where the module’s status is Completed.
- You can’t test module recommendations in the Guidance Center panel in a sandbox.
- You can test assigning and unassigning trailmixes in a sandbox. See [Test Trailmix Assignments with the Trail Tracker App in a Sandbox](https://help.salesforce.com/s/articleView?id=sales.mth_sandbox_trailmix.htm&release=264.0.0&type=5 "You can test assigning and unassigning trailmixes with the Trail Tracker app in a sandbox.").

#### See Also

- [Enablement Sites Rollout Guide](https://help.salesforce.com/s/articleView?id=sales.mth_rollout.htm&release=264.0.0&type=5 "Get started with enablement sites (formerly myTrailhead) and deliver your company’s unique learning content through a branded experience powered by the Trailhead online learning platform.")
- [Allow Learners to Access Enablement Site Content Collections](https://help.salesforce.com/s/articleView?id=sales.mth_content_permissions.htm&release=264.0.0&type=5 "Ensure that learners can access only the trails and modules that are relevant to their disciplines or job requirements. Create content collections for your different audiences, and then use permission sets to enable access to specific content collections. Only learners with permission to access a particular content collection can view and complete the trails and modules included in the collection.")
- [Preview a Module in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_preview.htm&release=264.0.0&type=5 "Preview a module and units that you’re working on in your local Trailmaker Content workspace, and share the preview with collaborators. This preview provides an opportunity for content creators and collaborators to review formatted content before it’s added to a release. The preview is read-only, limited to one module, and isn’t available for a trail.")
- [Preview a Release in Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_preview_content_on_mytrailhead.htm&release=264.0.0&type=5 "Your content stakeholders can preview all the new or changed trails and modules that you plan to publish in a release. The full release preview shows new or changed content in the context of all published content in your company’s enablement site. Only users with the appropriate permission can access the full release preview.")
- [Show Enablement Site Content in Salesforce with Guidance Center and Learning Home](https://help.salesforce.com/s/articleView?id=sales.mth_incorporate_mth_into_in_app_learning.htm&release=264.0.0&type=5 "In Lightning Experience, Learning Paths in the Guidance Center panel and Learning Home enable users to find and complete content that’s personalized to their role and activity. This content is available directly in Salesforce, which helps users learn in the flow of work and boosts Salesforce adoption and productivity. Admins can assign modules published on your enablement site to users, and then users can find and complete assigned content directly in Salesforce.")
- [Track and Assign Enablement Site Content with the Trail Tracker App](https://help.salesforce.com/s/articleView?id=sales.mth_install_trail_tracker_app.htm&release=264.0.0&type=5 "Trail Tracker is a free app for assigning and reporting on content for your learners. The app, which is a managed package and not part of your enablement site, adds capabilities for assigning trailmixes, setting deadlines, tracking completion progress, and customizing assignment notifications. The app also provides reports and dashboards to help you get started.")
- [_PDF:_ Trail Tracker Installation Guide](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000000BpHK/4chVdrPHV7vbnIcv5mjiBn2rcSSWscGf.mxYtTwWzX4)
- [_PDF:_ Trail Tracker FAQ](https://org62.my.salesforce.com/sfc/p/000000000062/a/3y000000BpHP/Nf71dOwGi1h9Dseebu_4PveJ5v7auMi2R30E.V3_osg)