---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 090ad374b9771febf1145004c529d161fec8444f46b5d841a9ef3e8f52265c54
title: "Step 9: Monitor the Automation"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-home/automation-tutorial-monitor.md
canonical_url: https://docs.mulesoft.com/rpa-home/automation-tutorial-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a1534fe7827c28f930d8416ad24eb29cef19865682135215bc30814bd8485cb
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
---
product: RPA
---

# Step 9: Monitor the Automation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After publishing the process to Exchange and executing it from Composer, use the Process Monitoring
module to see a summary of the deployed bots and the process executions.

## Step 9.1: See a Live Stream of the Deployed Process

To see a live stream of the deployed process:

1.  In Composer, open the flow you created in
    [Step 8.1: Create a New Composer Flow](https://docs.mulesoft.com/rpa-home/automation-tutorial-composer#step-8-1) for editing and
    click **Test**.

2.  Switch to RPA Manager and open the **Process Monitoring** module.

3.  Click on **Process Streaming**.

4.  Refresh the page and click **Show process streams**.

    If the button is disabled and shows **No sessions running**, it means the process has not
    started yet. In that case, refresh the page and try again.

5.  Click **On** to enable showing screen captures of this process.

![The process streaming window showing a process running](/mulesoft/current/en-us/rpa-home/_images/process-streaming.png)

The **Process Streaming** section shows a window for each run configuration that is currently
executing. The stream consists of a sequence of images that the RPA bot records during process
execution.

> [!TIP] If this section shows empty, it is possible that the execution of the process has already
> finished, meaning that it is not running now and it cannot provide a stream of the process.

## Step 9.2: Monitor the Deployed Process

To see the active bots and the deployed processes:

1.  In RPA Manager, open the **Process Monitoring** module.

2.  Click on **Bot State and Operation**.

The **Bot State and Operation** section shows a list of your configured bots and the current process
executions.

![The Bot state and operation window showing process execution results](/mulesoft/current/en-us/rpa-home/_images/process-monitor.png)

Note that the **Work done** column shows **1**, which confirms that the execution of the process
finished one time.

## Next Steps

At this point you finished creating a Composer Flow that calls an automated process that you
previously created and published to Exchange using MuleSoft RPA.

You can use this project as a template or starting point to develop further automation projects and
integrations between MuleSoft Composer and RPA.

## See Also

- [Process Monitoring](https://docs.mulesoft.com/rpa-manager/processmonitoring-overview)
