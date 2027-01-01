---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c3856181218c79a2fdd998dc13f9f7f33ce3c161adf9475e20451cba8a1e7b
title: Create a Query Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_query_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_query_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e064d0cdb35775109096a649fe3c192ce5c4c469ec1d2b1a54b2fefe3192d217
description: Query definition is the SOQL query, and is the parent record for the other query custom metadata type records. If you configured a dynamic data source for a multi-select picklist, use a query definition as an SOQL subquery.
products:
  - Consumer Goods
release: "264"
---
# Create a Query Definition

Query definition is the SOQL query, and is the parent record for the other query custom metadata type records. If you configured a dynamic data source for a multi-select picklist, use a query definition as an SOQL subquery.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73515e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73515e66 ">To create a query definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73515e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Custom Metadata Types.**
2. For Query Definitions, click **Manage Records**.
3. Click **New**.
4. Add a label and a name.
5. Select an object and a context object.
    
    For example, if you’re creating the query definition to customize the Link Tactics page of claims, select the object as Tactic, and the context object as Payment.
6. Select a sales organization.
7. To enter a fieldset, select **Is Fieldset.**
8. If you selected Is Fieldset, enter the API name of a fieldset that contains the field to add as columns in the list. If you didn’t select Is Fieldset, enter API names for fields, each one in a new line and with no white spaces.
9. Enter the name of the field that you don’t want to appear in the user interface.
10. To add further specifications, add a query footer.
    
    For example, to group the rows, add 'GROUP BY', and then add the name of the grouping criteria.
11. Save your changes.