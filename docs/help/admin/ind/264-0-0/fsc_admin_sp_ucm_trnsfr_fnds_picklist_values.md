---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0c1043de628fa68070f13cceed53cbf3567962a282a231f1ff739a09eef770d
title: Configure Picklist Values for Transfer Funds to Own Account Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_ucm_trnsfr_fnds_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_ucm_trnsfr_fnds_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45fa3fc48573b9388ea1f0b7256214c8d12181dd6b8c54f36031aef5d3990230
description: Capture accurate details for a funds transfer request by providing users with correct picklist values for transfer type, frequency, and status fields on the Fund Transfer Request object.
products:
  - Financial Services
release: "264"
---
# Configure Picklist Values for Transfer Funds to Own Account Service Process

Capture accurate details for a funds transfer request by providing users with correct picklist values for transfer type, frequency, and status fields on the Fund Transfer Request object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239457e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239457e75 ">To create custom fields and activate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239457e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Complete this task only if you use Financial Services Cloud Standard objects. If you use FSC Managed Package objects, create a custom object to handle fund transfer requests.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Fund Transfer Request**.
2. Select **Fields & Relationships**.
3. Click a field name for which you want to add the picklist values. To see the picklist fields, see [Required Picklist Values for Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_trnsfer_fnds_picklist_vlues.htm&release=264.0.0&type=5 "Review the required picklist values for the Fund Transfer Request object. Add these values to the corresponding fields to capture accurate fund transfer details.").
4. In the Picklist Values section, add the required values for the field as listed in [Required Picklist Values for Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_trnsfer_fnds_picklist_vlues.htm&release=264.0.0&type=5 "Review the required picklist values for the Fund Transfer Request object. Add these values to the corresponding fields to capture accurate fund transfer details.").
    
    Add the values for all the required picklist fields.
5. Save your changes.

#### See Also

- [_Salesforce Help:_ Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)