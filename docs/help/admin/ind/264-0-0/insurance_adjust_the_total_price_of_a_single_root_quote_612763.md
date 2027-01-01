---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e76cb3bb671e5117433d49b906ccec937132e723d052967e95de1fd22ccbf26
title: Adjust the Total Price of a Single Root Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_adjust_the_total_price_of_a_single_root_quote_612763.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_adjust_the_total_price_of_a_single_root_quote_612763.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265658d14ef17088ccaeaf1615a8e5933d3295a2e1c0887723a6a3213d4eca7a
description: With the Vlocity Manual Pricing component, users can adjust the total price of a single root quote manually. When they enter price adjustments, the quote automatically refreshes to show the adjustment amount and the updated price in real time.
products:
  - Insurance
release: "264"
---
# Adjust the Total Price of a Single Root Quote

With the Vlocity Manual Pricing component, users can adjust the total price of a single root quote manually. When they enter price adjustments, the quote automatically refreshes to show the adjustment amount and the updated price in real time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Users can’t adjust the total price for multi-root quotes.

1. On the Quote page, add the Vlocity Manual Pricing component.
    1. On a quote, click the Setup menu and select Edit Page.
    2. Click the right sidebar, then click **Add Tab**.
    3. Click the new tab and enter label values.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">Tab Label</strong>
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <kbd>Custom</kbd>
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">Custom Label</strong>
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <kbd>Adjustments</kbd>
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>
    4. Find the Vlocity Manual Pricing Component, then drag it to the new Adjustments tab.
2. On a root product, add adjustment attributes.
    1. On a product, click the Attributes tab, then click New in the right sidebar or under the attribute list.
    2. Enter attribute values.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">Value Data Type</strong>
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">For value, enter <kbd>Adjustment</kbd>. For data
                        type, enter <kbd>Single Value</kbd>,
                        <kbd>Slider</kbd>, or <kbd>Equalizer</kbd>
                        based on how users enter adjustments for this attribute.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">Adjustment Units</strong>
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;"><kbd>Currency</kbd> or
                        <kbd>Percentage</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">
                        <strong class="uicontrol">Adjustment Comments</strong>
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;"><kbd>Required</kbd>,
                        <kbd>Optional</kbd>, or <kbd>Not
                          Used</kbd>, based on whether users enter descriptive
                        information about price adjustments.
                      </p>
                    </td>

                  </tr>
                </tbody>
              </table>

When users view quotes on a product, they can enter price adjustments for each adjustment attribute.