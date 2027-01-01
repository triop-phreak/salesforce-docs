---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e082a4990bdb149acf5941b6c284272869bb13612da486bf7a678554cd100ffb
title: Asset Renewal Automation Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_flow_templates_automate_renewal_opportunity_creation_and_asset_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_flow_templates_automate_renewal_opportunity_creation_and_asset_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b6fc41b7673b7f198cbc6e26f34f87c18e869ab5bafa56edf22801df31ef577
description: Prebuilt flow templates automatically create renewal opportunities for forecasting and renewing assets. Customize these templates to meet specific business needs before activation.
products:
  - Revenue Cloud
release: "264"
---
# Asset Renewal Automation Templates

Prebuilt flow templates automatically create renewal opportunities for forecasting and renewing assets. Customize these templates to meet specific business needs before activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

For example, update Text Template resources to capture more information or match your company's voice, and enter values in the Configure Sender Details section to specify the outgoing email address.

## Flow Template Details

Review the descriptions and prerequisites for each flow before activation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.647058823529413%">
          <col style="width:23.52941176470588%">
          <col style="width:58.82352941176471%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246081e80">Flow Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246081e83">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246081e86">Prerequisites</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d246081e80 ">Create and Update Renewal Opportunities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d246081e83 ">
              <p>This flow creates opportunity records for renewable assets during order assetization.</p>
              <p style="margin-bottom:0;">If multiple assets share an end date, the flow adds them to the same opportunity
                record.</p>
            </td>

            <td data-label="Prerequisites" class="slds-cell-wrap" style="vertical-align:top;" headers="d246081e86 ">
              <ul>
                <li>If your Salesforce org uses multiple currencies, customize the flow to assign asset
                  CurrencyIsoCode values to opportunity products. </li>

                <li>Customize the flow to assign the median of net unit prices of a product as the
                  opportunity product net unit price.</li>

                <li>Edit the OpportunityName constant to change the name of created opportunity
                  records.</li>

                <li>When associating a contract with the order, specify the Renewal Term and Renewal Term
                  Unit on the contract before activating the order.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d246081e80 ">Automatically Renew Expiring Assets</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d246081e83 ">This flow creates and activates renewal orders for assets set to expire and marked for
              automatic renewal.</td>

            <td data-label="Prerequisites" class="slds-cell-wrap" style="vertical-align:top;" headers="d246081e86 ">
              <ul>
                <li>Assign the InitiateRenewal API permission set to the <a href="https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&amp;type=5&amp;language=en_US" target="_blank">default workflow user</a>.</li>

                <li>Edit page layouts to show the auto-renewal fields.<ul>
                    <li>Show the Automatically Renew Asset by Default field on Product Selling Model
                      pages.</li>

                    <li>Show the Automatically Renew field on Quote Line Item, Order Item, and Asset pages.
                      See <a href="https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&amp;type=5&amp;language=en_US" target="_blank">Customize the Transaction Line Editor</a> and <a href="https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_asset_lifecycle_viewer.htm&amp;type=5&amp;language=en_US" target="_blank">Add the Managed Asset Viewer to the Account and Contract
                        Page Layouts</a>.</li>

                    <li>Product designers and sales reps use these fields to selet products for automatic
                      renewal.</li>

                  </ul>
                </li>

                <li>Edit the NumberOfDaysInTheFuture variable to change how many days before expiration the
                  asset renews.</li>

                <li>Edit the RetryCount variable to change how many times the flow tries order activation
                  again.</li>

                <li>Set a condition to prevent the renewal of discontinued products.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>