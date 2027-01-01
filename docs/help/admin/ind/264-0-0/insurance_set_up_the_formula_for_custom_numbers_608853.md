---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d3e29b024f981824d5c7f600d9be3acfd2e061672ab2c9d5bf81bc3e83668ad
title: Set Up the Formula for Custom Numbers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_the_formula_for_custom_numbers_608853.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_the_formula_for_custom_numbers_608853.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdebdbd570fedd62f18954fb83b4aeaae8e60bb76bb882086b7ac68c678263f5
description: A custom numbering system can include specific information and you can establish a custom formula for that system.
products:
  - Insurance
release: "264"
---
# Set Up the Formula for Custom Numbers

A custom numbering system can include specific information and you can establish a custom formula for that system.

1. On the Setup page, go to Custom Metadata Types.
2. Click **Vlocity UniqueId Generator Setting**.
3. Look at the Custom Fields provided by Vlocity. Edit the existing custom fields or add new custom fields if you need to.
4. Click **Manage Vlocity UniqueId Generator Settings**.
5. Click **AssetSetting** > **Edit**.
6. Change the label and name if needed.
7. Choose the **Object Type** used by the product you're setting up numbers for.
    
    For example, for policy numbers, enter Asset into **Object Type**, for censuses select Census, and so forth.
8. In the Format field, enter a formula for the policy number.
9. Click **Save**.

For example, you enter the following into the Format field: %Product2.ProductCode%+"-"+GLOBALAUTONUMBER()+"-"+YEAR(%ExpirationDate\_\_c%)

With this formula, the policy number Vlocity generates will include the product code, the auto-generated number, and the expiration year of the policy. For example: `WHLLIFE50-VL-000028-2020`.