---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7aa0712a441922d921d7992ed3d12e94753c51c121372d2849c7fc41d765eb4
title: Set a Default Reconciliation Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_reconciliation_rules_setdefault.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setdefault.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e25dae85950a5f748129ea5bd3301ee5cac6d0cdc9921eebb230a0865d7e1e18
description: Set a default reconciliation rule for each object in your identity resolution ruleset. The default reconciliation rule tells the identity resolution process how to select values for all fields in an object.
products:
  - Data 360
release: "264"
---
# Set a Default Reconciliation Rule

Set a default reconciliation rule for each object in your identity resolution ruleset. The default reconciliation rule tells the identity resolution process how to select values for all fields in an object.

1. Navigate to the record home page of your identity resolution ruleset.
2. Select an object.
3. To edit the default reconciliation rule for the object, click ![The Edit icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/edit_reconciliation_rules.png).
4. Select a reconciliation rule from the dropdown menu.
5. Optionally, select **Ignore Empty Values**.
    
    Identity resolution ignores the Ignore Empty Values selection for key fields.
6. If you're using Source Priority to select a value, order the data sources so that the highest priority source is at the top of the list. The value selected for the unified field is the value that appears in the highest priority data source.
7. Click **Save**.

#### See Also

- [_Salesforce Help_: Override an Object’s Default Reconciliation Rule](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setfieldspecific.htm&release=264.0.0&type=5 "Override an object’s default reconciliation behavior by applying a reconciliation rule to a specific field.")