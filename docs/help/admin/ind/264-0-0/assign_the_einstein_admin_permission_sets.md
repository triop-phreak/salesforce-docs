---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f271c61f24f0e51028ccfa863b4fdc5df6e7b8b3d595bc9dcb247761bb8c8e2
title: Assign Admin Permission Sets for CRM Analytics Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/assign_the_einstein_admin_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.assign_the_einstein_admin_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a163b82c2608dac6a7b887011a61df0dd9cd8d4826e07dfbddb1fb128c62a79e
description: To support users with CRM Analytics Prediction, you need the CRM Analytics Plus Admin and the HealthCare Analytics Admin permission sets.
products:
  - Health
release: "264"
---
# Assign Admin Permission Sets for CRM Analytics Prediction

To support users with CRM Analytics Prediction, you need the CRM Analytics Plus Admin and the HealthCare Analytics Admin permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42970e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42970e66 ">To use Einstein Discovery</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42970e66 ">Analytics for Healthcare</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Users, and then select **Users**.
2. Select your own username.
3. In the Permission Set Assignments section, click **Edit Assignments**.
4. In Available Permission Sets, select **HealthCare Analytics Admin** and **CRM Analytics Plus Admin**, then click **Add**, and save your changes.
5. Repeat the above steps for any other admin users who support CRM Analytics Prediction.