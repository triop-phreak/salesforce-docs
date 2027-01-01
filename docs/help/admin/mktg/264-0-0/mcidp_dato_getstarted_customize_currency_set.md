---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a554a2e161f322ba5fac91b94a503b35fd58ef267eb628ca63b5ac59130bf140
title: Set the Currency and Date Format at the Account Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_customize_currency_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_customize_currency_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93fd9e5f8552f1ce7383374056c5a9674f8c8893843ef59f1cf1b0f1059c0bb2
description: You can specify how to display dates and numbers based on the country. When you set the currency at the account level, it’s applied to all the workspaces.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set the Currency and Date Format at the Account Level

You can specify how to display dates and numbers based on the country. When you set the currency at the account level, it’s applied to all the workspaces.

1. To the right of the navigation bar, click the dropdown arrow and select the **Account Settings** gear icon.
2. Scroll down to the **Settings** section.
3. From the **Culture** dropdown, select the country for the account.
4. From the **Currency** dropdown, select the currency.
5. Save your settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note When connecting an API connector, Marketing Cloud Intelligence Data Pipelines converts the currency from the source currency to your account or workspace currency. Currency is calculated every day for uploaded data according to the exchange rate of that day. The default is to get the currency setting from the source. If the source’s setting is inaccurate, set the currency setting for the specific data stream yourself.
6. If you want to add culture settings to an existing data stream:
    1. On the **Import** tab, select the data stream.
    2. Click **Edit**.
    3. Under **More Options**, select **Use account culture settings**.
    4. Save your settings.