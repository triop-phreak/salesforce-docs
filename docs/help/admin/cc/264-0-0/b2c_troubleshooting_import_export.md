---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd3e637602bc9004bd7dfc7379a5ab196a20bd204abcea20e01fa7035851553
title: Troubleshooting Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_troubleshooting_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e67231686eb157e255280bcf26d12317b4306375d3233cad35666eb5103c14b
description: If attempts to connect to an FTP server using the FTPClient results in a "java.net.SocketTimeoutException", contact customer support to open access to the FTP port.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Troubleshooting Import/Export in B2C Commerce

If attempts to connect to an FTP server using the FTPClient results in a "java.net.SocketTimeoutException", contact customer support to open access to the FTP port.

You can't manually import or export a file that takes longer than 5 minutes to import. The system imposes a timeout for requests to a B2C Commerce instance. If the application server doesn't respond within 5 minutes, the web server closes the connection. Create an import/export pipeline and associate it with a job. The job framework doesn't impose a timeout.

If you don't see changes after successfully importing your file, either manually or through a custom pipeline, check to make sure you’re using the correct import mode. For example, new objects don't appear in UPDATE mode.