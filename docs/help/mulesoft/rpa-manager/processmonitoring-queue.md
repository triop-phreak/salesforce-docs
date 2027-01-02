---
product: RPA Manager
---

# Queuing Process Sessions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When more process configurations are deployed than sessions are available, RPA Manager must decide
the order in which the processes are executed.

You set the priority of a process configuration by assigning it a number between 1 and 200. The
smaller the number, the higher the priority.

RPA Manager inserts the deployed configurations in the session queue, as soon they are started.

Test configurations and invocable run configurations automatically have the highest priority.

The processes are executed in the following order:

1.  Invocable process configurations

2.  Test configurations

3.  Production configurations in ascending order of their assigned priority numbers

If two or more configurations have the same priority, the ones deployed first are executed first.

## View the Queue

View the currently processed, waiting, and future process runs in the **Session Queues** view.

1.  Open the **Session Queues** view of the **Process Monitoring** module.

2.  Select the time interval for the future processes and click **Apply**.

## See Also

- [Deploying Automations](processautomation-deploy)

- [Process Monitoring](processmonitoring-overview)

- [Streaming Processes](processmonitoring-stream)
