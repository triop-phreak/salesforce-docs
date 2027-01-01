---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d6d9d641277c30f745fd008e59c5937b4d30aadeaaf03433b18f46b340130fe
title: Create and Configure a Queue for Digital Lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a7fc5d1251e15e8e5c801e4883ee0b82aa45cfebf88052bcdf7d5ab1a052ab
description: Create a queue for the application form and party profile records, and the set of users who can retrieve these records from the queue.
products:
  - Financial Services
release: "264"
---
# Create and Configure a Queue for Digital Lending—India

Create a queue for the application form and party profile records, and the set of users who can retrieve these records from the queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">

          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29594e69">User Permissions Needed</th>
          </tr>

        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29594e69 ">To create or change queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29594e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29594e69 ">To change the queues created by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29594e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Public List Views</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
        </tbody>
      </table>

Evaluate party profiles and review application forms by organizing users into specific groups, levels, and hierarchies. Queues for application forms and party profiles help manage tasks, such as data verification and underwriting based on users' roles, locations, and skill levels.

1. From Setup, in the Quick Find box, enter Queues, and then click **Queues**.
2. Click **New**.
3. Enter a label for the queue.
    
    For example, Underwriter User Queue.
4. If needed, add an email for the queue.
5. If needed, select **Send Emails to Members**.
6. Under Supported Objects, add the objects from Available Objects to Selected Objects.
    
    For example, for an underwriter queue, you can select Application Form and Party Profile.
7. Under Queue Members, from Available Members, add the user roles to whom you want to assign the queue, to Selected Members.
8. Save your changes.