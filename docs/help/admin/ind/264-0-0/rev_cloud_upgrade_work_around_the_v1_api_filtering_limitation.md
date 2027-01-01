---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 746dc7472f592f4a1eba7b848f5d043dfde1e5088602b8f84e1d616954ab5576
title: Work Around the V1 API Filter Limitation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_work_around_the_v1_api_filtering_limitation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_work_around_the_v1_api_filtering_limitation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 598fef0c5ecb2a3d7cc0193b96719957b411a39b319aeabecdce31ad2e63a08b
description: If you are using indexed data for product listing and search in Product Catalog Management along with the unified catalog, a known issue affects the UsedFor field in the unified catalog. Specific filter conditions fail to run because the Product Discovery V1 APIs don't recognize empty string values (for example, UsedFor eq ‘ ‘).
products:
  - Revenue Cloud
release: "264"
---
# Work Around the V1 API Filter Limitation

If you are using indexed data for product listing and search in Product Catalog Management along with the unified catalog, a known issue affects the UsedFor field in the unified catalog. Specific filter conditions fail to run because the Product Discovery V1 APIs don't recognize empty string values (for example, UsedFor eq ‘ ‘).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125205e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125205e40 ">To update the Discover Products flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125205e40 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

In a standard unified catalog setup, you can define Service Products by setting the UsedFor field to Service Process. However, due to a limitation in the Product Discovery V1 APIs, the system currently ignores empty string filters when indexed data is enabled. As a result, when an org has Service Products (where the UsedFor field is set to “Service Process”), the system fails to filter them out during the browse catalog journey. This limitation leads to an inconsistent experience where both sellable and service-related products are shown to the user simultaneously.

To resolve the issue, either switch to V0 APIs or maintain a separate catalog for Service Products and customize the Browse Catalog Flow to filter out Service Catalog.

1. From Setup, in the Quick Find box, enter Flows and select it.
2. Open the custom Discover Products flow.
3. Click **Get Catalogs** element. From the Conditional Requirements dropdown list, select **All Conditions are Met (AND)**. Add the condition, select **Catalog Type** as the Field, **Does Not Equal** as the Operator, and **Service Process** as the Value.
4. Click **Save as New Flow**.
5. Enter a flow label and a flow API name.
6. Save and activate the flow.
    
    The indexing feature may not work as expected if the Product Variants org preference is turned on and a large number of product variants are added. If indexing fails, turn off the Product Variants org preference. This workaround is recommended for larger orgs, smaller orgs are less likely to encounter this issue.