---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85f464b6c66a92b06cf2f1b90d54f931318305e25f67be055b74e34cfa01f2b1
title: Use Expressions to Add Dynamic Data to Aura Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-expressions-aura.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-expressions-aura.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5b4a3c97c5a4b3cf7228225dd39789780179fe1b885cec8f3724b4ddf6791f0
products:
  - Experiences
---

# Use Expressions to Add Dynamic Data to Aura Sites

With expressions, you can access property values and other information to pass into a component's attributes.

An expression is any set of literal values, variables, subexpressions, or operators that can be resolved to a single value. Method calls aren’t allowed in expressions.

The expression syntax is: `{!expression}` where `expression` is a placeholder for the expression. Add expressions to content regions. Expressions aren't supported in shared regions like the header, hero, and footer sections.

Use these expressions to display the authenticated user’s information, images associated with data categories, or record information on a site page.

|Expression|Displays|
|----------|--------|
|`{!CurrentUser.name}`|Combined first and last name of the user, as displayed on the user detail page.|
|`{!CurrentUser.firstName}`|First name of the user, as displayed on the user edit page.|
|`{!CurrentUser.lastName}`|Last name of the user, as displayed on the user edit page.|
|`{!CurrentUser.userName}`|Administrative field that defines the user’s login.|
|`{!CurrentUser.id}`|Salesforce ID of the user.|
|`{!CurrentUser.email}`|Email address of the user.|
|`{!CurrentUser.communityNickname}`|Name used to identify the user in a site.|
|`{!CurrentUser.accountId}`|Account ID associated with the user. This expression displays a valid account ID for partner and customer users. For all others, it displays '000000000000000'.|
|`{!CurrentUser.effectiveAccountId}`|Account ID associated with the effective account. This expression displays a valid account ID for partner and customer users. For all others, it displays '000000000000000'.|
|`{!Global.PathPrefix}/{!DataCategory.Name}.jpg`|Image associated with the data category in a search component.|
|`{!Global.PathPrefix}/<Name of the Subfolder>/{!DataCategory.Name}.jpg`|Image associated with the data category in a subfolder in a search component.|
|`{!recordId}`|15-digit record ID on object pages.|
|`{!term}`|Expression that returns the HTML-encoded search term in the Aura-based standard search page.|

**See Also**  


-   [*LWR Sites for Experience Cloud* : Use Expressions in LWR Sites](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/advanced_expressions.htm)

