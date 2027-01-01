---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa2b58a68066cedf56587d390f4b45ad5cb518c59809b2eb66d67fe99adc421
title: Use Expressions to Add Dynamic Data to LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/advanced-customizations/advanced-expressions.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-expressions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 411e6718b37341f4331c73eac47ccabae6bb359000efea4271cc412267667797
products:
  - Experiences
---

# Use Expressions to Add Dynamic Data to LWR Sites

With expressions, you can make calculations and access property values and other data from Salesforce or content from Salesforce CMS to pass into a component’s attributes. Use expressions for dynamic output or for passing values into components by assigning them to attributes.

An expression is any set of literal values, variables, subexpressions, or operators that can be resolved to a single value. Method calls aren’t allowed in expressions.

The expression syntax is: `{!expression}` where `expression` is a placeholder.

## Data Binding Expressions

Use these expressions to bind data from Salesforce or content from Salesforce CMS to your LWR site and dynamically populate content. The expressions work in the following instances.

-   In any field in a data-bound component, such as Banner, Card, Grid, or Tile
-   In an HTML Editor component that’s nested within a data-bound component or placed on a CMS content page or a record detail page
-   In a Rich Content Editor component that’s nested within a data-bound component or placed on a CMS content page or a record detail page (excludes the expression `{!cmsMedia.contentKey}`)

Here’s an example of an HTML Editor component where we want to show an image in the banner.

![HTML Editor with the img src expression](https://developer.salesforce.com/media/exp-cloud-lwr/html_editor_expressions.png)

When the page loads on the live site, the relevant value replaces the expression.

![Banner showing the image rendered by the expression used in HTML Editor](https://developer.salesforce.com/media/exp-cloud-lwr/rendered_expession.png)

|Expression|Description|Supported Pages and Components|
|----------|-----------|------------------------------|
|`{!Item.field}`|Gets the data for the field on the current bound data.|Component properties that can be bound to data from Salesforce or to content from Salesforce CMS|
|`{!Item.field._rawValue}`|Gets the raw value for the data field.|Component properties that can be bound to data from Salesforce|
|`{!Item.field._displayValue}`|Gets the formatted and localized value for the data field.|Component properties that can be bound to data from Salesforce|
|`{!Item._detailURL}`|Gets the URL of a Salesforce CMS data item.|Component properties that can be bound to content from Salesforce CMS, including a CMS content page|
|`{!Label.namespace.name}`|Defines the label’s localized value when you specify labels in Experience Builder.|First, create a translated custom label in Salesforce Setup. For more information, see [Translate Custom Labels](https://help.salesforce.com/s/articleView?id=cl_translate_edit.htm&language=en_US&type=5). Then, use the label expression in any Experience Builder component that has a text field to see the localized label.|
|`{!cmsMedia.contentKey}`|Gets the URL of a Salesforce CMS image.|The HTML Editor component on any page in an enhanced LWR site. Unsupported in non-enhanced LWR sites.|

## Other Expressions

Use other expressions to query parameters, resolve the correct `basePath` for a site, or to leverage user fields in expressions.

|Expression|Description|Supported Pages and Components|
|----------|-----------|------------------------------|
|`{!Route.param}`|Gets a query parameter from the URL.|<ul><li>All pages</li><li>Out-of-the-box and custom components with string properties</li><li>HTML Editor</li><li>Rich Content Editor</li></ul>|
|`{!param}`|Gets a parameter value from a URL where `:` precedes the parameter. For example, gets `{!term}` from the `/global-search/:term` URL.|<ul><li>All pages with a dynamic parameter in their URL</li><li>Out-of-the-box and custom components with string properties</li><li>HTML Editor</li><li>Rich Content Editor</li></ul>|
|`{!Site.basePath}`|Resolves to the basePath of the LWR site.|<ul><li>All pages</li><li>Out-of-the-box and custom components with string properties</li><li>HTML Editor</li><li>Rich Content Editor</li></ul>|
|`{!User.userId}`|Resolves to the Salesforce ID of the user.|<ul><li>All pages</li><li>Out-of-the-box and custom components with string properties</li><li>HTML Editor</li><li>Rich Content Editor</li></ul>|
|`{!User.isGuest}`|Returns TRUE or FALSE based on whether the user is a guest user.|<ul><li>All pages</li><li>Out-of-the-box and custom components with string properties</li><li>HTML Editor</li><li>Rich Content Editor</li></ul>|
|`{!User.Record.<User sObject Field>}`|Resolves to the value of a Salesforce User Object’s field.|<ul><li>All pages</li><li>Out-of-the-box and custom components with string properties</li><li>HTML Editor</li><li>Rich Content Editor</li></ul>|

-   When you use the `{!param}` or `{!Route.param}` expression in the HTML Editor or Rich Content Editor components, some HTML special characters are escaped, or replaced with different values, for security purposes. These characters include `<`, `>`, and `&`.
-   LWR sites don’t support expressions that display authenticated user information and start with `{!CurrentUser.`
-   Expressions with user data are resolved for Rich Content Editor only on Preview and Published sites.
-   When binding User data, you can access all the User sObject fields by using the `{!User.Record.<User sObject Field>}` expression. You can also use the `{!User.Commerce.<Commerce Field>}` expression to access user data related to Commerce in sites built using the Commerce templates. For more information, see [Expressions in Commerce Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components_expressions.htm).

**See Also**  


-   [*Experience Cloud Developer Guide* : Use Expressions in Aura Sites](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_expressions_aura.htm)

