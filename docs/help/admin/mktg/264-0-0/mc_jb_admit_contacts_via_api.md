---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2a29b82feb689234f7146f0339ed3a456445f9b60fba375b7dc9b73432403a4
title: Admit Contacts Via an API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_admit_contacts_via_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_admit_contacts_via_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4add5b60a3175ad9bad453e8fefed22dee8bf45efbfbc7b9c283f8474fc84e47
description: The API event in Journey Builder connects the journey canvas to an API used to admit contacts into a journey. When the API fires an event, the contacts entering the journey are stored in your chosen Marketing Cloud Engagement data extension. You can set a filter using Marketing Cloud Engagement data attributes to ensure that only intended customers enter the journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Admit Contacts Via an API

The API event in Journey Builder connects the journey canvas to an API used to admit contacts into a journey. When the API fires an event, the contacts entering the journey are stored in your chosen Marketing Cloud Engagement data extension. You can set a filter using Marketing Cloud Engagement data attributes to ensure that only intended customers enter the journey.

This event type requires some development work to configure an API. If needed, seek technical help to set up and use an API to put customers into journeys. Here are some items to consider as you work with an IT resource.

- Note where you capture opt-ins and customer data.
- Review the information about your customers, such as demographic data, web browsing data, purchase data, and where it’s stored.
- Determine the data needs, such as customer data used to target or personalize messages or customer interactions that drive your marketing program.
- Determine which customer behaviors you want to act on and how. Consider timing and targeting.

Create a data extension to store contacts fired via an API if you don’t want to use an existing data extension for this purpose.

1. Drag **API Event** onto the canvas. Use the Event Definition Key to connect this journey to your API.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_warning.png)
    
    Warning Don’t include a period in the Event Definition Key.
2. Click **API Event**.
3. Choose an API event, or click create an event.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip Events shown in the API Event Summary were created on the Entry Sources page.
4. If you create an API event, choose the data extension to populate.
5. Click **Filter Contacts** and create a filter, if necessary.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip Use the final step to find the Event Definition Key.
6. If contacts meet filter and entry mode criteria, the journey admits the contacts in response to an API request.
    
    For reference, find the Event Definition Key on the Summary tile on the canvas.

- **[API Event Entry Source Use Case](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_api_entry_source_use_case_1.htm&release=264.0.0&type=5)**  
    A marketer at Northern Trails Outfitters (NTO) works with a developer to set up an API that admits customers into a Marketing Cloud Engagement journey every day. In this example, the marketer and developer work to set up the API Event and API request, and then test sending a single contact into a journey. The API is intended to send a single contact at a time. It admits contacts when they’re ready to enter the journey rather than queuing or batching them.

#### See Also

- [Journey Builder API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/journey-builder-api-overview.html)
- [Get Started with Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_getting_started_with_contact_builder.htm&language=en_US)
- [Configure a Wait Until API Event Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_wait_until_api_event.htm&release=264.0.0&type=5 "Follow these steps to configure a Wait Until API Event activity in Journey Builder. This feature uses the same API events configured for journey entry events.")