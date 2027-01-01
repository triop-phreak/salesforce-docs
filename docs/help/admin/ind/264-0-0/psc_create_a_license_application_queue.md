---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34c06591b45266e25c42aedb10f29fb37b5b9241a1c946538e19d97fc7444327
title: Create a Queue for Application Reviewers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_a_license_application_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_a_license_application_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c3306d9fd85936496812f775b33616987e711cbd10003cb7b8f73f962717865
description: Share the workload by creating a queue so that reviewers can access applications that are ready to be processed in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create a Queue for Application Reviewers

Share the workload by creating a queue so that reviewers can access applications that are ready to be processed in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116978e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116978e60 ">To create or change queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116978e60 ">Customize Application AND Manage Public List Views</td>

          </tr>
        </tbody>
      </table>

Create a queue and add members to it based on user roles. For example, create a queue for application reviewers who complete the initial steps of the approval process, such as checking that supporting documentation is included. If desired, create multiple queues, such as a queue for compliance officers who complete onsite inspections for license applications. During an approval process, the queue owns the application record, and any member of the queue can take action to complete a step of the approval process.

1. From Setup, in the Quick Find box, enter Queues, and then select **Queues**.
2. Click **New**.
3. For **Label**, enter Application Reviewers, and then press Tab to automatically populate the queue name.
4. To email members when an application enters the queue, select **Send Email to Members**.
5. Add **Business License Application** to the list of selected objects.
6. For Queue Members, search for and select the roles to assign to the queue. For example, add **Role: Intake Officer** and **Role: Reviewer** to Selected Members.
7. Save your changes.

To enable queue members to receive and respond to email notifications, create an email template for the notifications, and enable email approval responses on the Process Automation Settings page in Setup.

For information on routing and monitoring queues, see the Service Cloud documentation.

#### See Also

- [Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&type=5&language=en_US)
- [Let Users Respond to Approval Requests by Email](https://help.salesforce.com/s/articleView?id=platform.approvals_email_parent.htm&type=5&language=en_US)
- [Create an Email Template in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_create_a_template.htm&type=5&language=en_US)