---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6bb4aed8d3f1aca115d30f43411e9d74354c99b5a29ef3a7a649552e275dbce
title: Release Notes for Modern POS Version 11.6.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_6_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_6_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e14169dd94caca9ba902766fd7745edf015f081098c873f6967bdc329fc08116
description: Release notes for Modern POS Version 11.6.1, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 11.6.1

Release notes for Modern POS Version 11.6.1, including new features, bug fixes, and known issues.

## Features

For a complete list of features and related documentation updates, see the [January Build Summary (11.6.1)](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_6_1.htm&release=264.0.0&type=5 "Build summary for Modern POS version 11.56.1, including what new features and changes it contains.").

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37263e55">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37263e58">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e55 ">Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e58 ">
              <ul>
                <li>Fixed an issue where voided carts showed the same transaction ID as sales.</li>

                <li>Fixed an error where the shipping address appeared out of sync with the server after
                  updates.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e55 ">iOS 26</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e58 ">
              <ul>
                <li>Fixed a UI inconsistency affecting the filter and calendar icons.</li>

                <li>Fixed an issue where the keyboard didn’t respond correctly on some screens.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e55 ">Hardware</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e58 ">
              <ul>
                <li>Fixed the Adyen Root Certificate and profiles path URLs in the Adyen Terminal
                  troubleshooting instructions. </li>

                <li>Updated the steps for changing modes on the socket scanner.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e55 ">Miscellaneous</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37263e58 ">
              <ul>
                <li>Fixed an issue where the Return Change label text wasn’t accessible to UI tests.</li>

                <li>Fixed an issue where email and printed receipts could fail when using a finance
                  tender.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>