---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ef61757369e17da1b120896ac07f72ad69a9ee1047f37023a2e9f20f962b6f9
title: B2C Commerce Solutions for Insurance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/solutions/guides/insurance-sk.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/insurance-sk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebe81d94c8ca22ce35933019e39c53cc3317cea5e6059e857d4b51b61977217e
products:
  - B2C Commerce
---
# B2C Commerce Solutions for Insurance

![Insurance](https://developer.salesforce.com/docs/media/solutions/insurance.png)

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


## Reach Insurance Shoppers Directly with Salesforce Industries, Commerce, and Marketing

Consumer trends and new technology advances have brought disruptive change, and accelerated digital adoption across virtually all industries. In insurance, shoppers are increasingly looking for ways to connect digitally and directly for Property & Casualty offerings.
The insurance industry has also evolved rapidly with carriers starting to take a digital-first mindset along with the rise of new InsurTech companies. A digital solution can provide the foundation for a better consumer experience, alongside efficiencies in the current insurance industry model.

## Business Value

Today, everyone expects to buy products and services online. The same is true in the insurance segment, as shoppers say they prefer to shop for insurance directly instead of going through an agent. As a result, 40% of insurers expect to increase investment in digitalization in 2021 and beyond.
Taking insurance direct-to-consumer (D2C), is only one channel. Insurers also want to have a single view of their shopper, extending into customer support, along with agent and call center channels, and into marketing engagements. Only Salesforce can provide an integrated experience with best-in-class tools that developers can use to speed new consumer focused channels to market fast.

## Insurance Developer Toolkit

The B2C Commerce Toolkit for Insurance brings together the power of Salesforce Industries, Commerce, and Marketing solutions to help insurers harness technology that optimizes their digital channels. Insurers can launch secure, scalable, and personalizable storefronts that host direct quote-to-buy capabilities that are deeply integrated with Salesforce Industries.
An insurance shopper can land on the storefront, receive quotes for multiple insurance products, add quotes to their cart, and purchase the policies online—all from their preferred device.
The toolkit provides an integrated consumer buying journey. If the shopper abandons their cart, providers can reach them in other digital channels and allow the shopper to retrieve their quote to bind the policy online. Agents and service representatives can also view the shopper’s account, quotes, and policies in Salesforce Insurance, ensuring a personalized agent followup.

## Insurance Use Cases

Salesforce powers a digital-first, 360-degree solution.

- Consumer Experience: A digital consumer looking for an insurance quote lands on a provider’s web page and browses for a solution on the home and product pages. The shopper begins a quote online and adds the quote to the cart. They also complete another quote for a different product and add that product to the cart. The shopper checks out with a multi-product cart, creating multiple policies with the insurer.
- Insurer Licensed Representative Experience: If a shopper abandons the online quote and calls in to the insurer call center, the licensed representative can open the quote in Salesforce Industries and bind the policy offline.
- Insurer: As the shopper is browsing and adding insurance products to the cart, the insurer can show them related non-insurance products from partners for purchase. For example, the insurer can show home automation devices with a home policy, or pet food and products for a pet policy. The insurer can also use B2C Commerce’s native analytics to observe shopping trends, policies bound, and other critical digital metrics.

## Platform Features and Accelerators

Top B2C Commerce features:

- Secure, scalable, and personalizable [B2C Commerce Storefront Reference Architecture](https://developer.salesforce.com/docs/commerce/sfra) (mobile-first)
- Cart and checkout capabilities
- Tracking and retargeting integrations
- Page Designer: clicks, not-code WYSIWYG editor
- Multiple and localized site management
- SEO optimization
- Einstein Product Recommendations
- Headless APIs to extend commerce services to shopper touchpoints
- Agentforce Marketing integration for cart abandonment email targeting

Top Salesforce Industries features:

- Quote-to-bind OmniScript
- Product model and rating engine
- Quotes, contracts, and assets (policies)
- Data Raptors
- Integration Procedures

Top Agentforce Marketing features:

- Journey Builder
- Event triggering emails
- Email templates

## Implementation Overview


The B2C Commerce Toolkit for Insurance is a free Salesforce Community solution offered as an unmanaged package. With this toolkit, access the full power of the Salesforce developer community, such as from shared code enhancements, and contribute to the toolkit yourself.
This toolkit is built with the best-in-class capabilities of B2C Commerce Cloud, Salesforce Industries, and Salesforce Marketing Cloud. Providers can customize, brand, and stand up their storefront on B2C Commerce Cloud and a platform-as-a-service (PaaS), such as Heroku, using a suite of [B2C Commerce Storefront Reference Architecture](https://developer.salesforce.com/docs/commerce/sfra) (SFRA) GitHub plugins and assets.
Products, pricing, and quoting OmniScripts are configured on Salesforce Industry Cloud. The catalog containing the top-level products is then published to B2C Commerce Cloud. The high-scale storefront is built with a combination of out-of-the-box SFRA, Commerce platform capabilities, and Salesforce Industry Cloud’s insurance-specific capabilities.
To deploy the toolkit on your demo environment, you need SFRA Extension cartridges deployed on a Commerce Cloud environment and Vlocity Managed package (Fall ’20 release) installed on the Salesforce Org.

B2C Commerce licensing and professional services aren't included as part of the toolkit, which is provided under the BS-3-Clause. For full license text, see the LICENSE file in the repo root, or see the [Open Source Initiative 3-Clause BSD License](https://opensource.org/licenses/BSD-3-Clause).

## Developer Journey

Developers can use these Salesforce resources:

- Build on the Salesforce Commerce Platform: Enable developer tooling, sample apps, headless APIs, and best practices
- Build with Salesforce Industries: Provide an integrated and full featured industry solution with native features.

A developer customizing this cartridge needs a Salesforce Industries license and a B2C Commerce Sandbox.
A developer guide for building on Salesforce B2C Commerce will be published to Github shortly.

## Digital Quote-to-bind Insurance Journey

1. An anonymous insurance shopper clicks through a digital ad and lands on the insurer’s homepage.
2. After browsing product information, the shopper decides to get an auto insurance quote.
3. The shopper enters details about them, their vehicles, and drivers in their households, and then receives a quoted premium.
4. After adjusting coverages to meet their needs, the shopper proceeds to add the quote to the cart.
5. The shopper is shown recommendations for related products that they can add to the cart.
6. The shopper adds another related product to the cart, but then abandons the cart before completing their purchase.
7. The shopper receives an email to remind them of their quote and details on how to retrieve it. Alternatively, the shopper can be retargeted in a social channel, such as Facebook or Instagram.
8. The shopper retrieves the quote, continues to bind the policy, and then purchases the related products online.
9. An account, quote, and policy is created in Salesforce Industries so that all the information about the policy and policyholder acquired digitally is available to the service rep for post-sale servicing.

## Additional Resources

Get started quickly with these tutorials.

### B2C Developer Tools

- [Agentforce Commerce Developer Center](https://developer.salesforce.com/developer-centers/commerce-cloud)
- Open Commerce API (OCAPI)
- Salesforce Commerce API
- Software Development Kits (SDK)
- Mulesoft Connector for Data API

### B2C Commerce

- [Build Your Ecommerce Site with Salesforce B2C Commerce](https://trailhead.salesforce.com/en/content/learn/trails/build-ecommerce-site-with-cc-digital?trailmix_creator_id=bcommerce&trailmix_slug=get-started-with-salesforce-b-2-c-commerce)
- [Develop for Salesforce B2C Commerce](https://trailhead.salesforce.com/en/content/learn/trails/develop-for-commerce-cloud)
- Headless Commerce: [Basics](https://trailhead.salesforce.com/en/content/learn/modules/b2c-headless-commerce-basics), [Implementation Strategies](https://trailhead.salesforce.com/en/content/learn/modules/b2c-headless-implementation-strategies), [PWA Kit & Managed Runtime](https://trailhead.salesforce.com/en/content/learn/modules/commerce-pwa-kit-and-managed-runtime)
- [Configure On-Demand Sandboxes](https://trailhead.salesforce.com/content/learn/modules/b2c-on-demand-sandbox)
- [B2C Commerce Help](https://help.salesforce.com/s/articleView?id=cc.b2c_getting_started.htm)
- [B2C Commerce Developer Center](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide)

### Salesforce Industries

- [Salesforce Industries Platform](https://vlocity.com/platform)
- [Omnistudio](https://trailhead.salesforce.com/en/content/learn/trails/get-to-know-omnistudio)

### Salesforce Professional Services

Salesforce Professional Services teams help you every step of the way. With deep industry and commerce expertise, customer success experts can help plan, scope, and build your next Insurance project.

## Tools & Sample Apps

To access the Salesforce Commerce Cloud GitHub repository, you must have a [GitHub](https://github.com/join) account that is linked with your Account Manager Credentials. Authenticate your account with the [Salesforce B2C Commerce SSO Signup](https://github.com/orgs/SalesforceCommerceCloud/sso).

- [B2C Commerce Storefront Reference Architecture](https://developer.salesforce.com/docs/commerce/sfra)
- [Building on B2C Commerce Developer Guide](https://github.com/SalesforceCommerceCloud/B2C_Commerce_Toolkit_for_Communications_and_Media)
