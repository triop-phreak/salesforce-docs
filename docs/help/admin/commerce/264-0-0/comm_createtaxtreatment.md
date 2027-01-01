---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e88dba14221621f2a3822b3bd0b6b23c3e466e9cb553501f592677d70d9403c6
title: Create a Tax Treatment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_createtaxtreatment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_createtaxtreatment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04eb7e3f47b344061c11e57bacfb1a756d031bf8eed1dc8c3acb3150a2b1139d
description: A tax treatment defines how taxes are calculated for a specific item through the product's tax code. When you configure the manual Salesforce tax solution in B2B Commerce, create a tax treatment.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Tax Treatment

A tax treatment defines how taxes are calculated for a specific item through the product's tax code. When you configure the manual Salesforce tax solution in B2B Commerce, create a tax treatment.

1. In the App Launcher, search for and select **Tax Treatments**.
2. Specify the tax treatment name and enter an optional description.
3. Select the Legal Entity.
    
    The Legal Entity name must be the same as your store name.
4. If you have Revenue Cloud Subscription Management and Commerce permissions enabled, select **Yes** for taxable.
    
    If you have only Commerce permissions, you don't see this field.
5. Specify the tax engine that you created earlier.
6. Enter the tax code for the tax rates for this treatment.
7. Set the tax policy to the policy that you created earlier.
8. Set the status as Active, and save your changes.