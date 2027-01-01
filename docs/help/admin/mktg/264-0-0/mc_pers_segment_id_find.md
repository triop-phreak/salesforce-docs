---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f465f8224eb54c2b31235d4e2a8897ea794012cf9e69fad272c199d72d497a4
title: Find a Segment’s ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_id_find.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_id_find.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 146243ecfe6718854fcc0b58dc83346f39a0b201e8dead2a6a744d33762203e5
description: You use a segment’s ID when defining its automation process in Automation Studio. There are also instances when you need a segment’s ID for an ETL data feed.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Find a Segment’s ID

You use a segment’s ID when defining its automation process in Automation Studio. There are also instances when you need a segment’s ID for an ETL data feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55187e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55187e38 ">To view a segment ID:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55187e38 ">A role with Segments View permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **User Segments** | **User Segments**.
2. Select the segment you want to export.
3. Hover over a column, click the three stacked dots, and select **Columns** | **ID** from the menu that appears. The ID consists of five alphanumeric characters. If you imported it from Data 360, it starts with a c360 prefix and is followed by a 15-digit ID. Segment IDs are case-sensitive.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can also find a segment’s ID in the address bar of your browser by scrolling to the end of the URL until you see “segmentId=.”
4. Use the segment ID in an ETL data feed or to define the segment’s automatic export process in Automation Studio.
    
    For more information, see [Promotion ETL Data Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_promotion_data_feed.htm&release=264.0.0&type=5 "Use the Promotion ETL data feed to add promotions for your catalog for both rule-based and machine learning-driven cross-channel decisioning.") and [Define an Automation for Segment Exports](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_automation_studio_load.htm&release=264.0.0&type=5 "Configure and schedule an automation for segment exports. You can also test the automation before activating it.").