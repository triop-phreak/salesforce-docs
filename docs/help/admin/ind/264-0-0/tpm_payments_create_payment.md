---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aa77ea9c96d04e3d958e8fd9d2d123024b4c0186b41deaded8945faaa3a55b2
title: Create a Claim
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_create_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_create_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f86ae647150d7bde3e1010d73dab27d85d9d244b9b19ffd38037b848425d86b
description: Based on the Claim Adjustment Process Type in the claim template, claims are either created manually in TPM or imported from a third-party system. Typically, manual claims are credit memos or check requests and interfaced claims are deductions.
products:
  - Consumer Goods
release: "264"
---
# Create a Claim

Based on the Claim Adjustment Process Type in the claim template, claims are either created manually in TPM or imported from a third-party system. Typically, manual claims are credit memos or check requests and interfaced claims are deductions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30763e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30763e66 ">To create a claim:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30763e66 ">CGCloud Finance Admin, CGCloud KAM, TPM Claim User, or TPM Claim
              Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Click **New**.
3. Select an active claim template, and then click **Select**.
4. Select the date when the cost was incurred.
5. Select the anchor customer of the claim.
    
    Make sure that you select customers from the same sales organization as the claim template.
6. Enter a unique numerical identifier for the claim anchor account.
7. If the claim anchor is at store-level, select the planning-level account.
    
    If you don’t select a planning-level account, the planning-level account is the same as the claim anchor account. When claims are imported, the value of this field is used as the planning anchor for the imported claims.
8. Enter a unique numerical identifier for the planning anchor account.
9. Select the vendor for the anchor customer.
10. Enter a unique numerical identifier for the vendor account.
11. Enter a claim amount.
    
    You can enter a positive or negative value. If you enter the value as negative, the claim is a negative claim. After the claim is saved, you can’t change the value from positive to negative or vice versa.
12. To reject any amount from the claim, enter the rejected amount.
13. Save your changes.