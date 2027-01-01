---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82bebc79b853ed18da819927eb141228b2282b36e0d059f2c1fc76e6eb410860
title: Change the Named Credential for an HTTP Callout Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_http_callout_different_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_different_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8006851f03e87820fcf697f3f4b5ef1a4b9242e827a3cca0fc7c8230f41ec9e9
description: To select a different named credential for an HTTP Callout action after the action is created, update the action from the External Services page in Setup.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Change the Named Credential for an HTTP Callout Action

To select a different named credential for an HTTP Callout action after the action is created, update the action from the External Services page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d204769e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204769e66 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204769e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204769e66 ">To create an external credential, a named credential, and an HTTP callout
              action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204769e66 ">Customize Applications</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter External Services, and select **External Services**.
2. Locate the external service that you created with HTTP Callout in Flow Builder.
3. Click the arrow in the service’s Actions column, and select **Edit**.
4. Select a Named Credential from the **Select a Named Credential** dropdown list.
5. Click **Save & Next**.
6. From Select operations, confirm that the invocable action’s operation is selected, and click **Next**.
7. From External Service actions, click **Done**.

#### See Also

- [_Salesforce Help_: Edit an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_manage_edit.htm&language=en_US)