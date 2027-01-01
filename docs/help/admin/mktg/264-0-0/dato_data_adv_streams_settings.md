---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c451b2b2c8be3eba1b226cdfc608b58f7c48140bb467c500aa2534e0cfc809ea
title: Define Additional Settings to a Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e1278f26120282f65196ba40a2909431a92d74ffecd2e417f0c94250780e411
description: Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Define Additional Settings to a Data Stream

Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51460e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51460e38 ">To create or edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51460e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams** and then expand **Data Streams List**.
3. Create a data stream or edit an existing one.
4. At the bottom of the Data Stream page, click **Advanced**.
5. Scroll to the **More Options** section.

Here are the options for defining a TotalConnect data stream:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Override Media Buy Hierarchy</strong></td><td class="slds-cell-wrap">Overrides media buy, campaign, and site entity keys every time new data is loaded. (This option appears only if the Media Buy entity is included in the data stream type.)</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Ignore empty rows</strong></td><td class="slds-cell-wrap">Ignores rows that don’t contain measurement data.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Use account culture settings</strong></td><td class="slds-cell-wrap">Converts numerical values according to how they’re defined at the account level.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Execute only as part of a workflow</strong></td><td class="slds-cell-wrap">Runs the data stream as part of a workflow, not individually.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Wildcard Match in Compressed File</strong></td><td class="slds-cell-wrap">Sets a wildcard to instruct the data stream which file to pick from the archive. (Use an asterisk (*) to pick the first file.)</td></tr></tbody></table>

Here are the options for defining an API data stream:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Override Media Buy Hierarchy</strong></td><td class="slds-cell-wrap">Overrides media buy, campaign, and site entity keys every time new data is loaded. (This option appears only if the Media Buy entity is included in the data stream type. )</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Ignore empty rows</strong></td><td class="slds-cell-wrap">Ignores rows that don’t contain measurement data.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Execute only as part of a workflow</strong></td><td class="slds-cell-wrap">Runs the data stream as part of a workflow, not individually.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Include today’s data in retrieval</strong></td><td class="slds-cell-wrap">Pulls the most recent API data available, retrieving data with 0 lag days. Depending on the time of day that the data is pulled, you can receive an incomplete data set for today’s date. (This option doesn’t appear with all API connectors.)</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Only update dimensions</strong></td><td class="slds-cell-wrap">Applies when your data includes only dimensions.</td></tr></tbody></table>