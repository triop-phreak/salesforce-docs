---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca3b0012994f15897ad58a592d19ddf2d800cb8809c73b0b4c34be1de2275b1e
title: Create a Tax Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_createtaxpolicy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_createtaxpolicy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b2391c803718b85e4f91e84fbc1d0d6aaf448fe40f28c3ac05389e056acd4f
description: A tax policy determines how taxes are calculated and applied to products during checkout. When you configure the manual Salesforce tax solution in your B2B store, create a tax policy for each product type, so that the correct taxes can be applied when buyers check out their cart. A tax policy must be associated with a tax treatment.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Tax Policy

A tax policy determines how taxes are calculated and applied to products during checkout. When you configure the manual Salesforce tax solution in your B2B store, create a tax policy for each product type, so that the correct taxes can be applied when buyers check out their cart. A tax policy must be associated with a tax treatment.

1. In the App Launcher, search for and select **Tax Policies**.
2. Click **New**.
3. Enter a name for your tax policy.
4. Specify a Treatment Selection.
5. Select the default tax treatment.
6. Set the status, and save your changes.
    
    If you haven't already created the tax treatment, set the status to Draft and then save your changes. After you create the tax treatment, update the tax policy and then mark the tax policy as active. After a tax policy is active, you can edit only the tax policy's description.