---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e079893179c7ed009b44c5b4be25dfb67104cce5e6f07e76345af3ef9eeea594
title: Classification Rule Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_classify_configure_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_classify_configure_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4aebb4c8a54aea1a0dd2841807bef48d7eabc10ae3509fc96eb7966b9fd32d8
description: This table shows how configuration types affect data classification and what happens when data is classified.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Classification Rule Example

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d57663e42">Marketing Cloud Intelligence Data</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d57663e45">Configuration</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57663e51">Dimension Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57663e54">Key Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57663e57">Match Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57663e60">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dimension Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e42 d57663e51 ">‘Facebook’</td>

            <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e42 d57663e54 ">‘Facebook Ads’</td>

            <td data-label="Match Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e45 d57663e57 ">Exact Match</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e45 d57663e60 ">Not Classified</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e42 d57663e51 ">‘Facebook’</td>

            <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e42 d57663e54 ">‘Facebook Ads’</td>

            <td data-label="Match Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e45 d57663e57 ">Key Contains Dimensions</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e45 d57663e60 ">Classified</td>

          </tr>
          <tr class="">
            <td data-label="Dimension Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e42 d57663e51 ">‘Facebook’</td>

            <td data-label="Key Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e42 d57663e54 ">‘Facebook Ads’</td>

            <td data-label="Match Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e45 d57663e57 ">Dimension Contains Key</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d57663e45 d57663e60 ">Not Classified</td>

          </tr>
        </tbody>
      </table>

## Match Types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Exact Match</strong></td><td class="slds-cell-wrap">If the Dimension Value is <strong class="uicontrol">Facebook</strong> and the Key Value is <strong class="uicontrol">Facebook Ads</strong>, then classification can’t take place because there’s no full match.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Key Contains Dimension</strong></td><td class="slds-cell-wrap">If the Dimension Value is <strong class="uicontrol">Facebook</strong> and the Key Value is <strong class="uicontrol">Facebook Ads</strong>, classification takes place.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Dimension Contains Key</strong></td><td class="slds-cell-wrap">If the Dimension Value is <strong class="uicontrol">Facebook</strong> and the Key Value is <strong class="uicontrol">Facebook Ads</strong>, then case classification doesn’t take place.</td></tr></tbody></table>