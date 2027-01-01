---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a7eddb81311aab2d739b4f3434828c7c657ebd492852b3760c23076dbeda89
title: Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4710bf38991ffeca57eff946906eb3485333480e1eca96059ea2c3a08f11e222
description: Definitions for terms used in Apromore.
products:
  - Data 360
release: "264"
---
# Glossary

Definitions for terms used in Apromore.

Activity

A single step or action in a business process—for example, "Approve Payment" or "Close Ticket." Activities appear as nodes on a process map.

Activity instance

One occurrence of an activity within a specific case. A case can contain multiple instances of the same activity if the activity repeats.

Arc

A connection between two activities on a process map that shows the direction of flow. Arcs can display frequency, duration, or cost metrics.

BPMN (Business Process Model and Notation)

A standard visual language for modeling business processes by using events, tasks, gateways, and sequence flows. Apromore can discover a BPMN model from an event log, or you can build one manually in the BPMN Editor.

Case

A single end-to-end journey through a process—for example, one insurance claim, one purchase order, or one support ticket. A case is made up of all the events that share the same case ID.

Case attribute

A property that belongs to a case and stays the same across all events in that case—for example, the region, product type, or customer segment associated with a claim.

Case ID

A unique identifier that groups related events into a single process instance. All events that share the same case ID form one case.

Case utilization

The ratio of processing time to total case duration. A high case utilization means most of the case duration was spent actively working on it. A low case utilization indicates significant waiting time.

Case variant

A distinct sequence of activities followed by one or more cases. Cases that take exactly the same path through the process share the same case variant.

Conformance checking

The process of comparing an event log against a BPMN model to identify where actual process behavior deviates from the intended process design.

Dashboard

A configurable view that displays process performance data as tiles, charts, tables, and gauges. Dashboards give managers and analysts a real-time overview of KPIs, case volume, work-in-progress, and performance trends. Dashboards can display data from multiple event logs in a single view.

Event

A single recorded step in a process, captured in an event log. Each event belongs to a case and includes at minimum a case ID, an activity name, and a timestamp.

Event attribute

A property that belongs to a specific event and can change from one event to the next within a case—for example, the resource who performed the activity or the system used.

Event log

A table of timestamped records that captures what happened in a process. Each row is one event. Apromore uses event logs as the data source for all process analysis.

First-touch activity

The first activity performed in a case that involves a customer interaction. Used in first-touch statistics analysis to evaluate how the initial handling of a case affects its overall outcome.

Gateway

A decision or branching point in a BPMN model. Gateways control how process flow splits or merges—for example, routing a case down one path or another based on a condition. Apromore supports three gateway types.

- **Exclusive gateway (XOR)**—the process takes only one outgoing path, following the path whose condition it meets first.
- **Inclusive gateway (OR)**—the process can take one or more outgoing paths simultaneously, depending on which conditions it meets.
- **Parallel gateway (AND)**—the process takes all outgoing paths simultaneously, regardless of conditions.

Handover

The transfer of work between two consecutive resources or activities. Handover statistics measure the frequency and duration of these transitions.

KPI (Key Performance Indicator)

A measurable target that defines what good performance looks like for a process. In Apromore, a KPI combines a metric—such as average case duration—with a threshold that determines whether the process is meeting, approaching, or breaching its target. KPIs can trigger notifications and display color-coded results in dashboards.

Node

An activity, role, or resource that appears as a shape on a process map.

Process

A repeatable sequence of activities that your business performs to complete a unit of work, such as handling an order, onboarding a customer, or resolving a support ticket.

Process map

A visual representation of a process generated from an event log. A process map shows the flow of activities, the frequency of each path, and performance metrics, such as duration and cost.

Process mining

The practice of analyzing event log data to discover, monitor, and improve real business processes.

Processing time

The time during which someone was actively working on an activity in a case. Processing time excludes waiting time.

Rework

When an activity repeats within a single case after it completes. Rework can indicate errors, exceptions, or inefficiencies in a process.

Simulation

A model-based technique that runs a virtual version of a process to predict the impact of changes—such as adding resources, reducing activity durations, or automating tasks—before implementing them.

Throughput

The number of cases that complete a process or exit a specific point in the process within a given time period. High throughput indicates that the process is handling cases efficiently. You often track throughput alongside work-in-progress to understand the balance between cases entering and completing the process.

Token

A visual marker used in log animation to represent a case moving through a process map or BPMN model. Token size and speed indicate how cases progress and where they slow down.

Waiting time

The time during which no one was actively working on an activity in a case. High waiting time relative to case duration can indicate resource bottlenecks or queuing issues.

Work-in-progress (WIP)

The number of cases that are active—started but not yet completed—at a given point in time.