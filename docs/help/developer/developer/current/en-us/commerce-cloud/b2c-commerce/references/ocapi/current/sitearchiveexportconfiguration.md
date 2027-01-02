---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5c74c717b6add37518bb83149b71754cfe986d328a6ab965fff7c57828a61a4
title: SiteArchiveExportConfiguration document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/sitearchiveexportconfiguration.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/sitearchiveexportconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb174a4af071d4583026552e500b8b22b560fac7b456c873af0a5fdc465b0c73
products:
  - B2C Commerce
---
# SiteArchiveExportConfiguration document

Input record for site archive export system job.

| Property              | Type                                                            | Constraints                    | Description                                                                                                                  |
| :-------------------- | :-------------------------------------------------------------- | :----------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| data_units            | [ExportDataUnitsConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/exportdataunitsconfiguration.md) | mandatory=true, nullable=false | The data units to export in JSON format.                                                                                     |
| export_file           | [String]                                                        | mandatory=true, nullable=false | Export file pathname relative to 'IMPEX/src' folder.                                                                         |
| overwrite_export_file | Boolean                                                         | mandatory=true, nullable=false | Overwrite existing file. If option is not selected and the file already exists, the job step will use the ERROR exit status. |
