---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b93cf58ad707e62a278bbbb485e4574261533b85538b2ff0c9dd634715686feb
title: Flow Builder Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec7bb6ac5e6764fcc690bc2846b9517e567fa9bdf4c74055df172c8e8097a5cf
description: Make changes to record-triggered and scheduled-triggered flows using natural language. Make navigating the Flow Builder canvas easier with collapsible branching paths and more intuitive mouse scrolling controls. Access the Agentforce panel without admin setup.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Flow Builder Updates

Make changes to record-triggered and scheduled-triggered flows using natural language. Make navigating the Flow Builder canvas easier with collapsible branching paths and more intuitive mouse scrolling controls. Access the Agentforce panel without admin setup.

- **[Get More Accurate Draft Flows with AI (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_generate_accurate_draft_flows_with_einstein_next_generation.htm&release=260&type=5)**  
    Agentforce breaks down your business requirements into specific tasks and gives generative AI-specific instructions on how to complete those tasks, making your record-triggered or schedule-triggered flows more accurate. Enter your instructions and let AI do the work. You can also use and modify the sample instructions and then generate the draft flow.
- **[Evolve Flows Iteratively with Agentforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_evolve_flows_with_einstein.htm&release=260&type=5)**  
    Improve and modify existing record-triggered and schedule-triggered flows by using natural language without starting from scratch. Use conversational prompts in the Agentforce panel to add, modify, and delete elements in a flow. This feature doesn’t consume generative AI credits.
- **[Simplify Your Flow Builder Layout by Collapsing Branching Elements](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_collapse_expand_elements.htm&release=260&type=5)**  
    Manage complex flows more efficiently by hiding unnecessary detail on the canvas. Now you can collapse and expand branching elements with Flow Builder, including Wait, Decision, Loop, Path Experiment, and Async Actions, helping you focus on the key parts of your flow. To ensure a consistent workflow, Flow Builder remembers your specific expand and collapse preferences. This layout is saved automatically and locally in your browser, making it easier to return to your work without changing the view for other users.
- **[Navigate Large Flows Faster by Collapsing or Expanding All Elements](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_expand_collapse_all.htm&release=260&type=5)**  
    Collapse or expand all multiple-path elements, such as Wait, Decision, Loop, Path Experiment, and Async Actions, on the Flow Builder canvas with one click. This feature simplifies your view so that you can reduce visual clutter and focus on the important parts of the flow. You can still expand or collapse individual elements as needed. Flow Builder remembers your current layout automatically, even if you leave the flow. This layout saves locally in your browser, so you can pick up where you left off without changing the view for other users.
- **[Set Up the Agentforce Panel Without Admin Configuration](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_agentforce_panel_setup.htm&release=260&type=5)**  
    Users can now quickly transition to the Agentforce panel and access new features such as creating, summarizing, or evolving a flow. This feature doesn’t consume generative AI credits.
- **[View Subflow Input and Output Variable Descriptions More Easily](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_subflow_input_output_description_improvements.htm&release=260&type=5)**  
    The infobubbles for subflow output variables now show the custom description set by the admin or developer. If no custom description is defined, improved default text guides you to assign a resource. Additionally, view descriptions for a subflow’s input resources in an infobubble even if the resource isn’t included. Previously, you had to enable the input resource to know whether you needed it.
- **[View Action Input Descriptions More Easily](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_action_input_description_improvements.htm&release=260&type=5)**  
    Save time configuring flow actions. You can now hover over the infobubble next to an action input variable to view its description without including it. Upfront informational text helps you quickly understand why to use an input before deciding to assign it a value.
- **[Navigate Flow Builder Faster with Enhanced Scrolling](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_mouse_scrolling_navigation.htm&release=260&type=5)**  
    Navigating the Flow Builder canvas is now quicker and more intuitive. Previously, moving around the Flow Builder canvas required you to click and hold (grab and move) to pan across the elements.
- **[Decision Logic Labels Were Updated for Clarity](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_ai_decision_ui_change.htm&release=260&type=5)**  
    The labels for the Decision Logic section of the Decision element were changed to Define Manually (Default) and Define with AI (Advanced). The new labels clarify that defining conditions manually is the first choice when working with structured data. When you can't define conditions because you're working with complex or unstructured data, use AI.