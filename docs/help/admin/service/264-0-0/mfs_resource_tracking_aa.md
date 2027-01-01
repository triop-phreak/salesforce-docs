---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6ed45ea78f7fdc246ffdca2949d708780d9f4ab39d71214d32121fc93294460
title: Limit Mobile Workers’ Location Tracking for Appointment Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_resource_tracking_aa.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_resource_tracking_aa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 660d80dad30048181969e046c639375a58f8602b38cafdfbc892a5a04e3c3a3d
description: Appointment Assistant customers can choose to track the location of mobile workers only in the En Route status, meaning that they’re on the way to their next service appointment.
products:
  - Field Service
release: "264"
---
# Limit Mobile Workers’ Location Tracking for Appointment Assistant

Appointment Assistant customers can choose to track the location of mobile workers only in the En Route status, meaning that they’re on the way to their next service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83706e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83706e75 ">To configure resource tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83706e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83706e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83706e75 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Field Service Mobile, and then select **Field Service Mobile Settings**.
2. Open the required settings.
3. Under Additional Settings, select **Enable Limited Tracking**.