---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6205cc62801b70d574aeabb03c33da6fc3c93bf453f5db95b8cea1cdf82616c
title: Service Reps Tab Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_supervisor_agents_tab_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_agents_tab_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 852e21d738a31db3cfe42346dad2586242556dc6541d3fd5f4ac200f05f743dd
description: Fields for the Service Reps tab in Command Center for Service.
products:
  - Service Cloud
release: "264"
---
# Service Reps Tab Fields

Fields for the Service Reps tab in Command Center for Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## All Agents Fields

The All Agents view in the Service Reps tab contains fields that provide information about the particular service rep’s current work.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158394e63">Column</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158394e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Agent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">The first and last name of the service rep.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">The service rep’s current presence status, as set in the Omni-Channel
              component.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Flag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">Indicates whether a service rep or conversation intelligence rule raised a
              flag.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">Allows you to change a service rep’s status.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Work Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">
              <p>All Omni-Channel work currently assigned or open with the service rep. You can
                get an overview of the work items with popup details.</p>
              <ul>
                <li>Assigned work items are in the service rep’s component and waiting for
                  acknowledgment.</li>

                <li>Open work items have been accepted and the work is in the service rep’s
                  inbox.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">Amount of time the service rep has been in the current presence status.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Login</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">Amount of time the service rep has been logged into an online or busy
              Omni-Channel status. This field reflects the duration of the service rep’s entire
              Omni-Channel session, which ends when the service rep goes offline in Omni-Channel
              or closes their browser.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Accept</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">Amount of time since the service rep last accepted a work item, either
              explicitly or through auto-accept.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Primary Capacity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">
              <p>The percentage of the service rep’s total capacity for uninterruptible work
                that’s being used.</p>
              <ul>
                <li>0–49% capacity is shown with a green icon</li>

                <li>50–79% capacity is shown with a yellow icon</li>

                <li>80–100% capacity is shown with a red icon</li>

              </ul>
              <p style="margin-bottom:0;">When service rep capacity reaches 99.1%, the service rep is shown as 100%.
                Small work of less than 1% can be routed to the service rep.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Interruptible Capacity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">
              <p>The percentage of the service rep’s total capacity for interruptible work
                that’s being used.</p>
              <ul>
                <li>0–49% capacity is shown with a green icon</li>

                <li>50–79% capacity is shown with a yellow icon</li>

                <li>80–100% capacity is shown with a red icon</li>

              </ul>
              <p style="margin-bottom:0;">When service rep capacity reaches 99.1%, the rep is shown as 100%. Small
                work of less than 1% can be routed to the service rep.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">ACW</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">Amount of time the service rep spent on closing tasks after a conversation.
              Short for After Conversation Work.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Workload</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">The total size of the service rep's assigned and open work that uses primary
              capacity compared to the service rep’s capacity set in the presence configuration.
              The work size is based on the routing configuration when the work is assigned. </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Channels</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">The service rep’s associated Service Channels (for service reps in an online
              status), so you know what types of work the available service rep can
              handle.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Assigned Queues</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">
              <p>Omni-Channel-enabled Salesforce queues that the service rep can receive work
                through in Omni-Channel.</p>
              <p style="margin-bottom:0;">The Assigned Queues column is shown only in orgs that use Omni-Channel queues-based
                routing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e63 ">Skills</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e66 ">
              <p>Skills that are assigned to the service rep.</p>
              <p style="margin-bottom:0;">The Skills column is shown only in orgs that use Omni-Channel skills-based routing.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Service Rep Detail Fields

When you click the name of a service rep in the All Agents view of the Service Reps tab, the Current Work section provides this information about the service rep’s current work.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158394e280">Column</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158394e283">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">Salesforce object type for the work, such as Lead, Case, or SOS.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">Information from the assigned compact layout for the object and record type,
              which provides more context about the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Queue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">The Omni-Channel-enabled queue used to assign and route the work to the service
              rep.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Skills</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">The list of skills applied to the work item.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">INTR</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">A Boolean showing whether the work is interruptible or not. A check mark
              indicates interruptible work.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Work Size</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">The size of the Omni-Channel work item based on the routing configuration associated
              with the queue.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">
              <p dir="ltr">Omni-Channel work status. It includes:</p>
              <ul>
                <li>Assigned work items in the service rep’s Omni-Channel component waiting for
                  acknowledgment.</li>

                <li>Open work items that are assigned to a service rep and are in the service
                  rep’s inbox.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Requested Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">Date and time when the item was assigned to the Omni-Channel-enabled queue, which
              triggers the routing.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Assigned Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">Date and time when Omni-Channel pushed and assigned the item into the service
              rep’s Omni-Channel component.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Accepted Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">Date and time that the item was accepted, either by the service rep or by
              auto-accept. Accepted items are opened in the service rep’s inbox.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Handle Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">How long the item has been open with the service rep. It’s calculated using the
              difference between “now” and when the service rep accepted the work.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e280 ">Speed to Answer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d158394e283 ">How quickly the service rep responds to work requests. It’s calculated using
              the difference between when the work was requested and when the service rep accepted
              it.</td>

          </tr>
        </tbody>
      </table>

## Agents by Queue Fields

The Agents by Queue view in the Service Reps tab contains fields with information about the work service reps are doing in your Omni-Channel queues.

 
| Column | Description |
| --- | --- |
| Queue | The name of the Omni-Channel queue used to assign and route work to the service rep. Only queues containing at least one service rep in an Online or Away state are shown. |
| Total | Total number of service reps in the queue. |
| \# Online | Number of service reps with an Online status. |
| % Online | Percentage of service reps in the queue who have an online status. |
| \# Away | Number of service reps with an Away status. |
| \# At Capacity | Number of service reps who are at capacity. |
| % At Capacity | Percentage of service reps in the queue who are at capacity. |
| \# Idle | Number of service reps who are idle. Idle service reps have no current work, with 0% capacity consumed. |
| % Idle | Percentage of service reps in the queue who are idle. |
| Average Capacity | Average capacity among the online and away service reps in the queue. |