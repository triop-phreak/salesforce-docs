---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a441ecd5c4630c2bd62fa54f99536034a1c2a24b86718b555cad2d2fb24f945
title: Focus Chain for Task Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/einsteinfordevs/guides/files/focus-chain.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/focus-chain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03bdc60b906eca7ea0dd6fe8da014a4a1295af3b9ec221bf0182788fdb7d8956
---
# Focus Chain for Task Management

## Overview

Focus Chain is a task management enhancement that keeps long-running tasks organized with an automatic To-Do list and real-time progress tracking. It helps you stay aligned with complex work by maintaining clear, actionable steps even across long sessions. When using AI-powered features, you remain responsible for reviewing outputs and ensuring they match your requirements.

## Key Concepts

- Automatic To-Do list generation from a task request.
- Editable markdown To-Do lists.
- Real-time progress indicators in the task header.
- Configurable reminder cadence for keeping lists current.
- Plan Mode and Act Mode integration for complex work.

## How It Works

When you start a task, Agentforce Vibes analyzes the request and creates a markdown checklist. As work progresses, the checklist updates to reflect completed and in-progress items, and the task header shows a step counter (for example, “3/8”). Click the task list to open it in the editor to make any changes. Agentforce Vibes detects the changes and syncs the updated list back into the task workflow.

To use Focus Chain effectively:

1. Start with a clear task description so the initial To-Do list is meaningful.
2. Review the generated checklist and edit items as needed in the Markdown file.
3. Use the progress indicator to track the current step and remaining work.
4. If you switch from Plan Mode to Act Mode, verify that the new To-Do list matches your agreed plan.

## Considerations and Limitations

- Focus Chain tracks progress based on checklist state, not actual code quality or correctness.
- To-Do lists are stored as local Markdown files and aren't shared by default.
- Plan Mode guidance is optional; you still must validate and refine steps for your use case.
