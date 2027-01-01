---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9885e286b2562ac4b22bbb2c23bd7c4d1d0a61df2a26718be62f62a5993ec54
title: Configure Payment Detail for Claims Financials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_configure_payment_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_payment_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d33c63704d4ed8d4ed1c92254d144a359d113af2aee5d2dd0778e2d07bc52c8
description: Customize the Claim Coverage Payment Detail (CCDP) intake form and override default calculations.
products:
  - Insurance
release: "264"
---
# Configure Payment Detail for Claims Financials

Customize the Claim Coverage Payment Detail (CCDP) intake form and override default calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41652e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d41652e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

To complete this configuration, you must be a Salesforce admin.

1. From Setup, in the Quick Find box, enter Insurance Claim Services, and then select **Configure Payment Processing**.
2. Click **New Loss Item Mapping** or **New Expense Item Mapping.**
3. Select the coverage for which you want to create a custom layout. For example, Vandalism Coverage.
4. Select a field set. To create a field set , see [Create Field Sets](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_fld_set.htm&release=264.0.0&type=5 "Salesforce has a drag-and-drop WYSIWYG tool for creating field sets.").
5. (For Loss Items only) Optionally, override the default calculation logic for calculating adjustments or processing limits.
    1. Select Expression Set or Integration Procedure.
    2. Select the definition for the selected expression set or integration procedure.
6. Click **Active** to activate the mapping.
7. Save your changes.