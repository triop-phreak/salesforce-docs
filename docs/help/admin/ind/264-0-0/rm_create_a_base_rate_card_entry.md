---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bb26faf2e8e5b076b2cbd7645d548e26d076a41c8ed3d02efcc9014df097cb7
title: Create a Rate Card Entry for Base Rate Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_create_a_base_rate_card_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_create_a_base_rate_card_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8f3bd53c8a10601e79c4057c168155ddfed15a32bfc63555077b8a28442b77e
description: Define a per-unit rate applicable to the usage resource. When creating a new rate card entry for Base Rate Cards, you define the per-unit rate that will be applied to the usage resource. This per-unit rate specifies the cost or charge for each unit of the resource consumed.
products:
  - Revenue Cloud
release: "264"
---
# Create a Rate Card Entry for Base Rate Cards

Define a per-unit rate applicable to the usage resource. When creating a new rate card entry for Base Rate Cards, you define the per-unit rate that will be applied to the usage resource. This per-unit rate specifies the cost or charge for each unit of the resource consumed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39238e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39238e75 ">To create rate cards entries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39238e75 ">Rate Management Design Time</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate Management**.
2. From the app navigation menu, select **Rate Cards**.
3. Open a rate card record of type base.
4. Click **Rate Card Entries**, and then click **New**.
5. Search for and select a usage resource, a sellable product and select its product selling model.
6. Specify the rate and its unit of measure, such as currency or token.
7. Choose if the rate is negotiable or non-negotiable.
8. Select the status. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d39238e157-option" id="d39238e161">Draft</th>

            <td style="vertical-align:top;" headers="d39238e157-desc d39238e161">Indicates that the rate card entry is open for modifications. This is the
              default value.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d39238e157-option" id="d39238e170">Active</th>

            <td style="vertical-align:top;" headers="d39238e157-desc d39238e170">Indicates that the rate card entry is in use for rating the usage-based products
              and you can make limited modifications, such as the status of the record.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d39238e157-option" id="d39238e179">Inactive</th>

            <td style="vertical-align:top;" headers="d39238e157-desc d39238e179">
              <p>Indicates that the rate card entry is not in use anymore.</p>
            </td>

          </tr>
        </tbody></table>
9. Set the date range, and then save your changes.

#### See Also

- [Create Usage Resources](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_resource.htm&type=5&language=en_US)