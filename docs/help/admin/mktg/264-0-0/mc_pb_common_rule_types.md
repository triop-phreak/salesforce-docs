---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a83145930ede9bda717264481250260745a177e7dea349737c3a044f2aa975
title: Common Einstein Recommendations Rule Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_common_rule_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_common_rule_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 777b0f4490df319af263bd455724e0fd16df5619e69b36ea6606b856f5eadb96
description: To create your own algorithm, use rules in the Einstein Recommendations Rule Manager tool. A rule can override top-performing algorithms and negatively impact predictive performance, so we recommend that you use rules sparingly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Common Einstein Recommendations Rule Types

To create your own algorithm, use rules in the Einstein Recommendations Rule Manager tool. A rule can override top-performing algorithms and negatively impact predictive performance, so we recommend that you use rules sparingly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d51314e38">Scope</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d51314e41">Rule</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d51314e44">Syntax</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">
            <strong>Global Rule</strong>
          </td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">&nbsp;</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Never recommend gift cards to customers.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">ACTION Exclude where &lt;GiftCard&gt; &lt;is&gt; &lt;Y&gt;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Recommend highly rated items to users.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">ACTION Emphasize Items with &lt;Ratings&gt; &lt;Greater Than&gt;
            &lt;3&gt;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">
            <strong>Home Page Rule</strong>
          </td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">&nbsp;</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Emphasize the newest items on the home page.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">ACTION Emphasize Items with &lt;ReleaseDate&gt; &lt;Less Than&gt; &lt;30&gt;
            Days Ago</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">
            <strong>Category Page Rules</strong>
          </td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">&nbsp;</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Only recommend items with the same category as the landing page that
            the subscriber is viewing.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">ACTION Include Items with &lt;Category&gt; &lt;is&gt; &lt;Same as Reference
            Item&gt;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">
            <strong>Detail Page Rule</strong>
          </td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">&nbsp;</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Only recommend items of the same gender as the item that the
            subscriber is viewing.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">ACTION Include &lt;Gender&gt; &lt;is&gt; &lt;Same as Reference
            Item&gt;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Only recommend sale items when the subscriber views a sale
            item.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">
            <p>ATTRIBUTE &lt;isOnSale&gt; &lt;is&gt; &lt;False&gt;</p>
            <p style="margin-bottom:0;">ACTION Exclude &lt;isOnSale&gt; &lt;is&gt; &lt;True&gt;</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Exclude items based on intended age group.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">
            <p>ATTRIBUTE &lt;AgeGroup&gt; &lt;is&gt; &lt;Child&gt;</p>
            <p style="margin-bottom:0;">ACTION Exclude &lt;Inappropriate&gt; &lt;is&gt; &lt;True&gt;</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">
            <strong>Exclude items based on intended age group.</strong>
          </td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">&nbsp;</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Don’t recommend a competing brand on a detail page.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">
            <p>ATTRIBUTE &lt;Brand&gt; &lt;is&gt; &lt;Nike&gt;</p>
            <p style="margin-bottom:0;">ACTION Exclude &lt;Brand&gt; &lt;is&gt; &lt;Adidas&gt;</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e38 ">&nbsp;</td>

          <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e41 ">Only recommend items of the same brand as the item that’s being
            viewed.</td>

          <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d51314e44 ">ACTION Include &lt;Brand&gt; &lt;is&gt; &lt;Same as Reference Item&gt;</td>

        </tr>
      </tbody>
    </table>