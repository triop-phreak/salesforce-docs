---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b50bbe21e98129774fcaeae5b200e7e2474cc45497e91109bc3ed9b8dff9e29
title: Create Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_rec_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_rec_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab4399b84b3e8819e4e6864801d333819cb204c94a9cca7633ee8ad557028ef0
description: Create Claim, Claim Damage, and Claim Injury record types on the Product2 object.
products:
  - Insurance
release: "264"
---
# Create Record Types

Create Claim, Claim Damage, and Claim Injury record types on the Product2 object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250639e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d250639e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Object Manager**.
2. In Object Manager, select **Product**.
3. In the side panel, select **Record Types**.
4. Create a new product record type.
    1. Click **New**.
    2. In Existing Record Type, select **Master**.
    3. In Record Type Label, enter the name of the record type. For example, Claim, Claim Damage, or Claim Injury.
    4. Set the record type as active to make it available to all profiles, and click **Next**.
    5. Assign Product Layout to all profiles, and then save your changes.