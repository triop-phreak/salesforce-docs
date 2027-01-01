---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbdeb2e41611e2e630375730d92ebff86c28b06e1700141ca72ac793b9c9ef46
title: Plan a One-Time Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_user_one_time_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_one_time_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 076cc5bd2036b88da802cd24c1a6f6d7fb9cbf309f37b13fad54b72eb79d6450
description: You can plan your one-time event as you wish, but we have some steps that we think will help.
products:
  - Nonprofit
release: "264"
---
# Plan a One-Time Event

You can plan your one-time event as you wish, but we have some steps that we think will help.

To plan a one-time event, we recommend you:

1. [Sketch Out the Structure](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_one_time_event.htm&release=264.0.0&type=5 "When you're planning an event that relies on volunteer help, it's essential to first visualize (perhaps even sketch out) the event structure so that you can translate it into Salesforce.")
2. [Set Up a Campaign](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_campaign.htm&release=264.0.0&type=5 "The Campaign is the top level of your volunteer structure. You can either create a Campaign manually or use the wizard.")
3. [Create Jobs](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_jobs.htm&release=264.0.0&type=5 "Jobs represent the next level down in your structure. Before you start creating Jobs, it's a good idea to jot down exactly what Jobs and Shifts you need to fill.")
4. [Create Job Shifts](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_shifts.htm&release=264.0.0&type=5 "If there are multiple dates or times when you need volunteers for a Job, you can set up Shifts so you can track which volunteers are coming when.")

- **[Sketch Out the Structure](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_one_time_event.htm&release=264.0.0&type=5)**  
    When you're planning an event that relies on volunteer help, it's essential to first visualize (perhaps even sketch out) the event structure so that you can translate it into Salesforce.

## Sketch Out the Structure

When you're planning an event that relies on volunteer help, it's essential to first visualize (perhaps even sketch out) the event structure so that you can translate it into Salesforce.

Many small to medium nonprofits hold events that require many volunteers. For example, the event planner at Sarah's local community kitchen puts on an annual gala where she needs to schedule setup crew, waitstaff, bartenders, cleanup crew, and more. And on top of all those volunteer positions, she needs different volunteers at different times.

The planner at the community kitchen knows she needs volunteers at these times:

- Setup Crew 4 pm - 6 pm (10 people)
- Guest Check In 6 pm - 7 pm (2 people)
- Waitstaff 6 pm - 8 pm (10 people), 8 pm - 10 pm (6 people)
- Bartender 6 pm - 8 pm (2 people), 8 pm - 10 pm (2 people)
- Cleanup Crew 10 pm - 12 am (10 people)

Think of the big fundraising event as the Campaign, since it is the top level of the structure. The event has specific volunteer tasks, such as setup and cleanup, that are represented by Jobs. You can further break down Jobs into Shifts that require a certain number of volunteers on specific dates and times.

![Structure with campaign on top, then jobs, then shifts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/v4s_one_time_event_structure.png)

The way you structure your data affects how your volunteer requests appear on your website. For more information on website integration, see [Website Integration—A Tag Team Event](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_integration.htm&release=264.0.0&type=5 "Use Salesforce features and tools and streamline working with your web developer to integrate your website.").

Now that you have a vision of how you want your event structure laid out, go ahead and start creating it in V4S. First up, create the Campaign.