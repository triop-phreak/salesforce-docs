---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26bc2104fe3ab9dd6bbd79ad376b16cefed7b697560528d74744c0347bb28cc2
title: Show Users Which Steps to Complete First or Last
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-sample-user-pinned.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-sample-user-pinned.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a704d8169afb87b152196325e858362be544484ca06583aa593cd7d340c5d03
products:
  - Service Cloud
---

# Show Users Which Steps to Complete First or Last

Pin actions to the top or bottom of the Actions & Recommendations component so that users know to complete them first or last.

Maria, the Salesforce admin at Awesome Bank, can assign actions to the top, bottom, or unpinned regions of the component. The method by which she sets up RecordActions determines how she assigns an action to a region.

-   When Maria configures channel defaults in a Actions & Recommendations deployment, she can select an action and drag it to a region in the preview area.

    ![In channel defaults, you can drag actions to the pinned regions in the preview area. ](https://developer.salesforce.com/docs/media/guided_action_deployment_channel.png)

-   If Maria uses Process Builder and creates RecordActions, she can assign the Top, Bottom, or None value to the RecordAction’s Pinned attribute.
-   If Maria uses an API to define RecordActions, she can set the Pinned attribute for the action.

**note:** Each step in the component has a pulldown menu. The Move Up and Move Down menu options let users reorder actions, but only within a pinned or unpinned region.

