---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 364dd222fe2614b8bb574f420c664f53d34acf32b127afc4101f9034bbe25e97
title: Customize Phases for a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_howto_configtradecal_addvalues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_howto_configtradecal_addvalues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec290fb498b6b71dcc23ec2059cc9f3432870b3400ecdba0220e64c20478ff5a
description: Customize the phases of a promotion by adding new values, modifying existing values, or deleting entries from the Phase picklist in the Promotion object.
products:
  - Consumer Goods
release: "264"
---
# Customize Phases for a Promotion

Customize the phases of a promotion by adding new values, modifying existing values, or deleting entries from the Phase picklist in the Promotion object.

### Required Editions

The default phases in a promotion are:

- Preparation
- Planning
- Modeling
- Committed
- For Approval
- Cancelled
- Rejected

If you delete any phases, make sure to also delete the color assignments associated with those phases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud Trade Promotion Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104936e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">To add an attribute to a promotion:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">Admin</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">To add the new attribute to the Promotion UI:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">Admin</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">To add new colors to the Color Codes Set:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">Admin</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">To assign colors to each value of the new attribute:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">Admin</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">To open and view Trade Calendar:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104936e61 ">Account Manager</td>
          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and then find and select **Promotion**.
2. Click **Fields & Relationships**, and then click **Phase\_\_c**.
3. In the Values grid, add, modify, or delete values for the picklist.
4. Go to the Trade Calendar.
5. Right-click on the trade calendar page and select **Inspect**.
    
    This opens the Developer Tools console.
6. Select the **Application** tab and clear **Local Storage**.
7. Reload the Trade Calendar page to see the updated list of phases in the filter.
    
    You can’t filter promotions for the Preparing, Cancelled, and Rejected phases because these phases don’t represent active or successful promotions