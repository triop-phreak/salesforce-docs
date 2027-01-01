---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d7232b6cc8fce803b748d5d36bfa0ef0749b18f2bd347effd1b489346f8c0a0
title: Simulation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_simulation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_simulation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64a8159d0df5be04e4d4753e0056ec965369c340dccc24ded60a66d0e6121179
description: A simulation is a virtual test run of your process that shows how a change—such as adding resources or automating a task—affects case duration, waiting time, and cost. To find the best improvement, try alternative versions of your process side by side, called what-if scenarios, and compare the results before you apply a change to your real process.
products:
  - Data 360
release: "264"
---
# Simulation

A simulation is a virtual test run of your process that shows how a change—such as adding resources or automating a task—affects case duration, waiting time, and cost. To find the best improvement, try alternative versions of your process side by side, called what-if scenarios, and compare the results before you apply a change to your real process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

A simulation scenario defines the inputs that a simulation runs against: how often cases arrive, how long each activity takes, which roles perform the work, how cases route at decision points, and the attributes each case carries. You set up a scenario on a BPMN model, run the simulation to produce a simulated event log, and compare that log against your original log in a dashboard to see the projected effect before you apply a change to your real process.

With a scenario in place, you test what-if changes, such as adding resources to a bottleneck role, reducing an activity's duration, or automating a task. If you discover the BPMN model from an event log, Apromore auto-populates the scenario from the log, and you refine the discovered values.

## How Simulation Works

Setting up and running a simulation follows a few stages.

- Start with a BPMN model, either discovered from an event log in Process discoverer or built manually in the BPMN Editor.
- Set up a simulation scenario on the model. In the Simulation panel, you define how cases arrive and how long the run lasts, who performs the work and when, how cases route through the process, and the data each case carries.
- Run the simulation to produce a simulated event log.
- Compare the simulated log against your original log in a dashboard to see the projected effect on case duration, waiting time, and cost.
- Adjust the scenario and run it again to test another what-if change, until you find the improvement that works best.

To set up a scenario, see [Set Up a Simulation Scenario](https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5 "Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route."). To run a simulation and compare the results, see [Run a Simulation and Compare Results](https://help.salesforce.com/s/articleView?id=data.pi_analyze_run_simulations.htm&release=264.0.0&type=5 "Run a simulation against a Business Process Model and Notation (BPMN) model to produce a simulated event log. Compare that log against your original log in a dashboard to predict how a process change affects case duration, waiting time, and cost.").

Instead of building each scenario by hand, you can explore what-if changes by asking Agentforce in plain language in Process discoverer. Ask a question such as how adding two full-time resources to a role or automating an activity affects performance, and Agentforce runs the simulation in the background and returns the result. Attach a calibrated model as a baseline to compare against, and ask about full automation, partial automation by a percentage, or several what-if scenarios in one query.

## Simulation Scenario Parameters

You configure a scenario in the Simulation panel, across a set of tabs. Each tab defines a different part of how the simulation behaves.

General

Sets process-wide properties: the simulation start date and time, the scenario time zone, and the currency.

Set the inter-arrival time—how much time passes between one new case and the next—by creating an arrival timetable and choosing a distribution, value, and time unit. The default **Arrival timetable** runs Monday to Friday, 9 AM to 5 PM. Define a separate inter-arrival time for each arrival timetable to vary arrivals by period.

Set the simulation time frame in one of two ways:

- **Simulation duration** runs for a set length of time. **End scenario with no open cases** is off by default, so the simulation stops at the end of the period and open cases can remain. Turn it on to stop creating new cases at the end of the period but let existing cases finish.
- **Cases count** runs until a set number of cases is created and completed.

Advanced settings fine-tune the run:

- **Cases in queue at start**—the number of cases already waiting to begin when the simulation starts, so the process isn't empty at time zero.
- Exclude a number of cases at the start or end of the run to focus the results on the stable middle period.
- The maximum branching probability error—how far the simulated branch percentages can deviate from the ones you set.
- **Deterministic mode**—reproduces the same log on every run. When it's off, the log varies slightly between runs.

Attributes

Attributes are the data values that a simulation stamps onto each simulated case, the same case and event attributes that an event log records. A case attribute holds one value for the whole case, such as a region or a claim type, and stays constant across every activity in that case. An event attribute is set per activity, so its value can change as the case moves through the process, such as a test result that flips from Pass to Fail. Every attribute starts as a case attribute. Varying it by activity turns it into an event attribute.

A categorical attribute has a set of categories, each with a probability, and the probabilities for all categories total 100%. A numerical attribute has a distribution and value.

Gateways and priorities route cases on attribute values. Base a rework gateway on an event attribute, not a case attribute: a case attribute keeps the same value for the life of the case, so a rework condition that checks it never changes the outcome and the case loops indefinitely. When the rework activity updates an event attribute, the case can eventually take a different path and exit the loop.

Gateways

Defines how cases route at decision points. A gateway is exclusive (XOR), where a case takes one outgoing path, or inclusive (OR), where a case can take several outgoing paths. Route cases in one of two ways:

- By **Probability**—a percentage for each path, totaling 100%. The **Max** column limits how many times a branch runs. Keep at least one branch without a maximum to prevent deadlocks.
- By **Condition**—cases route on attribute values or case duration. Each successor has one or more conditions, and you choose whether all conditions or any condition must be true. To avoid infinite rework loops, don't base a rework condition on an attribute that never changes.

Tasks

Sets the duration distribution, an optional fixed cost, and the role pool for each activity. The duration includes processing time only, not waiting time. The fixed cost is a set amount added each time the activity runs, separate from the role's hourly cost. Any role in an assigned role pool can perform the task, and roles assigned in the **Roles** tab also appear here as task roles.

Roles

Defines the roles that perform each task. A **Single role** is one job title, and a **Role group** is multiple roles that do one or more tasks. For a single role, set a number of **Resources** (individuals), a **Cost per hour**, and a **Timetable**, and optionally a **Performance handicap (%)** or a maximum allowed overtime. A role group has no resources, cost, timetable, handicap, or overtime of its own. It groups the roles that share tasks.

A performance handicap makes a role work proportionally slower—for example, a handicap of 10 makes a 15-minute task take 16.5 minutes. With maximum allowed overtime, a role finishes an activity past the end of its shift instead of pausing until the next shift. The timetable controls when each role is available. To model an always-available automated resource, assign a timetable whose timeslots span the full day across all days.

Timetables

Defines the time periods that roles work. The **Default timetable** runs Monday to Sunday, 9 AM to 5 PM. A timetable holds one or more timeslots, each with a **Start day**, **End day**, **Start time**, and **End time**. A single timetable can hold multiple timeslots—for example, to model shifts.

Events

Configures event behaviors, such as a timer intermediate catch event that waits a set time. Start and end events have no parameters, because they're instantaneous by default.

Transition time

Defines delays in the sequence flows between activities. All transition times are zero by default. Each transition time uses a distribution, value, and time unit.

Priorities

Sets case priorities based on attributes or categories. A priority is an integer from 1 to 10, where 1 is low priority and 10 is high priority.

## Distributions

Several scenario inputs use a probability distribution: the inter-arrival time, activity durations, and transition times. A distribution is the rule that the simulation uses to generate a realistic value that varies from case to case instead of using one fixed number. Choose the distribution that best matches how the value behaves in your real process.

- **Fixed**—always the same value, with no variation.
- **Normal**—values cluster symmetrically around an average, so most values are near the mean and few are far from it.
- **Exponential**—many short values with an occasional long one. Use it for the time between random, independent events, such as case arrivals.
- **Uniform**—any value between a minimum and maximum is equally likely.
- **Triangular**—values fall between a minimum and maximum and peak at a most-likely value. Use it when you have a low, typical, and high estimate but not the exact shape.
- **Log-normal**—values stay above zero and skew toward the higher end, with a long upper tail. Use it for durations or costs that can't go negative and occasionally run long.
- **Gamma**—positive values with a right-skewed shape, similar to log-normal but more flexible. Use it for waiting or service times.

- **[Discovered Simulation Parameters](https://help.salesforce.com/s/articleView?id=data.pi_analyze_discovered_simulation_parameters.htm&release=264.0.0&type=5)**  
    When you discover a Business Process Model and Notation (BPMN) model from an event log and include simulation parameters, Apromore auto-populates the simulation scenario from the log. Learn which parameters discovery captures so that you can refine them.
- **[Test Automation and Staffing Changes with Apromore Example](https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_adding_automating_roles.htm&release=264.0.0&type=5)**  
    Use simulations to test the effect of automating a task or adding a resource before changing your real process. To quantify the impact of each change, compare the simulated logs against a reference log in a dashboard.
- **[Run What-If Scenarios with Agentforce](https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_agentforce_what_if.htm&release=264.0.0&type=5)**  
    Ask Agentforce to run automation and staffing what-if scenarios in plain language instead of editing the process model by hand.