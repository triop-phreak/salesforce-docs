---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71e67655a90a1163ea2ff83bbf35ca6717796dc7d29606ed7c3810b7450a121b
title: Create AgentWork Records for External Routing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-presence-developer-guide/guides/omnichannel/source-files/omnichannel-external-routing-create-agentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-create-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa0662119f33dab92dd841329035e1f08ff444ebecc528b9301941e95847296f
products:
  - Service Cloud
---

# Create AgentWork Records for External Routing

The external routing application creates AgentWork records to route work items to a rep in Omni-Channel.

**note:** We strongly recommend not to use external routing and Omni-Channel routing simultaneously because they may assign the same work item to the same rep.This conflicting assignment could lead to complications while tracking consumed work capacity.

When the partner routing application receives new `PendingServiceRouting` creation events (where the routing type equals *External*), it uses the values in the event notification to determine what work needs to be routed to a rep. It makes a routing decision by creating `AgentWork` records. This API is existing functionality that partners use to query Salesforce.

The partner routing application uses these steps to generate and send the `AgentWork` records:

-   Creates an `AgentWork` record using the IDs, such as the PendingServiceRouting ID and WorkItem ID, gathered from the `PendingServiceRouting` event notification. Keep track of the PSR ID and the WorkItem ID as they are required for creation of the AgentWork record.
-   Stores the `AgentWork` records in the external routing application until they are ready to be routed to a rep.
-   Executes Apex code to send the ready `AgentWork` record to Salesforce.

This Apex code sample creates an `AgentWork `record and assigns the work item to a specific rep.


```codesegment
AgentWork work = new AgentWork();
work.ServiceChannelId = '<ServiceChannelId>';
work.WorkItemId = '<WorkItemId>';
work.UserId = '<UserId>';
work.PendingServiceRoutingId = '<PendingServiceRoutingId>';
work.CapacityWeight = <Capacity Weight from PSR>;
insert work;

```

## Transferring Work to a Specific Rep

When your routing requirements necessitate that work be directed to a specific rep rather than a queue, you can utilize the Preferred User functionality. This is particularly useful for maintaining continuity in customer service or handling high-priority escalations.

How it Works

To transfer work to a specific support rep, turn on Skills-Based and Direct-to-Agent Routing in Omni-Channel settings. Once these settings are enabled, when a Pending Service Routing (PSR) record is generated, the system populates a specific field to signal the routing engine:

-   **Field**: PreferredUserId
-   **Logic**: The external routing engine should prioritize the ID found in this field.
-   **Outcome**: Instead of following standard load-balancing or queue-based logic, the engine attempts to assign the AgentWork record directly to the specified UserId.

**note:** Ensure your external routing engine is configured to check for the presence of a PreferredUserId on the PSR record before executing its standard distribution algorithms. If this field is populated, it should override the default queue routing to ensure the work reaches the intended rep.

