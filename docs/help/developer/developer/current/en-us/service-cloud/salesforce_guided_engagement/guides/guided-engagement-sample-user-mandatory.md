---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 415c88376acd52573d8d67e2ad98014724e66e57195fd3d75dba766bddc846c2
title: Remind Users to Complete Mandatory Steps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-user-mandatory.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-mandatory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39536c918ad3fbfa5016fa328ed0e737da8dcdd575a4480bc215ff397801aa1e
products:
  - Service Cloud
---

# Remind Users to Complete Mandatory Steps

Highlight required steps by configuring them as mandatory actions. When agents try to close a flow that’s mandatory, they see a reminder that the step is required.

Maria, the Salesforce admin at Awesome Bank, wants to make sure that agents complete the Check Credit Score step. This step is required for every loan application. To help agents remember to complete this step, Maria defines this screen flow as a mandatory action.

**note:** The reminder appears for screen flows and field service mobile flows. We don’t show the reminder for quick actions or autolaunched flows that are marked as mandatory.

Maria can set up an action as mandatory in several ways. Which method Maria uses depends on how she creates the RecordActions that display in the component.

-   When Maria configures channel defaults in an Actions & Recommendations deployment, she can select an action in the preview area and mark it as mandatory.
-   If Maria uses Process Builder to create RecordActions, she can set the Is Mandatory attribute to **True**.
-   If Maria uses an API to define RecordActions, she can set the mandatory field for the action to **True**.

For example, when an agent tries to close a mandatory screen flow before completing it, a message reminds the agent that the flow is required. Clicking **Cancel** dismisses the warning and continues the flow. Or, the agent can click **Finish Later**, which closes the tab or window. The agent can start a new instance of the flow later.

![Users see a reminder to complete a mandatory action.](https://developer.salesforce.com/docs/media/guided_engagement_mandatory_message.png)

**See Also**  


-   [Keep Steps Visible on Your List](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-removable.md)
