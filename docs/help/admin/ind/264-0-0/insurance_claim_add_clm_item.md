---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90d347485802dffa67c11e22421e6dddf71bebba6e2cb9da8f6d79f5a4bcf49d
title: Add a Claim Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_add_clm_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_clm_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62c9d97537782274a087eff3cf4cb8eb623ec93f06676b2f84c3e4d59232b6c5
description: Add a new claim item to an existing participant in a two-step process by providing key details and configuring attributes for the item.
products:
  - Insurance
release: "264"
---
# Add a Claim Item

Add a new claim item to an existing participant in a two-step process by providing key details and configuring attributes for the item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102323e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d102323e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Participants tab.
4. Click the dropdown menu of the participant that you want to add a claim item for, and select **Add Claim Item**.
    
    The Claim and Claim Instance Identifier fields are auto-generated but you can override the value while adding the claim item.
5. Enter the required details.
    1. The Claim and Claim Participant fields are automatically filled.
    2. Enter a name for the claim item (Example: Fracture).
    3. Select a category (Example: Involved Injury).
    4. Select a product (Example: Involved Injury or Damaged Property). The product that you select must be a child product of the root product associated with the claim.
    5. In the Insurance Policy Coverage and Insurance Policy Asset fields, select the coverage and asset that belong to the policy number associated with the claim.
        
        You can refer to the policy number from the details tab of the claim record page.
    6. Click **Next**.
6. Configure attributes.
    1. The system loads the attributes associated with the selected product.
    2. Fill in the attribute fields from the attribute category tabs, as needed.
        
        When a user fills in the attributes associated with the selected product, some fields might be disabled. These are extended attributes that are automatically filled from a related object, such as the participant's contact record. For example, if you select a contact (example: Carol White), the fields such as email, age, and so on are pre-filled from the contact. Attributes that do not have a defined category are grouped under the Other tab.
    3. If the claim item is an asset already insured under a policy, select the existing asset to automatically fill all of its attributes. For example, when you choose an asset (Example: Audi) from the Insured Policy Asset field, the extended attributes are pre-filled from the asset Audi.
7. Save your changes. The newly created claim item appears under the participant, grouped by its category.