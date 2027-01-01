---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 853983932e9c446c8264d534a65e5dafbb8d0eb6d61d536c673d6946e68f526c
title: Business Process Model and Notation (BPMN) Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_ui_tour_bpmn.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_bpmn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2912157a46af11e136b92a07df05c1e0b9ab984001b4d3db7f233271d7c58356
description: The BPMN editor is where you create and edit process models. Open it by double-clicking a process model in the Apromore Portal, or by saving a discovered model from Process discoverer. A BPMN model is a structured, standardized representation of a business process that uses a defined set of shapes, symbols, and connectors. Apromore can discover a BPMN model from an event log or you can build and edit one manually in the BPMN editor.
products:
  - Data 360
release: "264"
---
# Business Process Model and Notation (BPMN) Editor

The BPMN editor is where you create and edit process models. Open it by double-clicking a process model in the Apromore Portal, or by saving a discovered model from Process discoverer. A BPMN model is a structured, standardized representation of a business process that uses a defined set of shapes, symbols, and connectors. Apromore can discover a BPMN model from an event log or you can build and edit one manually in the BPMN editor.

![The BPMN Editor showing the toolbar, palette, settings panel, and canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/bpmn_editor_new.png)

## (1) Toolbar

The toolbar provides access to the main editing and saving actions.

- **Save**—saves the current state of the model as a draft, new version, or a new BPMN model. Enter a version number, name, and description.
- **Publish**—submits the model for publication. After approval, the model is accessible via a shareable link in view-only mode.
- **Share** ![Share icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/share.png)—shares the model with other users in your tenancy, assigning Viewer, Editor, or Owner permissions.
- **Download** ![Download icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/download.png)—exports the model as a PDF, BPMN, SVG, Salesforce Flow metadata, or simulation scenario.
- **Simulate model** ![Simulation icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/simulation.png)—runs what-if scenarios by using the defined simulation scenario. Test the effect of changes—such as adding resources, adjusting task durations, or replacing human tasks with automated ones—before implementing them in the real process. See [Run a Simulation and Compare Results](https://help.salesforce.com/s/articleView?id=data.pi_analyze_run_simulations.htm&release=264.0.0&type=5 "Run a simulation against a Business Process Model and Notation (BPMN) model to produce a simulated event log. Compare that log against your original log in a dashboard to predict how a process change affects case duration, waiting time, and cost.").
- **Show syntax errors** ![BPMN show syntax errors icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_show_syntax_errors.png)—controls the visibility of syntax errors and best-practice warnings. Errors appear as a red X icon and warnings appear as a yellow exclamation icon on the affected elements.

## (2) Modeling Toolbar

The modeling toolbar contains all the BPMN elements that you can add to your model. Drag any element from the palette to the canvas to add it.

- **Space tool** ![BPMN create remove space tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_create_remove_space_tool.png)—a spacing tool for adding or removing space between canvas elements.
- **Add start event** ![BPMN start event icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_start_event.png)—a circle that marks where the process begins. Every process requires at least one start event.
- **Add end event** ![BPMN end event icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_end_event.png)—a thick-bordered circle that marks where the process ends. Every process requires at least one end event.
- **Add task** ![BPMN task icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_task.png)—a single unit of work performed in the process, represented by a rounded rectangle.
- **Add data object** ![BPMN data object reference icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_data_object_reference.png)—represents data that activities require or produce.
- **Add pool/participant** ![BPMN pool participant icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_pool_participant.png)—a container that represents a participant in the process, such as an organization or system.
- **Global connect tool** ![BPMN global connect tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_global_connect_tool.png)—an arrow connecting elements in the process, showing the order in which they occur.
- **Add intermediate/boundary event** ![BPMN intermediate boundary event icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_intermediate_boundary_event.png)—an event that occurs during the execution of a process, either along the main flow or attached to the boundary of a task.
- **Add gateway** ![BPMN gateway icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_gateway.png)—a diamond shape that controls how process flow splits or merges. The BPMN editor supports three gateway types.
    - **Exclusive gateway (XOR)**—the process takes only one outgoing path. The process follows the path whose condition the process meets first.
    - **Inclusive gateway (OR)**—the process takes one or more outgoing paths simultaneously, depending on which conditions the process satisfies.
    - **Parallel gateway (AND)**—the process takes all outgoing paths simultaneously, regardless of conditions.
- **Add extended subprocess** ![BPMN subprocess icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_subprocess.png)—a task that contains its own set of tasks, gateways, and events. Subprocesses appear as a collapsed task with a plus icon. Click the plus icon to open the linked subprocess model.
- **Add data source** ![BPMN data store reference icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_data_store_reference.png)—represents a persistent data store that the process reads from or writes to.
- **Add group** ![BPMN group icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_group.png)—a visual grouping of elements for documentation purposes. Groups don't affect process flow.

## (3) Settings Panel

The settings panel provides context-sensitive settings for the selected element or the overall model. Its content changes depending on what you select on the canvas.

- **Info** ![Info outlined icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/info_oulined.png)—view information about the process, including the name, description, version, and status.
- **Properties** ![Manage properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/manage_properties.png)—view and edit metadata and governance properties for the selected element or the overall model.
- **Simulation** ![Simulation icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/simulation_bpmn_new.png)—configure the simulation scenario parameters for the model, including inter-arrival times, task durations, roles, timetables, gateways, and priorities.
- **Attachments** ![Attachment on icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/attachment_on.png)—add images or label icons to a task to provide visual context.

## (4) Canvas

The canvas is the main editing area. Use it to arrange elements, draw connections, and build the structure of your process model. Click an element to select it and reveal its editing options. Drag elements to reposition them. Use **Ctrl + scroll wheel** to zoom in and out. Click the **Fit to screen** ![Zoom to fit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_to_fit.png) icon in the toolbar to resize the model to fit your browser window.

## (5) Formatting Tools

The formatting tool panel provides options to change the size, and viewing options.

- **Hand tool** ![BPMN hand tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_hand_tool.png)—a pan tool for scrolling the canvas without accidentally selecting elements.
- **Lasso tool** ![BPMN lasso tool icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_lasso_tool.png)—a selection rectangle for selecting multiple elements simultaneously.
- **Undo/Redo** ![BPMN undo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_undo.png)/![BPMN redo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_redo.png)—steps backward or forward through your recent edits.
- **Copy/Paste** ![BPMN copy icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_copy.png)/![BPMN paste icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/bpmn_paste.png)—copies selected elements and pastes them to the canvas.
- **Zoom in/Zoom out** ![Zoom in icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_in.png)/![Zoom out icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_out.png)—increases or decreases the zoom level of the canvas. You can also zoom by using **Ctrl + scroll wheel**.
- **Font size** ![Font size icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/font_size.png)—adjusts the font size of element labels on the canvas.
- **Resize task** ![Task resize icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/shape_resize.png)—resizes selected tasks on the canvas.
- **Fit to screen** ![Zoom to fit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/zoom_to_fit.png)—resizes the model to fit the canvas area.
- **Resize attachments** ![Attachment resize icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/image_resize.png)—resizes attachments associated with selected tasks.
- **Show/hide display options** ![View settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/eye_open_other.png)—controls the visibility of comments, attachments, and attachment labels on the canvas.

## Versioning

The BPMN editor auto-saves your work. To manually save your local draft, click **Save**, and select **Save draft**. To save a new versions, select the **Save as version** option from the Save dropdown list. You can open, compare, or publish any previous version at any time.

When you turn on **Auto backup (local draft)**, the BPMN editor automatically saves a local draft of your work every two minutes. Each user has their own draft, so multiple editors working on the same model don't overwrite each other's work.

## Model Publication

Publishing a model makes it accessible via a shareable link in view-only mode. Publication follows an approval workflow.

1. A user in a Requester group submits the model for publication.
2. The request goes to a user in the associated Approver group.
3. After approval, the model publishes and you receive a shareable link.
4. If the approver rejects it, the model unlocks and you can edit it again.

In the Apromore Portal, published models show a globe icon ![Published icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/published.png). Models awaiting approval show an hourglass icon ![Hourglass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/icons/hourglass.png).

## Process Map vs. BPMN Model

There are two ways to visualize your process: a process map and a BPMN model. Both use the same event log data but serve different purposes.

Process discoverer generates a process map automatically from your event log. It shows what happens—activity sequences, path frequencies, and where cases slow down. Use it to investigate performance. It updates immediately when you filter or change overlays. It's not editable.

The BPMN editor is a design tool. It represents the intended process by using a standardized set of shapes and connectors. You can discover a BPMN model from an event log or build one manually. Use it to communicate process design, run simulations, and check conformance.

A typical workflow uses both. Start in Process discoverer to understand what's happening. Then build or refine a BPMN model to represent the intended design.

## Comparing Models

You can compare two BPMN models or two versions of the same model. The Model Comparator shows a list of changes and overlays the differences on the model by using color coding.

- **Green**—element added in the second model.
- **Yellow**—element changed between the two models.
- **Red**—element removed from the second model.