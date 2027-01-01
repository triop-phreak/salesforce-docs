---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36761e1877fceb8bc804e3c6015347d00f4b6db8cf77e40d039ac487cc15f038
title: Create a Numeric Bin in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_bin_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_bin_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0496b44e546173d6ddc4aa6ce1e36d635501a48cf88567965ad376477ea985e6
description: A numeric bin is an equal—sized container that stores data values that correspond to or fit within the bin size. Bins divide a set of data into groups of equal intervals or sizes, resulting in a systematic distribution of data. Data from any object field can be used to create a bin. Generally, numeric bins are created out of measure fields. Bins are useful in data analysis as they provide a systematic data range that allows users to organize information and discover patterns efficiently. Bins are displayed as dimensions in Tableau Semantics. You can also use bin ranges in calculated fields.
products:
  - Data 360
release: "264"
---
# Create a Numeric Bin in Tableau Semantics

A numeric bin is an equal—sized container that stores data values that correspond to or fit within the bin size. Bins divide a set of data into groups of equal intervals or sizes, resulting in a systematic distribution of data. Data from any object field can be used to create a bin. Generally, numeric bins are created out of measure fields. Bins are useful in data analysis as they provide a systematic data range that allows users to organize information and discover patterns efficiently. Bins are displayed as dimensions in Tableau Semantics. You can also use bin ranges in calculated fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3332e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3332e63 ">To create a numeric bin:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3332e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

**Use Case**: You want to plot a graph depicting sales for a range of ages from 20 to 60. Create bins for age groups and analyze sales for each age group by using the bin functionality.

1. In Data Cloud, on the Semantic Layer tab, select a data model.
2. On the Model tab, expand **Data Objects**.
3. Hover over the measure that you want to create a numeric bin for.
4. Click **Create** and then select **Numeric Bin**.
    
    ![Create Numeric Bin](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Object_Bin.png)
5. In the **Create Numeric Bin** window enter these details.
    
    ![Information fields in the Create Numeric Bin screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Object_Bin_Details.png)
    
    1. Enter a name, API name, and an optional description.
        
        The field’s Maximum Value and Minimum Value are automatically displayed.
    2. Enter the bin size. This value splits the numeric data into equally sized groups.
6. To preview the bin, click **Preview Bins**.
    
    The bin field and bin count (the number of values that fall into that specific bin) are displayed in table format.
7. Save the bin.
    
    After the bin is saved, it appears as a field under the object within Tableau Semantics. You can query the field with the Tableau Semantics Query Generator.