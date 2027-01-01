---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ca6e679c0a2c17b546a5a059e8218557fd6fc4eb758075b31b912b7601cf9c
title: Attribute Sequencing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attribute_sequencing_604739.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_sequencing_604739.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d14ef031858b4c66fa8c75ca8a4effbb4f8c4de8ea0786ece76e0c3674804a6e
description: You add Display Sequence numbers to both attribute categories and attributes. Vlocity uses these sequence numbers to order the display attribute categories and attributes. Vlocity displays the first attribute category starting with the lowest display sequence number, then all the attributes in the first attribute category. Then it displays the second attribute category in the sequence, with all its attributes.
products:
  - Insurance
release: "264"
---
# Attribute Sequencing

You add Display Sequence numbers to both attribute categories and attributes. Vlocity uses these sequence numbers to order the display attribute categories and attributes. Vlocity displays the first attribute category starting with the lowest display sequence number, then all the attributes in the first attribute category. Then it displays the second attribute category in the sequence, with all its attributes.

For example, you have three attribute categories with Display Sequence numbers 1, 2, and 3. Each of these attribute categories has five attributes with Display Sequence numbers 1, 2, 3, 4, and 5.

Here's what this display order looks like: 

```
Attribute Category DS 1 
    Attribute1 DS 1 
    Attribute1 DS 2 
    Attribute1 DS 3 
    Attribute1 DS 4 
    Attribute1 DS 5 
Attribute Category DS 2 
    Attribute2 DS 1 
    Attribute2 DS 2 
    Attribute2 DS 3 
    Attribute2 DS 4 
    Attribute2 DS 5 
Attribute Category DS 3 
    Attribute3 DS 1 
    Attribute3 DS 2 
    Attribute3 DS 3 
    Attribute3 DS 4 
    Attribute3 DS 5
```