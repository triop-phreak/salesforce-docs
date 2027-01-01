---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 318017bca1fb95726575003d4150c8787dd22f9cb2881de956d07fe61fa34a54
title: Wallboard Tab Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_supervisor_wallboard_tab_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_wallboard_tab_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 092cdf5c8358faf679b2e4bdb4521ad6a17cd5494923c1cc3e45afc76a4655e0
description: Fields for the Command Center for Service Wallboard tab.
products:
  - Service Cloud
release: "264"
---
# Wallboard Tab Fields

Fields for the Command Center for Service Wallboard tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146162e57">Column</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146162e60">Entry</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Agent Capacity</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <ul>
                <li>Available Capacity: The capacity that remains for new work items for service
                  reps that the supervisor oversees. </li>

                <li>Used Capacity: The capacity that's currently in use for service reps that the
                  supervisor oversees. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Agent Capacity Status</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <p>Shows the current count of service reps with each status. </p>
              <ul>
                <li>At Capacity: Service reps are online but are at full capacity so they aren't
                  assigned more work. </li>

                <li>Online: Service reps are online, but not necessarily available with spare
                  capacity to accept new work items. </li>

                <li>Busy: Service reps are logged into Omni-Channel but have Busy status, so
                  aren't assigned any new work </li>

                <li>Idle: Service reps are available but don't have any active work items. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Agent Presence Statuses</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <p>The count of service reps with the indicated presence status. </p>
              <ul>
                <li>The metric chart shows the 3 most common presence statuses and a total for
                  other presence statuses. </li>

                <li>The vertical and horizontal charts show the top 5 most common presence
                  statuses and a total for other presence statuses. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Agent Work Status</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <p>Shows the amount of work that entered each status over the last hour. </p>
              <ul>
                <li>Assigned: How many work items were assigned to service reps. </li>
                <li>Canceled: How many work items were canceled; for example, the customer ends a chat before the
                  service rep accepts the work item. </li>
                <li>Closed: How many work items were completed and closed. </li>
                <li>Declined: How many work items that service reps declined. </li>
                <li>Opened: How many work items that service reps opened to perform some work. </li>
                <li>Push Timeout: How many work items were declined because of a push timeout. If
                  set, a push timeout reassigns work when it's not accepted in the specified time. </li>
                <li>Unavailable: How many assigned work items for which service reps became unavailable; for
                  example, the service rep logged out before the work item was accepted or
                  declined. </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Raised Flags</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">Shows the number of flags raised by all service reps. A flag indicates a work
              item that a service rep needs help with. </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Wait Time</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <p>Shows current wait times of all the work in the backlog. </p>
              <ul>
                <li>Average Wait Time: The average time that work in the backlog has been waiting for a service rep
                  to become available. </li>
                <li>Longest Wait Time: The longest time that work in the backlog has been waiting for a service rep
                  to become available. </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Work Item Status</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <p>Shows the current count of work items with each status. The Waiting metric is
                one of the most important and useful metrics on the Wallboard. </p>
              <ul>
                <li>Assigned: How many work items are assigned to service reps but waiting to be accepted. </li>
                <li>In Progress: How many work items service reps have that are open. </li>
                <li>Waiting: How many work items are waiting in the backlog to be assigned to service reps.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e57 ">Work Performance</td>

            <td data-label="Entry" class="slds-cell-wrap" style="vertical-align:top;" headers="d146162e60 ">
              <p>Shows performance metrics for service reps over the last hour. </p>
              <ul>
                <li>After Conversation Time: The average time service reps spend on wrap-up work
                  after a call or messaging session. </li>

                <li>Average Active Work Time: The average time that work items were open and in
                  focus on service reps' consoles. </li>

                <li>Average Speed to Answer: The average time from when the work item was
                  requested until a service rep accepted it. </li>

                <li>Average Work Handle Time: The average time that service reps spent on work
                  items that are now completed. </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>