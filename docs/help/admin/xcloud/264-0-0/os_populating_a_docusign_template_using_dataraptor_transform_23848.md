---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efa2390408e513d49638061eeaf44e9ca4d713a4723bc8c51d049d4c447f7219
title: Populate a Docusign Template for Omniscripts with a Data Mapper Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_populating_a_docusign_template_using_dataraptor_transform_23848.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_populating_a_docusign_template_using_dataraptor_transform_23848.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f1f3f19507adb8a1173c163e0fe9d37c0a4323570a14efd129e9e01aa29b83d
description: Map Omniscript data to a Docusign template using a Data Mapper Transform.
products:
  - Omnistudio
release: "264"
---
# Populate a Docusign Template for Omniscripts with a Data Mapper Transform

Map Omniscript data to a Docusign template using a Data Mapper Transform.

Before you begin: [Map Fields from the Omniscript to the DocuSign Template](https://help.salesforce.com/s/articleView?id=xcloud.os_mapping_fields_from_the_omniscript_to_the_docusign_template_23832.htm&release=264.0.0&type=5 "To populate a DocuSign template, you define Omniscript data as input to an Omnistudio Data Mapper Transform, which uses that data to populate the template. You can construct the Omniscript data manually or copy it from the Omniscript.")

1. From the Omnistudio Data Mappers tab, click **New**.
2. Name the Data Mapper.
3. For Interface Type, select **Transform**.
4. Configure these settings:
    - **Input Type**: JSON
    - **Output Type**: Docusign
    - **Target Output Docusign Template Id**: Choose the template that your Omniscript is designed to populate.
5. Click **Save**.
6. Copy the data JSON from your Omniscript and paste it into the **Input JSON** pane in the Data Mapper Designer.
7. On the **Outputs** tab, click **Quick Match**.
    
    The mappings look something like this:
    
    | Input Mappings (from Omniscript) | Output Mappings (from DocuSign Template) |
    | --- | --- |
    | Step1:Account | tabs:textTab:Account |
    | Step1:Email | tabs:textTab:Email |
    | Step1:Name | tabs:textTab:Name |
    | Step1:Phone | tabs:textTab:Phone |
8. Click **Auto Match**, or use **Pair** to create individual mappings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    If you have updated your Docusign template, you must fetch the Docusign templates to update the input fields. For more information on fetching templates, see [Get DocuSign Templates from Omnistudio DocuSign Setup](https://help.salesforce.com/s/articleView?id=xcloud.os_fetch_docusign_templates_in_omnistudio_23737.htm&release=264.0.0&type=5 "Retrieve the templates from your DocuSign account.").