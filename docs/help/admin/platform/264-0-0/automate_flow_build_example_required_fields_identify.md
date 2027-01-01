---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5526cfd64250f3951028383333cefc1cdcb1fa6780f7ba311117e1f7e9ad215
title: Identify Required Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_required_fields_identify.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_required_fields_identify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac0bd9ae68703f6f711d10d8679e6fa82881299d418b74be2c4912b6979a65e1
description: "Before building a flow, identify the required fields for the object's records. There are two options: use Schema Builder or create a record on the object, but don't save it. Either option shows the required fields, but Schema Builder also shows system populated fields that you don't include in a flow."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Identify Required Fields

Before building a flow, identify the required fields for the object's records. There are two options: use Schema Builder or create a record on the object, but don't save it. Either option shows the required fields, but Schema Builder also shows system populated fields that you don't include in a flow.

To review required fields in Schema Builder, follow these steps.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click **Schema Builder**.
3. Search for the object.
4. Hover on the object and click the magnifying glass.
5. Filter or scan for required fields.
    
    For example, the standard Contact object requires the Last Name field.
6. To verify custom requirements, check whether your org has custom required fields or validation rules that make other fields required.
7. If the object in the flow uses record types, review each record type, as requirements can differ.