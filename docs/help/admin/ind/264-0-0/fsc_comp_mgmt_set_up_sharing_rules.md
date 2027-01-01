---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9022abc45785caeb3163915010e4be5c993501ed6b376837aab0f27a74f0738d
title: Set Up Sharing Rules for Complaint Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_comp_mgmt_set_up_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_comp_mgmt_set_up_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fdb34488de3aa4ac908899484d74ed6d7bfc861e6374b25270cbd5aa45eb64e
description: Use sharing rules to extend sharing access to your portal users. Sharing rules give portal users greater access by making automatic exceptions to your org-wide sharing settings. Add sharing rules to give your portal users access to relevant records that they need when submitting a complaint.
products:
  - Financial Services
release: "264"
---
# Set Up Sharing Rules for Complaint Intake

Use sharing rules to extend sharing access to your portal users. Sharing rules give portal users greater access by making automatic exceptions to your org-wide sharing settings. Add sharing rules to give your portal users access to relevant records that they need when submitting a complaint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d244835e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d244835e60 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d244835e60 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

To let your portal users access the complaint intake OmniScript, set up sharing rules for the Omni Process object.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Under Sharing Rules, next to the Omni Process Sharing Rules, click **New**.
3. Enter the label name and rule name.
4. For the rule type, select **Based on Criteria** to specify the field, operator, and value criteria that records must match to be included in the sharing rule.
5. For Field, select **Type**, for Operator, select **Equals**, and for Value, enter FSCComplaint.
6. For Share with, select **Public Groups** from the first dropdown list and **All Customer Portal Users** from the second dropdown list.
7. For Access Level, select **Read Only**.
8. Save your changes.

#### See Also

- [Create Criteria-Based Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_criteria.htm&type=5&language=en_US)