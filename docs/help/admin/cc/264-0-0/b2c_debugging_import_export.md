---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbccfe39086cd554de64ac46e83a3b192ed68883ea5664f41c8f216372c4634c
title: Debugging Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_debugging_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_debugging_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702dd769b403d641d8c9d5186e0dd03f94c354de1aea7ce64e9d38317c6a7f49
description: Debug a pipeline called by a job.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Debugging Import/Export in B2C Commerce

Debug a pipeline called by a job. \\

1. Create a public subpipeline that calls the private subpipeline you’re trying to debug, and that ends in an interaction node.
2. Create breakpoints in the private pipeline.
3. Enter the URL for the public pipeline in your browser.
    
    Example:
    
    ```
    http://[realmname].demandware.net/on/demandware.store/
     Sites-YourShopHere-Site/default/Pipeline-Subpipeline
    ```
4. Step through the pipeline in the debugger using F5.