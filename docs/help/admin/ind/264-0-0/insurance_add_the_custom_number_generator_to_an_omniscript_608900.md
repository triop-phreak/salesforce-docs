---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3107c00178000ccbd427359ee489a77fe2a823cccbe74c928e80190ed83439fa
title: Add the Custom Number Generator to an OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_the_custom_number_generator_to_an_omniscript_608900.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_custom_number_generator_to_an_omniscript_608900.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7da6443bb04222ec5aefdc83d593269278b628ab0cdd15be0d696c7ef471d703
description: Use an OmniScript to add the custom policy numbering to your policy creation experience.
products:
  - Insurance
release: "264"
---
# Add the Custom Number Generator to an OmniScript

Use an OmniScript to add the custom policy numbering to your policy creation experience.

1. Drag a Remote Action onto the Structure panel.
2. In Remote Class, enter UniqueIdGeneratorService.
3. In Remote Method, enter generateUniqueId.
4. Under Remote Options, click **Add New Key/Value Pair**.
5. In the first field, enter ObjectId.
6. In the second field, enter the ID for the object type you selected in step 7 of the task above.
    
    For example, for policy numbers, enter %assetId%.
7. Add another key/value pair as follows:
    
    - First field: ObjectSetting
    - Second field: Account

The OmniScript can now generate numbers as you specified anytime a user steps through it.