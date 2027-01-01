---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d3d799cc8c9863c60954cbbf75b1ec5a7955c44c52595971a01aedaf619a36
title: Manage HTTP Callout Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_http_callout_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1947aa509bd7a83d34fbff96dace905b6ac7a9f6fe79429f0adf163f0913bedf
description: When you create an HTTP Callout action in a flow, Flow Builder creates an external service object and an invocable action object. Anyone with permissions in your org can reuse the invocable action in Flow Builder and across Salesforce.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Manage HTTP Callout Actions

When you create an HTTP Callout action in a flow, Flow Builder creates an external service object and an invocable action object. Anyone with permissions in your org can reuse the invocable action in Flow Builder and across Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d337623e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337623e63 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337623e63 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337623e63 ">To create an external credential, a named credential, and an HTTP callout
              action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337623e63 ">Customize Applications</td>

          </tr>
        </tbody>
      </table>

To update flow-specific input values of an HTTP Callout action, edit the respective Action element from the Flow Builder canvas. For example, update a query parameter value from the respective Action element.

- **[Update an HTTP Callout Action Configuration](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_update.htm&release=264.0.0&type=5)**  
    To update the configuration of an HTTP callout action, edit it from the External Services page in Setup. For example, update a path URL, keys, or a JSON sample. After you create an HTTP callout action from Flow Builder, you can reuse it in another flow or across Salesforce via Apex, Einstein Bots, or quick actions.
- **[Change the Named Credential for an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_different_named_credential.htm&release=264.0.0&type=5)**  
    To select a different named credential for an HTTP Callout action after the action is created, update the action from the External Services page in Setup.
- **[Delete an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_delete.htm&release=264.0.0&type=5)**  
    To delete an HTTP Callout action, you delete the external service registration record. If an external service registration and HTTP Callout action are referenced in any flows, you can’t delete them.