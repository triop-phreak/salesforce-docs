---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45f94fc95d8f05d292c8f1ca649c686ee7609314488300e98f366c3ffdd95978
title: Prerequisites for Using Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_mc_campaigns_dc_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_dc_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c0e21d6adb0d44c32b12a19d3b19837548a954e3689801b4c6fb0321865c6a
description: Data 360 lays the foundation for data storage and activation in Marketing Cloud Next. To use next-gen marketing campaigns and Agentforce, start by working with an admin and a Salesforce account executive.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Prerequisites for Using Data 360

Data 360 lays the foundation for data storage and activation in Marketing Cloud Next. To use next-gen marketing campaigns and Agentforce, start by working with an admin and a Salesforce account executive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce Enterprise and Unlimited Editions with Account Engagement Growth, Plus, Advanced, and Premium Editions, along with Data 360 or Marketing Cloud Next editions.</span></td></tr></tbody></table>

Account Engagement customers access Marketing Cloud Next features through permission set licenses. See [How to Access Next-Gen Marketing Functionality](https://www.salesforce.com/blog/new-functionality-in-account-engagement/).

## Connect Account Engagement to Data 360

To use Data 360 and its entitlements, current Account Engagement customers must first contact an account executive to request access.

- _Knowledge Article_: [Free Data 360 Account](https://help.salesforce.com/s/articleView?id=000396380&type=1&language=en_US)
- _Knowledge Article_: [Data 360: Access and Provisoining](https://help.salesforce.com/s/articleView?id=000396444&type=1&language=en_US)

For information on how to request Data 360 access, see these Knowledge Articles, [Free Data 360 Account](https://help.salesforce.com/s/articleView?id=000396380&type=1&language=en_US) and [Data 360: Access and Provisioning](https://help.salesforce.com/s/articleView?id=000396444&type=1&language=en_US).

1. Contact an account executive to get access to Data 360.
2. Confirm that Connected Campaigns is turned on, and then connect and sync campaigns.
    
    You can't turn off Connected Campaigns after you unpause the connector to initiate the connection. Before you move forward, make sure that all of your desired campaigns are connected and synced. If you try to sync another campaign later, its related engagement data isn't ingested into Data 360.
3. [Connect and sync prospect and email engagement data](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_parent.htm&language=en_US).
4. [Ingest and sync prospect and email engagement data](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import.htm&release=264.0.0&type=5 "Prepare and ingest data from your Account Engagement business units into Data 360.").

## Set Up Marketing Cloud Next for Account Engagement Users

After Data 360 is enabled and syncing with Account Engagement, you can start turning on Marketing Cloud Next tools. To access the Setup steps, an admin needs the Marketing Cloud Admin and Data Cloud Architect permission sets.

Messaging, Agentforce, and other functions consume entitlements and Data 360 credits. An account executive can answer billing and consumption questions.

1. From Setup, in the Quick Find box, enter Basic, and select **Basic Settings**.
    
    On this page, system tasks start immediately and indicate progress.
2. When the first items show green checkmarks, select a data space, and then click **Confirm**.
    
    If you can't click the dropdown, verify that you have Data Cloud Architect permissions.
3. Wait for the remaining tasks to finish.
4. Follow the next steps that are outlined in the Marketing Cloud Next Help. See [Configure Your Marketing Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_ref.htm&type=5&language=en_US).
    
    Many features and functions are available to you, but these setup tasks are required to get started.
    
    - Deploy data streams
    - Create an identity resolution ruleset
    - Add and permission users for marketing
    - Add and permission users for Salesforce CMS
    - Configure required email settings
    - Set up reporting