---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d0cd0e2c958fad789b540274e5fa3adc35bcadb7e72d0222474676c515e86a9
title: Map Fields from the Omniscript to the DocuSign Template (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_mapping_fields_from_the_omniscript_to_the_docusign_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_mapping_fields_from_the_omniscript_to_the_docusign_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d468df1902ed1a2b7e7ee0676a05d4944fca3fd711b811e0d92285e4d89d9c8a
description: For the managed package runtime, to populate a DocuSign template, you define Omniscript data as input to an Omnistudio Data Mapper Transform, which uses that data to populate the template. You can construct the Omniscript data manually or copy it from the Omniscript.
products:
  - Omnistudio
release: "264"
---
# Map Fields from the Omniscript to the DocuSign Template (Managed Package)

For the managed package runtime, to populate a DocuSign template, you define Omniscript data as input to an Omnistudio Data Mapper Transform, which uses that data to populate the template. You can construct the Omniscript data manually or copy it from the Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before you begin: [Get DocuSign Templates from Omnistudio DocuSign Setup (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fetch_docusign_templates_in_omnistudio_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, retrieve the templates from your DocuSign account.")

You can construct the data manually. For example, if the Omniscript data is from text input fields in Step1, you can create JSON like this with null values:

```
{
  "Step1": {
    "Account": null,
    "Email": null,
    "Name": null,
    "Phone": null
  }
}
```

If the Omniscript data is from a Type Ahead block in Step1, you can create JSON like this with null values:

```
{
  "Step1": {
    "TypeAhead1": {
      "DRExtract1": {
        "Account": null,
        "Email": null,
        "Name": null,
        "Phone": null
      }
    }
  }
}
```

Or you can get the data from the Omniscript. Here's how to get it from Preview:

1. Click **Preview**.
2. Go to the step with the data.
3. Click the copy icon in the **Data JSON** tab.
4. Paste this JSON in a text editor, make the values null, and save it so you can copy it into the Data Mapper Transform.
    
    For example:
    
    ```
    {
      "timeStamp": null,
      "userProfile": null,
      "userTimeZoneName": null,
      "userTimeZone": null,
      "userCurrencyCode": null,
      "userName": null,
      "userId": null,
      "omniProcessId": null,
      "localTimeZoneName": null,
      "Step1": {
        "Account": null,
        "Email": null,
        "Name": null,
        "Phone": null
      }
    }
    ```

What's next: [Populate a DocuSign Template Using an Omnistudio Data Mapper Transform (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_populating_a_docusign_template_using_dataraptor_transform.htm&release=264.0.0&type=5 "For the managed package runtime, map Omniscript data to a DocuSign template using a Data Mapper Transform.")