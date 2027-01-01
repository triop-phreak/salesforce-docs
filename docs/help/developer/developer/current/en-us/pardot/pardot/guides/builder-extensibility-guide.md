---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6eb642eb456da63ca04f64b032bba3fc0e81de8d2e0a8e0e8e7769c8f614f78
title: Extend the Email Builder Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/builder-extensibility-guide.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/builder-extensibility-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd54277db548e415acb5763bfc4b96d891b658ba457702f8c60e7bf4dda10919
products:
  - Marketing Cloud Account Engagement
---
# Extend the Email Builder Experience

This guide walks through ways to extend the email builder experience for your Account Engagement use cases. 

- Packaged email templates: Package your email templates to distribute on AppExchange. This use case is primarily for Independent Software Vendors, known as ISVs.
- Custom Components for the email templates and email content: Custom components extend the building experience by providing a way to implement integrations and new standard building component types.

## Packaged Email Templates for Account Engagement

A great email design is an easy way to increase prospect engagement and boost campaign effectiveness. A beautiful email in an easy-to-read format helps to set your marketing apart, and catches your prospects’ attention.

However, creating a great email design isn’t easy and often requires skills that not all marketers have. Packaged email templates can help fill the gap. Instead of incurring the cost and expending the effort to create their own templates, a marketer can go to AppExchange and purchase ready-to-use templates designed by experts. Now a marketer can get templates in seconds and incorporate them into their next campaign.

### Considerations

- Decide whether your primary goal is brand awareness or generating revenue. If the primary goal is brand awareness, then consider listing the templates as a free app.
- Second-generation Packaging (2GP) isn’t supported for email template packaging.
- The email template can be in an enhanced email template folder.
  - If a package includes an enhanced email template folder, the target organization must have enhanced folders enabled.
  - If an email template is in a subfolder, you must add the parent folder and the child folder to the email template package.
- For merge fields based on custom fields that are used in the Recipients prefix (for leads and contacts), Account Engagement adds references to those merge fields. If the custom field is renamed, the reference in the template isn’t updated. To use the new field name and update the reference, edit the custom merge field in the template.

### Build a Packaged Email Template

This overview provides the high-level steps to create packaged email templates.

**note:** This process is intended for ISVs who want to list a package of email templates on AppExchange. If you’re a customer, you can follow a similar approach but we recommend using change sets for moving templates between orgs.

1. Use an Account Engagement sandbox to design your email template. If you're an ISV, then read the [Account Engagement ISV Getting Started Guide](https://developer.salesforce.com/docs/marketing/pardot/guide/isv/isv-getting-started.md) to learn how to sign up and get an Account Engagement developer environment.
2. Set up a user with the Access Drag and Drop Content Builder permission. Learn more in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_eilex_setup_user_perms.htm).
3. Design and test the email templates using the Salesforce Email Template Builder. Learn more in [Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.email_template_builder_parent.htm).
4. Package and list the templates on AppExchange. You need Salesforce developer environment to package templates and list an app on the AppExchange. [Learn More](https://go.demo.pardot.com/l/224232/2021-09-29/6q2xvz/224232/16329240531a9sHa0O/Packaging_Lightning_Email_Templates.pdf)

Users then download the package and unpack the email template. Then they can use it as if it is their own.

## Custom Components for Email Templates and Email Content

Custom components allow you to extend the email builders by developing Lightning Web Component (LWC) modules that can be embedded and configured within the builder canvas for email templates or email content. Overall, the goal of custom components is to provide marketers with reusable components that accelerate the design of a new email record. Here are the two most common use cases.

- Integrating with an external source. Allows marketers to pull information or content quickly from another source to use within their email. For example:
  - Pull in webinar data and add it to the email automatically, bypassing manual steps, and avoiding errors.
  - To access content that isn’t stored in Salesforce, integrate an external CMS.
- Reusable email formatting. Allows marketers to design an email with advanced components that aren’t standard. For example:
  - Create a data table component that allows marketers to easily embed tables into an email.
  - Create a reusable component that has an image, title, and text to make building the email quicker for common patterns.

### Considerations

- Account Engagement doesn’t support scratch orgs. Although you can use Second-generation Managed Packaging (2GP) to develop the custom component, you can’t test email sends without a Account Engagement production org.

### Build a Custom Component 

This overview provides the high-level steps for building a custom component.

1. Use an Account Engagement sandbox to develop your custom component. If you're an ISV, then read the [Account Engagement ISV Getting Started Guide](https://developer.salesforce.com/docs/marketing/pardot/guide/isv/isv-getting-started.md) to learn how to sign up and get an Account Engagement developer environment.
2. Learn the basics of Lightning Web Components and set up your Salesforce DX Environment. See [Build Lightning Web Components](https://trailhead.salesforce.com/en/content/learn/trails/build-lightning-web-components) on Trailhead.
3. Set up email in your Account Engagement org to enable the new building experience within Account Engagement. See [Salesforce Help](https://help.salesforce.com/articleView?id=sf.pardot_eilex_setup_main.htm) for setup instructions.
4. Build an LWC custom component. See the [Custom Components Getting Started Guide](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_config_for_email_builder_custom_components). You can find an example of custom component code in [EmailBuildPoC](https://github.com/jrattanpal/EmailBuilderPoC) on GitHub.
5. Deploy and test your custom component in your Account Engagement sandbox or Account Engagement Developer org.
6. Package and deploy the custom component.
   - Option for ISVs: Package the custom component and list on AppExchange. See these resources for help:
     - Trailhead: [AppExchange Basics](https://trailhead.salesforce.com/en/content/learn/modules/appexchange_basics)
     - Salesforce Help: [About Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/about_managed_packages.htm)
     - Salesforce Guide: [Application Installation Guide](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/about_managed_packages.htm) (PDF)
   - Option for customers: Deploy the package into your org.

Your customers can download the package, install, and configure it in their own orgs. Finally, they can add the custom components to their own email templates.
