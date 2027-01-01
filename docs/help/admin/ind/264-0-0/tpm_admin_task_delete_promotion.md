---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab38cf458016a357805cf8a70876b0489fc1ef7e1cd7aa46f91cf84c859f2635
title: Delete a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_delete_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_delete_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bde7219261e42c5a5fb8a13e3ff1001c3595c96f84722dc5dc5e37853fcabfce
description: Delete a promotion for an account permanently with all references to products and tactics.
products:
  - Consumer Goods
release: "264"
---
# Delete a Promotion

Delete a promotion for an account permanently with all references to products and tactics.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78324e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78324e66 ">To delete a promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78324e66 ">CGCloud KAM, CGCloud Sales Support</td>

          </tr>
        </tbody>
      </table>

You can’t delete a promotion in these cases:

- The promotion phase is Committed or ForApproval and the TPM\_Promotion\_Lock\_Status setting isn’t added in Custom Settings. In this case, the promotion is locked for deletion (Lock\_Deletion\_\_c is true).
- The current phase of the promotion is added in the Value field in the TPM\_Promotion\_Lock\_Status setting. In this case, the promotion is locked for deletion (Lock\_Deletion\_\_c is true).
- The promotion is locked (Lock\_Deletion\_\_c is true). A promotion locks when it enters a phase configured in the TPM\_Promotion\_Lock\_Status setting. It stays locked even if you later change the phase to one that isn't listed in the setting. For example, if a promotion locks in the Committed phase, it stays locked even if you move it to the Draft phase.
- The promotion has active associations such as order items or activities. A warning message is shown when you try to delete a promotion that has associations.

1. From the App Launcher, find and select **Advanced Promotions**.
2. Select the promotion that you want to delete.
3. Click **Delete**.
4. Click **Delete** to confirm.