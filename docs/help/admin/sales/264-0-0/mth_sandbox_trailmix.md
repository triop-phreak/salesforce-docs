---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ab0cbbea88b6d955b2c4855515deeccb6c63618be4575360ec057e6bdbb8426
title: Test Trailmix Assignments with the Trail Tracker App in a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_sandbox_trailmix.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_sandbox_trailmix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eaa8928937bec88c0cef722cd277579ee2b3bdd34fd444cb7ac1a02ef1faded
description: You can test assigning and unassigning trailmixes with the Trail Tracker app in a sandbox.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Test Trailmix Assignments with the Trail Tracker App in a Sandbox

You can test assigning and unassigning trailmixes with the Trail Tracker app in a sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18569e63">User Roles</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d18569e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18569e63 ">Salesforce Admins</td>

          </tr>
        </tbody>
      </table>

1. Log in to the enablement site as a user in production.
2. Ensure that the Trail Tracker API sync has completed in production.
3. Refresh the sandbox from production.

You can now test trailmix assignments and unassignments for that user in a sandbox.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note This process can affect the experience on your enablement site. For example, if you assign a trailmix to the production user in the sandbox, the trailmix is also assigned to the user in production.

#### See Also

- [Sandbox Support for Enablement Sites](https://help.salesforce.com/s/articleView?id=sales.mth_sandbox.htm&release=264.0.0&type=5 "Enablement sites and associated tools, such as the Trail Tracker app, have limited support in a sandbox.")
- [Track and Assign Enablement Site Content with the Trail Tracker App](https://help.salesforce.com/s/articleView?id=sales.mth_install_trail_tracker_app.htm&release=264.0.0&type=5 "Trail Tracker is a free app for assigning and reporting on content for your learners. The app, which is a managed package and not part of your enablement site, adds capabilities for assigning trailmixes, setting deadlines, tracking completion progress, and customizing assignment notifications. The app also provides reports and dashboards to help you get started.")
- [_PDF:_ Trail Tracker Installation Guide](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000000BpHK/4chVdrPHV7vbnIcv5mjiBn2rcSSWscGf.mxYtTwWzX4)
- [_PDF:_ Trail Tracker FAQ](https://org62.my.salesforce.com/sfc/p/000000000062/a/3y000000BpHP/Nf71dOwGi1h9Dseebu_4PveJ5v7auMi2R30E.V3_osg)