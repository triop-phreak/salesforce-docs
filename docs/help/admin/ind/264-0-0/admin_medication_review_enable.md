---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61c784fdc3706f2a42f42be6728649a2c76223390a0b0e4d9bb2a6a7f6d0a35f
title: Enable Medication Review and Assign Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_review_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_review_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c1fcfd47e620126a02eb32f8acc5d2637dd2f30b97ad1eecd5c76eb496a04f
description: Before your clinicians can start using Medication Review, you must enable the features and assign the required permissions to your users.
products:
  - Health
release: "264"
---
# Enable Medication Review and Assign Permissions to Users

Before your clinicians can start using Medication Review, you must enable the features and assign the required permissions to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136104e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136104e47 ">To enable Medication Review</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136104e47 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136104e47 ">To assign permission sets</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136104e47 ">
              <ul>
                <li>Assign Permission Sets</li>
                <li>View Setup and Configuration</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

**Prerequisite:** Ensure that the Clinical data model is enabled. To learn more, see [Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm).

1. From Setup, in the Quick Find box, enter Medication Management and Medication Review Settings, and then select **Medication Management and Medication Review Settings**.
2. Select the checkbox to acknowledge the Medication Review terms of use, and set Medication Review to **Enabled**.
3. Assign the Health Cloud Foundation permission set to your users to give them access to the Medication Review feature.

Now that you’ve enabled Medication Review and assigned the permissions, add the Lightning component to the relevant pages for your clinicians to use.

#### See Also

- [Health Cloud Developer Guide: Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm)
- [Salesforce Help: Configure Patient Medication Manager for Medication Management](https://help.salesforce.com/s/articleView?id=ind.admin_medication_management_config.htm&type=5&language=en_US)