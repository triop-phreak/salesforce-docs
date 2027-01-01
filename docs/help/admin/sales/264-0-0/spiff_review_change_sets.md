---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee8bc2e81fdc3dd0353cca77ed9559293c7a01ec45e08e00e9ece5609be87e2e
title: Review Submitted Change Sets in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_review_change_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_review_change_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de249e22ff9831a9c4aed3fa49335ef3a0ac9d329a732785b797f12539764924
description: Review submitted changes to the parent environment and test, reject, or approve the change set for deployment.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Review Submitted Change Sets in Salesforce Spiff

Review submitted changes to the parent environment and test, reject, or approve the change set for deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48666e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48666e81 ">
              <p style="margin-bottom:0;">To review change sets in Salesforce Spiff:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48666e81 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Change Sets: View</li>

                <li>Change Sets: Approve</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the parent environment, go to Admin and select **Settings**.
2. Under Environments, select **Inbound Change Sets**.
3. Filter the list of change sets by **Submitted Date** or by **Deploy Status**.
4. In the Name column, click the change set to review the list of changes.
5. To review field-level changes, click an arrow in the first column.
6. To test the changes, click **Validate**.
    
    After validating, you can reject or approve the changes.
7. To reject the submitted changes, click **Reject Changes**.
    
    You can reject change sets defined with any non-deployed status.
8. To approve the submitted changes, click **Approve Changes**.
    
    The change set is now ready to deploy. You can’t reject a change set after you’ve approved it.
9. To view the full workflow history for the change set, click the **History** tab.