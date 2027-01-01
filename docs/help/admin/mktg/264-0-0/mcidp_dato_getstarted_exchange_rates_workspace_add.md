---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebfb7a3dfab6092a2a324d29c58690d2e9ab48252041ae0e5b1f8f91d4bf253d
title: Add an Exchange Rate at the Workspace Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_exchange_rates_workspace_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_exchange_rates_workspace_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db3089a88e3a8beef7644a17438d6961fd6abc80788d96381e5d2c803f353cb
description: If you are setting an exchange rate at the workspace level, then you have the option to inherit the account level exchange rates by checking the Inherit account rates checkbox. If the inherit account rates checkbox is checked you can’t add new currency exchange rates on the workspace level.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add an Exchange Rate at the Workspace Level

If you are setting an exchange rate at the workspace level, then you have the option to inherit the account level exchange rates by checking the Inherit account rates checkbox. If the inherit account rates checkbox is checked you can’t add new currency exchange rates on the workspace level.

To create a new exchange rate at the workspace level complete these steps:

1. To the left of the navigation bar click your workspace name and then click the workspace setting gear icon.
2. In the workspace, menu select **Exchange Rates**.
3. Make sure that **Inherit account rates** isn’t selected. If this option is selected, you can’t add a currency exchange rate at the workspace level because it uses the exchange rate set at the account level.
4. To add an exchange rate, click the plus (**+**) icon and enter this information:
    
    1. Select the date range to use. The date range is the timespan specifying the currency conversion.
    2. Enter the value of the currency rate in relation to U.S. dollars.
    3. Select the currency from the dropdown.
    4. Click **Create**. The currency rate is added to your currency table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note For the data to reflect the changes you are applying, rerun the relevant data streams.