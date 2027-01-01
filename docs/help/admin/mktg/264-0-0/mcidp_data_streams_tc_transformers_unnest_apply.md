---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7f42f784fcb9a2d145bc3ab06d2ba83a0acbda02c92390c097f9072b541354d
title: MDP Apply Unnest Transformers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_tc_transformers_unnest_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_tc_transformers_unnest_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf2bdffff5a65eda986255eb6abb5f728918255bec676b91004d1877c14bbba4
description: The unnest transformer enables you to transform concatenated values into separate rows. The measurement values linked to the nested row are duplicated to each new row. For example, If there are three values, comma-separated, and one field must be broken out into individual rows of data, this transformer creates individual rows for each value in that field.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Apply Unnest Transformers

The unnest transformer enables you to transform concatenated values into separate rows. The measurement values linked to the nested row are duplicated to each new row. For example, If there are three values, comma-separated, and one field must be broken out into individual rows of data, this transformer creates individual rows for each value in that field.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Create a data stream, or edit an existing one.
4. In the **Preview Source** screen, click **Edit Transformers**.
5. In the **Add Transformers** area, next to the **Unnest Transformer**, click the blue plus icon.
6. In the **Column** field, select the column that you want to transform.
7. In the **Delimiter** field, enter the delimiter that is used in the selected column data to separate between the values to be unnested.
8. In the **Unnest Column Name** field, enter the name of the new column to be created in the file. The column specifies the number of values included in the nested row. If you want to divide the measurement values between the new rows, set a function in the mapping process that divides the measurement value by the number specified in this column.
9. To indicate which column that you want to initiate the process, select the **By Column Index** checkbox. (If necessary, you can apply multiple unnest transformers to the same column.)
10. Click **Done**.

**Example of Unnest**

Original file:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Day</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Campaign Name</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Campaign Key</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">media buy Key</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Impressions</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Clicks</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Media Cost</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">3/5/2015</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423517</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb1, mb4;mb5</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">500</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2500</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">3/5/2015</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb2, mb22, mb10;mb11</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Camp3</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">mb3,mb6;mb7,mb8;mb9</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
          </tbody>
        </table>

Unnest transformer:

![Showing details of unnest transformer on Media Buy Key](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_unnest_trans.png)

Result:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Day</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Campaign Name</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Campaign Key</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">media buy Key</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">unnest1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Impressions</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Clicks</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Media Cost</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423517</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">mb1, mb4</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">500</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">2500</p>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Camp1 </p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423517</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb5</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">500</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2500</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Camp2</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">mb2, mb22, mb10</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb11</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">mb3,mb6</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">mb7,mb8</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb9</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
          </tbody>
        </table>

If you want to divide the measurement values by the number of new rows, add a function to the measurement’s mapping. For example, for Impressions, use this formula: `csv['Impressions']/csv['unnest 1']`

You can further separate the values from the previous file by adding a second unnest transformer:

![Unnest transformer details with delimiter is comma](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_unnest_trans2.png)

Result:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
            <col style="width:11.11111111111111%">
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">Day</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Campaign Name</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Campaign Key</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">media buy Key</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">unnest1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">unnest2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Impressions</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Clicks</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Media Cost</p>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423517</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">500</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2500</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">Camp1</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">8423517</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb4</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">500</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2500</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423517</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb5</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">500</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2500</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb22</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb10</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/5/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423518</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb11</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">900</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">90</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">9000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb6</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">3/6/2015</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb7</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">3/6/2015</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb8</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">3/6/2015</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">Camp3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">8423519</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">mb9</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

              <td class="slds-cell-wrap" style="vertical-align:top;">1000</td>

            </tr>
          </tbody>
        </table>

To divide the measurement’s values, you must add the unnest2 column to the formula, for example, for Impressions: `csv['Impressions']/(csv['unnest1']*csv['unnest2']`)