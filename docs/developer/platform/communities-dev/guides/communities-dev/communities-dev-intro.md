---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ea07ef914dec89055542d7ba86e49e5da01e8c8407c41d239fbcc7706cff28e
title: Get Up to Speed with Experience Builder Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac383e98f80e6c9846b10d18642d367c71d793a7f993f04f6bf53fce3cd960c4
products:
  - Experiences
---

# Get Up to Speed with Experience Builder Sites

Experience Builder templates let you create branded sites where your employees, customers, and partners can connect. Built on the Lightning Component framework, Experience Builder templates include many ready-to-use features and Lightning components. But the real power of the Lightning Component framework is that you can develop custom Lightning components and features to meet your unique business needs and completely transform the look and feel of your site.

As of Spring ’19 (API version 45.0), you can build Lightning components using two programming models: the Lightning Web Components model, and the original Aura Components model. Lightning web components are custom HTML elements built using HTML and modern JavaScript.

**tip:** The [rename to Experience Cloud](https://help.salesforce.com/articleView?id=release-notes.rn_experiences_rebrand.htm&type=5&release=230) in Spring ’21 (API version 50.0) introduced some new terminology, and it can be tricky to know what’s what. Here’s the rundown.

Experience Builder sites (formerly called Lightning communities) are template-based sites that you customize in Experience Builder. And with the launch of the Lightning Web Runtime (LWR), we added two new terms for even greater clarity.

-   LWR sites are built with the latest LWR-based templates, such as the Build Your Own (LWR) template. LWR sites can only be used with Lightning web components, not Aura components. See [LWR Sites for Experience Cloud](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/intro.htm).
-   Aura sites are built with our original templates, such as Customer Service, Partner Central, and Customer Account Portal, which run on Aura. For Aura sites, Lightning web components and Aura components can coexist and interoperate on a page.

You can configure both Lightning web components and Aura components as drag-and-drop components for Experience Builder. Admins and end users don’t know which programming model was used to develop the components—to them, they’re simply Lightning components.

Whether you’re a developer, partner, or ISV, this guide describes how to create custom Aura sites and components, theme layout components, and Lightning Bolt Solutions.

-   **[Before You Begin](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-intro-before.md)**  


    Before you begin developing custom Experience Builder sites, ensure that you’re familiar with developing in Lightning.

-   **[What Is Salesforce Lightning?](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-intro-lightning.md)**  


    Salesforce Lightning makes it easier to build responsive applications for any device, and encompasses the Lightning Component framework and helpful tools for developers.

-   **[Which Experience Builder Template Do I Use?](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-basics-templates.md)**  


    Depending on which Experience Builder template that you use, you can build Experience Builder sites using two programming models: the Lightning Web Components model, and the original Aura Components model. The Build Your Own (LWR) template is based on the new Lightning Web Runtime (LWR) and can only be used with Lightning web components, not Aura components. Other templates are based on the Aura Components model and can use both Lightning web components and Aura components.

-   **[Experience Cloud Developer Release Notes](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-intro-release-notes.md)**  


    Use the Salesforce Release Notes to learn about the most recent updates and changes to the Experience Cloud developer experience.


