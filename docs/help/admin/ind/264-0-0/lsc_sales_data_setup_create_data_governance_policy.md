---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 332aca9b9e472e21bb73d36af9d9793ca51a8eff9f558ea5934c38bf64892534
title: Create a Data Governance Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sales_data_setup_create_data_governance_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sales_data_setup_create_data_governance_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9046c64a786d6c20f327d9454a5a1435536fe816ba7081b05cf8fc0f42f06931
description: Create a data governance policy to manage record-level access. This policy ensures that users access sales data only from their specific territory.
products:
  - Life Sciences
release: "264"
---
# Create a Data Governance Policy

Create a data governance policy to manage record-level access. This policy ensures that users access sales data only from their specific territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93437e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">To create a data access policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">To create custom permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">Manage Custom Permissions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">To enable custom permissions in permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93437e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

The goal is to create tiered access for your sales data. Begin by defining an Allow All policy that grants general access, and then apply specific custom permissions and permission sets to restrict users to data from their assigned territories.

1. Create a custom permission for the territory to be governed.
2. Create a permission set.
3. Add the custom permission to the permission set.
4. Associate the permission set with the default data space.
5. Create an Allow All policy.
6. Apply the policy to the users who need access to the data.