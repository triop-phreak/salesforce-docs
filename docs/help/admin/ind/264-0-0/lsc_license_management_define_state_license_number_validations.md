---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c6f3c49c6e99ff6c916e725464dc11d3b1a1ee16b3226d1c3c0967f59f7f21d
title: Define State License Number Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_license_management_define_state_license_number_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_state_license_number_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47b90c2b8f749b7a39db78b3074cb25ebac0ed8357813ee0508a786cd04ec11f
description: Check the medical license issued to an HCP to practice within a US state by configuring state license number validations (SLNs). This configuration lets sales reps check a healthcare provider's license validity before sharing product samples.
products:
  - Life Sciences
release: "264"
---
# Define State License Number Validations

Check the medical license issued to an HCP to practice within a US state by configuring state license number validations (SLNs). This configuration lets sales reps check a healthcare provider's license validity before sharing product samples.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121503e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121503e68 ">To create license validations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121503e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you've created a custom formula field on the Business License object.

1. From the App Launcher, find and select **Admin Console**.
2. Select **License Management**.
3. In the left navigation pane, select **State License Number Setup**.
4. Make these changes.
    1. Choose whether this setting applies to the org or to a specific profile.
    2. In the License Validity Check section, specify the validation formula by selecting the custom formula that you configured in the Business License Object.
    3. To change the formula configured in the Business License object, select **Modify Formula**.
    4. Choose whether you want to evaluate the license validity and show the validity icon in visits, searches and lists, and Lightning pages.
    5. Save your changes.