---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2277f0db340c062210a53b3012b5e27330ec95e39b9484225dffdca0ad5ff9c
title: Set the Currency and Date Format at the Account Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_customize_currency_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_currency_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc7629ea71d48809c91f483129c5acd9ebea0fa84eaedb8793049c694104bc67
description: You can specify how to display dates and numbers based on the country. When you set the currency at the account level, it’s applied to all the workspaces.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set the Currency and Date Format at the Account Level

You can specify how to display dates and numbers based on the country. When you set the currency at the account level, it’s applied to all the workspaces.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d30795e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d30795e38 ">To edit account settings </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30795e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. To the right of the navigation bar, click the dropdown arrow and select the **Account Settings** gear icon.
2. Scroll down to the **Settings** section.
3. From the **Culture** dropdown, select the country for the account.
4. From the **Currency** dropdown, select the currency.
5. Save your settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note When connecting an API connector, Marketing Cloud Intelligence converts the currency from the source currency to your account or workspace currency. Currency is calculated every day for uploaded data according to the exchange rate of that day. The default is to get the currency setting from the source. If the source’s setting is inaccurate, set the currency setting for the specific data stream yourself.
6. If you want to add culture settings to an existing data stream:
    1. On the **Connect & Mix** tab, select the data stream.
    2. Under **More Options**, select **Use account culture settings**.
    3. Save your settings.