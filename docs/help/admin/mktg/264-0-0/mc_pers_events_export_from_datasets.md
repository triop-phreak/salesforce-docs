---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4f14ec8aee0696b436ccdf28ba3056e9444e31fcd114bcc64084f94d869bcef
title: Export Events from a Personalization Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_events_export_from_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_events_export_from_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f123be6758870e052e7724a1c4b00352cc1516f1d2104e29667d82d1594b48f
description: For periodic data reviews, you can export the events in a Personalization dataset to a CSV or JSON file as needed. This data helps you analyze how fields are associated with one another, and to find statistical trends. Adjust the time period for the export to get the specific data you need.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Export Events from a Personalization Dataset

For periodic data reviews, you can export the events in a Personalization dataset to a CSV or JSON file as needed. This data helps you analyze how fields are associated with one another, and to find statistical trends. Adjust the time period for the export to get the specific data you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30657e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30657e38 ">To export a dataset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30657e38 ">A role with Configure Dataset permissions</td>

          </tr>
        </tbody>
      </table>

Events are the rows that appear in the event stream. Each event can have an action and several custom fields related to it.

1. Click (![the Personalization avatar icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_avatar_icon.png)) or the dataset selector.
2. From the resulting dropdown menu, select **Manage Datasets**.
3. Click ![the Export Events icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_export_icon.png) for the dataset that you want to work with.
4. Select the options that you want in the Export Events window.
    
     
    | Option | Description |
    | --- | --- |
    | **Start** | Start date for the events you want to export. |
    | **End** | End date for the events you want to export. |
    | **User Filter** | Filter to export only events associated with specified user or account IDs. |
    | **Limit** | Number of events you want to export. The default value is 1000 events. |
    | **Separator** | Separator value used when exporting events in CSV format. The default value is a comma. |
    | **Quote Char** | Quote character used when exporting events in CSV format. The default is double straight quotes. |
    | **Fields** | Filter to include only specified fields. Leave blank to export all fields. |
    | **Include Formatted Date and Time checkbox** | Include a timestamp next to each event. |
5. Click **OK**.