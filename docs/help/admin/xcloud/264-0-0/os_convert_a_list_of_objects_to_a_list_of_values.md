---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce5f66b3d3597b489e6981a621b1d7ed72c6bf1b94533009a53769d800a6edda
title: Convert a List of Objects to a List of Values (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_convert_a_list_of_objects_to_a_list_of_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_convert_a_list_of_objects_to_a_list_of_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f26e353488cb4d4f3df10332d196ec1f00444f9c537e65645fbbf39471cd2906
description: For the managed package runtime, you can convert a list of JSON objects (key-value pairs in braces) to a list of single values, regardless of the length of the list. The trick is to use a formula to remove the second level of the hierarchy.
products:
  - Omnistudio
release: "264"
---
# Convert a List of Objects to a List of Values (Managed Package)

For the managed package runtime, you can convert a list of JSON objects (key-value pairs in braces) to a list of single values, regardless of the length of the list. The trick is to use a formula to remove the second level of the hierarchy.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005ucB/MdLGS.8_Jlkh6WxXtdoanMEdPnnuRDBC3lpj1UB5YoA).

To create an Omnistudio Data Mapper Transform that converts a list of objects to a list of values:

1. Go the Data Mapper Designer tab and click **New**. The Create dialog is displayed.
2. Specify a name for the Data Mapper and configure its settings as follows:
    
    - **Interface Type** — Transform
    - **Input Type** — JSON
    - **Output Type** — JSON
3. Click **Save**. The Transforms tab of the Data Mapper Interface page is displayed.
4. Go to the Formulas tab. In the **Formula** field, enter `ObjectList:Property`. In the **Formula Result Path** field, enter `FormulaList`.
5. Go to the Transforms tab. Expand the **Input JSON** pane and paste the following JSON data into it:
    
    ```
    {
      "ObjectList": [
        {
          "Property": "P9034"
        }
      ]
    }
    ```
6. Expand the **Expected JSON Output** pane and paste the following JSON data into it:
    
    ```
    {
      "PropertyValueList": [
        "P9034"
      ]
    }
    ```
7. Click the **+** icon and add the following mapping:
    
    - **Input JSON Path** — FormulaList
    - **Output JSON Path** — PropertyValueList
    
    Note that you only have to create a mapping between the top-level nodes.
8. Expand the **Current JSON Output** pane. Its contents should look like this:
    
    ```
    {
      "PropertyValueList": "Text"
    }
    ```
9. Go to the Preview tab and paste the following JSON data into the **Input** pane:
    
    ```
    {
      "ObjectList": [
        {
          "Property": "P9034"
        },
        {
          "Property": "P6538"
        },
        {
          "Property": "P1234"
        },
        {
          "Property": "P5678"
        },
        {
          "Property": "P2345"
        },
        {
          "Property": "P7654"
        }
      ]
    }
    
    ```
10. Click **Execute**. The Response should look like this:
    
    ```
    {
      "PropertyValueList": [
        "P9034",
        "P6538",
        "P1234",
        "P5678",
        "P2345",
        "P7654"
      ]
    }
    ```
11. Add or subtract list items in the JSON data in the **Input** pane and click **Execute** again. Note that the output changes accordingly.