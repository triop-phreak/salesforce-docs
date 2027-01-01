---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96db92348d820affa91a3a445fe00a538b10c76d6ec2888cc31addb20b6615e4
title: Commerce Workspace Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_workspace_consideratons.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_workspace_consideratons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e11d0b45c291918d960891ac3cf939a2fcf3f4b79a4f8b502a9121e8fa77257b
description: Commerce workspaces are dedicated to specific merchandising jobs to help with the setup and ongoing management of your B2B store. The Commerce workspace list view functions a little differently from the standard Salesforce list view. Each workspace functions specifically for the type of data it’s meant to manage, but you can accomplish some common tasks across workspaces.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Commerce Workspace Considerations

Commerce workspaces are dedicated to specific merchandising jobs to help with the setup and ongoing management of your B2B store. The Commerce workspace list view functions a little differently from the standard Salesforce list view. Each workspace functions specifically for the type of data it’s meant to manage, but you can accomplish some common tasks across workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

These are some highlights of what you can do with the Commerce workspace list view:

- View data filtered by store.
- Create cross-entity records, for example, Product, Price, and Category together.
- Select and filter cross-entity fields for columns, such as Related Lists. For example, filter products based on category assignment.
- Edit multiple records.
- Filter and search products in the Product workspace.
- Create lists.

## Important Workspace Usage Notes

- Sorting is available only in the Category workspace.
- Search your full product catalog in the Product workspace. The system searches for the term in all indexed columns, for example, all columns with text fields. You can use wildcards, operators, and reserved characters. For example, you can enter these search terms:
    - (Blue AND Shirt): Finds products with the words “blue” and “shirt” in any product field.
    - 60100\*: Finds SKUs with 60100 as the first numbers.
    - Sip\\&Go: Finds products with the name “Sip&Go.” Because the ampersand (&) character is a reserved character, insert a backslash (\\) to indicate the literal & character.
    - For information about which wildcards, operators, and reserved characters you can use in the Product Workspace search box, see [FIND {SearchQuery}](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_sosl_find.htm).
    - After two minutes, the search times out. To decrease the time required for searching, try narrowing the search term.
- In the Promotions workspace, we recommend activating and prioritizing only the promotions that you need. This improves store performance. When a customer adds products to the cart, the first 50 active manual promotions and the first 50 active automatic promotions are evaluated for the customer’s account to determine whether they apply.
- In the Customer workspace, you can assign customers to buyer groups and buyer groups to stores.

#### See Also

- [Manage Commerce Store Data with Workspaces](https://help.salesforce.com/s/articleView?id=commerce.comm_workspaces_manage.htm&release=264.0.0&type=5 "With workspace lists, you can personalize your list view to work with just the records you’re interested in for your B2B store. Customize information to show and create filtered lists. Apply bulk actions and edit entries directly in the workspace.")