---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c596bc4ae2506c03d680c7ae6896a55744811ae98a9206242819d12184f5ebc2
title: Create Supplier Recovery Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_suppliers_create_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_create_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd95d22178c86502cb9a4522694aafe290ffde6a43aa3005a0c32b2831575856
description: Create supplier recovery claims from warranty claims. A supplier recovery claim is a request made to a supplier for reimbursement of costs incurred due to defects or quality issues in the supplier's products or services.
products:
  - Manufacturing
release: "264"
---
# Create Supplier Recovery Claims

Create supplier recovery claims from warranty claims. A supplier recovery claim is a request made to a supplier for reimbursement of costs incurred due to defects or quality issues in the supplier's products or services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117775e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117775e63 ">To create supplier recovery claims:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117775e63 ">Warranty Lifecycle Management and Claims Management Foundation</td>

          </tr>
        </tbody>
      </table>

A supplier recovery claim is created for each causal part in a warranty claim.

1. From the App Launcher, find and select **Claims**.
2. From the list view, open the claim record for the warranty claim that you wish to raise a supplier claim for.
    
    The warranty claim record can be in any state.
3. In the quick action menu, click **Create Supplier Recovery Claims**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If you don’t want the warranty claim adjudicators to edit the Total Adjusted Amount, set the field-level security accordingly.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If a warranty claim doesn’t specify the price of a causal part or other expenses, the supplier recovery claim is created without a value in the Total Claimed Amount field. Similarly, if there are multiple suppliers for a part, the claim is created without a value in the Account field in the claim, and Claimed Amount field in the claim coverage payment details. For example, if the same part is supplied by two suppliers, the Account and Claimed Amount fields aren’t populated. In this scenario, you must manually update the information.
    
    The information on the Details tab of the warranty claim is replicated and a separate supplier recovery claim is created for each causal part covered under the contract. These records are created in the Draft status.
4. Review this draft and edit the fields on the Details tab, if necessary.
5. To submit the claim to the supplier, select **Submitted** in the Status field and save your changes.

- **[How Supplier Recovery Claims Information Is Represented in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_claim_representation.htm&release=264.0.0&type=5)**  
    Supplier recovery claim information is captured in the Claim, Claim Item, Claim Coverage, and Claim Coverage Payment Detail records.