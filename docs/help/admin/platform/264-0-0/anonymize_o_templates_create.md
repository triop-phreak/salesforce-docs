---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77ac0e7b2af92e5ddc9cb2e4f728b96064cd5ff343307cead869b2d77732fd87
title: Create an Anonymization Template for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b148b6016503d9577da55d0c0d8a9d9ede9065a1aacb79d69dfa0aabbdcd4b5b
description: When you create an anonymization template for Salesforce, then the new template automatically displays in the My Templates page, is empty of objects to anonymize, and is in Edit mode, meaning that its content can be modified.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create an Anonymization Template for Salesforce

When you create an anonymization template for Salesforce, then the new template automatically displays in the My Templates page, is empty of objects to anonymize, and is in Edit mode, meaning that its content can be modified.

Access the Anonymize application by clicking the Anonymize tab, which is located along the top of the Own UI. The Anonymize Templates tab is automatically displayed. If you're the first user in your environment, or no anonymization templates exist in the Anonymize Templates tab, the UI presents the message: Let’s create your first Anonymization template.

1. Access the Anonymize application by clicking the Anonymize tab, which is located along the top of the Own UI. The Anonymize Templates tab is automatically displayed.
    
    If you're the first user in your environment, or no anonymization templates exist in the Anonymize Templates tab, the UI presents the message: Let’s create your first Anonymization template.
2. Click + New Template. The New Anonymization Template window opens.
3. Enter information in the fields (all information is required to be provided unless otherwise indicated):
    1. Template Name: Name of the new template
    2. Description (optional): Describe the new template, its purpose, etc. making it easily identifiable.
    3. From the Based on drop-down menu, select the service whose objects will be made available for your selection upon creation of the template, for purposes of populating the new anonymize template.
        
        The icon next to type of each source service identifies the type of the service: Production org., Full Sandbox, or Other (including a Partial, Dev or Pro-dev sandbox).
    4. From the Locale drop-down menu, select the locale to associate with the template, for example Czech, English (Australia), Finnish, or Hindi. Anonymized field data conforms to the locale that you select. For instance, anonymized text is written in the alphabet/characters appropriate to the selected locale, or, for example, when anonymizing the PersonHomePhone field, fake numbers are populated in this field according to the phone number pattern of the selected locale.
4. Click Create. The new anonymization template opens in Edit mode, meaning that its content can be modified. At creation, templates are empty of objects to anonymize.