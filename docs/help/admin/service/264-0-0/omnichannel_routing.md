---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c711752aa906909209749c1afa61cfbc496b30028b07cc478bf8e5ef809106
title: Route to a Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 630213c9e835bf51efa5271388fccccdedd5ddca1f845f17ccc22a06f21f98c9
description: Route work to queues to distribute the workload among a team of support reps.
products:
  - Service Cloud
release: "264"
---
# Route to a Queue

Route work to queues to distribute the workload among a team of support reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Omni-Channel routes work through two separate processes.

- First, when a new work item is assigned to an Omni-Channel queue, Omni-Channel attempts to route it to a support rep. Omni-Channel routes work items by the priority of the queue that they’re assigned to, so the most important work items are pushed to reps first. Next, items are routed based on how long they’ve been sitting in the queue. The oldest work items are pushed to reps before more recent ones. (Let’s talk about the details of how that happens in a minute.)
- Second, when a rep’s ability to receive work changes (perhaps they come back from “away” status, or they finish another work item), Omni-Channel tries to find work that can be routed to that rep.

## Routing New Work Items

When a work item is created, it gets assigned to a queue. If that queue is associated with a Routing Configuration, it’s added to a list of items that are still waiting to be routed to reps.

Then Omni-Channel determines which reps are available and how much work each rep is working on. This information comes from the UserServicePresence API object, which tracks a rep’s current capacity for work items.

## Routing Pending Work Items

When a new work item is added to the list of pending items, Omni-Channel determines whether it can immediately route the work item to a rep.

First, Omni-Channel identifies if any reps are online with a Presence Status that’s linked to the correct Service Channel. Let’s say your organization receives a new case that’s assigned to an Omni-Channel queue. Omni-Channel determines if there’s a Service Channel for cases. Then it checks which reps are online with a status that lets them receive new work items.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111895e93">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111895e96">What Happens</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e93 ">No reps are available.</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e96 ">If there isn’t a rep online who has the right status, Omni-Channel keeps the
              work item in the list of items that need to be assigned to a rep.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e93 ">Reps are available, but don’t have capacity for new work.</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e96 ">If there are one or more reps who are available, Omni-Channel checks to see if
              any of those reps have the capacity to take on a new work item. If there are no reps
              with enough capacity for more work, it leaves the work item in the list.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e93 ">Reps are available and have capacity for more work.</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e96 ">
              <p>If there are reps that 1) are available and 2) have capacity to work on the
                item, Omni-Channel checks which rep to send the work to based on your organization’s
                routing settings.</p>
              <p><strong>If your routing configuration uses the Least Active routing
                  model</strong>, Omni-Channel looks for the rep who currently has the least amount of
                work compared to other reps who could take on the work item. It then routes the
                work item to that rep.</p>
              <p><strong>If your routing configuration uses the Most
                  Available routing model</strong>, Omni-Channel looks for the rep who has the largest
                gap between the maximum amount of work that they can handle and the amount of work
                that they are working on. It then routes the work item to that rep.</p>
              <p style="margin-bottom:0;"><strong>But
                  what if there’s a tie between two or more reps?</strong> In that case, Omni-Channel
                routes the work to the rep who received a work item the longest ago. Suppose that
                Rep A received work 10 minutes ago and closed it 2 minutes ago. Rep B received
                work 8 minutes ago and closed it 5 minutes ago. In this situation, the work would
                go to Rep A. </p>
            </td>

          </tr>
        </tbody>
      </table>

## When a Rep’s Ability to Receive Work Changes

When a rep logs in to Omni-Channel, finishes a work item, or changes status, Omni-Channel checks to see if there is any work that it can route to the rep.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111895e167">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111895e170">What Happens</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e167 ">The rep is away.</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e170 ">Omni-Channel looks for another rep who can take the work.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e167 ">The rep is available, but doesn’t have capacity for work.</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e170 ">Omni-Channel looks for another rep who can take the work. </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e167 ">The rep is available and has capacity for more work</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d111895e170 ">
              <p>Omni-Channel looks at the list of work items that are waiting to be routed to a
                rep. It checks to see if the rep is qualified to work on any of the objects, based
                on how much of the rep’s capacity the objects will take up, and the service channel
                that’s associated with the rep’s status. For example, if the rep is online with a
                status that makes them available for cases, it checks the list to see if there are
                any cases.</p>
              <p style="margin-bottom:0;">If the list has work items that the rep is qualified to work on, then
                the item with the highest priority is routed to the rep. If two or more items have
                the same priority, the oldest one is routed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Rerouting a Work Item

Sometimes a rep declines a work item or changes their presence status and are no longer available to accept work. In that case, the work item is rerouted until it finds a qualified rep.

Here’s what happens. First, Omni-Channel automatically changes the owner of the work item to the queue from which the object was originally routed. If a rep (Rep A) declines a work item, then Omni-Channel looks for another rep (Rep B) to route it to. However, the work item can be routed to Rep A again if Rep B declines it.

If a rep changes their status and is unavailable, then Omni-Channel looks for another rep to route the work to.

Omni-Channel repeats this process until the work item is routed to a qualified rep.

## Assignment Rules, Auto-Response Rules, Escalation Rules, and Workflow Rules

Automation rules, such as assignment, auto-response, escalation, and workflow rules, aren’t triggered when Omni-Channel routes a work item to a rep and the rep accepts the work.

When a rep accepts the work and then edits and saves the work item record, automation rules are triggered.

- **[Prepare to Route to Queues](https://help.salesforce.com/s/articleView?id=service.prepare_to_route_to_queues.htm&release=264.0.0&type=5)**  
    Verify that you’ve completed these prerequisite tasks before you set up rules to route work to queues.