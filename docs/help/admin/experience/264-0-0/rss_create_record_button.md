---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f3f758910530b527ed54fdcc501d8efbe3aacb87ef67eec2a8b5d1130170d8c
title: Create Record Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_create_record_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_create_record_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 835bbf9cb3f105f776f7ce7584c474a451dddb2039efb1bd9b4a1c5afa5689f2
description: Use the Create Record Button component to allow site members to create records using global actions.
products:
  - Experiences
release: "264"
---
# Create Record Button

Use the Create Record Button component to allow site members to create records using global actions.

This component relies on the global actions defined in your org by the administrator. If you associate more than one action with this button, it acts like a dropdown list. When a site member selects an action from the list, the Create Record page dynamically loads the appropriate action layout for that action using the Create Record Form component.

1. Add the **Create Record Button** component to a page or select it on the page you’re configuring. For example, you can add this component to the Home page to make it easy for site members to find.
2. Click **Add Global Action** to add an action to the Global Actions list.
3. Select each action and modify its type and public availability in the Global Action Properties section.
    
    - Select the global action type to be associated with each action in the Global Actions list.
    - Select Publicly Accessible to make that action available for guest users of the site.
    
    ![Modifying global action properties for the Create Record Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/create_record_button_modify_actions.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Create Record Button component on a site home page.

![Create New button with global action menu on community home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/create_new_button_home_page.png)