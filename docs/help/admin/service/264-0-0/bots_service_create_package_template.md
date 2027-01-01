---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a845b4e04b0d384924b194ff15b766785d26f3a59cb251b1c3d504417e3b5d93
title: Package an Einstein Bot Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_create_package_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_create_package_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 157b2966c0490f8639bef419787de2342a21e772c58b40842aba1a6a50aad2de
description: Create a managed package to share your bot templates between orgs or on AppExchange.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Package an Einstein Bot Template

Create a managed package to share your bot templates between orgs or on AppExchange.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49614e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49614e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49614e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Bot templates are supported for standard bots. You can’t create a template from a bot with transfer action dialog steps or Einstein Intent Sets. Instead, create another version of your bot without the transfer action dialog steps or Einstein Intent Sets. To include intent data in a bot template, add utterances manually to your bot. See [Import Intent Data to a Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_import_bot.htm&release=264.0.0&type=5 "Importing Intent Data is a simple way to add utterances into your bot. You can only upload intent data to dialogs with Intent Enabled, which creates an intent name to relate to the utterances.").

When creating a managed package, you can choose to create a first- or second-generation managed package. To understand the difference between these approaches, see [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

To create a first-generation managed package, see [Create a Package](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/creating_packages.htm) in the First-Generation Managed Packaging Developer Guide. To create a second-generation managed package, see [Before You Create a Second-Generation Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_before.htm) in the Second-Generation Managed Packaging Developer Guide.

1. To create a package, choose a packaging type and follow the corresponding guide.
2. Add your bot template.
3. If you’re including variables, entities, Flows, or custom Apex code, add them to the package.