---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ede89f061c408f8b861cac299396e102eee756249855bfa98574fdaedaefcfc
title: Enable Content Builder Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_enable_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_enable_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51c5f43ea8bdb27ff6d26fbb6b42de55a4590c93961a558d5d0cf6558bda2829
description: To use the built-in approvals process in Marketing Cloud Engagement, an admin must turn on the feature for Content Builder. Notify content creators before you enable approvals because it can disrupt their workflow.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Enable Content Builder Approvals

To use the built-in approvals process in Marketing Cloud Engagement, an admin must turn on the feature for Content Builder. Notify content creators before you enable approvals because it can disrupt their workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d2931e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2931e38 ">To submit content for approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2931e38 ">
              <p>Approval Items—Create and Edit</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Workflow
                Teams—Add/Remove User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2931e38 ">To select audiences for content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2931e38 ">
              <p>View on Email &gt; Subscribers &gt; List </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View on Email &gt; Subscribers &gt;
                Data Extension</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Engagement, hover over your username and click **Setup**.
2. Select **Feature Settings** | **Content Builder** | **Approvals Settings**.
3. Click **Create a Team**.
4. Under Teams & Workflows, choose an approval workflow and assign a team name.
5. For Assign a Workflow Role, search for users and select the roles for each person.
6. Click **Apply**, and then click **Close**.
7. To enable Approvals, click **On** and confirm the change.