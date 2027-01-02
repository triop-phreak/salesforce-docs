---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dca582fd4f9f1378e6e66464d1b1591841e5bbc188bacfa724bace6ab17a022
title: Let Users Resume Paused Flows from the Actions & Recommendations Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-user-pausedflow.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-pausedflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19480fbb901cd72a40e0e009b1033a515c61c0ace67b314d2531bbce8db23c16
products:
  - Service Cloud
---

# Let Users Resume Paused Flows from the Actions & Recommendations Component

When you configure Process Automation Settings, you can allow users to pause flows. Show agents paused flows associated with the current record page in the Actions & Recommendations component. When there’s a handoff or a customer calls back, the agent can easily find and resume the paused flow. The component shows all paused flows associated with the current record, including flows not started from the list.

For example, Erika is a customer at the fictitious Awesome Bank. Erika is completing an online auto loan application that uses a flow. She pauses the flow because she’s missing some required information. She calls the bank later to complete the application. Because the current record variable in the flow is set to Erika’s contact record, when her contact page opens, the agent sees the paused flow in the Actions & Recommendations component. To resume the flow, the agent clicks **Resume Paused Actions** and selects the flow.

![Click Resume Paused Actions to see paused flows.](https://developer.salesforce.com/docs/media/guided_action_paused_flow.png)

When an agent resumes a flow, it opens, and the list updates to include it. If the flow was started from a pinned region of the list, it’s added at the end of that region. Otherwise, it’s added to the bottom of the unpinned region.

**note:** A flow can use the variable _Flow.CurrentRecord_ to track the current record associated with the flow. Sometimes API or flow logic updates this variable. For example, if a flow is associated with a lead record and the lead is converted to a contact, the record association is updated. When a user pauses a flow, the component checks the currently associated record. If the record context changed, the paused flow doesn’t appear on the record page’s list. Instead, to resume the flow, a message directs the user to the new record that is associated with the flow.

**See Also**  


-   [*Salesforce Help*: Let Users Pause Flow Interviews](https://help.salesforce.com/articleView?id=flow_pause.htm)
-   [*Salesforce Help*: Add Record Context to Your Flows](https://help.salesforce.com/articleView?id=flow_pause_recordassoc.htm)
