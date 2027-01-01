---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3615c337a3f98c3b23997b9aaa4ac0bf0bcf584bae8fb3c81f374526c78635e8
title: Allocate Emissions to a Parent Company
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_allocate_emissions_from_child_account_to_parent_company.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_emissions_from_child_account_to_parent_company.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8e02dfbc66548e02c497600ac0f74c2301a6bce32b8963759b3a1e3b5c4d310
description: As the parent company, you can allocate a portion of a partner’s or subsidiary’s emissions to your company. For example, if your company X has a subsidiary A and an external partner B, you can input percentage allocation that can be allocated from A to X and from B to X.
products:
  - Net Zero
release: "264"
---
# Allocate Emissions to a Parent Company

As the parent company, you can allocate a portion of a partner’s or subsidiary’s emissions to your company. For example, if your company X has a subsidiary A and an external partner B, you can input percentage allocation that can be allocated from A to X and from B to X.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48482e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48482e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48482e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Emissions Allocation**.
2. Click **New**.
3. Enter a record name.
4. Enter the child or partner account to allocate emissions from.
5. Enter the parent account to allocate the emissions to.
6. Select the child account’s emissions scope from which the emissions are allocated to the parent account.
7. Select the parent account’s emissions scope to which the child emissions are allocated.
8. Select the child account’s GHG category from which the emissions are allocated to the parent account.
9. Select the parent account’s GHG category to which the child emissions are allocated.
10. Enter the emissions percentage to allocate to the parent account.
11. Save your changes.
12. For multilevel hierarchy, repeat these steps to allocate emissions to parent company at each level of the hierarchy.