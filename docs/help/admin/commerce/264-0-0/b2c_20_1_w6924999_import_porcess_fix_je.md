---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c449f915d73f49788a6d1129d4d5adf830a0c2bd0a2aea29d34f865af90c2b1
title: Import Process Fix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_w6924999_import_porcess_fix_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6924999_import_porcess_fix_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51aff771fde68cdab6d589f74590e1edee50e8cc22f6f435971d56d17429c833
description: The customer Merge/Update process no longer overrides the existing credentials attribute <enable-flag> to a false value. Previously, you explicitly set the <enable-flag> as true in the import XML for the customer to be enabled after import. The change to the XML file is no longer required.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Process Fix

The customer Merge/Update process no longer overrides the existing credentials attribute `<enable-flag>` to a false value. Previously, you explicitly set the `<enable-flag>` as true in the import XML for the customer to be enabled after import. The change to the XML file is no longer required.