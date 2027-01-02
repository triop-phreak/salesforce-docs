---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40bc61fbb2597738331fea328dc3830b137faf3d7814a85622e1bff23bd1edb6
title: Poll Checkout Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-comm-checkout-poll-status.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-poll-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624de5f53b844af19b6847f67decff10f643e3ccaf9eef1c17dd49c65bc25f70
products:
  - B2B Commerce
---
# Poll Checkout Status

Check the current status of an ongoing checkout process.

**Endpoint:** GET [`/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts.htm)

**When to use:**

- After receiving 202 response from PUT or PATCH requests
- Before proceeding to the next checkout step
- To verify all calculators completed successfully

**Response codes:**

- 200 OK – Processing complete, data ready
- 202 Accepted – Still processing, continue polling
- 422 Unprocessable Entity – Calculator failure, check error details
