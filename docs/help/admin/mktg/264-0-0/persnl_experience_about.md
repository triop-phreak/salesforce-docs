---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97119e9f368f6f8c0359450bed10b9557d7d205e17bc76d937d1886ece522ea2
title: About Personalization Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f175ec781313b4b23ff2377ba65fd088b57c11afb13704f9315eca815b40415
description: A personalization experience is a set of instructions for rendering results and specifying where they appear. For example, a personalization experience can define that a personalization point shows product recommendations on every product page, after the "Product Details" section, as soon as the page loads. Personalization experiences are available for web and mobile channels.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# About Personalization Experiences

A personalization experience is a set of instructions for rendering results and specifying where they appear. For example, a personalization experience can define that a personalization point shows product recommendations on every product page, after the "Product Details" section, as soon as the page loads. Personalization experiences are available for web and mobile channels.

Use an experience template to map content schema fields to the front-end output. Select a channel - web or mobile - and define how personalized content is rendered and where it appears.

Here's how a personalization experience fits into a customer's journey.

1. A customer browses your website or mobile app and views several outdoor gear products.
2. Salesforce Personalization detects the customer's interest based on their real-time behavior.
3. A personalization experience activates and delivers a targeted banner that promotes hiking boots.
4. The banner appears in the location defined by the experience - on the web page in the layout defined by an experience template, or in the mobile app in the content zone defined in connector setup - populated with relevant products based on the customer's Data 360 profile.

## Managing and Delivering Personalization Experiences

For web experiences, use the Web Personalization Manager (WPM) to create, preview, and manage personalization experiences directly on your website. WPM lets you simulate decisions for specific users and enable or disable configurations in a controlled environment.

For mobile experiences, set up components and content zones in connector setup before configuring experiences. You can then create, preview with a QR code, and publish experiences from a personalization point - without writing code.

#### See Also

- [Experience Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template.htm&release=264.0.0&type=5 "An experience template defines how personalized content is presented. For web experiences, a template can use HTML, CSS, and template variables to present content returned by a personalization decision. A Handlebars with JavaScript template can also add behavior, such as interactive controls for a product carousel.")
- [Web Personalization Manager for Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_web_personalization_manager.htm&release=264.0.0&type=5 "Salesforce Personalization in Marketing Cloud Next can manage personalized content on non-Salesforce websites. Use Web Personalization Manager to create and refresh tailored experiences that appear at the right moment and location using customer interaction data captured by Salesforce Interactions Web SDK, along with AI-driven recommendations. You can create multiple personalization experiences and designate specific ones for different pages of your website, improving relevance and visitor engagement.")