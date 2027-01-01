---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7024eb44ab005f81ca61308a39300f5293a5d71b39dcb482bb2009f3d24bfb5f
title: Set Up the matchPatterns Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_the_matchpatterns_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_matchpatterns_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d238f56979906492a08e3bea5b9ce1d9379bf71ce8e0444609d5e691adafbde7
description: You must add a list of keys for the matchPatterns element.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up the matchPatterns Element

You must add a list of keys for the matchPatterns element.

1. In the **fonts.json** file you created, in the **matchPatterns**, add an empty element.
2. Add match as a key with the font name that you see in your document file. This is the name that you want to which you want to match your custom font.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    This name is case-sensitive.
3. Add type as a key that matches the value. You can use the following values:
    
    - Wildcard
    - String
    - All
4. Add target as a key that is the same as the id key you added in the fontList.
    
    **Example of the matchPattern Element With Keys**
    
    ```
    "matchPatterns":[
    		{
                "match":"Roboto",
                "type":"Wildcard",
                "target":"roboto"
            }
        ]
    ```