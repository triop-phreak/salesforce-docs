---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf2f63eb525d6cf2c5ae20867aaacfb9e53d7065706121b6265c4337326b202
title: Define Your Mobile App Event Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_define_mobile_app_event_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_define_mobile_app_event_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0187685c750286096f1bb39b5b5ba8b8dd89da3e003bc9aaf5884c66a47097ff
description: An app event requires a name and can optionally contain many attributes. Depending on your app and use cases, you can capture events or attributes that are more descriptive than others.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Define Your Mobile App Event Schema

An app event requires a name and can optionally contain many attributes. Depending on your app and use cases, you can capture events or attributes that are more descriptive than others.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important The name of both the event and the attributes defined within Marketing Cloud Engagement must match the name tracked by the MobilePush SDK. This naming allows Journey Builder to react to app events.

Event and Attribute Naming Conventions

- Use only alphanumeric characters and underscores and spaces.
    - Acceptable: Added\_to\_Cart or Added To Cart
    - Acceptable: product\_ID or product ID
    - Unacceptable: Added-to-Cart or Added to \[emoji\]
- Unicode and double-byte characters, such as emoji and kanji, aren’t supported.
- Leading and trailing whitespaces in names are automatically trimmed.
- Names aren’t case-sensitive.
    - MyEvent is equal to myevent
    - ViewScreen is equal to viewscreen
    - View Screen ! isn’t equal to ViewScreen

Event and Attribute Naming Conventions

Make sure that your organization uses a consistent event and attribute naming convention across your app. This action keeps your account’s data clean while avoiding the confusion that can result in triggering the wrong campaign based on a misunderstood event. We recommend starting by brainstorming the most important high-level actions that users perform in your app.

Mobile app events track user actions and aren’t objects. As a result, we recommend applying a verb-first naming convention for your events.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example User made a purchase: Purchase

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example User registered for an account: Registered

For events with more than two words, we recommend using spaces or underscores.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example User viewed a specific screen: Viewed Screen

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example User added a product to a cart: Added\_to\_cart

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example User used a new feature: Used \[X\] feature

When creating an event name, make it generic and use attributes to capture the specific details or metadata about the event.

Sometimes, more detailed event names are required such as specific campaigns, such as onboarding or first-time user action.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example First Order Completed

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example First App Open

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example First used \[X\] feature

## Example .csv File

Use the example template to collaborate with your development team and define the event schema that you want to track with the MobilePush SDK and use throughout Journey Builder. Then create a .csv and upload the file through the App Event Management page in Journey Builder.

Important Notes

- Values must be text, number, or boolean.
- Template fields are mapped by ordinal.
- Values aren’t case-sensitive.
- Event Description is needed only once.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Event Description limit is 250 characters.
- The description is pulled from the first row where the event name occurs.
- Attribute Data Type is a required field for every attribute name.
- If not defined, Attribute Required is an optional field that defaults to FALSE.
- Assigned Data Type is required: text, number, or boolean.
- Marketing Cloud Engagement doesn’t limit the number of event names or event attributes in MobilePush apps. Salesforce recommends using up to 20 event names and 10 event attributes. The maximum length for an attribute value can either be blank or a number.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If you don’t specify a maximum length, the default is 50. The maximum allowed value is 100 characters.

Example .csv      
| Event Name | Event Description | Attribute Name | Attribute Data Type | Attribute Required | Attribute Value Length |
| --- | --- | --- | --- | --- | --- |
| Installed App | User installs the app |   |   |   |   |
| Viewed Screen | User views a specific screen in the app | Screen Name | Text | TRUE | 50 |
| Signed Up | User registers for an account | Username | Text |   | 100 |
| Favorited | User adds item to their list of favorites | Item Name | Text |   | 100 |
| Favorited | User adds an item from a specific category to their list of favorites | Item Category | Text |   | 100 |
| Started Checkout | User began the checkout process | Order ID | Text | TRUE |   |
| Started Checkout |   | Order Total | Number | TRUE |   |
| Started Checkout |   | Currency Type | Text | TRUE |   |
| Completed Checkout | User completes an order | Order ID | Text | TRUE |   |
| Completed Checkout | User completes an order | Order Total | Text | TRUE |   |
| Completed Checkout | User completes the checkout with a coupon | Used Coupon | Boolean | TRUE |   |