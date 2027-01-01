---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f70ec0f09818123459667e02c77dedc35a6ee749534cb593b9fcabad9ace500
title: Setting Up Custom File Name Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_setting_up_custom_file_name_formats_370364.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_custom_file_name_formats_370364.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7433f47b0c643f2f624a056ba2125478d09193d261520eeefa3d07c83497c7be
description: "For Microsoft Word and PDF documents generated in CLM, you can specify a custom file name format for the generated files. For example, you could define the format for your file names as follows:"
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Setting Up Custom File Name Formats

For Microsoft Word and PDF documents generated in CLM, you can specify a custom file name format for the generated files. For example, you could define the format for your file names as follows:

`<AccountName>_<ContractVersionName>.docx` or `<ContractNumber>_<ContractVersionName>.docx`. You can specify the file name format for each contract type.

- **[Configuring a Custom Type Setting for Shorter File Names](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_a_custom_type_setting_for_shorter_file_names_370377.htm&release=264.0.0&type=5)**  
    If your generated file names will not exceed 80 characters, you must configure a new Contract Type Setting to set up a custom file name format. This example shows how to generate file names with the format `<ContractNumber>_<ContractVersionName>.doc`, for example: `1434242_Version_1.doc`. In this case, the generated file name will never exceed 80 characters.
- **[Configuring a Contract Type Setting for Longer File Names](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_a_contract_type_setting_for_longer_file_names_370428.htm&release=264.0.0&type=5)**  
    If your generated file names could exceed 80 characters, you must create a custom formula field on the Contract Object and configure a new Contract Type Setting.