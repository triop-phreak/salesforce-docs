---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42fc58734af44be88603bc8a8820deebb5ec1a8a3dad6319312155d98d5e0377
title: Add a Customer Story to a Page with the Story-SLDS Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_customer_story_to_a_page_with_the_story_slds_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_customer_story_to_a_page_with_the_story_slds_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b0088a83ff3e36741830ae83b5bebbad50da7a01fd2de6026fab58e8d9284bf
description: For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout with the story-slds component. Display a timeline of all interactions with a customer in a single, chronological feed.
products:
  - Omnistudio
release: "264"
---
# Add a Customer Story to a Page with the Story-SLDS Component (Managed Package)

For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout with the `story-slds` component. Display a timeline of all interactions with a customer in a single, chronological feed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

- Configure the objects displayed in the customer story. See [Configure the Objects Displayed in a Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_the_objects_displayed_in_a_customer_story.htm&release=264.0.0&type=5 "For the managed package runtime, configure Story Object Configuration when adding a Customer Story to a new page layout. For example, create new object configurations for the Opportunity object.").
- Activate the story-slds component. See [Activate the Story-SLDS Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_the_story_slds_component.htm&release=264.0.0&type=5 "For the managed package runtime, to display a Customer Story on a Lightning or Community page, the story-slds component must be active. The story-slds component displays a timeline of all interactions with a customer in a single, chronological feed.").

1. To add the story-slds component to a Lightning page, open an Account, Contact, Household, or Opportunity record and click **Edit Page** from the Setup menu.
2. Drag the story-slds component from the list of **Custom** components in the **Components** pane onto the canvas.
3. Click **Save**.

- **[Add a New Object to the Story-SLDS Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_new_object_to_the_story_slds_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, clone and modify the story-slds card layout to add a new story object to the Customer Story timeline. The Vlocity Customer Story displays a timeline of all interactions with a customer in a single, chronological feed. Update the maximum number of records returned per story object with the **pageSize** parameter.
- **[Activate the Story-SLDS Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_the_story_slds_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to display a Customer Story on a Lightning or Community page, the story-slds component must be active. The story-slds component displays a timeline of all interactions with a customer in a single, chronological feed.