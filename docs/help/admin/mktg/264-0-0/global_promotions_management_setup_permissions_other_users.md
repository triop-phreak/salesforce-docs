---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3651c51e8ddf3ca352b62b033bab25b34d4c65b9064f529db58e6a06bf9db30b
title: Assign Permissions to Other Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_permissions_other_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permissions_other_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a1030fc967203f95affac1523de867d36ef10f2bd4723e07ba501f37298e404
description: Global Promotions Management has varying user roles based on company requirements. Assign users permissions to create and manage a product portfolio, configure pricing procedures, and view promotions.
products:
  - Marketing
release: "264"
---
# Assign Permissions to Other Users

Global Promotions Management has varying user roles based on company requirements. Assign users permissions to create and manage a product portfolio, configure pricing procedures, and view promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7591e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7591e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7591e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

  
| User | Business Requirement | Permission Set |
| --- | --- | --- |
| Product Designer | Users can create and manage products, product categories, product attributes, product components, product relationships, and Qualification Rules. The Product Designer also assigns products to product categories. | Product Catalog Management Designer |
| Pricing Admin | Users can configure a pricing procedure and associate it with a promotion group to determine how the evaluation happens. | Pricing Admin OR Pricing Design Time User |
| Business Executive | Users can view the configuration of promotions created by others in their team. | Promotion Viewer |
| Translators | Users who translate promotions | Promotion Viewer |

Assign the required permission sets to the users.

See [Assign Permission Sets to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US).