---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9da4ba8a05a0308ea0f6ab5149cce7d8da596e47b753a82db21ce06bfa101961
title: Configure Chain of Identity for a Custody Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_configure_chain_of_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_configure_chain_of_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b091a81add0b480bc2e70bc0a3f05f2c48f8d5a5e4b42bcbdb2542880bf0dff
description: When the Create Custody Chain Entries flow is executed, it creates custody items and custody chain entries. Add a unique identifier to the custody item to maintain a chain of identity throughout all the therapy orchestration processes.
products:
  - Life Sciences
release: "264"
---
# Configure Chain of Identity for a Custody Item

When the Create Custody Chain Entries flow is executed, it creates custody items and custody chain entries. Add a unique identifier to the custody item to maintain a chain of identity throughout all the therapy orchestration processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180530e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180530e66 ">To setup and manage Chain of Custody:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180530e66 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of Custody User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure the Custody Item object’s fields have field-level security set to visible.

1. From the App Launcher, find and select **Custody Items**.
2. Select ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/actions_button.png) next to the custody item record where you want to add or update the unique identifier.
3. In External Identifier, add the identifier for the item.
4. Save your changes.