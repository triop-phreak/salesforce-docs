---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c856c4adff8a4e14aa5d77d3afac4669363f0fd931596539a061264190df18e
title: Can I import data into a picklist field if the values don’t match?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_import_general_whats_the_difference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_import_general_whats_the_difference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca0e89087d6f47496369321bd04c756626f940969bf810f0ea0d8e22bbcb2146
description: We recommend that you import your data into an existing picklist when that picklist accurately represents your data, even if the exact values don’t match. The import wizards warn you before importing any new picklist values. However, the wizards accept any value for a picklist field, even if the value isn’t predefined. Your administrator can later edit the picklist to include the needed values. Note that import wizards don’t allow you to import more than 100 new picklist or multi-select picklist values for any field during a single import.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Can I import data into a picklist field if the values don’t match?

We recommend that you import your data into an existing picklist when that picklist accurately represents your data, even if the exact values don’t match. The import wizards warn you before importing any new picklist values. However, the wizards accept any value for a picklist field, even if the value isn’t predefined. Your administrator can later edit the picklist to include the needed values. Note that import wizards don’t allow you to import more than 100 new picklist or multi-select picklist values for any field during a single import.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Salesforce has replaced the individual import wizards for accounts, contacts, and other objects with the Data Import Wizard. Individual import wizards open in small windows, while the Data Import Wizard opens in a full browser with dataimporter.app at the end of the URL. From Setup, enter Data Import Wizard in the Quick Find box, then select **Data Import Wizard**. The options you see depend on your permissions.