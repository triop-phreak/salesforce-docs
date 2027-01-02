---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 475195603daaa3e84287dd574bf763dab6e4f20e09e233cdc92814abed086e3a
title: Enhance the User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-user-experience.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-experience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ba12158dd7d050623300783f7d0043d7ac462e92a1cc89e40a4859cdeda1a50
products:
  - Service Cloud
---

# Enhance the User Experience

The Actions & Recommendations component gives your agents a clear set of steps to follow. Help your agents be more productive by fine-tuning how they use the list.

-   **[Show Users the Top Recommendations](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-nba.md)**  


    You can show the top recommendations from your Einstein Next Best Action strategies in the Actions & Recommendations component. To display recommendations, configure a deployment in Setup or programmatically with the metadata type RecordActionDeployment.

-   **[Let Users Resume Paused Flows from the Actions & Recommendations Component](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-pausedflow.md)**  


    When you configure Process Automation Settings, you can allow users to pause flows. Show agents paused flows associated with the current record page in the Actions & Recommendations component. When there’s a handoff or a customer calls back, the agent can easily find and resume the paused flow. The component shows all paused flows associated with the current record, including flows not started from the list.

-   **[Show Users Which Steps to Complete First or Last](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-pinned.md)**  


    Pin actions to the top or bottom of the Actions & Recommendations component so that users know to complete them first or last.

-   **[Remind Users to Complete Mandatory Steps](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-mandatory.md)**  


    Highlight required steps by configuring them as mandatory actions. When agents try to close a flow that’s mandatory, they see a reminder that the step is required.

-   **[Keep Steps Visible on Your List](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-removable.md)**  


    Hide the remove option for actions that you want agents to complete. Agents can’t remove these steps, so they remain on the list unless they’re completed.

-   **[Find Another Action](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-add-action.md)**  


    Sometimes a customer interaction requires a step that doesn’t appear in the Actions & Recommendations component. When an agent clicks Add, they can search for an action and start it. You can help users narrow their search by configuring a subset of actions.

-   **[View the Action History](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-access-history.md)**  


    See which actions were launched, by which agents, and when in the History tab on the Actions & Recommendations component. The History tab also shows the state, or status, for each action, so you can see when an action was started, paused, resumed, and completed. You also can access the action history for a record programmatically using the RecordActionHistory object.


