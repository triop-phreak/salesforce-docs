---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2967f14b29ced36d404b4a97126290cfe379278f5b57572eacf326656199aa07
title: Troubleshoot Bridget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57dfb78b5eb70734010abe046c26a86ff593ec3e288462b76b9f8d562e44e9ea
description: Fix common problems when you set up, teach, or run Bridget tasks.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Bridget

Fix common problems when you set up, teach, or run Bridget tasks.

## Runner Isn't Available

Confirm that Salesforce support configured the Bridget runner for your workspace. If the runner isn't available, contact Salesforce support at [agentsupplychain@salesforce.com](mailto:agentsupplychain@salesforce.com) and provide the workspace name, runner environment, and time of the problem.

## Bridget Can't Connect to a Website

- Confirm that the runner is available.
- Confirm that the target-system URL is browser accessible from the runner environment.
- Confirm that service-account credentials are valid and have required permissions.
- Confirm that target-system authentication requirements haven't changed.

If the check still fails, collect the connection name, target-system URL, error text, and time of the failed check before contacting Salesforce support.

## No Approved System Appears

Confirm that an administrator created and approved the connection, that the connection passed its check, and that you have blueprint-editor access. Ask an administrator to verify access to the configured system.

## Can't Start a Recording

Use Google Chrome or Microsoft Edge with Salesforce Integration Recorder installed. Confirm that you can sign in to the approved target system and start from its landing page. See [Record a Task for Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_record_task.htm&release=264.0.0&type=5 "Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.").

## Recording File Can't Upload

Confirm that recording completed before you downloaded the archive and that the ZIP archive contains PNG and JSON files. Record one site, keep the recording under 15 minutes, and try a shorter task if the upload fails. Salesforce Integration Recorder can store up to 13 GB of recording content, so download and remove recordings that you no longer need.

## Bridget Couldn't Learn From a Recording

Keep the task in draft status until you can review inputs, outputs, and expected task behavior. If task status doesn't change or displays an error, collect the task name, recording upload time, current task status, and displayed error text before contacting Support.

## Bridget Needs More Information to Start or Finish a Task

If you provided guided instructions, confirm that they explain the information to use and the result to expect. Confirm that the recording shows the expected values and results.

Review the generated task name, when it starts, the information it needs, the information it returns, and how it handles exceptions. Match blueprint values to the task inputs, and select outputs that later blueprint steps need. Update the recording when task steps or expected values change, then test with safe sample data.

## Bridget Couldn't Finish a Task

1. Start with Bridget's explanation of what went wrong and what it tried before stopping.
2. Check whether the website, service account, task information, or task steps changed.
3. Correct the task, connection, or recording.
4. Test with safe sample data before using the task again.

Use your process's approved exception path when work must continue before the task is fixed.

## Task Works in Testing but Fails in Production

Compare the website access, task information, connection, and task steps used in testing and production. Correct differences, then test the updated task with safe sample data before using it again.

## Task Needs Updating After Target-System Changes

Update the recording, upload it to the Bridget task, review the generated task, and test it before using it in a live process. See [Record a Task for Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_record_task.htm&release=264.0.0&type=5 "Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.").

## Review What Happened During a Failed Task

After a task fails, admins can download audit data in the run ZIP file. It includes screenshots, the task script, and task data. Screenshots in the activity feed are available to anyone who can view the task in the Regrello workflow. Salesforce stores the file with your Regrello data for as long as you keep your Regrello workspace. A request to delete Regrello data also deletes Bridget data.

Limit task access to people who need to review task activity. Before you download or share run evidence, review it for sensitive business or customer data.

## Contact Salesforce Support

Before you contact Salesforce support at [agentsupplychain@salesforce.com](mailto:agentsupplychain@salesforce.com), collect the workspace and blueprint name, runner availability, Bridget task name, current task status, target-system connection name, run or task identifier, time of the problem and time zone, exact error text, expected and actual result, and relevant screenshots or activity evidence when available.