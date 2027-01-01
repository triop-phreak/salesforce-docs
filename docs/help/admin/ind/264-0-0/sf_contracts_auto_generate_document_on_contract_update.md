---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 081641e9fd0609380a7bf4840ce79b6749ed63f9dfe781fa73fb278b68c488b8
title: Auto Generate Document On Contract Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_auto_generate_document_on_contract_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_auto_generate_document_on_contract_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25441529f108fedd6c0a3ae774a061bb9af3f69b3104b14d7b810f22be639460
description: To automatically generate a new contract document version and add it to the object when using the Contract Update action button, you must configure the contract type config settings. You need to set up a few contract type configurations for updating contracts to be successful. The configurations include the default template name, document file name format, and auto-generate doc file type.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Auto Generate Document On Contract Update

To automatically generate a new contract document version and add it to the object when using the Contract Update action button, you must configure the contract type config settings. You need to set up a few contract type configurations for updating contracts to be successful. The configurations include the default template name, document file name format, and auto-generate doc file type.

1. Go to **Setup**.
2. In the **Quick Find** box, search for Contract Type Config.
3. Click **Contract Type Config**.
4. Make these changes to your specific Contract Type:
    1. Set Yes in the Auto Generate Document On Contract Update setting.
    2. Set the file type in the Auto Generate Doc File Type setting.
    3. Set the file format in the Document File Name Format setting.
    4. Enter the template that you want to use for document generation in the Default Template Name setting.
        
        The template must be available in the org and active. For more information, see [Contract Type Config Settings](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_type_config_settings.htm&release=264.0.0&type=5 "Contract type config settings control behaviors such as document attachment formats and default template associations when contracts are created or updated.") .