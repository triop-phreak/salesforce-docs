---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bcf9f2f1bfa8785fb324891ff01c989ea5c07368cdbc8208bc2d0f870bd6e5c
title: CLI Modeler Plugin Authentication Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cli_auth_limitation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cli_auth_limitation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61ed33b75263cc1e18f90b3f432a9f6baf811359d69857eee4ea937dd683cd75
description: When you authenticate or open the browser simulator using the Visual Studio Code-based Salesforce CLI Modeler plugin, two login limitations can cause the Proof Key for Code Exchange (PKCE) authorization-code flow to fail. Configure your org and workspace settings as described here to ensure successful authentication.
products:
  - Consumer Goods
release: "264"
---
# CLI Modeler Plugin Authentication Limitations

When you authenticate or open the browser simulator using the Visual Studio Code-based Salesforce CLI Modeler plugin, two login limitations can cause the Proof Key for Code Exchange (PKCE) authorization-code flow to fail. Configure your org and workspace settings as described here to ensure successful authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d35576e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35576e70 ">To update My Domain settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35576e70 ">Customize Application OR System Administrator</td>

          </tr>
        </tbody>
      </table>

## Resolve Cookie Redirection Limitation

When you enable require first-party use of Salesforce cookies in your org, Salesforce inserts a cross-domain redirect (`my.salesforce.com` to `file.force.com`) during the Modeler login flow. This handoff relies on third-party cookie handling in the browser, which can fail and return a generic error (OAUTH\_APPROVAL\_ERROR\_GENERIC, underlying invalid\_grant or expired authorization code).

Follow these steps to resolve this limitation:

1. From Setup, enter My Domain in the Quick Find box, and select **My Domain**.
2. Under Routing and Policies, locate the Cookies section.
3. Deselect **Require First-Party Use of Salesforce Cookies**.
4. Save your changes.

## Resolve Custom Domain Link Limitation

When you start a login or test connection, Modeler opens an authentication popup with a Use Custom Domain link. If you select this link during authentication, it can pin the authorization request and token exchange to different hosts and cause the login flow to fail.

Follow these steps to resolve this limitation:

1. Don't select **Use Custom Domain** in the login popup.
2. Instead, configure your org's My Domain in your Modeler workspace configuration file (config.json): set the `sfSubDomainURL` property to your org's My Domain URL.
3. Save config.json, and authenticate again.