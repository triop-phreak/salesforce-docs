---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd484fb85524a953d4b1b6c57c8fb1fa213c5c79ea40ff33a40b0de9a4499f4a
title: Delete a Copy Field Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_a_copy_field_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_copy_field_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 572fd5f56a0a0a82bc87dee6e2ae6729964c032234b3fa29d38df5cd6257d997
description: Delete a copy field enrichment to stop updating your data from Data Cloud.
products:
  - Data 360
release: "264"
---
# Delete a Copy Field Enrichment

Delete a copy field enrichment to stop updating your data from Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited </strong>Editions</td></tr></tbody></table>

You must have access as a Data Cloud user to use enrichments.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d209845e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">View Setup </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">To view a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">You must have access to the data space used in the enrichment. </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">To create or update a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">
              <p>For standard data spaces: you must have access to the data space used in the enrichment. </p>
              <p style="margin-bottom:0;">For enhanced security data spaces: for Data Cloud Data Space Management permissions, each data space
                assigned to you must have the Data Actions feature Customize permissions enabled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">To delete a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">You must have access to the data space used in the enrichment. </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">To delete enrichments: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d209845e136">Object Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e136 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e136 ">Data Action Definition object Read permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e136 ">To delete enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209845e136 ">Data Action Definition object Create, Update, and Delete permissions.</td>

          </tr>
        </tbody>
      </table>

Deleting a copy field enrichment stops updating the field with data from Data Cloud, but it doesn’t remove the field or data from your org.

1. From Setup, select **Integrations**, **Enrichments**, and then **Copy Fields**.
2. Click the name of the enrichment that you want to delete.
3. Click **Delete**.
4. To confirm that you want to delete the enrichment, click **Delete** again.

![bookmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) [Enrich Your Org with 360 Data and Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&release=264.0.0&type=5 "Add cleaned and harmonized data from across your organization to your org through Data 360 enrichments. Create related list and copy field enrichments for your record pages with data from Data 360.")