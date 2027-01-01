---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9ae1f26b228460e413f476b21a5f3b666e3590903fd2a70eb79b657165e048b
title: Export and Import of Document Templates in Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_export_and_import_document_templates_in_salesforce_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_export_and_import_document_templates_in_salesforce_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4d875faa2622d30a95aa70e16e80264ed39f0575c07def4068915272be85c72
description: Using a managed package to standardize document templates across various Salesforce orgs, including production and sandbox environments. This package facilitates the transfer of document templates by letting users to export them from a source org, such as a sandbox, and subsequently to import them into a target organization, such as production.
products:
  - Salesforce Document Generation
release: "264"
---
# Export and Import of Document Templates in Salesforce Orgs

Using a managed package to standardize document templates across various Salesforce orgs, including production and sandbox environments. This package facilitates the transfer of document templates by letting users to export them from a source org, such as a sandbox, and subsequently to import them into a target organization, such as production.

For example, to create a managed package, the process begins in a sandbox. After creating the package, you can upload it to AppExchange, generating a unique URL. Use the URL to install install the managed package into the production organization, ensuring a consistent user experience across various environments.

You can also use Salesforce CLI (SF CLI) or SF CLI–based tools to export and import document templates. See [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note AppExchange packages can include up to 35,000 files with a total maximum size of 600 MB. If these limits are exceeded, the package upload or version creation fails. For more information, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/file_based_zip_file.htm).

- **[Export Document Templates from a Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_export_document_templates_from_a_salesforce_org.htm&release=264.0.0&type=5)**  
    To export document templates from the source organization, ensure that the Document Templates Export setting is turned on. After enabling the setting, you can include the templates in a managed package for export. To export templates that were created before enabling the Document Templates Export setting, first turn on the setting, and then deactivate or activate, and save the preexisting templates.
- **[Import Document Templates into a Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_import_document_templates_into_a_salesforce_org.htm&release=264.0.0&type=5)**  
    To import document templates into the target org, install the managed package that contains the document templates from the source org.
- **[Limitations of Exporting and Importing Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_limitations_of_exporting_and_importing_templates.htm&release=264.0.0&type=5)**  
    To avoid any issues when you create and install managed package to export and import document templates in Salesforce orgs, you must be mindful of the limitations.