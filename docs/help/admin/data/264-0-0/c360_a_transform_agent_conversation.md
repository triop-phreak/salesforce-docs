---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33662d6c75d3c925f31547f096a09c179c54078031678a2a8d067a445dd26474
title: Transform Agent Conversation Tips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_transform_agent_conversation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_transform_agent_conversation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5f7d38d005f6943b90219e2b681d436cad7b3ec467c7aabdc0c8c080de4e22d
description: The Transform Agent uses standard actions to create, run, monitor, and manage transforms. You don't pick an action in the UI. Describe the job, and the agent selects the action.
products:
  - Data 360
release: "264"
---
# Transform Agent Conversation Tips

The Transform Agent uses standard actions to create, run, monitor, and manage transforms. You don't pick an action in the UI. Describe the job, and the agent selects the action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

For API names, inputs, outputs, and sample utterances, see [Transform Agent Actions](http://05-actions.md). If a create, run, or target looks wrong, see [Transform Agent Considerations and Troubleshooting](http://06-considerations.md).

  
| Goal | Input | Next Step |
| --- | --- | --- |
| List transforms | Ask the Transform Agent to list your transforms. To narrow the results, add a filter such as a name, status, or recent run date. | Use a transform's name or API name from the list in your next request. |
| See a transform’s details | Ask the Transform Agent for a transform’s details using the transform’s name or API name. | Review the target object, type, active status, and last run time and result. If you ask for the SQL, the agent shows it or points you to the Data Transform Builder (Transform Agent). |
| Create a transform | Tell the Transform Agent to create a transform, specifying the source object, requested change, and target DLO or DMO. To change the transform before you save it, ask for the change in the same conversation. | Review the SQL in the Data Transform Builder (Transform Agent), and then ask the Transform Agent to save the transform. Wait until status is Active before you run. |
| Edit a transform | Tell the Transform Agent what to change in a saved transform, such as adding a transformation, removing a column, or performing a join | Review the proposed change and confirm it. If you decline, the agent doesn’t save the change. To verify the change, ask for the transform’s details. |
| Run a transform | Tell the Transform Agent to execute a transform using the transform’s name or API name. | Confirm the run started, then check status or history. |
| Schedule a transform | Tell the Transform Agent to set or change a transform's run schedule using the transform's name or API name. Include the frequency, time, and time zone. If you leave out a detail, the agent asks for it. | Review the schedule and confirm the change. To verify the next scheduled run, ask the Transform Agent for the transform's schedule. |
| Check progress of a transform | Ask the Transform Agent for a transform’s status, run history, or next scheduled run using the transform’s name or API name. | Use history to see a run’s duration and success or failure. |
| Recover a create or run that didn't complete | Ask the Transform Agent to retry an incomplete transform creation or run using the transform’s name or API name. | Use Retry only for a create or run that didn't complete. Use Run for an active transform. |
| Stop or remove a transform | Tell the Transform Agent to cancel a run or delete a transform using the transform’s name or API name. | Confirm before delete. Deletion removes the transform definition, not the target object. |
| Undo or redo a change | Ask the Transform Agent to undo a change. To reapply the change, ask the agent to redo it. | Undo and redo work for confirmed and unconfirmed changes in the current conversation. You can’t undo a run. To stop a run in progress, cancel it. |