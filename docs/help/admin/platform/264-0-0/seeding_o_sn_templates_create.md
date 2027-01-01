---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d29d21f51953ce68597888880e2126f755f2feecf261925a6a1d4cf33261e33
title: Create an Anonymization Template for ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_templates_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_templates_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8e31f0bc249637833fa237e0559ee8a759c31a9aacbf070302d3b7241c5f63b
description: When you create an anonymization template for ServiceNow, the new template automatically displays in the My Templates page. The template is empty and in Edit mode, meaning that its content can be modified.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create an Anonymization Template for ServiceNow

When you create an anonymization template for ServiceNow, the new template automatically displays in the My Templates page. The template is empty and in Edit mode, meaning that its content can be modified.

1. Access the Anonymize application by clicking the Anonymize tab, which is located along the top of the Own UI. The Anonymize Templates tab is automatically displayed.
    
    If you're the first user in your environment, or no anonymization templates exist in the Anonymize Templates tab, the UI presents the message: Let’s create your first Anonymization template.
2. Click + New Template. The New Anonymization Template window opens.
3. Enter information in the fields (all information is required to be provided unless otherwise indicated):
    1. Template Name: Name of the new template
    2. Description (optional): Describe the new template, its purpose, etc. making it easily identifiable.
    3. From the Based on drop-down menu, select the service whose objects will be made available for your selection upon creation of the template, for purposes of populating the new anonymize template.
    4. From the Locale drop-down menu, select the locale to associate with the template, for example Czech, English (Australia), Finnish, or Hindi. Anonymized field data conforms to the locale that you select. For instance, anonymized text is written in the alphabet/characters appropriate to the selected locale, or, for example, when anonymizing the PersonHomePhone field, fake numbers are populated in this field according to the phone number pattern of the selected locale.
4. Click Create.
    
    The new anonymization template opens in Edit mode, meaning that its content can be modified. At creation, templates are empty of objects to anonymize.