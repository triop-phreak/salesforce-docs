---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609b1cb0563bc60d94721896d1e1d717274b8b6d561e48d0439f56f259d21953
title: Give Users API Access in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_token_api_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bfa66deee40ecb0a292bf061dae89447718a0004632cde6fba40edb7ecc8a6e
description: An API token is required to perform actions via the Intelligence API. An admin must enable API access for a user to generate a token.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Give Users API Access in Marketing Cloud Intelligence

An API token is required to perform actions via the Intelligence API. An admin must enable API access for a user to generate a token.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98430e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98430e38 ">To give users API access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98430e38 ">Admin with Manage Users permissions</td>

          </tr>
        </tbody>
      </table>

1. To the right of the navigation bar, click the dropdown arrow and select **Manage Users**.
2. Select the user, and click the pencil icon.
3. Under Permissions, select the type of access allowed for this user.
    
    - Enable API Access—The user can access an external service account. When enabled, the license model is enforced and validated. If you disable access, the Token API is automatically deactivated.
    - API Access Only—The user can’t generate a token. Only an account admin with the Manage Users permission can generate the user’s external token.