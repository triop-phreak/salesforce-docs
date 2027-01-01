---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe2e9ed04ad3afc012821e29385c7ef4012f8d8b3f8ae23dbc93ee2c02235d49
title: Enable Discount Approvals in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_discount_approvals_in_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_discount_approvals_in_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e497b931dfa66c0e655d0071fbf26dc84acc58b1344ce2abae1e1833137fe179
description: Before you can use the discount approval process, you must enable the feature in CME Adminstration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Discount Approvals in Industries CPQ

Before you can use the discount approval process, you must enable the feature in CME Adminstration.

1. From the App Launcher, search for the CMT Administration tab using the quick find box and launch it.
2. Under Custom Settings, click **CPQ Configuration Setup**.
3. Find and update the **Cart Level Discount Approval Required** setting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note If the setting does not exist, you can add it to the Custom Settings list. Click Add and specify the Setup Value to be either True or False.
4. Click the pencil icon to edit the status to True or False.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Status of Cart Level Discount Approvals">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88529e74">
                  <p style="margin-bottom:0;">Status</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88529e80">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d88529e74 ">
                  <p style="margin-bottom:0;">True</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88529e80 ">
                  <p style="margin-bottom:0;">Any discount that you add, modify, or deactivate in the
                    cart requires an approval step for the discount. The discount
                    can be Approved or Rejected. If the discount is Approved, the
                    status in the the Industries CPQ Cart changes to Activated when
                    you submit the order.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d88529e74 ">
                  <p style="margin-bottom:0;">False</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88529e80 ">
                  <p style="margin-bottom:0;">No approvals are required. The discount is approved
                    automatically when you apply it to an order, account, or
                    contract.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Save**.