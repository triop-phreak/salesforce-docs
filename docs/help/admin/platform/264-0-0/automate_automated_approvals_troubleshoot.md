---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 740f2f6c6a6138b947feaf621413649fdcfd961a969e5eb953ae8f322dd58465
title: Troubleshoot Flow Approval Processes and Approval Submissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16e7f66bea36ac315e458e990952ea5ebb799b4c0902056a9bdef537e21f3c58
description: When you create or update a flow approval process, test it in Flow Builder to confirm that it works as expected. When an approval submission fails, its orchestration run fails and sends an error email. To find out why, use the error email, or debug the failed approval submission within 14 days of the failure. You can debug an in-progress or suspended approval submission to gain insight into its orchestration run.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Troubleshoot Flow Approval Processes and Approval Submissions

When you create or update a flow approval process, test it in Flow Builder to confirm that it works as expected. When an approval submission fails, its orchestration run fails and sends an error email. To find out why, use the error email, or debug the failed approval submission within 14 days of the failure. You can debug an in-progress or suspended approval submission to gain insight into its orchestration run.

- **[Debug a Flow Approval Process Without Changing Your Data](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_rollback_mode.htm&release=264.0.0&type=5)**  
    Debug your flow approval process in Flow Builder to ensure that it runs as expected or to determine the cause of unexpected errors. Use rollback mode to debug your flow approval process without making changes to your Salesforce data.
- **[Debug a Flow Approval Process and Keep Data Changes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_default_mode.htm&release=264.0.0&type=5)**  
    Test and troubleshoot your flow approval process with database updates. Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. You can also set mock outputs for steps. A step that uses mock output doesn't run its referenced flow or make changes to the Salesforce database. You're the assigned user for all approval steps without defined mock output that meet their entry conditions.
- **[Emails About Flow Approval Process Errors](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_email.htm&release=264.0.0&type=5)**  
    When an approval submission's orchestration run fails, Salesforce sends an error email. The email is sent to either the admin who last modified the associated flow approval process or the Apex exception email recipients.
- **[Debug an Approval Submission](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug.htm&release=264.0.0&type=5)**  
    You can view debug information for the orchestration run associated with a failed, in-progress, or suspended approval submission.