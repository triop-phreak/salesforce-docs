---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0f5dbe75ecdba78a4ae84f496d93e25ee34b0fec2e0e6c6e9333eb43597a141
title: Archive Long File Names During System Import Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_long_filenames_w9263749_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_long_filenames_w9263749_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ef7c66b3e944248dcf09ed9d0c56485c340679f63b53654ba461ab6d73407d
description: The system import job steps can create long file names that exceed some file system length limits, which caused problems when archiving files. You can now use Archive in Subfolders mode or Archive Overwrite Existing mode during system import jobs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Archive Long File Names During System Import Jobs

The system import job steps can create long file names that exceed some file system length limits, which caused problems when archiving files. You can now use Archive in Subfolders mode or Archive Overwrite Existing mode during system import jobs.

How: To avoid file length restrictions, use `AfterImportFilehandling`.

When running a system import job with `AfterImportFilehandling = archive`, use Archive in Subfolders to generate archive files in subfolders. This pattern is used for the subfolders: `<jobID>/<stepID>/<timestamp_filename>.xml`. It resolves issues with long file names that violate file system rules for length.

Use Archive Overwrite Existing mode to overwrite files with the same name. This mode moves the files to the archive without a generated prefix.