---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fb607bcf7982f06527d21b1a796b491beceb73d7a2926bcf80dccf989752f60
title: Manage User Access for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_initial_setup_manage_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_initial_setup_manage_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83c8f119b14fb6821f7027208fbea50e23fb0663f1303188e44659199e80533b
description: To help your lending teams work with digital lending capabilities, configure and assign permission sets on the Digital Origination Initial Setup page.
products:
  - Financial Services
release: "264"
---
# Manage User Access for Digital Origination for Lending

To help your lending teams work with digital lending capabilities, configure and assign permission sets on the Digital Origination Initial Setup page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you assign permissions, clone the Digital Lending permission set and configure the required system permissions.

1. From the gear menu, select **Salesforce Go**, and then search for Digital Origination Initial Setup on the Salesforce Go Home page.
2. In the Action Required section, click **Permission Sets** to go to the permission sets page.
3. Clone the Digital Lending permission set and save your changes.
4. Open the cloned permission set, go to **System Permissions**, and select **Digital Lending Admin User** and other required permissions.
5. To assign the permission set to users, go to **Permission Sets** and add users through **Manage Assignments**.

- **[Assign Digital Origination for Lending Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_assign_permissions.htm&release=264.0.0&type=5)**  
    Assign Digital Lending permission sets to the users who set up Digital Origination for Lending.