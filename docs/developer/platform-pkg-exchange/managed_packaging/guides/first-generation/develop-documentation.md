---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b07998532a78d49cd995ae7144dd6389caab55319c5a50e47ae76bb69e1f5427
title: Develop App Documentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/develop-documentation.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/develop-documentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 476a7cdcb24a0b7f7ed9fe2811b9be2887318bebe88dca90a2ffd0c8ccfe292b
products:
  - AppExchange
---

# Develop App Documentation

To help your subscribers make the most of your app, provide documentation about how to configure and customize your app.

- Configure Option—You can include a **Configure** option for installers. This option can link to installation and configuration details, such as:


    -   Provisioning the external service of a client app
    -   Custom app settings
    The **Configure** option is included in your package as a custom link. You can create a custom link for your home page layouts and add it to your package.

    1.  Create a custom link to a URL that contains configuration information, or a Visualforce page that implements the configuration. When you create your custom link, set the display properties to Open in separate popup window so that the user returns to the same Salesforce page when done.
    2.  When you create the package, choose this custom link in the Configure Custom Link field of your package detail.

- Data Sheet—Give installers the fundamental information they must know about your app before they install.
- Customization and Enhancement Guide—Let installers know what they must customize after installation as part of their implementation.
- Custom Help—You can provide custom help for your custom object records and custom fields.

**note:** The option to configure a custom link is available only to first-generation managed packages (1GP). This option isn't available to second-generation managed packages (2GP).
