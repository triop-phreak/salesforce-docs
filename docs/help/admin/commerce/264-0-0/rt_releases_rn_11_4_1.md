---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c3bb6a01114bfcb1bd7c6be0957da8d1c02d0b7cacb1f9e295aec0c62bb8c9e
title: Release Notes for Modern POS Version 11.4.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_4_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_4_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 511fe828a7fa97c18ca18265d89ff104130db08beb5594cb9a76ac18b7c63b51
description: Release notes for Modern POS Version 11.4.1, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 11.4.1

Release notes for Modern POS Version 11.4.1, including new features, bug fixes, and known issues.

## Features

- New Country Support for New Zealand, Malaysia, and Singapore ([Multi-Language Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multi_language_support.htm&release=264.0.0&type=5 "POS supports multiple languages in the same country, which benefits merchants in different locales across the globe."))
- Support Item Discounts and Price Corrections with CMS Enhancements ([Applying Manual Discounts and Price Corrections in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_discounts_corrections.htm&release=264.0.0&type=5 "Efficiently manage pricing adjustments and errors at checkout using manual discounts and price corrections in the POS app. Discounts can be applied, for instance, to damaged items. You can also set checks and manager approval rules to limit the changes that associates can make. Configure these settings in CMS before using them in the POS app."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78340e68">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78340e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Fixed issue where the shipping address remained locally on the cart screen when the setAddress call failed.
                </li>

                <li>Fixed penny-difference error that blocked checkout when using store credit tender.</li>

                <li>Fixed offline void cart payload to include Color and Size details.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">Payments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Fixed forced Tap to Pay session reset when configuration is updated.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">Receipts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Japan: Resolved line wrapping and inconsistent formatting in the Detailed Sales Report.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">Product Display Page (PDP)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Corrected issue where PDP settings weren’t applied on product recommendation / You Might Like navigation.</li>

                <li>Fixed Find/Pickup In Store showing no stores when ProductID contained spaces.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">Stability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Improved app stability when triggering OfflineDownloads.</li>

                <li>Resolved a crash that occurred when reloading the layout check process.
                </li>

                <li>Fixed an issue where the app crashed in Find in Store when a store name marker was too long.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">iOS 26</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Fixed issue where the search bar gray container wasn’t visible across multiple screens.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e68 ">Miscellaneous</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d78340e71 ">
              <ul>
                <li>Fixed camera scanning behavior in Advanced Shipping Notice (ASN) Receivings.
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>