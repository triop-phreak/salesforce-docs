---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ba1ee335625a0cdc6f9382387032266554a4d1334e7a076df89dbbae9feec23
title: Populate a DocuSign Template Using an Omnistudio Data Mapper Transform (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_populating_a_docusign_template_using_dataraptor_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_populating_a_docusign_template_using_dataraptor_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec461ea6b2ed0608887935bb1eaa94443461ad54ca8b545ff10110dac74579c7
description: For the managed package runtime, map Omniscript data to a DocuSign template using a Data Mapper Transform.
products:
  - Omnistudio
release: "264"
---
# Populate a DocuSign Template Using an Omnistudio Data Mapper Transform (Managed Package)

For the managed package runtime, map Omniscript data to a DocuSign template using a Data Mapper Transform.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Map Fields from the Omniscript to the DocuSign Template (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_mapping_fields_from_the_omniscript_to_the_docusign_template.htm&release=264.0.0&type=5 "For the managed package runtime, to populate a DocuSign template, you define Omniscript data as input to an Omnistudio Data Mapper Transform, which uses that data to populate the template. You can construct the Omniscript data manually or copy it from the Omniscript.")

1. From the Omnistudio Data Mappers tab, click **New**.
2. Name the Data Mapper.
3. For Interface Type, select **Transform**.
4. Configure these settings:
    
    - **Input Type**: JSON
    - **Output Type**: DocuSign
    - **Target Output DocuSign Template Id**: Choose the template that your Omniscript is designed to populate.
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
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If you have updated your DocuSign template, you must Fetch the DocuSign templates to update the input fields. For more information on fetching templates, see [Get DocuSign Templates from Omnistudio DocuSign Setup (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fetch_docusign_templates_in_omnistudio_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, retrieve the templates from your DocuSign account.").