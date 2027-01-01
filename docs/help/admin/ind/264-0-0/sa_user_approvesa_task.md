---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 340e3805056a0847558f89614539d1e863346ce58cde94b17efd320123597063
title: Approve a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_approvesa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_approvesa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1f79262073aeee006a2375589218ee99c54177746da8124e12a6f58ef0ccef
description: After you create a sales agreement, you must get it approved before its start date, or it won’t be activated. You must also get a sales agreement approved when you update its terms. If your admin has set up an approval process for sales agreements, you must submit sales agreements for approval. If an approval process isn’t set up, you can self-approve sales agreements.
products:
  - Manufacturing
release: "264"
---
# Approve a Sales Agreement

After you create a sales agreement, you must get it approved before its start date, or it won’t be activated. You must also get a sales agreement approved when you update its terms. If your admin has set up an approval process for sales agreements, you must submit sales agreements for approval. If an approval process isn’t set up, you can self-approve sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112092e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112092e69 ">To approve sales agreement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112092e69 ">Read and Edit permissions on Sales Agreement</td>

          </tr>
        </tbody>
      </table>

You can only get a sales agreement approved if you’ve added at least one product or category with it.

You can get a sales agreement approved either by submitting for approval through an approval process or by self-approving it. If your admin has set up an approval process, you must submit a sales agreement for approval through the approval process and can’t self-approve the sales agreement.

1. Open a sales agreement record.
2. Choose one of the options.
    
    - To self-approve a sales agreement, in the Details tab, select a status that’s mapped to the Approved status code and save your changes.
    - In the quick actions menu, click **Submit for Approval**, and then provide a justification, if necessary.
    
    - For a new sales agreement, after the sales agreement is approved, the status of the sales agreement changes to Activated.
    - For a sales agreement with updated sales agreement terms, after the changes are approved, the status of the sales agreement changes to Activated and the values are updated in the agreement terms.
    - For a sales agreement with updated sales agreement terms, after the changes are rejected, the status of the sales agreement changes to Activated but the changed values aren’t retained.

#### See Also

- [Choose How Sales Agreements Are Approved](https://help.salesforce.com/s/articleView?id=ind.sa_admin_approvalprocess_task.htm&release=264.0.0&type=5 "Key account managers can self-approve sales agreements, submit sales agreements to be approved through an approval process, or both. To prevent key account managers from self-approving sales agreements, enable Approval Process in the Sales Agreement settings in Setup.")