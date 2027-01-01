---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98d735fccfcbe35fc0844d053f962b7d6f771f2fb33366a2d3ba957252a952a7
title: Assign the Draft Quote Sharing Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_assign_draft_quote_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_assign_draft_quote_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c03c7e2b7485212e00a04884ad94be76c20ec36ddf502ddf0c863949749830
description: Give users who generate draft quote PDFs and send them to customers access to the Draft Quote Sharing permission set.
products:
  - Revenue Cloud
release: "264"
---
# Assign the Draft Quote Sharing Permission Set

Give users who generate draft quote PDFs and send them to customers access to the Draft Quote Sharing permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d133917e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133917e79 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133917e79 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

After installing the Draft Quote Sharing bundle, assign the permission set to users with licenses that support its permissions.

1. In Salesforce Go, open the installed bundle.
2. Under Take the Next Steps, click **Manage** for Manage User Access.
3. Select the users who share draft quotes, and then click **Assign**.
4. Verify the assignment before testing the action as one of those users.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)