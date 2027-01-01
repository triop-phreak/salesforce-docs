---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec5fd5afdb62cb462ea1c3f954dc67779cdd2c7f90c94a471858a60697497b86
title: Optimize Salesforce Maps Search Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_base_objects_optimize_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_base_objects_optimize_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a2c08387b0f0e543e644ac527c3379c0c9f0d88cd168f1e6d6cd2b7116ba9e9
description: Improve search performance for large data volumes by excluding rarely searched objects and choosing the appropriate search method (SOQL or SOSL).
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Optimize Salesforce Maps Search Performance

Improve search performance for large data volumes by excluding rarely searched objects and choosing the appropriate search method (SOQL or SOSL).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19387e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19387e78 ">To configure base objects:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19387e78 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Salesforce Maps search results include points of interest from your map provider, records in your plotted marker layers, and geocoded records from your configured objects. If you have a large volume of data, you can improve search performance by excluding base objects that your users don't frequently search. The search method you choose also determines how Maps queries Salesforce records.

To change how Maps queries records, [select a search method (SOQL or SOSL)](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_search_method_select.htm&release=264.0.0&type=5 "Choose how Salesforce Maps queries records. SOQL, the default, returns up to three records per object and works well for smaller datasets. SOSL returns a broader range of results (up to 100 records across the search) and performs better for large datasets.") in the Salesforce Maps global preferences.

## Exclude an Object from Search

Improve performance by excluding objects that your users don't frequently search.

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Find the Salesforce Maps package, and then click **Configure**.
3. Go to **Base Object > Edit Existing**.
4. Select the object that you want to exclude.
5. Under Advanced Options, select **Disable Global Search**.

- **[Select a Search Method for Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_search_method_select.htm&release=264.0.0&type=5)**  
    Choose how Salesforce Maps queries records. SOQL, the default, returns up to three records per object and works well for smaller datasets. SOSL returns a broader range of results (up to 100 records across the search) and performs better for large datasets.