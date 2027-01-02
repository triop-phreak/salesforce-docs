---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa72a8a745328727bd1ef37d2438c2d456d1cde6409d87ce2c0cf56a309f3586
title: Architectural Considerations for Group and Professional Editions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-packages-for-pe-ge.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-for-pe-ge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 709dccebc5bcbad313d2aa1416d6960ad2d318a2889b66bdd8c69c84243ebba8
products:
  - AppExchange
---

# Architectural Considerations for Group and Professional Editions

Discover the architectural concepts that influence AgentExchange solution design.

Salesforce Platform is offered in five tiers, or editions.

-   Group Edition (GE)*
-   Professional Edition (PE)
-   Enterprise Edition (EE)
-   Unlimited Edition (UE)
-   Performance Edition (PXE)*

**note:** Group and Performance Editions are no longer sold. For a comparison chart of editions and their features, see the [Salesforce Pricing and Editions page](http://www.salesforce.com/crm/editions-pricing.jsp).

If you plan to sell your solution to existing Salesforce customers, it’s important to understand the differences between these editions because they will affect the design of your solution. It’s convenient to think about them in clusters, GE/PE and EE/UE/PXE, as the editions in each cluster have similar functionality. For example, you might only want to support EE/UE/PXE if your solution requires certain objects and features that aren't available in GE/PE. Also, instead of a single solution that supports all editions, you can have a tiered offering. This would consist of a basic solution for GE/PE and an advanced one for EE/UE/PXE customers that takes advantage of the additional features.

EE/UE/PXE have the most robust functionality. They support Salesforce Platform platform licenses in addition to Salesforce CRM licenses. If your solution doesn’t require Salesforce CRM features, such as Leads, Opportunities, and Cases, Salesforce Platform platform licenses give you the most flexibility in deploying your solution to users who aren’t normally Salesforce users. Your solution is still subject to the edition limits and packaging rules.

GE/PE don't contain all of the functionality that you can build in a Developer Edition (DE). Therefore, a solution developed in your DE organization might not install in a GE/PE organization. If you’re designing a solution to work specifically in GE/PE, you must be aware of how these editions differ.

There are a number of other considerations to keep in mind when deciding whether to support these editions. Salesforce Platform platform licenses cannot be provisioned in GE/PE organizations. This means that only existing Salesforce CRM users can use your solution. There are some features that aren't available in GE/PE. There are several special permissions available to eligible partner solution that overcome these limitations.

See the following sections for available features, limits, and other design considerations.

-   [Features in Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-package-features-pe-ge.md)
-   [Limits for Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-package-limits-for-pe-ge.md)
-   [Access Control in Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-ge-pe-access-control.md)
-   [Using Apex in Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-apex-ge-pe.md)
-   [API Access in Group and Professional Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-api-access.md)
-   [Designing Your App to Support Multiple Editions](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-supporting-multiple-editions.md)
-   [Sample Design Scenarios](https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-ge-pe-scenarios.md)

