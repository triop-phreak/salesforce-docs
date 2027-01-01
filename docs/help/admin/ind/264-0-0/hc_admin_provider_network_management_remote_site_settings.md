---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1fc71acd6b0338d4ab433e08e2506027875af019dc585ca8b39a0334f17c013
title: Configure Remote Site Settings for Your DocuSign Account Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_remote_site_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_remote_site_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d35d3759b4a4e149f52fddb495ad5863067929708f8e6964c97b8eaa7ce69e
description: Before your Salesforce org interacts with an external site, you must register the site in the Remote Site Settings page, or else the interaction fails. Register your DocuSign account site.
products:
  - Health
release: "264"
---
# Configure Remote Site Settings for Your DocuSign Account Site

Before your Salesforce org interacts with an external site, you must register the site in the Remote Site Settings page, or else the interaction fails. Register your DocuSign account site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55973e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55973e66 ">To configure remote settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55973e66 ">
              <p style="margin-bottom:0;">Customize Application or Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Security, and click **Remote Site Settings**.
2. Click **New Remote Site**.
3. Enter a name and description for the DocuSign site.
4. Enter the URL for the site.
5. Ensure that **Active** is selected and save your changes.

#### See Also

- [_Salesforce Help_: Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US)