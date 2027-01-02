---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8283b06803e013a93aa36e203bf3e2abba177dc41d42d2b72a2440ca58024538
title: Get Started With OCAPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/get-started-with-ocapi.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/get-started-with-ocapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 450ca8271e3076658d690468ed4426c4792baaf3f8e247a9f4901a61040275af
products:
  - B2C Commerce
---
# Get Started With OCAPI

The Open Commerce API (OCAPI) enables you to access resources using HTTP requests and HTTP responses. Each resource is addressed by its unique URL, which includes the API version. Data is transported using request or header parameters, or within the request body as a JSON document with a defined structure. 

OCAPI is divided into different APIs:
- Shop API: allows a client to interact with the system as a shop customer or as an agent shopping on behalf of a customer.
- Data API: gives create/read/update/delete access to system resources.
- Meta API: retrieves a formal description of the Open Commerce API, including custom attributes.

The following steps are recommended to start using the APIs:

- Read about the [HTTP Methods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/httpmethods.md) used to request resources and the [HTTP status codes and faults](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/httpstatuscodesandfaults.md) used in the responses.
- A client ID is mandatory for all requests. Read [get a client ID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/clientapplicationidentification.md) for your application client.
- Review the [URL Schema](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/urlschema.md) used in the requests.
- Read about the [Resource States framework](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/resourcestates.md) used to ensure data consistency.
- Learn about the need to configure [Open Commerce API Settings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/ocapisettings.md) to _authorize_ the usage of the resources, globally or for one site.

## Shop API

Use the Shop API to:
- Access public shop information such as product and catalog data, images, recommendations, and prices or promotions. Because in this case you're probably interacting with the system in the context of a guest customer, authentication isn’t required. However, as with every request, the system checks the [Open Commerce API Settings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/ocapisettings.md) to verify that the client ID you provide is allowed to use the specified resource.
- Interact with the system as a registered or guest customer, for example: to access customer-specific data or to create and submit a basket. Authenticate the customer by obtaining a [JWT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/jwt.md) to be passed in each request.
- Interact with the system as an agent on behalf of a customer in the context of a Business Manager user, for example: to access customer-specific data or to create and submit a basket. Authenticate the user by obtaining an [OAuth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/oauth.md) token for a Business Manager user to be passed in each request. The system checks both the [Open Commerce API Settings](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/ocapisettings.md) and the required Business Manager permissions before allowing the request.
- Enable personalized headless storefront experiences, such as customized promotions, pricing, and shipping methods. Set a shopper's context to enable personalized experiences using the [Shopper Context API](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=Summary).

## Data API
Use the Data API to access or update merchant resources such as coupons, customer lists, slot configurations or content. Authenticate the requests by obtaining an [OAuth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/oauth.md) token for your client ID or for a Business Manager user, to be passed in each request.

## Meta API
Use the [Meta API](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.md) to access details about the resources and documents provided by the Open Commerce API.

For additional learning material, see the following:

- [Introduction to OCAPI (video)](https://embed.vidyard.com/share/SuHKKP72voLN2ezSDidqeB)
- [Introduction to OCAPI (slides)](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/OpenCommerceAPI.pdf)
- [OCAPI authorization and sample call overview using Postman (video)](https://embed.vidyard.com/share/ziVZBiEBQB4hoAat2BiAa5)
- [OCAPI Performance Best Practices FAQ](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/OCAPIPerformanceBestPracticesExternalFAQ.pdf)
- [Postman collection, environment. and OCAPI settings (GitHub repository)](https://gist.github.com/jorgehernandezSF/0fe8866996b5968f0daceb0c408be824)

### See Also

- [Get Started with B2C Commerce](https://developer.salesforce.com/docs/commerce/guides/developer-workflow.md)
