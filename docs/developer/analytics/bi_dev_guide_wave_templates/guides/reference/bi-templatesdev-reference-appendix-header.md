---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 669aee400a0f76f6f3cc90db037eae9d453c62aac260d8cc405f7a84eff8dbe3
title: Appendix
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/reference/bi-templatesdev-reference-appendix-header.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-reference-appendix-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 260d72582469801290510cf160fd8e897f5d3f62e61f2031542136d2d6a5370b
products:
  - CRM Analytics
---

# Appendix

The reference section of this document contains detailed examples, attribute lists and descriptions, and other in-depth reference materials that build on the concepts we have discussed up to this point.

- **[Add a Recipe to a CRM Analytics Template](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-add-recipe.md)**


    Data prep recipes are a unique CRM Analytics asset, as they aren’t stored in folders like dashboards, lenses, and datasets. The only way to connect a recipe to an app is via the relationship of the datasets in the folder to the recipes that consume or output those datasets.

- **[Configure Recipe Execution](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-execute-recipe.md)**


    Data Prep recipes can be complex and add to app creation time if they sync and execute while the templated app is generating. Recipes can also change the shape of your existing data. The `executeCondition` attribute for recipe entries allows you to specify if a templated recipe syncs and executes during templated app creation or not.

- **[Add an Einstein Discovery Story to a CRM Analytics Template](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-add-discovery-story.md)**


    Einstein Discovery stories can be added to an app template by referring to the story in the `template-info.json` file.

- **[Add a Remote Connector to a CRM Analytics Template](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-add-connector.md)**


    Add remote connectors to the digest node of a template dataflow by referencing connectors in `variables.json` and editing `ui.json` and `rules.json`.

- **[Use Live Datasets in a CRM Analytics Template](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-use-live-dataset.md)**


    Use live datasets in your CRM Analytics template with the `liveConnection` attribute to bring in live connections to Snowflake source tables. Creating a template from a source app with live datasets generates the dataset information, but there are considerations for successful app creation for your users.

- **[Work with Embedded App Auto-Install Requests](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-auto-install-details.md)**


    Embedded app templates can create apps without any custom code, but you can add customizations to your embedded app lifecycle. Create Apex classes that use the CRM Analytics auto-installer to create and manage auto-install requests for your embedded app.

- **[Feature Parameters for Analytics Templates](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/concept/bi-templatesdev-feature-parameters.md)**


    Feature parameters are available to control behavior in the template-to-app process for CRM Analytics apps. Feature parameters are defined as metadata that is deployed as part of the managed package. When feature parameters are deployed with the template, the parameter values are set using the LMA application.

- **[template-info.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-template-info-json-attributes.md)**


    The `template-info.json` file is the main file that describes the template. It includes or references all the information required to create a downstream app.

- **[template-info.json Example](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-template-info-json-example.md)**


    Here are two example `template-info.json` files.

- **[ui.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-ui-json-attributes.md)**


    The `ui.json` file attributes are:

- **[variables.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-variables-json-attributes.md)**


    Named nodes, each representing a single variable. Each node contains the following attributes:

- **[org-readiness.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-org-readiness-json-attributes.md)**


    The `org-readiness.json` file attributes are:

- **[folder.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-folder-json-attributes.md)**


    The `folder.json` file attributes are:

- **[auto-install.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-auto-install-json-attributes.md)**


    The `auto-install.json` file attributes are:

- **[rules.json Example](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-rules-json-example.md)**


    Refer to this example of the `rules.json` file.

- **[rules.json Attributes](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-rules-json-attributes.md)**


    The `rules.json` file attributes are:

- **[Rules Testing with jsonxform/transformation endpoint](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-jsonxform-transformation.md)**


    Test the results of a rule before deployment by calling the `jsonxform/transformation` endpoint.

- **[VisualForce Events for Customizing the Wizard UI](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-vf-events.md)**


    This reference section explains the details of using VisualForce for customizing the Wizard user interface.
