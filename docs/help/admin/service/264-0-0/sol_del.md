---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d598931896a8c404b77f04b27ef0457b0a8ebc731de0ca93494a1db5d33169d
title: Delete Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sol_del.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sol_del.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60a1f56326f8d1313d4be45203a40406a96601c3242e9509669a0d803c88f725
description: When you delete a solution, all related history and attachments are also deleted.
products:
  - Service Cloud
release: "264"
---
# Delete Solutions

When you delete a solution, all related history and attachments are also deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d14302e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14302e55 ">To delete unpublished solutions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14302e55 ">Delete on solutions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14302e55 ">To delete published solutions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14302e55 ">Manage Published Solutions</td>

          </tr>
        </tbody>
      </table>

To delete a solution, click **Del** next to the solution on the solutions list page, or click **Delete** on the solutions detail page. The **Del** link is displayed only for solution managers, administrators, and users with the “Manage Published Solutions” or “Delete” permission on solutions.

When you delete a solution, all related history and attachments are also deleted. The solution is moved to the Recycle Bin. Associated cases are not deleted with the solution, but the case associations are removed and are not restored if you later undelete the solution.

For organizations with multilingual solutions enabled:

- Deleting a master solution does not delete the translated solutions associated with it. Instead, each translated solution becomes a master solution.
- Deleting a translated solution removes the association with its master solution.
- Undeleting a master or translated solution from the Recycle Bin does not restore its associations with other master or translated solutions. You can manually restore the associations by modifying the Master Solution lookup field on the edit page of translated solutions.
- After deleting a translated solution, you can create a new translated solution in the same language. However, you will not be able to undelete the original translated solution from the Recycle Bin until you delete the second translated solution.

#### See Also

- [Track Solutions to Service Issues](https://help.salesforce.com/s/articleView?id=service.sol_def.htm&release=264.0.0&type=5 "A solution is a detailed description of a customer issue and the resolution of that issue. Solution managers, administrators, and users with the appropriate permissions can create, review, and categorize solutions, and publish them in a Self-Service portal.")