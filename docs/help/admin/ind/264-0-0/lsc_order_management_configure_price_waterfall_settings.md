---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79e4eebbf44c5dbf4d54fe987dfa2d86505e4a7c289a433aff916c3716e4667c
title: Configure Price Waterfall Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_configure_price_waterfall_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_configure_price_waterfall_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c8da9f9b1e8b19f8d494abadedc0cbfc22fb3780a5ed1470e4a4712c7018982
description: For field reps to see the price waterfall for a quote, the quote must match the configured statuses. Configure the quote statuses in the Admin Console, and control which quotes are retained in waterfall data on a field rep's mobile device and for how long.
products:
  - Life Sciences
release: "264"
---
# Configure Price Waterfall Settings

For field reps to see the price waterfall for a quote, the quote must match the configured statuses. Configure the quote statuses in the Admin Console, and control which quotes are retained in waterfall data on a field rep's mobile device and for how long.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175322e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175322e66 ">To configure Price Waterfall settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175322e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Admin Console**.
2. Select **Orders Management**.
3. Select **Orders and Pricing Settings**.
4. Configure the following settings under the Price Waterfall section.
    
    - Waterfall Open Quote Statuses: Select the quote status that represents an open (in-progress) quote. Waterfall data is retained on the rep's iPad for quotes in this status. The field uses a multipicklist but only one selection is valid.
    - Waterfall Closed Quote Statuses: Select the quote status that represents a closed (submitted or fulfilled) quote. Waterfall data is also retained for quotes in this status.
    - Waterfall Open Quotes Retention Days: Enter the number of days for keeping the offline-generated price waterfall data on a rep's iPad before it's purged. You can enter a value between 1–15, and the default is 7.
5. Save your changes.