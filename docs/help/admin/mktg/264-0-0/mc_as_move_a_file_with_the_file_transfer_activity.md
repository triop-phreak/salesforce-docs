---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93f1efaaa24dd57eb46c08217a9d416977fa74bd89df69ff61643ddc0ce7356f
title: Move a File with the File Transfer Activity in Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_move_a_file_with_the_file_transfer_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_move_a_file_with_the_file_transfer_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17547ceca9eaa4f92da149d52235cbf051d90974be00e810cb1c06bf3ecdea3d
description: In Automation Studio, files moved from the safehouse to an FTP location are typically named according to a file name pattern. If your moved file is from a data extract activity, the file name pattern must match the data extract that it was configured to produce.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Move a File with the File Transfer Activity in Automation Studio

In Automation Studio, files moved from the safehouse to an FTP location are typically named according to a file name pattern. If your moved file is from a data extract activity, the file name pattern must match the data extract that it was configured to produce.

1. In Automation Studio, identify the file name pattern that corresponds to the files to transfer and file location.
2. Choose a transfer setting.
    
    - To encrypt a file before it is transferred, select an encryption method.
3. If a public key has been configured in Setup, select it.
    
    - Choose the appropriate key and use it as part of the file encryption process. Whether you encrypt or decrypt a file, use the same public key for the file in each operation.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)
    
    Important This file transfer activity doesn’t support encrypted files larger than 2 GB. Reduce the file size or use an external FTP site instead.