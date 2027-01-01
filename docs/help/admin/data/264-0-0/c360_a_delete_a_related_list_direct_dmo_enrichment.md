---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60aa9f3685c5551d73875cc158a3ae5ad0dd12594f9203db577d9ae90b3c6354
title: Delete a Direct-DMO Related List Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_a_related_list_direct_dmo_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_related_list_direct_dmo_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43609bf5275db5b4442e16249c71d2a1e172c270426fb3435e0d291235853eef
description: Delete a related list enrichment that's based on a direct relationship between a DMO and a Salesforce object.
products:
  - Data 360
release: "264"
---
# Delete a Direct-DMO Related List Enrichment

Delete a related list enrichment that's based on a direct relationship between a DMO and a Salesforce object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited </strong>Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d235229e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e60 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e60 ">View Setup </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e60 ">To view a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e60 ">You must have access to the data space used in the enrichment. </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e60 ">To delete enrichments: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d235229e109">Object Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e109 ">To delete enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e109 ">Data Action Definition object Create, Update, and Delete permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e109 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235229e109 ">Data Action Definition object Read permission.</td>

          </tr>
        </tbody>
      </table>

Before you delete the DMO relationship, remove all the dynamic related lists that reference the DMO relationship.

To delete a related list enrichment:

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Edit the record page for the object that has the direct-DMO related list.
3. In the record page, delete the dynamic related list that references the DMO relationship.
4. Repeat steps 1 to 3 for every object that has the same direct-DMO related list.
5. To delete the DMO relationship, in the Data Cloud app, click **Data Model**.
6. In the Relationships tab, click **Edit**.
7. Delete the DMO relationship to the Salesforce object.

![bookmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) [Enrich Your Org with 360 Data and Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&release=264.0.0&type=5 "Add cleaned and harmonized data from across your organization to your org through Data 360 enrichments. Create related list and copy field enrichments for your record pages with data from Data 360.")