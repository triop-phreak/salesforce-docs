---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e977684ebc769e182e2a7ec75d6140fdbfa2213f7a1cbf0fee6e5e14eda5865d
title: Page Designer Code No Longer Tries to Use Global Variable $A
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_011_w6898268_pd_variable_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_011_w6898268_pd_variable_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c443fbf6ede94c99948e7c40f9f6843b8424e3d47c36012d405f2a23cf0d031
description: The code that Page Designer injects into the storefront no longer tries to use the global variable $A. Previously, if the $A variable existed, the Page Designer code assumed it was part of the Aura UI framework and tried to access it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Page Designer Code No Longer Tries to Use Global Variable $A

The code that Page Designer injects into the storefront no longer tries to use the global variable `$A`. Previously, if the `$A` variable existed, the Page Designer code assumed it was part of the Aura UI framework and tried to access it.