---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d61a975db98706a3a4a1fd920c0d5e93fecdf1417dc66500fb9ce7109e1dd8be
title: Define State Distributor License Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_license_management_define_state_distributor_license_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_state_distributor_license_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01357eb15b0b174d605daa4ccc3d4baa9bf2843352437e95562eae69020ca220
description: To help sales reps comply with regulatory standards while distributing samples, create state distributor license (SDL) validations. This configuration ensures that the person or the facility that distributes high-risk products, such as those categorized as dangerous drugs, has the necessary license to do so.
products:
  - Life Sciences
release: "264"
---
# Define State Distributor License Validations

To help sales reps comply with regulatory standards while distributing samples, create state distributor license (SDL) validations. This configuration ensures that the person or the facility that distributes high-risk products, such as those categorized as dangerous drugs, has the necessary license to do so.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54689e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54689e68 ">To create license validations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54689e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you've created a custom formula field on the Business License object.

1. From the App Launcher, find and select **Admin Console**.
2. Select **License Management**.
3. In the left navigation pane, select **State Distributor License Setup**.
4. Make these changes.
    1. Choose whether this setting applies to the org or to a specific profile.
    2. In the License Validity Check section, specify the validation formula by selecting the custom formula that you configured in the Business License Object.
    3. To change the formula configured on the Business License object, select **Modify Formula**.
    4. Select **Evaluate license validity and show icon in visits**.
    5. Move the states that require the license validation evaluation to the Selected Values list.
    6. Save your changes.