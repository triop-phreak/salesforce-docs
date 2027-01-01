---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526c815d43ec94f6a0fefd38bc50e1d8c1a650098348f4194bb5846178aecb95
title: Release Notes for Modern POS Version 11.6.2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_6_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_6_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ad384155386e355a9f4015bb5e6fce3326d832fcc8fd4cd31525479a41ede6e
description: Release notes for Modern POS Version 11.6.2, including new features, bug fixes, and known issues. This release supersedes all of the previous releases including 11.6.1. The exact release version is 11.6.2 r27505 (SP). This release is identical to 11.6.1 with fixes related to gift card returns, card financing rewards, and custom IPA build crashes.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 11.6.2

Release notes for Modern POS Version 11.6.2, including new features, bug fixes, and known issues. This release supersedes all of the previous releases including 11.6.1. The exact release version is 11.6.2 r27505 (SP). This release is identical to 11.6.1 with fixes related to gift card returns, card financing rewards, and custom IPA build crashes.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166118e55">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166118e58">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e55 ">Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e58 ">
              <ul>
                <li>Fixed an issue where voided carts showed the same transaction ID as sales.</li>

                <li>Fixed an error where the shipping address appeared out of sync with the server after
                  updates.</li>

                <li>[11.6.2] Fixed an issue that blocked returns to gift card tender when a direct gift card integration was configured.</li>

                <li>[11.6.2] Resolved an issue where rewards could not be retrieved in the card financing flow, even when rewards were available.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e55 ">iOS 26</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e58 ">
              <ul>
                <li>Fixed a UI inconsistency affecting the filter and calendar icons.</li>

                <li>Fixed an issue where the keyboard didn’t respond correctly on some screens.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e55 ">Hardware</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e58 ">
              <ul>
                <li>Fixed the Adyen Root Certificate and profiles path URLs in the Adyen Terminal
                  troubleshooting instructions. </li>

                <li>Updated the steps for changing modes on the socket scanner.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e55 ">Miscellaneous</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166118e58 ">
              <ul>
                <li>[11.6.2] Fixed a crash that occurred in builds distributed through custom IPA channels.</li>

                <li>Fixed an issue where the Return Change label text wasn’t accessible to UI tests.</li>

                <li>Fixed an issue where email and printed receipts could fail when using a finance
                  tender.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>