---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205b2769bfa89a845335e24a58095cc966574e582a7aadbbf5cb8dbf5420ad91
title: Create Record Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_create_record_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_create_record_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eb0b3c76538a9eb7b74e52ffb5c5699a82fd18698edab2a3a62fb4d1a06d27d
description: The Create Record Form component displays the action layout when a user clicks an action from the Create Record button.
products:
  - Experiences
release: "264"
---
# Create Record Form

The Create Record Form component displays the action layout when a user clicks an action from the Create Record button.

When a site member clicks an action from the Create Record button in your site, they’re redirected to the Create Record page, which uses the Create Record Form component to display the fields in the associated global action layout. The page and component automatically pick up the global action layout defined in Setup based on the clicked action and the Action Name property is automatically populated. No additional configuration is required.

1. Select the **Create Record Form** component in the page you’re configuring.
2. In the property editor, configure the properties for the component:
    
     
    | Property | Details |
    | --- | --- |
    | **Action Name** | The API name of the action is automatically populated and doesn’t require configuration. |
    | **Performance Settings** | Click to expand. |
    | Create Records in Batches | A global action that allows users to create cases, leads, and custom objects in batches, rather than one at a time. Batching creation increases the number of objects that can be created at a time for high-volume sites. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Create Record Form component.

![Create new record form component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/create_new_record_form.png)