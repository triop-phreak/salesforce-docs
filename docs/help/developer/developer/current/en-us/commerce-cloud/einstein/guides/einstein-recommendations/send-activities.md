---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04425ce003268fb18327918fe25333b0698dba9b1af2144857bc917d42565a18
title: Send Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/guides/einstein-recommendations/send-activities.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/guide/send-activities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f91f9bd538e96c5736e8e751166ce0c43b1740f181724c3be932d02f0e5b526
products:
  - B2C Commerce
---
# Send Activities

Activities tracking data provides Einstein insights into how shoppers interact with the applications. For the Einstein engine to learn and serve the best possible recommendations, you must send your activities data through the API.

viewProduct, viewReco, clickReco, and addToCart are the required activities. During implementation, confirm that you’re making the API calls to send each activity when these events occur. See `Specification` - `Endpoints` - `Activities` for details on the API calls.

- viewProduct - Send this activity one time when a shopper views any product detail page.
- viewReco - Send this activity when viewing every set of recommendations.<br>
  **note:** Ideally, you send this activity when a user views recommendations, but that is not required. Instead, send this activity when recommendations are loaded and displayed.

- clickReco - Send this activity every time a shopper clicks a recommendation.
- addToCart - Send this activity every time a shopper adds a product to the cart.

To confirm that the API successfully sends activities, make sure that the API call returns a “200 - OK” status response code. To confirm the response, go to the [Einstein Configurator](https://configurator.cquotient.com/) and check the activity health status dashboard on the API page. If Einstein receives an activity 5 times or more in the last 7 days, that activity is marked as healthy. The system marks fewer than 5 received activities as unhealthy, or indicates when no activities are received at all.

Activities for a recommender typically appear within 48 hours in the Einstein dashboard tab in the Reports and Dashboards app. To make separate reporting and troubleshooting easier, we recommend that you create separate recommenders for the Einstein Recommendations API.

**note:** The `finishCheckout` activity is also required. However, because it’s likely your site is already enabled on the B2C Commerce platform, the `finishCheckout` activity is sent automatically.

If the required activities are not passed to the Einstein API, reporting on the Einstein dashboard tab in the Reports and Dashboards app is affected. The content generated for this report is based on these required activities.
