---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f3c72573786aa604eb006ac05f6d5fdb4a6ff85b7e5e91b09711af874fef831
title: MDP Classification Rule Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_classify_configure_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_classify_configure_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d30cb0e9851ee420bcfce6af4e200bbb7b89cc980d15a6871a21c7dfcd8a30f5
description: This table shows how configuration types affect data classification and what happens when data is classified.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Classification Rule Example

This table shows how configuration types affect data classification and what happens when data is classified.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d17231e42">Datorama Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17231e45">Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17231e48">&nbsp;</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17231e53">Dimension Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17231e56">Key Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17231e59">Match Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17231e62">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dimension Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e42 d17231e53 ">‘Facebook’</td>

            <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e42 d17231e56 ">‘Facebook Ads’</td>

            <td data-label="Match Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e45 d17231e59 ">Exact Match</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e48 d17231e62 ">Not Classified</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e42 d17231e53 ">‘Facebook’</td>

            <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e42 d17231e56 ">‘Facebook Ads’</td>

            <td data-label="Match Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e45 d17231e59 ">Key Contains Dimensions</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e48 d17231e62 ">Classified</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e42 d17231e53 ">‘Facebook’</td>

            <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e42 d17231e56 ">‘Facebook Ads’</td>

            <td data-label="Match Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e45 d17231e59 ">Dimension Contains Key</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d17231e48 d17231e62 ">Not Classified</td>

          </tr>
        </tbody>
      </table>

## Match Types:

Exact Match

If the Dimension Value is **Facebook** and the Key Value is **Facebook Ads**, then classification can’t take place because there’s no full match.

Key Contains Dimension

If the Dimension Value is **Facebook** and the Key Value is **Facebook Ads**, classification takes place.

Dimension Contains Key

If the Dimension Value is **Facebook** and the Key Value is **Facebook Ads**, then case classification doesn’t take place.