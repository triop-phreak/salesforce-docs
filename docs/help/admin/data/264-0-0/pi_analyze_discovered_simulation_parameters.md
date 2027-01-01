---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22ea04c118c92af366b75c12b1e7db4c7ad8b5f77d3313c1b513a59376e97c97
title: Discovered Simulation Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_discovered_simulation_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_discovered_simulation_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ef7df989881c5887cf6a8c3021ccc57647ddf0558b6a6ef0941419ab6166a75
description: When you discover a Business Process Model and Notation (BPMN) model from an event log and include simulation parameters, Apromore auto-populates the simulation scenario from the log. Learn which parameters discovery captures so that you can refine them.
products:
  - Data 360
release: "264"
---
# Discovered Simulation Parameters

When you discover a Business Process Model and Notation (BPMN) model from an event log and include simulation parameters, Apromore auto-populates the simulation scenario from the log. Learn which parameters discovery captures so that you can refine them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

If you discover the BPMN model from an event log and select **Include simulation parameters** when you save it in Process discoverer, Apromore auto-populates the simulation scenario from the log. You then refine the discovered values when you set up the simulation. To set up the scenario, see [Set Up a Simulation Scenario](https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5 "Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.").

Discovery requires each event record to contain a case ID, activity name, start timestamp, end timestamp, resource, and role. Discovery captures these parameters.

- The start time and number of cases, to match the log.
- The inter-arrival time between cases, as a probability distribution.
- Each activity's task duration, as a probability distribution (normal, exponential, fixed, or uniform) fitted to the durations observed in the log.
- The branching probabilities for each conditional flow that stems from a decision gateway.
- The roles, with each role's resource count as full-time equivalents (FTEs), a per-hour unit cost if a cost center is defined on the log, and the mapping of each role to the activities it performed. The FTE count is the total time the role's resources worked divided by the log's overall time frame, rounded up to a whole number.
- The case attributes, with each attribute's data type (String, Integer, Real, or Timestamp) and its probability distribution. Only case attributes are discovered. Add event attributes manually in the **Attributes** tab.
- The timetables, if they're defined on the log.