---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 731baa7050c7b8b9a580c0b3287ae2339de722a8e6ae4798ba2ae7a25dac2017
title: Create and Configure a Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_create_and_configure_a_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_create_and_configure_a_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db15fe93bcfa80d715263e577e54598dc5f90d13fe570aba80ca2f49d5deb85c
description: Create a queue and specify the set of objects that are supported by the queue, and the set of users that are allowed to retrieve records from the queue.
products:
  - Financial Services
release: "264"
---
# Create and Configure a Queue

Create a queue and specify the set of objects that are supported by the queue, and the set of users that are allowed to retrieve records from the queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70483e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e66 ">To create or change queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e66 ">To change queues created by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70483e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Public List Views</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage
                Users</p>
            </td>

          </tr>
        </tbody>
      </table>

Queues allow groups of users to manage a shared workload more effectively. A queue is a location where records can be routed to await processing by a group member. The records remain in the queue until a user accepts them for processing or they’re transferred to another queue.

1. From Setup, in the Quick Find box, enter Queues, and then click **Queues**.
2. Click **New**.
3. Enter a label for the queue.
    
    For example, Onboarding Queue.
4. Add an email for the queue, if necessary.
5. Select **Send Emails to Members**, if necessary.
6. Under Supported Objects, from the Available Objects list, select the objects.
    
    For example, for an onboarding queue, you can select Applicant, Application Form, and Party Profile.
7. To move the shift object to the Selected Objects list, click **Add**.
8. Under Queue Members, from the Available Members list, select the user roles to whom you want to assign the queue.
9. To move the selected members to the Selected Members list, click **Add**.
    
    For example, select User: Agents to notify mid-office agents of the rejected or approved application forms.
10. Save your changes.

- **[Assign the Interactive Steps in the Flows for Onboarding to a Queue](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_the_interactive_steps_in_the_flows_for_onboarding_to_a_queue.htm&release=264.0.0&type=5)**  
    When the active screen flow associated with the interactive step runs, a record is assigned to the queue.