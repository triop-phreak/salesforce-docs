---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c28a65c0e309d1f40a742f50208c69fb6fe6d9e1a4c5203f242686c93bf230e2
title: Keep Steps Visible on Your List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-user-removable.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-removable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 154a284e3f1d592c2454fd624dadc14f28451968a12a5dce931072423a2bb337
products:
  - Service Cloud
---

# Keep Steps Visible on Your List

Hide the remove option for actions that you want agents to complete. Agents can’t remove these steps, so they remain on the list unless they’re completed.

By default, steps on the Actions & Recommendations component are removable. However, if you choose, you can hide the remove option from users.

![Remove option on an action.](https://developer.salesforce.com/docs/media/guided_action_remove_pinned.png)

Maria, the Salesforce admin at Awesome Bank, wants to make sure that agents complete the Check Credit Score flow. In addition to marking the flow mandatory, she can hide the remove option in one of these ways.

-   When Maria configures channel defaults in a deployment, she selects the Check Credit Score flow in the preview area and marks it as not removable.
-   If Maria uses Process Builder and creates RecordActions, she can set the Hide Remove Action in UI attribute in the RecordAction to **True**.
-   If Maria uses an API to define RecordActions, she can set the attribute in the RecordAction.

**note:** Even if you hide the remove option from users, actions can still be removed from the component using an API.

