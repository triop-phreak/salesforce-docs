---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9dc16fddec8fd3e5c7e939d96969e359f957234def98c959475860c564269c2
title: Delete a Related List Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_a_related_list_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_related_list_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79289db02d0a888fe95ab6b91e5a3c229cd512efa4757160460e5bcdcd45b508
description: Delete a related list enrichment so that data from Data 360 can’t be queried.
products:
  - Data 360
release: "264"
---
# Delete a Related List Enrichment

Delete a related list enrichment so that data from Data 360 can’t be queried.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d131650e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e63 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e63 ">View Setup </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e63 ">To view a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e63 ">You must have access to the data space used in the enrichment. </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e63 ">To delete enrichments: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d131650e112">Object Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e112 ">To delete enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e112 ">Data Action Definition object Create, Update, and Delete permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e112 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131650e112 ">Data Action Definition object Read permissions.</td>

          </tr>
        </tbody>
      </table>

Before you delete the enrichment, remove the enrichment from the Contact or Lead record page using Page Layout Editor.

Deleting a related list enrichment means that the related list component for the enrichment can’t retrieve data from Data 360.

1. From the Contact or Lead object management settings, select **Data Cloud Related Lists**.
2. Click the name of the enrichment that you want to delete.
3. Click **Delete**.
4. To confirm that you want to delete the enrichment, click **Delete** again.

![bookmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) [Enrich Your Org with 360 Data and Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&release=264.0.0&type=5 "Add cleaned and harmonized data from across your organization to your org through Data 360 enrichments. Create related list and copy field enrichments for your record pages with data from Data 360.")