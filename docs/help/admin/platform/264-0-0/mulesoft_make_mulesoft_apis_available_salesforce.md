---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 722f1d09584d035eb523b6de3e4fe589b08ce5658928dc6dec19a430686bce95
title: Enable API Catalog Support for MuleSoft APIs and MCP Servers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/mulesoft_make_mulesoft_apis_available_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.mulesoft_make_mulesoft_apis_available_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8f716eb6ef50b1b09e41cb7bc6b8a659c2a7d25870f445c5788bded547cb1ea
description: Let API Catalog sync MuleSoft APIs and MCP servers from Anypoint Platform. Salesforce admins can then use API Catalog to activate actions for MuleSoft APIs and allow tools for MuleSoft MCP servers to use in Agentforce.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable API Catalog Support for MuleSoft APIs and MCP Servers

Let API Catalog sync MuleSoft APIs and MCP servers from Anypoint Platform. Salesforce admins can then use API Catalog to activate actions for MuleSoft APIs and allow tools for MuleSoft MCP servers to use in Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27622e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27622e72 ">To enable Einstein in MuleSoft Anypoint Platform:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27622e72 ">MuleSoft Anypoint Platform permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter MuleSoft, and then select **MuleSoft**.
2. Select **Anypoint Platform Setup**.
3. In Your connected Anypoint Platform Organization, click **View Connection Info**.
4. If you aren't the Anypoint Platform admin, contact your Anypoint Platform admin to request to turn on MuleSoft support for API Catalog. If you are the Anypoint Platform admin, in Connection to MuleSoft Anypoint Platform, click **Go to Anypoint Platform** and then follow the steps in [_MuleSoft Documentation_: Enabling API Catalog](https://docs.mulesoft.com/access-management/enabling-api-catalog).

#### See Also

- [API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog.htm&language=en_US)
- [MuleSoft Documentation: Connecting a Trusted Salesforce Organization to Anypoint Platform](https://docs.mulesoft.com/access-management/connecting-salesforce-orgs)