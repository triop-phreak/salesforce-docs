---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6955a6c4d21e4783e06511bfbbb6b2e5a3f7d00b32cb54a6c3c1594baf9e5b45
title: Set a Global Trigger Frequency Limit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_trigger_global_frequency_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_trigger_global_frequency_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39896615c7bf2bebbd1b59457342ae25a01b5238a547c8c9906963e31b7b8ca8
description: You can control how many triggers activate during a specific time across all campaigns and for every item in your catalog. For example, you can set a global trigger frequency limit to 3 times a week, 12 times a year, and 50 times maximum. This limit applies to all campaigns and items.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Set a Global Trigger Frequency Limit

You can control how many triggers activate during a specific time across all campaigns and for every item in your catalog. For example, you can set a global trigger frequency limit to 3 times a week, 12 times a year, and 50 times maximum. This limit applies to all campaigns and items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24243e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24243e38 ">To configure triggered settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24243e38 ">A role with Channel Administer Channel permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, in the Channels & Campaigns section, select **Triggered** | **Triggered Settings**.
2. On the Global Trigger Frequency Limits page, from the dropdown, select the time frame.
3. Enter the maximum number of triggers that a profile can receive during the time frame.
4. If you select **Custom** as the time frame, enter a number and select the time period.
5. To add more limits, click **New Frequency Limit**.
6. Save your work.