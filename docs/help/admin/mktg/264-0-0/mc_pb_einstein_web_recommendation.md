---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a8253ef6e2555a0dc4043b5eafcac37dd68a5023cc1c0acecfb1ea9270fae5d
title: Einstein Web Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_einstein_web_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_web_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4205ef6f642216cd58d69ae3301867d6c4e13c56215aa3cc00764c0d9cf383d
description: Einstein Web Recommendations use Einstein’s capabilities to observe behavior, build preference profiles, and deliver the next-best personalized content to each website visitor. Use scenarios in the application to refine recommendations to match your specific business rules. Predictive content is surfaced in placeholders for recommendations on your website.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Web Recommendations

Einstein Web Recommendations use Einstein’s capabilities to observe behavior, build preference profiles, and deliver the next-best personalized content to each website visitor. Use scenarios in the application to refine recommendations to match your specific business rules. Predictive content is surfaced in placeholders for recommendations on your website.

Web Recommendations are delivered in two ways, via a JSON response or HTML/JS. The JSON response is the best practice delivery method unless the web team can’t work with JSON. The JSON method is the most flexible and allows a web team to style and use the recommendation data in any way. Because of the nature of the web recommendation and the JSON response, you’re responsible for parsing and styling the recommendation within the user’s web environment.

Here’s an example of the response for a web recommendation.

![Sample JSON Script](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_json_code.jpg)

You can pull any catalog field into the web recommendation call, so it’s important to understand which data generates the recommendation during catalog setup.

A unique web recommendation call is created for each type of page. Include the Home, Product, Category, Cart, and Conversion pages as a best practice, but you can set up as many pages as you want in the UI. Einstein Recommendations uses page templates, so a Product Page is a template used to build personalized recommendations for a product page.

Each type of page template can have different scenarios and a different context. For example, your product page can include recommendations based on the product a visitor is viewing based on that added context. However, your homepage recommendations are based on the overall user affinity because we don’t have more context.

If you have a service engagement, the State of Work sets the number of pages services configures. However, you can add as many as you need.

- **[Einstein Web Recommendation Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_web_personalization_dashboard.htm&release=264.0.0&type=5)**  
    The web recommendation dashboard in Einstein Recommendations displays a list of available recommendations. From here, you can edit or delete a recommendation or create a new one.
- **[Create an Einstein Web Recommendation](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_create_einstein_web_recommendation.htm&release=264.0.0&type=5)**  
    Use Einstein Recommendations to create product or content recommendations to display on your website. The Einstein Recommendation Engine requires at least three active items in your product catalog.