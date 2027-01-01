---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4016d74fac3593a3fa89c12549841233a61630cafa29c6deb1662891f7c5005
title: Map Fields from the Omniscript to the DocuSign Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_mapping_fields_from_the_omniscript_to_the_docusign_template_23832.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_mapping_fields_from_the_omniscript_to_the_docusign_template_23832.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da4ea0650aecd09657de8e44eb340eee68be8b15c11d800d0b1393b840ee1c41
description: To populate a DocuSign template, you define Omniscript data as input to an Omnistudio Data Mapper Transform, which uses that data to populate the template. You can construct the Omniscript data manually or copy it from the Omniscript.
products:
  - Omnistudio
release: "264"
---
# Map Fields from the Omniscript to the DocuSign Template

To populate a DocuSign template, you define Omniscript data as input to an Omnistudio Data Mapper Transform, which uses that data to populate the template. You can construct the Omniscript data manually or copy it from the Omniscript.

Before you begin: [Get DocuSign Templates from Omnistudio DocuSign Setup](https://help.salesforce.com/s/articleView?id=xcloud.os_fetch_docusign_templates_in_omnistudio_23737.htm&release=264.0.0&type=5 "Retrieve the templates from your DocuSign account.")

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

What's next: [Populate a Docusign Template for Omniscripts with a Data Mapper Transform](https://help.salesforce.com/s/articleView?id=xcloud.os_populating_a_docusign_template_using_dataraptor_transform_23848.htm&release=264.0.0&type=5 "Map Omniscript data to a Docusign template using a Data Mapper Transform.")