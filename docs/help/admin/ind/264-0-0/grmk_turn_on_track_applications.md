---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fa5a3529e1441ce449d0f6a58605f925da38d650087deec56cc4a397e508e60
title: Turn on Track Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_turn_on_track_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_track_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59c0bdabce173855be8c32995d6cd16a44eb473345f40ae5645d4aafb20f6f6b
description: Track applications from intake through decision by using Application Form, Application Form Evaluation, and related objects. Application Form is the standard for applications across Nonprofit Cloud and Industries.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Turn on Track Applications

Track applications from intake through decision by using Application Form, Application Form Evaluation, and related objects. Application Form is the standard for applications across Nonprofit Cloud and Industries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2016e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">To turn on Track Applications in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">Grantmaking Application Management by Internal User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">To use Track Applications in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">Grantmaking Application Management by External User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">To review applications within Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">Grantmaking Applications Review Internal permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">To review applications in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2016e66 ">Grantmaking Applications Review External permission set</td>

          </tr>
        </tbody>
      </table>

The Application Form and related objects support key features such as compliant data sharing, stage management, and form framework. Adopting this standard makes sure that you can enjoy future platform enhancements as they’re released.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_note.png)

Note You can use Application Form or Individual Application to track applications, however, the Individual Application object won't receive future platform enhancements.

1. From Setup, in the Quick Find box, enter Grantmaking, and then select **Grantmaking Settings**.
2. Turn on **Track Applications through the intake process to the decision using the Application Form, Application Form Evaluation, and related objects**.
    
    After you turn on Track Applications, you can’t turn it off. We recommend that you first create a sandbox to test Track Applications in Salesforce.