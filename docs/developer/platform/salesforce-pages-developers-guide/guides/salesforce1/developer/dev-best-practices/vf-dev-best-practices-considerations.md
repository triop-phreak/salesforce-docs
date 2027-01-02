---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 197265bb674b9f35d7b9883ec405f03eee2cbfe7c7ce31c2aec95de1f30b28c1
title: Considerations and Limitations for Using Visualforce in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a88da66cfa1eea7c2c6291c9b1235b46c52504100f040cf3768710a08f5e6f
products:
  - Salesforce Platform
---

# Considerations and Limitations for Using Visualforce in the Salesforce Mobile App

Visualforce allows developers to build sophisticated, custom user interfaces that can be hosted natively on the Lightning Platform. Visualforce is Salesforce’s tried and true model, giving developers access to data and robust tools and functionality. There are many benefits to using Visualforce in the Salesforce mobile app, but also some limitations.

## Usability

-   Easy to implement for greater productivity.
-   Page-centric model naturally splits large applications into small, manageable pages.

## Integration with the Salesforce Platform and Other Tools

-   Access to Salesforce’s rich metadata infrastructure.
-   The standard controller allows access to objects directly and via relationships without executing a single query.
-   Visualforce pages can act as containers for JavaScript or third-party frameworks, like AngularJS or React.

## Customization

-   Standard tabs, custom object tabs, and list views that are overridden with a Visualforce page aren’t supported in the Salesforce mobile app. Mobile users see the default Salesforce page for the object instead.

## Interactivity

-   Limited interactivity (aside from JavaScript functionality you add yourself).
-   Difficult to create an immersive user experience.

## Speed

-   Higher latency, which degrades mobile performance.
-   Poor match for low-end or older mobiles devices with limited compute resources.
-   Visualforce processes markup tags on the Salesforce server, which can increase response time.

## The one.app Container

In Salesforce Classic, Visualforce “owns” the page, the request, and the environment. Visualforce is the application container. But in the Salesforce mobile app and Lightning Experience, Visualforce runs inside an iframe that’s inside the larger /lightning container. If you’re used to developing in Salesforce Classic, using the one.app container requires a few adjustments, mainly scope and security considerations. For more information, see [Understanding the Salesforce Mobile App Container](https://developer.salesforce.com/docs/pages/mobile/pages-mobile-salesforce1-container.md).

