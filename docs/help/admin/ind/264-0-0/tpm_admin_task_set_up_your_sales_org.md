---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b19debd57b177ee2988c37769060d990b6cd9002240ce3b32a6044e5cfc2d9
title: Set Up Your Sales Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_set_up_your_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_set_up_your_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 660699c382b7b250b1766db99f0897206f840b9cdae54ed864c8e15e598b3cf1
description: Sales Org is a four-digit character field. Ensure that users have at least one configured sales org assigned to them.
products:
  - Consumer Goods
release: "264"
---
# Set Up Your Sales Org

Sales Org is a four-digit character field. Ensure that users have at least one configured sales org assigned to them.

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
      </table>

To add a new Sales Org, extend the global picklist for Sales Org.

1. From Setup, go to **Platform Tools** | **Objects and Fields** | **Picklist Value Sets**.
2. On the Picklist Value Sets page, under Global Value Sets, select **Sales Org**.
3. On the details page, under the Values tab, deactivate the values that you don't want.
    
    OR
    
    Click **New** for missing sales orgs. The global picklist is used in templates. For example, Call Templates to assign the template to a specific sales org.

- **[Assign Users to the Sales Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_assign_users_to_the_sales_organization.htm&release=264.0.0&type=5)**  
    Ensure that a user is assigned at least one sales org.
- **[Add the Sales Org Field to Search Layout](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_add_sales_org_field_to_search_layout.htm&release=264.0.0&type=5)**  
    Verify that the Standard Objects are successfully deployed.