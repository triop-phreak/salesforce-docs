---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ebeb9cf11ddd4a702f03d22d8a60750756cc2911909e57c5559410de01883d8
title: Map Referral Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_map_referral_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_map_referral_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79cebef89150b7cc31030e9eaf8fa86c8d02a7e2e9fb5a9c64a0601a2e45fb05
description: Map Referral fields to target Account, Contact, Opportunity, or Lead fields when you set up referral intake configuration. Carrying key information forward makes sure that specialists receive the full relationship background and qualification context the moment they open the converted record.
products:
  - Financial Services
release: "264"
---
# Map Referral Fields

Map Referral fields to target Account, Contact, Opportunity, or Lead fields when you set up referral intake configuration. Carrying key information forward makes sure that specialists receive the full relationship background and qualification context the moment they open the converted record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d41835e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41835e68 ">To map referral fields: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41835e68 ">
              <p>Referral Management Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Intelligent Referral Management, and then select **Referral Receiver Settings**.
2. Click **Map Referral Fields**.
3. Select a target object.
4. For each Referral field that you want to map, select the corresponding field on the target object. Repeat this step for each target conversion object.
5. Save the changes.