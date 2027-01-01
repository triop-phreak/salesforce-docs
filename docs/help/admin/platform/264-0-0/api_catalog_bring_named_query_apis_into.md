---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89523fcfe8c601b0baf689aeceab868abd12e5946d2149107717d7aa635ba877
title: Bring Named Query APIs into API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_bring_named_query_apis_into.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_bring_named_query_apis_into.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb143055d84031086061bc908546d3a5f53016dc1c8491d36fdc37fba8b0b7da
description: Named Query APIs are automatically shown in API Catalog when you create them in Salesforce. This makes them more discoverable by others and makes it easy for admins to activate agent actions for these APIs.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Bring Named Query APIs into API Catalog

Named Query APIs are automatically shown in API Catalog when you create them in Salesforce. This makes them more discoverable by others and makes it easy for admins to activate agent actions for these APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116511e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116511e66 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116511e66 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116511e66 ">To bring Named Query APIs into API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116511e66 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

API information brought into API Catalog must meet schema and governance requirements.

- Schema definitions
- Schema update requirements

APIs brought into API Catalog must meet the External Services system limits. If you reach system limits, remove APIs that you no longer need.

Save a Named Query API in Setup or deploy Named Query API metadata to Salesforce.

The save or deploy automatically adds your Named Query API to your API catalog.

#### See Also

- [_Developer Documentation_: Create Actions from Named Query API](https://developer.salesforce.com/docs/einstein/genai/guide/agent-namedquery.html)
- [System Limits](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_limits.htm&language=en_US)
- [Schema Definitions](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_definition.htm&language=en_US)
- [Schema Update Support](https://help.salesforce.com/s/articleView?id=platform.external_services_appendix_update_schema.htm&language=en_US)
- [Manage External Services](https://help.salesforce.com/s/articleView?id=platform.external_services_view_edit.htm&language=en_US)