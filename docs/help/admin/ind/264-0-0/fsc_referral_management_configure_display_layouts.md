---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e6a172a7562ebda18047d66b9596dce72a96e71f853b18640ef307956b8e447
title: Create and Configure Display Layouts to Show Key Referral Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_configure_display_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_configure_display_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d68bcbe43084a4af64d41064ebb09ac0e86614e3682cf356c032dc907c77332
description: Design display layouts that show key referral details in the Referral Summary tab on a referral record page. Add fields from the Referral, Party Profile, and Account objects so your referral specialists can review key referral information at a glance.
products:
  - Financial Services
release: "264"
---
# Create and Configure Display Layouts to Show Key Referral Details

Design display layouts that show key referral details in the Referral Summary tab on a referral record page. Add fields from the Referral, Party Profile, and Account objects so your referral specialists can review key referral information at a glance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d342500e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d342500e68 ">To create, configure, and activate a display layout: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d342500e68 ">
              <p>Referral Management Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

Create multiple display layouts to match your business requirements, and activate one layout at a time. If no display layout is active, the Referral Summary tab doesn't show fields from referral, party profile, and account records in one place. Select Tile View to show number or currency fields, such as estimated referral value. Select list view for all other data types. By default, the active display layout is included as part of the Client Snapshot page of the Agentic Advisor.

1. From Setup, in the Quick Find box, enter Intelligent Referral Management, and then select **Referral Receiver Settings**.
2. Click **New Display Layout**.
3. Enter a layout name and description.
4. Add cards to organize the key referral details in your display layout.
5. To group related fields logically, add sections within each card.
6. Add fields from Referral, Party Profile, and Account objects to each section to capture the referral information you need.
7. Activate the layout.
    
    You can create multiple display layouts, but only one layout can be active at a time.