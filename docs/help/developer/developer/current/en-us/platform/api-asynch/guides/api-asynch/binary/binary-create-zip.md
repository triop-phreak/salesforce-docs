---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6e253369719113b72ce10a5da0f3b35c626787038bc6653f9037f8e963c1ba4
title: Create a Zip Batch File with Binary Attachments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/binary/binary-create-zip.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-zip.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d65fb400a0f4ca478c3a6047c66bc931e4715fdcfa28665c6fb2e46dbef1066b
products:
  - Salesforce Platform
---

# Create a Zip Batch File with Binary Attachments

To submit your binary attachments as a batch, you create a zip batch file .

1.  Create a base directory that contains the binary attachments. Attachments can be organized in subdirectories.

2.  Create the request.txt CSV, XML, or JSON file in the base directory. The request.txt file is a manifest file for the attachments in the zip file and contains the data for each record that references a binary file.

3.  Create a zip file of the base directory and any subdirectories. A zip file can’t exceed 10 MB.


