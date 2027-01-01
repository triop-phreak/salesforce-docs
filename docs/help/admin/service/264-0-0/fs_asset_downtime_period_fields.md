---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c37ec8239bc0512945f33d0f06bebe40e399309cc4bc3526ae5ccc0f21c1f9f6
title: Asset Downtime Period Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asset_downtime_period_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asset_downtime_period_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b545ef2a3b34bfc457b551be0bb9ebd81c88f54e1949a90ae39e6087353b04e
description: Asset downtime represents a period during which an asset isn’t able to perform as expected. Downtime periods include planned activities, such as maintenance, and unplanned events, such as mechanical breakdown. Asset Downtime Periods have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Asset Downtime Period Fields

Asset downtime represents a period during which an asset isn’t able to perform as expected. Downtime periods include planned activities, such as maintenance, and unplanned events, such as mechanical breakdown. Asset Downtime Periods have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d173741e67">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d173741e70">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">Asset Downtime Period Number</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">The unique number of this asset downtime period record.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">Asset</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">The asset this asset downtime period applies to.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">The description of this asset downtime period.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">Downtime Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">
            <p>The type of this asset downtime period. Possible values are:</p>
            <ul>
              <li>Planned</li>
              <li>Unplanned</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">End Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">The date when this asset downtime period ended.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">Outside Uptime Calculation Period</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">Whether this asset downtime period is excluded from the calculation of accumulated
            downtime and accumulated unplanned downtime, and therefore not included in availability and
            reliability calculations.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e67 ">Start Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d173741e70 ">The date when this asset downtime period started.</td>

        </tr>
      </tbody>
    </table>