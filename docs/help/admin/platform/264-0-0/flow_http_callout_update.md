---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57c7eb3e2b0dba04b0e2a72a65c61d18488de7de242330f347fb9539b348d5c1
title: Update an HTTP Callout Action Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_http_callout_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fad286d003018f9832dd618f4f82d8a45a524ae31b1351e62f903eba21de5cc1
description: To update the configuration of an HTTP callout action, edit it from the External Services page in Setup. For example, update a path URL, keys, or a JSON sample. After you create an HTTP callout action from Flow Builder, you can reuse it in another flow or across Salesforce via Apex, Einstein Bots, or quick actions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Update an HTTP Callout Action Configuration

To update the configuration of an HTTP callout action, edit it from the External Services page in Setup. For example, update a path URL, keys, or a JSON sample. After you create an HTTP callout action from Flow Builder, you can reuse it in another flow or across Salesforce via Apex, Einstein Bots, or quick actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d328116e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d328116e66 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d328116e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d328116e66 ">To create an external credential, a named credential, and an HTTP callout
              action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d328116e66 ">Customize Applications</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter External Services, and select **External Services**.
2. Locate the external service that you created with HTTP Callout in Flow Builder.
3. Click the external service name.
4. Click the dropdown menu for the operation, and select **Edit HTTP Callout Action**.
5. Update the action and the sample response.
6. Save your changes.

#### See Also

- [Configure an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_configure.htm&release=264.0.0&type=5 "HTTP Callout guides you through entering the details about the HTTP web-based service or REST API endpoint that you're connecting to. After you complete the configuration, you invoke the action in a flow. HTTP Callout assumes that you're familiar with the API that you want to call.")
- [_Salesforce Help_: Edit an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_manage_edit.htm&language=en_US)