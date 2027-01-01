---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbdbc29c196e0b971fbd7638f77cf5dbe6f4943606be83df92605d7bf5731c58
title: Use Your Customer ID as a Party Identifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_use_your_own_customerid_as_party_identifier.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_use_your_own_customerid_as_party_identifier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 600ca8616fa52abb4d1ac64d072bbc53a98b76e324163b7bd9276d1a0088926c
description: By default, the Marketing Cloud Personalization bundle maps the Profile ID to the Data 360 Individual ID. Personalization also connects the Salesforce Marketing Cloud contact key to the party identification number. To unify profiles for identity resolution, use your own Customer ID as the party identifier in Marketing Cloud Personalization and Data 360.
products:
  - Data 360
release: "264"
---
# Use Your Customer ID as a Party Identifier

By default, the Marketing Cloud Personalization bundle maps the Profile ID to the Data 360 Individual ID. Personalization also connects the Salesforce Marketing Cloud contact key to the party identification number. To unify profiles for identity resolution, use your own Customer ID as the party identifier in Marketing Cloud Personalization and Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d172721e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172721e61 ">To map data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172721e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Select the mapping between Salesforce Marketing Cloud Contact Key and Party Identification.IdentificationNumber, and click **Delete**.
2. Map your party identifier (for example, External User ID) to Party Identification.IdentificationNumber. Ensure that the External User ID contains the customer’s unique party identifiers.
    
    ![MCP mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_mcp_mapping.png)

#### See Also

- [_Salesforce Help_: Marketing Cloud Personalization Bundle Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_interaction_studio_bundle_mappings.htm&release=264.0.0&type=5 "When creating a data stream in Data Cloud using a Marketing Cloud Personalization (formerly Interaction Studio) starter bundle, the system creates standard mappings for you.")