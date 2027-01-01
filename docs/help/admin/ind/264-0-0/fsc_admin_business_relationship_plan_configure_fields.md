---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 580c8d5505dcaa956d3dcdc8635dc5588a850104ad5aff23b6caa71eb5336e50
title: Configure Fields Specific to Business Relationship Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_configure_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_configure_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98d8df49275a66ea9e7d721ae43d981d9f1b5f6de748722d27a31460708011b2
description: Add Business Relationship Plan related fields to Account Plan and Account Plan Objective objects to help your relationship managers capture strategic details and relevant stakeholders associated with the account plan. You can also create a dedicated record type or a different layout for the finance-specific account plan and then add Business Relationship Plan related fields to it.
products:
  - Financial Services
release: "264"
---
# Configure Fields Specific to Business Relationship Plan

Add Business Relationship Plan related fields to Account Plan and Account Plan Objective objects to help your relationship managers capture strategic details and relevant stakeholders associated with the account plan. You can also create a dedicated record type or a different layout for the finance-specific account plan and then add Business Relationship Plan related fields to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91585e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e62 ">To enable business relationship plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e62 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the Quick Find box, enter Account Plan, and then select **Account Plan**.
3. Click **Page Layouts**, and then select **Account Plan Layout**.
4. On the palette, select **Fields**.
5. Drag these fields from the object palette to the Account Plan Detail section.
    - Relationship Summary
    - Account Internal Risk Rating
    - Calling Strategy
    - Calling Strategy Notes
6. Save your changes.
7. Similarly, configure fields for the relevant page layouts for the Account Plan Objective page, Interaction, and Interaction Summary objects.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:60.317460317460316%">
              <col style="width:39.682539682539684%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91585e185">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91585e188">Fields</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e185 ">Account Plan Objective</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e188 ">
                  <ul>
                    <li>External Stakeholder</li>

                    <li>Priority</li>

                    <li>Account Plan Objective Category</li>

                    <li>Objective Interaction Summary</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e185 ">Interaction</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e188 ">
                  <ul>
                    <li>Account Plan Objective</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e185 ">Interaction Summary</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d91585e188 ">
                  <ul>
                    <li>Account Plan Objective</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>