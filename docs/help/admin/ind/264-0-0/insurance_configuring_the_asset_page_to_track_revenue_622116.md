---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0adec9691baafadc312c1e83de9b7161f632e81664ae84861a752cb00024ef9e
title: Configuring the Asset Page to Track Revenue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configuring_the_asset_page_to_track_revenue_622116.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configuring_the_asset_page_to_track_revenue_622116.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06fb4d6deea35560ea867a5755088ffaa93b10157f6262f49212a7df97db10c3
description: To see the revenue schedule, with earned and unearned revenue, go to the policy (asset) object for a specific policy.
products:
  - Insurance
release: "264"
---
# Configuring the Asset Page to Track Revenue

To see the revenue schedule, with earned and unearned revenue, go to the policy (asset) object for a specific policy.

1. Go to Salesforce Classic view and click **Setup**.
2. Go to **App Setup > Customize > Assets > Page Layout**.
3. Click **Edit** next to the Assets page you plan to track revenue on.
4. On the Asset Layout page, click **Related Lists**.
5. Drag **Transactions** and **Revenue Schedule** onto the layout.
6. Add the following fields to the Transactions section:
    
    - **Transaction Date**
    - **Post Date**
    - **Type**
    - **Amount**
    
    To make it easy to read this section, in Sort By, select **Transaction Date**.
7. Add the following fields to the Revenue schedule section:
    
    - **Date**
    - **Revenue Earned in Period**
    - **Total Earned Revenue**
    - **Total Unearned Revenue**
    
    To make it easy to read this section, in Sort By, select **Date**.
8. Click **Save**.