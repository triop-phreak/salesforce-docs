---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36fdcb7ab21e00e09d0a5078c7f1de87a31222a63806f5fb18582ba3e93b8285
title: Customize Your Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_customize_your_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_customize_your_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33069ad87aba19214c35b0bb6f3dcdb67becd40feea9559cdc5873b40179bb85
description: Use custom metadata types to customize columns, filters, and the logic to retrieve the data for lists.
products:
  - Consumer Goods
release: "264"
---
# Customize Your Lists

Use custom metadata types to customize columns, filters, and the logic to retrieve the data for lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Lists are used in these pages:

- The Link Tactics page for claims.
- The Manage Fund page of a promotion - tactic when fund auto-determination is deactivated for the sales organization.
- The Link Funds page of multi-fund transactions.

Use these metadata types to customize your lists:

- Query Definition
- Query Condition
- Query Parameter
- Query UI
- Query Validation

This image shows the relationship between the metadata types.

![Relationships between metadata](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/metadata_relationships.png)

- **[Create a Query Definition](https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_definition.htm&release=264.0.0&type=5)**  
    Query definition is the SOQL query, and is the parent record for the other query custom metadata type records. If you configured a dynamic data source for a multi-select picklist, use a query definition as an SOQL subquery.
- **[Create a Query Parameter](https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_parameter.htm&release=264.0.0&type=5)**  
    Query parameters are the variables used in a query condition.
- **[Create a Query Condition](https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_condition.htm&release=264.0.0&type=5)**  
    Query conditions are the logic that determines the criteria for filtering records, and represents one of the conditions in the WHERE clause of an SOQL query.
- **[Create a Query User Interface](https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_ui.htm&release=264.0.0&type=5)**  
    Query UI is the user interface (UI) that shows the grid filters.
- **[Create a Query Validation](https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_validation.htm&release=264.0.0&type=5)**  
    To perform user input validations and route the appropriate error messages to the specified component if the configured business rule is violated, create query validation.
- **[Customize the Link Tactic Page](https://help.salesforce.com/s/articleView?id=ind.tpm_customize_link_tactic_page.htm&release=264.0.0&type=5)**  
    See examples of customizing the Link Tactic page with custom metadata types and the Filtered Tactic Selection Query definition.