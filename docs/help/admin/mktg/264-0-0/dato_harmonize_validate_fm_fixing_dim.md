---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b3d01bc3d3a51ccebde1d66e7ced373b956f2a8a5c8382815d0e6fe67a0eb7d
title: Modify Harmonized Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_validate_fm_fixing_dim.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_validate_fm_fixing_dim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 653b51c9fec336145e064fd24db370b359044221b4c2968d060a42deb986c6c8
description: If after applying fixes to a harmonized dimension the setup changes by deleting a pattern or adding or removing a dimension, future fixes aren’t saved.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Modify Harmonized Dimension

If after applying fixes to a harmonized dimension the setup changes by deleting a pattern or adding or removing a dimension, future fixes aren’t saved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59059e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59059e38 ">To use Fix &amp; Maintain:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59059e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

For example, you have a harmonized dimension called Market that is made up from Media Buy and Campaign. You apply fixes to Market, and later decide a Media Buy pattern no longer feeds the Market harmonized dimension so you remove Media Buy. Removing Media Buy changes the harmonized dimension, and any new fixes made to the harmonized dimension Market aren’t saved.

1. From the **Connect & Mix** tab, select **Harmonization Center**, and then **Fix & Maintain**.
2. Hover over the entity to correct, and click **Fix**.
3. In the **Fixed** tab, copy and save your fixed report.
4. Hover over the selected harmonized dimensions and click **Delete Fixes**.
5. Apply the fixes in the **Needs Fixing** tab or by importing an exception report.