---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe84d8d2fc7e0b8a478a7628cc5b634b614dc64c047d5ae45725969598daabb
title: Create a Tax Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_createtaxengine.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_createtaxengine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d3658a788b1d3cc6b1b0e218a3f85350028d8b14371e02d08bf79cd27209569
description: A tax engine calculates tax rates for cart items based on specified geographic and regulatory rules. Set up a tax engine if you're using simple gross tax. When you configure the manual Salesforce tax solution in B2B Commerce, set up a tax engine record using your tax provider's name, mailing address, seller code, Apex adapter name, and credentials.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Tax Engine

A tax engine calculates tax rates for cart items based on specified geographic and regulatory rules. Set up a tax engine if you're using simple gross tax. When you configure the manual Salesforce tax solution in B2B Commerce, set up a tax engine record using your tax provider's name, mailing address, seller code, Apex adapter name, and credentials.

1. In the App Launcher, search for and select **Tax Engines**.
2. Click **New**.
3. Set the Tax Engine Status as **Active**.
4. Enter your tax provider information.
5. For Type, select **Standard Tax Engine**.
6. Save your changes.