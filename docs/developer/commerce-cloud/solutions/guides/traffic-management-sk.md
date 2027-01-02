---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e90dc89754d00308d812ebafec9118c89aa76da5121b6c35d5487bd2d3289ac4
title: Traffic Management for Flash Sales
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/solutions/guides/traffic-management-sk.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/traffic-management-sk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b791b9cecc66a52771a4d1ce858fee4bec018484afbbdcef0f7a85fc48835246
products:
  - B2C Commerce
---
# Traffic Management for Flash Sales

Looking for a way to quickly generate ecommerce revenue? Consider a flash sale! During a flash sale (also called a high volume or hype sale), a large amount of traffic is driven to a storefront for a limited number of products. Like with a brick-and-mortar event of this type, traffic management is a key consideration when planning a flash sale. Although flash sales can put an unprecedented load on your site, pushing the boundaries of scalability and availability, your site can handle the traffic with the right preparation. When you hold a flash sale on Salesforce B2C Commerce, consider these best practices

## Engage Salesforce Early

When you start planning for a flash sale, it’s always a good idea to engage the Salesforce B2C Commerce team. Our systems are designed and built for high scale and availability. Making sure our teams know about your upcoming spike in traffic and orders can create a smoother experience for you and your shoppers. We can guide you through the best practices and help you with factors unique to your situation. In addition to the guidelines and considerations provided here, it’s vital that you notify B2C Commerce Support in advance of your upcoming flash events. Open a case in the Support Portal and provide the details listed in the following article: [Sales Event Preparation checklist / Assessment for a B2C Commerce Storefront](https://help.salesforce.com/s/articleView?id=000391437&type=1).

## Disable or Reschedule Jobs

To make sure that critical resources are available when shoppers visit your storefront during a flash sale, disable or reschedule non-critical jobs until after the sale concludes. This includes code and data replications, order export jobs, catalog and inventory imports, and index rebuilding.

## Schedule Replication and Caching Activities Well before Your Sale

To make sure that the cache has adequate time to warm up before your flash sale starts, don’t clear or invalidate the page cache close to the start of your sale. Likewise, schedule replication activities at least four hours prior to the start of the flash sale.

## Block Unwanted Traffic by Using Built-in eCDN Functionality

Use built-in eCDN controls to prepare for a flash sale. Prefer pretested custom rules that apply a **Managed Challenge** action to cart and checkout page loads, and use rate-limiting rules for add-to-cart and order-submission requests. Under Attack mode presents a challenge to every unique visitor to storefront pages, including legitimate shoppers, before they're allowed to see the storefront, so avoid enabling it during a flash sale unless the storefront is already unavailable. Under Attack mode doesn't challenge Open Commerce API (OCAPI) Shop, Data, Meta, and Batch API requests (`/dw/shop`, `/dw/data`, `/dw/meta`, `/dw/batch`), the OCAPI token endpoint (`/dw/oauth2/access_token`), or Dynamic Imaging Service URLs (`/dw/image`). Server-to-server or app calls to other storefront paths, such as custom controllers, are challenged and fail while Under Attack mode is on. Under Attack mode isn't available on the SCAPI zone, so calls to your SCAPI hostname aren't affected. For more information, see [Enable Under Attack Mode for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_under_attack_mode.htm&type=5), [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&type=5), and [Create a Rate Limiting Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_eCDN_create_rate_limiting_rule.htm&type=5).

On a storefront that runs on Managed Runtime (Composable Storefront or Storefront Next), bots can also skip the storefront CDN and call Shopper APIs directly. Starting with B2C Commerce 26.10, block that path on the SCAPI zone. Enable **Managed Runtime SCAPI Request Identification**. Salesforce adds a locked allow rule on the zone's **Security Rules** tab. You add the block rule on that tab. Scope it to that instance's org-specific path segment and to Shopper API paths (`/shopper`), so Admin API and B2C CLI calls aren't affected. Place it directly after that instance's allow rule. To protect one custom endpoint instead, use the org segment and `/custom/<api>`. Use `block`, not Managed Challenge. Run the rule in `log` mode before the sale, and don't switch it to `block` during the event. Enabling the feature switch alone doesn't stop direct Shopper API calls. See [How do I restrict SCAPI to Managed Runtime traffic?](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/bot-management.md#how-do-i-restrict-scapi-to-managed-runtime-traffic), [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-request-identification.html) for Composable Storefront, and [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-scapi-request-identification.html) for Storefront Next.

## Leverage the Web Services Framework for Third-Party Integrations

When planning for spikes related to flash sales, it’s easy to overlook third-party integrations across your site, in particular in the checkout flow. These integrations might not be designed for high scalability like B2C Commerce. Consider leveraging our services integration framework for defining third-party integrations. When performance degrades for these integrations, our services framework is designed for non-disruptive failover and rate limiting. The B2C Commerce platform provides a framework that wraps requests to third-party services (frequently made as part of a checkout flow) to provide monitoring and guardrails for them.

Third-party service calls can have a significant performance impact on your entire site when the third-party service stops responding or responds slowly. With the services framework provided by Commerce Cloud, adjust the response timeout settings and locking settings for individual services, or disable a service altogether. A single slow-responding service, when not properly safeguarded, has the ability to severely impact the usability of your storefront for all shoppers. In the worst case scenario, a slow-responding service can render your site unusable. Set timeouts for all third-party service requests, based on the typical responsiveness of the service. Generally, B2C Commerce guidelines suggest two seconds or less for non-checkout services, and five to 10 seconds or less for checkout services. For more information, see [Web Services](https://help.salesforce.com/s/articleView?id=cc.b2c_web_services.htm&type=5). We also recommended that you contact all third-party service providers ahead of your flash sale, so they can make preparations. To prevent overloading database resources if a third-party integration stops working, avoid placing web services in business logic that opens a database transaction.

## Avoid Making Product IDs Available Before the Sale

When product IDs are available prior to a flash sale, shoppers can make preparations to bypass normal page and checkout flows, resulting in an unfair advantage. This behavior affects the scalability of the flash sale, because requests to add a product to a cart and checkout are resource-intensive operations on the platform. During a flash sale, these operations occur at a much greater ratio than usual. In addition, not providing product IDs makes the creation of automated bots and scripts more challenging.

## Set Up Real-time Rate Limiting Capabilities

Set up the ability to rate limit requests made to the storefront and adjust the rate limit configuration in real time. Often a bot or script can make a large number of requests in a short amount of time (much greater than that of human shoppers). When properly configured, throttling or rate limiting incoming requests typically impacts only the bot or script requests and not your actual shoppers. Many CDNs have the capability to rate limit incoming requests based on a number of configuration parameters, and a Web Application Firewall (WAF) can do real-time analysis of incoming requests based on a predefined set of rules.

During a volumetric attack that affects availability or performance, B2C Commerce implements mitigations—such as rate limiting or managed challenges—to block bad actors from continuing their attacks, with as little impact to legitimate shoppers as possible, often none at all. Engaging Salesforce Support before your sale (see [Engage Salesforce Early](#engage-salesforce-early)) helps distinguish your expected traffic from an attack pattern.

## Plan for Bot Mitigation

To help make sure human shoppers are buying products during your flash sale, plan ahead for bot mitigation. Flash sales that offer deeply discounted or strictly limited stock tend to attract malicious users, who try to amass a large inventory of the discounted products to resell later for a profit. The deeper the discount and the more limited the inventory, the higher the risk of bot traffic overwhelming your site. Consider the following strategies to reduce bots from getting large amounts of inventory.

1. Wait until the last minute to announce the sale. Bots take time to write and must be customized to your checkout process. Segment the sale to a separate portion of your site and send out the sale announcement via social media only.
2. Change a portion of the checkout flow during the flash sale. For example, add an interstitial page that requires the shopper to click something, or enable CAPTCHA. CAPTCHA is extremely useful in mitigating bot traffic. Placing the CAPTCHA implementation before the add-to-cart operation provides the added benefit of controlling the flow of requests to the add-to-cart pages.
3. Require an account to make a purchase. This option works only if you implement custom code rate limits. For example, consider placing limits on how many orders can be placed per second, per account, or how many credit cards are allowed per account.
4. Consider deploying a bot mitigation service, especially if you’re selling collectibles or other desired products. Services that we offer in our LINK Partnership include PerimeterX and DataDome. Bot management solutions offer advanced detection features to identify human users without negatively impacting the shopper experience and advanced mitigation options, like honeypots for huge downloads that increase the cost to the bot owner.
5. Require preregistration that includes payment authorization to make sure there is real interest in your flash sale

   - For payment processing:
     - Integrate your site with a payment or fraud detection provider.
     - Create a specific risk profile with more strict rules for purchasing. For example, place an order limit for each shipping address, IP address, or email. Such a profile also can block known fraudulent users based on ZIP code, email, and so on.
     - Activate the risk profile only for the duration of the sale to avoid impacting regular business.
   - During presale processes, monitor site behaviors as soon as sale products are announced. You can potentially discover endpoints that bots exploit, or patterns that they might use on the day of your hype sale.

## Consider a Lite Version of the PDP

Consider presenting a lightweight version of the product details page (PDP) prior to the product being available, such as a PDP without an Add to Cart button or link. This approach supports the caching of key page elements prior to the product being available for purchase, which improves page performance during the sale. Plan ahead for the proper segmentation of cacheable elements (using remote includes) and allow enough time for caching (in general, 24 hours or more for most PDP elements).

## Manage When Inventory Reservation Occurs

As a best practice for flash sales, avoid reserving the inventory when shoppers add products to the cart. Reserving products when they are in the cart tends to result in a higher number of abandoned carts and aborted checkouts compared to reserving the product inventory when the order is submitted.

Moving the inventory calculation logic to the very end of the checkout process helps to make sure there is high order throughput and low contention by selling on a first-come-first-serve basis. However, if your business requirements support inventory reservation in the cart, consider the following tips:

- Make the reservation time as short as possible to avoid aborted sessions from blocking the checkout for other shoppers. Longer reservation times increase the chance of artificially prolonged or abandoned events.
- Consider using a different checkout flow just for flash sale products. Allowing carts with a mix of flash sale and regular products adds overhead, because all items in the cart are reserved. In this case, the size of the cart directly impacts the possible throughput for the high-demand sale products.

## Set up a Raffle or Reservation System

Just like with brick-and-mortar flash events when a large amount of foot traffic is expected at a physical location, using a raffle system can help manage the traffic that’s allowed into a virtual storefront. A raffle or reservation system generates flash around your promotion but reduces traffic to the specific products that are available in limited quantities. Only certain shoppers, like raffle winners or those with reservations, are granted access to purchase those products.

## Create a Virtual Waiting Room

To help make sure your backend systems aren’t overwhelmed by demand for popular products in limited stock, create a virtual waiting room. Waiting rooms limit the number of shoppers allowed to purchase products at a given time. When the maximum number of shoppers is reached on designated pages, new shoppers receive a waiting page that doesn’t access backend systems. When paired with presale load testing and traffic forecasting, waiting rooms help control the storefront load while maintaining a positive shopper experience.

Implement the waiting room for more than just your home page. When you include all the pages that a shopper visits to purchase flash sale products, you help prevent shoppers from bypassing the waiting room. To control storefront traffic, you also can apply waiting rooms in front of the storefront.

In addition, configure the number of shoppers allowed in a waiting room at a given time. This number can even be dynamic based on the percentage of shoppers on your site. Visitor Prioritization Cloudlet from Akamai offers such a solution. For example, you can specify that only 1% of shoppers are allowed into the waiting room. If you have 100,000 shoppers on your site, only 1,000 are allowed into the waiting room.

By implementing these traffic management best practices, you can host a flash sale knowing that your site can scale to handle the additional traffic. And remember: When you start planning for a flash sale, engage the Salesforce B2C Commerce team. We’re here to help!
