---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abdae6d43ff126b4075e100f34708e9d608444d7c79591420fba3d577ccea2b1
title: Assign Digital Lending—India Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_assign_digital_lending_india_permissions_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_assign_digital_lending_india_permissions_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccc0a0ea6d26accfa1b7f5cb4f796dfca302b12745ff0ef63a473f967141d5cd
description: Give your users access to the Digital Lending data model by cloning the Digital Lending permission set.
products:
  - Financial Services
release: "264"
---
# Assign Digital Lending—India Permissions to Users

Give your users access to the Digital Lending data model by cloning the Digital Lending permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175417e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175417e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175417e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p>View Setup and
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR Financial Services Cloud Extension OR FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Clone the Digital Lending permission set.
3. Enter a label and an API name for the permission set.
4. Save your changes.
5. Open the cloned permission set.
6. Under System Permissions, enable the Digital Lending India Admin User permission.
7. Save your changes.
8. Assign the cloned permission set to your users who use Digital Lending—India.