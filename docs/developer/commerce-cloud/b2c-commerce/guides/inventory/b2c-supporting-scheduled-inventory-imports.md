---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fccdbbe6420d3b32d8b65a5c0ddc596f7cfb4fd4dbb0c8bc7f69f5c13a44766d
title: Supporting Scheduled Inventory Imports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/inventory/b2c-supporting-scheduled-inventory-imports.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-supporting-scheduled-inventory-imports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76e61e56f1ab84a4fb810739cd0e9b76df1758b67d56b5bbb9f0b8e47a271b51
products:
  - B2C Commerce
---
# Supporting Scheduled Inventory Imports

When scheduling an inventory import, you must create a pipeline that retrieves files to be imported within your customized application.

## Import Pipeline

To better understand the pipeline, review the sub-pipeline details in the following pages:

- Sub-pipeline : [GetExecSettings](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-sub-pipeline-get-exec-settings.md)
- Sub-pipeline : [GetUnzipFile](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-sub-pipeline-get-unzip-file.md)
- Sub-pipeline : [LoadFilesFromFTP](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-sub-pipeline-load-files-from-ftp.md)
- Sub-pipeline : [LoadFilesFromHTTP](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-sub-pipeline-load-files-from-http.md)
- Sub-pipeline : [DoInventory](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-sub-pipeline-do-inventory.md)

The following are the referenced script files:

- [BeginFileLog.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-begin-file-log-ds.md)
- [CreateImpExFolderStructure.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-create-impex-folder-structure-ds.md)
- [DelFile.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-del-file-ds.md)
- [EndFileLog.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-end-file-log-ds.md)
- [GetFilesFromDirectory.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-get-files-from-directory-ds.md)
- [GetFilesFromFTPServer.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-get-files-from-ftp-server-ds.md)
- [GetFilesFromHttpServer.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-get-files-from-http-server-ds.md)
- [GetImpExProcessingPath.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-get-imp-ex-processing-path-ds.md)
- [GetUnzip.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-get-unzip-ds.md)
- [LoadTaskConfiguration.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-load-task-configuration-ds.md)
- [RenameFile.ds](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-rename-file-ds.md)
