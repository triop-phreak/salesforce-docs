---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cb18527c7f283f6c1ef45dcf5094b6efa3be24b6e1f22886493ff37c04818e6
title: Async Process Tracking and Debugging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_process_tracking_debug.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_process_tracking_debug.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4a2f17d963c2143ae6da1081938abf2a718dd2fa14e428060e4b8dc31f2df9b
description: To track and debug processes, add the Async_Engine_Develop_and_Manage_Design permission set to your user. With this permission set, you can use the Async Process tab. Before adding permission sets to users, ensure that you're aware of the security implications.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Async Process Tracking and Debugging

To track and debug processes, add the Async\_Engine\_Develop\_and\_Manage\_Design permission set to your user. With this permission set, you can use the Async Process tab. Before adding permission sets to users, ensure that you're aware of the security implications.

The tabs and pages are standard Salesforce FlexiPages and Layouts designed to facilitate development and debugging. Each Async Process has pages to provide details of the Process, Step and Job. Each page contains:

- Summary details at the top for quick assessment of the status and the progress.
- The details section of the process.
- Payload details that provide all the information that was received and sent to your custom process. This section can be collapsed to hide larger payloads that are used when debugging.
- Tables listing all the Steps and Jobs for a quick assessment.

![List of all Async Processes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_processes_list.png)

- **[Async Process Details](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_process_details.htm&release=264.0.0&type=5)**  
    Click an Async Process to view detailed information about that process.
- **[Async Process Step Details](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_process_step_details.htm&release=264.0.0&type=5)**  
    To view the process step details, click the specific step under the Async Process Details section.
- **[Async Process Job Details](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_process_job_details.htm&release=264.0.0&type=5)**  
    To track and debug processes, you can review the job details for an async process, such as the status code for errors, error messages, and processed items.