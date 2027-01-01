---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c18ab991441b7bc82051bfe61f164db84d3ef7d26a79ee03187591b0cd97af
title: Configure Default Settings for a Packaged External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_package_defaults_for_an_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_package_defaults_for_an_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c06a5f8cdc2ad14bf41e0847b1fee0d6c98bc8d11b2402dde8cfbe96c6c9b7b
description: External client apps include default values when packaged for distribution. These values show up in the policies tab on a distributed external client app and are edited by admins. If a developer configures custom values in the Settings tab of an external client app before packaging, those configurations don't affect the packaged policies. To change the policies values that are packaged with the app, configure the settings in the Package Default tab.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Default Settings for a Packaged External Client App

External client apps include default values when packaged for distribution. These values show up in the policies tab on a distributed external client app and are edited by admins. If a developer configures custom values in the Settings tab of an external client app before packaging, those configurations don't affect the packaged policies. To change the policies values that are packaged with the app, configure the settings in the Package Default tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86119e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86119e49 ">To rotate OAuth client credentials</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86119e49 ">Create, edit, and delete External Client Apps</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter External Client Apps Manager, and then select **External Client Apps Manager**.
2. Click the name of the external client app.
3. On the Package Defaults tab, click **Edit**.
4. Configure the policies values to include as defaults when the external client app is packaged.
5. Save the package default settings.