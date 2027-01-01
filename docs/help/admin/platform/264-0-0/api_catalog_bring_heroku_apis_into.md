---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c5892e298c19fe1981639b74bb7e5c01e558445c66d80bbbd6e5f6451fea19a
title: Bring Heroku APIs into API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_bring_heroku_apis_into.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_bring_heroku_apis_into.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de105016a0540e446a5e73b3be20915e6abce1f9738a1a416cfca119d337d4b7
description: Publishing your Heroku APIs into Salesforce automatically adds them to your org’s API catalog. Heroku APIs shown in your catalog are available as a Heroku action type that you can use to create a custom agent action.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Bring Heroku APIs into API Catalog

Publishing your Heroku APIs into Salesforce automatically adds them to your org’s API catalog. Heroku APIs shown in your catalog are available as a Heroku action type that you can use to create a custom agent action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49829e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49829e68 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49829e68 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49829e68 ">To bring Heroku APIs into API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49829e68 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Publish Heroku APIs into Salesforce. See [_Heroku Documentation_: Heroku AppLink](https://devcenter.heroku.com/articles/heroku-applink#publish-your-app).

The Heroku publish brings the APIs into your API catalog and generates the External Service registration, named credential, external credential, and permission set. The publish activates all operations available with the Heroku API and doesn’t require user selection.

If you reach system limits during the publish, remove APIs that you no longer need. See [Remove APIs from API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_remove_apis.htm&release=264.0.0&type=5 "You can remove entire APIs from API Catalog for all supported sources. You can also remove specific MuleSoft API versions. Keep your catalog current to use the latest APIs, including their associated actions.").

#### See Also

- [System Limits](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_limits.htm&language=en_US)
- [Schema Definitions](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_definition.htm&language=en_US)
- [Schema Update Support](https://help.salesforce.com/s/articleView?id=platform.external_services_appendix_update_schema.htm&language=en_US)
- [Manage External Services](https://help.salesforce.com/s/articleView?id=platform.external_services_view_edit.htm&language=en_US)