---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baa21acb7b6deca175b413d0b0b8a8101f3a385401b947c647146a8ffec9c54a
title: Create a Sharing Rule for the Default Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_sharingrule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_sharingrule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5052e586b2512ab7f45b54ba75a21ec5265fae0cdf6d8ebd6f6353670a303d1c
description: If the default sharing setting for the Location isn’t Public Read/Write for internal or external access, create a LocationShare record. This record creates a Default Location that you can share with all the users in the system.
products:
  - Consumer Goods
release: "264"
---
# Create a Sharing Rule for the Default Location

If the default sharing setting for the Location isn’t Public Read/Write for internal or external access, create a LocationShare record.  This record creates a Default Location that you can share with all the users in the system.

To create a sharing rule:

1. From Setup, go to **Sharing Settings**.
2. Under the Location Sharing Rules section, click **New** and create a record with these field types.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d92315e50-option" id="d92315e54">Label</th><td style="vertical-align:top;" headers="d92315e50-desc d92315e54">Default Location</td></tr><tr class=""><th style="vertical-align:top;" headers="d92315e50-option" id="d92315e63">Rule Name</th><td style="vertical-align:top;" headers="d92315e50-desc d92315e63">Default_Location</td></tr><tr class=""><th style="vertical-align:top;" headers="d92315e50-option" id="d92315e72">Rule Type</th><td style="vertical-align:top;" headers="d92315e50-desc d92315e72">Based on Criteria</td></tr><tr class=""><th style="vertical-align:top;" headers="d92315e50-option" id="d92315e81">Criteria</th><td style="vertical-align:top;" headers="d92315e50-desc d92315e81">Field: Location Name; Operator: Equals; Value: Default Location</td></tr><tr class=""><th style="vertical-align:top;" headers="d92315e50-option" id="d92315e90">Share With</th><td style="vertical-align:top;" headers="d92315e50-desc d92315e90">Public Groups - All Internal Users</td></tr><tr class=""><th style="vertical-align:top;" headers="d92315e50-option" id="d92315e100">Access Level</th><td style="vertical-align:top;" headers="d92315e50-desc d92315e100">Read Only</td></tr></tbody></table>
3. Save your changes.