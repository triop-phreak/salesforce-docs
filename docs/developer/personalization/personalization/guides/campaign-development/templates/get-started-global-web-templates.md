---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fde0dc88a0321a7a9a1538c22eec69db90aae10831150e18e0c16e642c2d0fff
title: Get Started with Global Web Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/templates/get-started-global-web-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/get-started-global-web-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 580c0117a77582c14346365073ce821d65c02cf4fefbf8b87afcf7af85747b22
products:
  - Salesforce Personalization
---
# Get Started with Global Web Templates

The simplest way to develop a Marketing Cloud Personalization web template is to use one of our global templates and customize it for your business use case. To use a global template, do the following.

1. Clone the global template that most closely represents your web channel use case.
2. Customize the template based on business user requirements.

The following sections present the steps for cloning a global template in Personalization and the standards for customizing global template code.

For information on the most current list of available global templates and their recommended web channel use cases, see [Web Campaign Template Properties](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_template_properties.htm) on Salesforce Help.

## Clone a Global Template

To clone a global template, do the following:

1. Open the [Salesforce Interactions SDK Launcher](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_interactions_sdk_launcher.htm) Chrome extension tool, and click the **View List** section of the template button:

   ![Launcher View Template List](https://developer.salesforce.com/media/campaign-development/launcher-view-list.png)

2. To find a list of all currently available global templates, click the **Global Templates** tab.
3. To clone a global template for customization, click the **Clone Global Template** button associated with the global template you want to customize.

   ![Global Templates](https://developer.salesforce.com/media/campaign-development/global-templates.png)

4. Cloning a global template opens a new copy of the template, with the text "[CLONE]" prepended to the template name.

   **note:** Cloning and customizing a global template doesn’t alter the original version of the global template in the **Global Templates** tab. You can make as many clones of a global template as you require for different use cases.

   ![Clone Global Template](https://developer.salesforce.com/media/campaign-development/global-templates-clone.png)

   **note:** In global templates, comments are provided at the top of the code tabs to help template developers effectively customize the template. For an example of comments within global templates, see the comments in the **Handlebars** tab in the above **[CLONE] Einstein Product Recommendations** figure.

5. Click **Save** to save the cloned version of the global template to your dataset. This cloned version appears in the **Templates** tab along with any other templates you’ve created or cloned.

   ![Template List](https://developer.salesforce.com/media/campaign-development/templates-list-with-cloned-global-template.png)

## Customize the Template

After you’ve cloned a global template as described in the preceding section, customize the template components to meet the requirements of the business use case. As a best practice, we recommend you modify the template component code in the following order:

1. Modify the server-side code in the **Serverside Code** tab. See [Web Template Server TypeScript](https://developer.salesforce.com/docs/marketing/personalization/guide/template-server-typescript.md) for more detail.
2. Modify the client-side code in the **Clientside Code** tab. See [Web Template Client JavaScript](https://developer.salesforce.com/docs/marketing/personalization/guide/template-client-javascript.md) for more detail.
3. Develop the Handlebars templated HTML code in the **Handlebars** tab. See [Web Template Handlebars](https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-handlebars.md) for more detail.
4. Develop the CSS style code in the **CSS** tab. See [Web Template CSS](https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-css.md) for more detail.

## Template Developer Best Practices

When customizing global templates, follow the recommendations outlined in the following articles.

- [Web Template Building Best Practices](https://developer.salesforce.com/docs/marketing/personalization/web-campaigns-templates/web-template-building-best-practices.md) provide an outline of standards for building templates that run optimally on your website.
- [Web Templates Style Guide and Coding Conventions](https://developer.salesforce.com/docs/marketing/personalization/web-campaigns-templates/web-templates-style-guide-and-coding-conventions.md) provide a guide to writing consistent template code.

## See Also

- _Salesforce Help_: [Web Campaign Template Properties](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_template_properties.htm)
- _Salesforce Help_: [Install the Salesforce Interactions SDK Launcher](https://help.salesforce.com/s/articleView?id=sf.mc_pers_web_campaign_interactions_sdk_launcher.htm)
