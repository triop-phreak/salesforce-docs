---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 293684bc2f81afe5bce19703df4d044ae2980e23c81b2231f1512f012aeaa5e7
title: Apromore Learning Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_get_started_learning_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_get_started_learning_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b896e2b19a1c9b6157a749358ac586fee8742e6d8508f2efb6751d4f7559fb6
description: "Whether you're new to process mining or a seasoned analyst, every improvement project follows the same arc: bring in your data, see how the process runs, find what's slowing it down, and keep the gains in place. This learning map organizes the key Apromore tasks and topics for each stage so that you can get started and return to the right guidance quickly."
products:
  - Data 360
release: "264"
---
# Apromore Learning Map

Whether you're new to process mining or a seasoned analyst, every improvement project follows the same arc: bring in your data, see how the process runs, find what's slowing it down, and keep the gains in place. This learning map organizes the key Apromore tasks and topics for each stage so that you can get started and return to the right guidance quickly.

Each section focuses on a stage of the Apromore workflow, with related tasks listed for reference. Within each section, there are links to the topics that help you complete that stage. The goal is to aggregate the information in one place so that you can get back to it quickly when you need guidance.

## Connect Your Data

- Upload an event log file or import a data model object.
- Create and schedule a data pipeline for automated ingestion.
- Connect native Salesforce data sources.
- Configure the event log schema.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_connect.htm&amp;release=264.0.0&amp;type=5" title="Before you can analyze a business process, bring its data into Apromore as an event log—a record of how the process runs across all its cases and events. You can upload a file, import a Data 360 object, connect a data pipeline, or pull data directly from your Salesforce clouds.">Connect Your
                  Data</a>—bring a business process's data into <span>Apromore</span> as an event
                log before you analyze it.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_connect_upload_files.htm&amp;release=264.0.0&amp;type=5" title="Add an event log or process model from your local files to the Apromore workspace to analyze your business processes or run simulations.">Upload a
                  File</a>—add an event log or process model from your local files.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_connect_import_dmo.htm&amp;release=264.0.0&amp;type=5" title="Import an existing Data 360 data lake object as an event log so that you analyze process data that's already modeled in your org, without uploading a file. You can keep the event log in sync with the source object so that it updates as the underlying data changes.">Import a Data Model
                  Object</a>—import an existing Data 360 data model object as an event
                log.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_connect_configure_schema.htm&amp;release=264.0.0&amp;type=5" title="Map the columns of an event log to process attributes, set their data formats, and configure encoding in the Configure schema window so that Apromore imports your log correctly.">Configure the
                  Event Log Schema</a>—map event log columns to process attributes and set
                their data formats.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines.htm&amp;release=264.0.0&amp;type=5" title="When your event log changes over time, connect a data pipeline to keep downstream data up to data. A pipeline extracts data from one or more sources, shapes it into the required format by using a block-based builder, and loads it into an event log on a schedule you set. Apromore keeps your analysis up-to-date with the latest data.">Data Pipelines
                  in Apromore</a>—connect a data pipeline to keep your event log current as
                process data changes.
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce.htm&amp;release=264.0.0&amp;type=5" title="Build an event log from your Salesforce data without defining complex and technical pipelines. The pipeline wizard composes a process event log directly from Salesforce Clouds, Salesforce Flow, or Regrello.">Connect Salesforce
                  Sources</a>—build an event log from your Salesforce data when your process
                runs in Salesforce.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Visualize Your Process

- Generate a process map from your event log.
- Explore the process by using overlays, perspectives, and abstraction settings.
- Identify bottlenecks, rework loops, and process variants.
- Filter the event log to focus your analysis.
- Set up calendars and cost centers for time and cost metrics.
- Create a Business Process Model and Notation (BPMN) model.
- Save and manage process views.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize.htm&amp;release=264.0.0&amp;type=5" title="Explore your business process as a visual map generated from your event log data to understand how work flows through your organization.">Visualize Your
                  Process</a>—explore your business process as a visual map generated from your
                event log data.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&amp;release=264.0.0&amp;type=5" title="Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.">Discover the Process Model</a>—generate a process map or BPMN model from
                your event log.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_filter_log.htm&amp;release=264.0.0&amp;type=5" title="Narrow your analysis to a subset of cases or events by applying filter criteria in the Filter Log window.">Filter an
                  Event Log</a>—narrow the process map to the cases or events that matter by
                applying filter criteria.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_calendars.htm&amp;release=264.0.0&amp;type=5" title="Define the working hours and holidays that Apromore uses to calculate duration, waiting time, and simulation results.">Manage
                  Calendars</a>—define working hours and holidays so that duration and waiting
                time reflect real business hours.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_cost_centers.htm&amp;release=264.0.0&amp;type=5" title="Assign an hourly cost to each role so that Apromore can show the cost of activities on the process map.">Manage Cost Centers</a>—assign an hourly cost to each role to see the cost
                of activities and transitions.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_identify_bottlenecks.htm&amp;release=264.0.0&amp;type=5" title="Use duration overlays and performance filters in Process discoverer to identify where cases are spending the most time in your process.">Identify
                  Bottlenecks</a>—use duration overlays and performance filters in Process
                discoverer to find where cases slow down.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_compare_variants.htm&amp;release=264.0.0&amp;type=5" title="Compare two filtered subsets of your process side by side to understand the differences between fast and slow cases, compliant and non-compliant cases, or any other meaningful grouping.">Compare Process Variants</a>—compare two filtered subsets of your process
                side by side to understand the differences.
              </p>
              <p><a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&amp;release=264.0.0&amp;type=5" title="Build a structured Business Process Model and Notation (BPMN) model from your event log.">Create a
                  BPMN Model</a>—build a structured BPMN model from your event log.</p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_process_views.htm&amp;release=264.0.0&amp;type=5" title="Save, organize, and reuse specific configurations of the process map so you can return to the same analysis without reapplying settings each time.">Create and Manage Process Views</a>—save the current Process discoverer
                configuration so that you can return to the same analysis without reapplying
                settings.
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_animate_multiple_logs.htm&amp;release=264.0.0&amp;type=5" title="Replay two or more event logs together on a single BPMN model to compare how different variants of the same process behave against the intended design.">Animate Multiple Logs on a BPMN Model</a>—replay two or more logs together
                on one model to compare how process variants behave against the intended
                design.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Analyze Your Process

- Define KPIs and metrics to track process performance.
- Use root cause analysis to investigate performance issues.
- Run simulations to test process improvements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_analyze.htm&amp;release=264.0.0&amp;type=5" title="After you've visualized your process in Process discoverer, the next step is to understand why it performs the way it does and what you can do to improve it. Apromore provides tools to define and manage KPIs (Key Performance Indicators) and metrics, identify root causes of performance issues, and run simulations to predict the impact of process changes before implementing them. Drive these analyses by hand or in plain language with Agentforce.">Analyze Your Process</a>—after you visualize your process, dig into what drives its performance.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&amp;release=264.0.0&amp;type=5" title="Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs &amp; Metrics Center and show them in dashboards to monitor process performance.">Create KPIs
                  and Metrics</a>—build metrics to calculate values from your event log data,
                and create KPIs that track them.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause_analysis.htm&amp;release=264.0.0&amp;type=5" title="Identify which attributes in your process are most strongly associated with KPI violations so you can target improvements where they'll have the most impact.">Root Cause
                  Analysis</a>—identify which attributes in your process are most strongly
                associated with KPI outcomes.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_analyze_run_simulations.htm&amp;release=264.0.0&amp;type=5" title="Run a simulation against a Business Process Model and Notation (BPMN) model to produce a simulated event log. Compare that log against your original log in a dashboard to predict how a process change affects case duration, waiting time, and cost.">Run
                  Simulations</a>—run a simulation against a BPMN model to test process changes
                before you make them.
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent.htm&amp;release=264.0.0&amp;type=5" title="The process optimization agent is an AI-powered conversational assistant in Apromore. Ask questions about your processes in plain language, and the agent returns insights from your event log.">Process Optimization Agent</a>—use an AI-powered chat assistant to explore
                bottlenecks and KPIs in your event log. You can also describe a process change in
                plain language and have the agent run a simulation.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Monitor Your Process

- Create dashboards to track process performance over time.
- Add KPI widgets, charts, and filters to your dashboard.
- Organize a dashboard into multiple views.
- Check conformance against a BPMN model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_monitor.htm&amp;release=264.0.0&amp;type=5" title="After you improve a process, ongoing monitoring confirms that the gains hold. Use dashboards and KPIs to track the health of your business process, spot trends, and keep performance on target.">Monitor Your Process</a>—confirm that your improvements hold with ongoing monitoring.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&amp;release=264.0.0&amp;type=5" title="A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.">Create a
                  Dashboard</a>—get a real-time view of KPIs, performance trends, and process
                health.
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&amp;release=264.0.0&amp;type=5" title="Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.">Add Widgets to a
                  Dashboard</a>—add tile, chart, table, and other widgets as the building blocks
                of a dashboard.
              </p>
              <p><a href="https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&amp;release=264.0.0&amp;type=5" title="Build a structured Business Process Model and Notation (BPMN) model from your event log.">Manage
                  Dashboard Views</a>—organize a dashboard into multiple views, each a separate
                page of widgets.</p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_conformance.htm&amp;release=264.0.0&amp;type=5" title="Analyze the relationship between the intended process behavior in a BPMN model and the actual behavior recorded in an event log to detect process deviations, violations, and modeling inconsistencies.">Check
                  Conformance</a>—compare an event log against a BPMN model to find where actual
                process behavior deviates from the intended design.
              </p>
            </td>

          </tr>
        </tbody>
      </table>