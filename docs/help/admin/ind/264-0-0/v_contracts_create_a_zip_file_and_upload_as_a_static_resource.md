---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40f16d3333640fd59e42086c198c6a5ff5bbdab5852e5b733bd52496aae6cc60
title: Create a Zip File and Upload as a Static Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_a_zip_file_and_upload_as_a_static_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_zip_file_and_upload_as_a_static_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11341b0f5e98d46985da27a68b3f92bd3f1f2fffba155c231e2ff910235eb207
description: You must create a Zip file and upload it to your org as a static resource. Split your static resource into files that are 5MB or smaller.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create a Zip File and Upload as a Static Resource

You must create a Zip file and upload it to your org as a static resource. Split your static resource into files that are 5MB or smaller.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Static resources can be a maximum of 5MB.

1. Compress the contents of the fonts folder, which includes the fonts.json file and the font file, into a Zip file.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
    
    Tip
    
    Salesforce recommends compressing your font via LZMA or other compression mechanisms to reduce the font file size if you are using a TTF filetype or other larger font filetype.
2. Upload this Zip file as a static resource into your org.