---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6424589f68eb3f94893c604e625cc2922a2ed90dc94bd134eb5686940ad2a0f
title: Add an Exchange Rate at the Workspace Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_exchange_rates_workspace_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_exchange_rates_workspace_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f453f5826ebe3fa7d27b214e0301e3b760330942b3bbdb6978ab0a834a6ce5c
description: If you are setting an exchange rate at the workspace level, then you have the option to inherit the account level exchange rates by checking the Inherit account rates checkbox. If the inherit account rates checkbox is checked you can’t add new currency exchange rates on the workspace level.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add an Exchange Rate at the Workspace Level

If you are setting an exchange rate at the workspace level, then you have the option to inherit the account level exchange rates by checking the Inherit account rates checkbox. If the inherit account rates checkbox is checked you can’t add new currency exchange rates on the workspace level.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d47248e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d47248e38 ">To edit account settings </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47248e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a new exchange rate at the workspace level complete these steps:

1. To the left of the navigation bar click your workspace name and then click the workspace setting gear icon.
2. In the workspace, menu select **Exchange Rates**.
3. Make sure that **Inherit account rates** isn’t selected. If this option is selected, you can’t add a currency exchange rate at the workspace level because it uses the exchange rate set at the account level.
4. To add an exchange rate, click the plus (**+**) icon and enter this information:
    
    1. Select the date range to use. The date range is the timespan specifying the currency conversion.
    2. Enter the value of the currency rate in relation to U.S. dollars.
    3. Select the currency from the dropdown.
    4. Click **Create**. The currency rate is added to your currency table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note For the data to reflect the changes you are applying, rerun the relevant data streams.