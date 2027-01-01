---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7b189edf3e01c3c6ab890f6b610e973ca680a851abeb8d6f9637b65d41c7a85
title: Prevent a Promotion from Being Deleted
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_lock_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_lock_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b130e14e2e01ed5cf572ffb736494c409887f2dc0e73b1871f9fbec473b94685
description: Configure the promotion lock status setting to specify which promotion phases block deletion. By default, Committed and For Approval promotions are locked.
products:
  - Consumer Goods
release: "264"
---
# Prevent a Promotion from Being Deleted

Configure the promotion lock status setting to specify which promotion phases block deletion. By default, Committed and For Approval promotions are locked.

### Required Editions

A user can’t delete a promotion in these cases:

- The promotion phase is Committed or ForApproval and the TPM\_Promotion\_Lock\_Status setting isn’t added in Custom Settings. In this case, the promotion is locked for deletion (Lock\_Deletion\_\_c is true).
- The current phase of the promotion is added in the Value field in the TPM\_Promotion\_Lock\_Status setting. In this case, the promotion is locked for deletion (Lock\_Deletion\_\_c is true).
- The promotion is locked (Lock\_Deletion\_\_c is true). A promotion locks when it enters a phase configured in the TPM\_Promotion\_Lock\_Status setting. It stays locked even if you later change the phase to one that isn't listed in the setting. For example, if a promotion locks in the Committed phase, it stays locked even if you move it to the Draft phase.
- The promotion has active associations such as order items or activities. A warning message is shown when you try to delete a promotion that has associations.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7352e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7352e88 ">To add promotion lock status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7352e88 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Define the phases in which promotions are locked for deletion.

By default, the Committed and For Approval statuses are locked.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Find System Setting, and click **Manage**.
3. On the System Setting page, click **New**.
4. For the setting name, enter TPM\_Promotion\_Lock\_Status.
5. For Value, enter the promotion phases to lock promotions from deletion. Users can’t delete the promotions in the phases that you specify here.
    
    Users can’t delete promotions in the phases that you specify. If Value is empty, users can delete a promotion in any phase.
6. Click **Save**.