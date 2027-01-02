---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14e2d1d022251412ceece7f1f11d1d5b6b33df92cd7fea66d8ddf0f34bac98f9
title: SiteArchiveImportConfiguration document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/sitearchiveimportconfiguration.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/sitearchiveimportconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dc67853693b32d47b5fb00114aa2c5e5fbb8b1b97caa8a7aa1e7650397fdd2e
products:
  - B2C Commerce
---
# SiteArchiveImportConfiguration document

Input record for site archive import system job.

| Property  | Type         | Constraints                    | Description                                                         |
| :-------- | :----------- | :----------------------------- | :------------------------------------------------------------------ |
| file_name | [String]     | mandatory=true, nullable=false | File path to the import file, which must be existent on the server. |
| mode      | Enum {merge} |                                | Import mode to use. Default value is 'merge'.                       |
