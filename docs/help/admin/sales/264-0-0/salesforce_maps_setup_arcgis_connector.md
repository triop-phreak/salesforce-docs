---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e28e3241be46e4b44cc3754d578f09923abb728108abea66d9de69a53f49e776
title: Configure the ArcGIS Connector for Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_arcgis_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_arcgis_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78a7d4b87d5259be726cc2b89993c70c1f0e85773b88f75fd6fe3bc50e14c10
description: Connect Salesforce Maps to ArcGIS layers and data sources from your company's Esri Portal.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Configure the ArcGIS Connector for Salesforce Maps

Connect Salesforce Maps to ArcGIS layers and data sources from your company's Esri Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7746e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7746e80 ">To configure the ArcGIS Connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7746e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Maps Connector for ArcGIS integrates ArcGIS layers and data sources from your company's Esri Portal. Private ArcGIS layers require CORS (Cross-Origin Resource Sharing) allowlisting before you can use them in Salesforce Maps.

1. Log in to your ArcGIS Portal admin console.
2. Go to **Organization Settings > Security**.
3. Add your Salesforce domains to the CORS allowlist: `*.salesforce.com`, `*.force.com`, and your My Domain URL.
4. Save and test the connection in Maps.