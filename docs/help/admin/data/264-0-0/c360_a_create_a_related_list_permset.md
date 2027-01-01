---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adaf4bf2f76d9c313f1f6e1fa007db783e905905177c257ccd926002de4598d2
title: Create a Permission Set for a Related List Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_related_list_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e51b3e0aecd823dbbea9c803dd1aaa7ad3de0e93f6df8a1c3ae1d3db47dc8009
description: Control which users can see a related list enrichment by assigning them to a permission set that has access to the Data Cloud data space.
products:
  - Data 360
release: "264"
---
# Create a Permission Set for a Related List Enrichment

Control which users can see a related list enrichment by assigning them to a permission set that has access to the Data Cloud data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Queries that Salesforce users make against Data Cloud data can impact your billing. Before you enable broad access, review your Data Cloud allocation and usage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54840e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">View Setup </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">To view a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">
              <p style="margin-bottom:0;">You must have access to the data space used in the enrichment. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">To create or update enrichments: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">To view the related list</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e72 ">
              <p style="margin-bottom:0;">You have access through the Data Cloud. </p>
              <p style="margin-bottom:0;">User permission set to the data
                space</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54840e135">Object Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e135 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e135 ">Data Model Objects object Read permissions</td>

          </tr>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e135 ">To create or update enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54840e135 ">Data Model Objects object Create, Update, and Delete</td>

          </tr>
        </tbody>
      </table>

1. Create a permission set, or use an existing permission set. In policy-based governance orgs, any cloned or custom permission set must be manually enrolled in the data governance policy via **Data Cloud Setup –> Data Space Management** after creation.
2. Give your permission set access to the data space that your enrichment queries data from.
    1. In your CRM org, in Setup, search for and select **Permission Set**s.
    2. Select a permission set.
    3. For Apps, select **Data Cloud Data Space Management**.
    4. Under Data Spaces, click **Edit**.
    5. Enable the data space that your enrichment queries data from, and click **Save**.
3. Allow controlled by parent queries.
    
    1. Select your permission set.
    2. For Apps, select **Data Cloud Data Space Management.**
    3. Select the data space.
    4. Under User Data Access Level for This Data Space, select the options to allow controlled by parent access.
    5. Save your work.
    
    ![An example image showing the permission set with only control by parent enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/EnrichmentPermissionSet.png)
4. Assign your permission set to users so that they can view your related list.