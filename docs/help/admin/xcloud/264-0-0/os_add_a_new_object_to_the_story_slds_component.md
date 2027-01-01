---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4304623e99a04e29436652153411d7ffb9d6f9d4fcdfd8c5acaeafd03c4f8f27
title: Add a New Object to the Story-SLDS Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_new_object_to_the_story_slds_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_new_object_to_the_story_slds_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fbbfc0d1230cf55bba02e0c1277c7e29572927a60b83406a60cf5182192efe8
description: For the managed package runtime, clone and modify the story-slds card layout to add a new story object to the Customer Story timeline. The Vlocity Customer Story displays a timeline of all interactions with a customer in a single, chronological feed. Update the maximum number of records returned per story object with the pageSize parameter.
products:
  - Omnistudio
release: "264"
---
# Add a New Object to the Story-SLDS Component (Managed Package)

For the managed package runtime, clone and modify the story-slds card layout to add a new story object to the Customer Story timeline. The Vlocity Customer Story displays a timeline of all interactions with a customer in a single, chronological feed. Update the maximum number of records returned per story object with the **pageSize** parameter.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Vlocity Cards home tab, click story-slds, select the checkbox next to **story-slds (Version 3)** card layout., and click **Clone**.
2. In the Cards pane, click the clone icon on any card.
    
    ![Vlocity Cards clone card icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_clone_icon.png)
3. Enter a **Name** and update the **Title**.
4. Click **Clone**. The new card appears at the bottom of the Cards pane.
5. Update the **\['objAPIName'\]** filter value to the API name of your new object.
6. In the States pane, for each state, update the **Name**.
7. In the **Fields** section, update fields to display in your story as needed.