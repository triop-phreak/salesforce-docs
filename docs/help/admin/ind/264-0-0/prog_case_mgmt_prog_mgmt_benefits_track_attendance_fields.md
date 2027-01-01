---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f6797697c269bc8ffbf3b922cd54e322e0fdbfe9fda0e8838c2ba3a9f0597ea
title: View Additional Benefit Disbursal Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_benefits_track_attendance_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_track_attendance_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d39135ccf500f14f3f3eda09cb8b926b2e92bbbc0d4a8068702d48b9eaf966
description: To view additional fields when you track attendance and create ad hoc benefit disbursements, select a field set that includes the fields that you want captured on the benefit disbursement for a specific benefit. For example, create a field set that includes the fields to assess the mental health of the participants or to verify whether a participant completed their homework that day. The fields from the field set appear on the Attendance tab on a benefit session and when creating a new ad hoc benefit disbursement.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# View Additional Benefit Disbursal Fields

To view additional fields when you track attendance and create ad hoc benefit disbursements, select a field set that includes the fields that you want captured on the benefit disbursement for a specific benefit. For example, create a field set that includes the fields to assess the mental health of the participants or to verify whether a participant completed their homework that day. The fields from the field set appear on the Attendance tab on a benefit session and when creating a new ad hoc benefit disbursement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3827e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3827e61 ">To create field sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3827e61 ">Customize Application user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3827e61 ">To customize benefit disbursement fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3827e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, create a field set on the Benefit Disbursement object.
2. From the App Launcher, find and select **Benefits**.
3. Select the benefit that you want to relate the field set to, and click **Edit**.
4. In Benefit Disbursement Field Set, select the field set.
5. Save your changes.

#### See Also

- [Creating and Editing Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US)