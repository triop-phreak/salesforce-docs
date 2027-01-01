---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3617b05de0561e48556f5e51dff1b118af533b4881c9e64806cae3227a37a91
title: Grant Object Access in the Salesforce Scheduler Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_grant_scheduler_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_grant_scheduler_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7299c1d4c2026fb80e1d29b0aa21b53b8ecd5273ed5ff0488cf0704ef8f1243
description: Give the Salesforce Scheduler permission set access to the appointment objects that Medicare Sales Flow uses to schedule a visit.
products:
  - Health
release: "264"
---
# Grant Object Access in the Salesforce Scheduler Permission Set

Give the Salesforce Scheduler permission set access to the appointment objects that Medicare Sales Flow uses to schedule a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26217e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26217e64 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26217e64 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Create the Salesforce Scheduler permission set in [Get Your Org Ready to Use Medicare Sales Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_org_set_up_for_medicare_sales.htm&release=264.0.0&type=5 "Provision the packages and permission sets, and turn on the Data Cloud, provider search, and scheduler features that Medicare Sales Flow uses.") before you grant object access. Set Appointment Topic Time Slot access in this topic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26217e105">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26217e108">Access</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d26217e105 ">
              <p>Service Resource</p>
              <p>Service Territory</p>
              <p>Appointment Topic Time Slot</p>
              <p>Work Type</p>
              <p>Work Type Group</p>
              <p style="margin-bottom:0;">Assigned Resource</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d26217e108 ">Read, Create</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d26217e105 ">Service Appointment</td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d26217e108 ">Read, Create, Edit</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select the Salesforce Scheduler permission set that you created.
3. Click **Object Settings**.
4. For each object in the table, set the access, and then save your changes.