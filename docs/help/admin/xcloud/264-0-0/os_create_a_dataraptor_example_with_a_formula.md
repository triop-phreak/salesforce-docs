---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46c05b05869728e334446883c7bbedd361abf7efb9113f16605b7903305ddd3c
title: Create an Omnistudio Data Mapper Example with a Formula (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_dataraptor_example_with_a_formula.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_example_with_a_formula.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cafeb54bd29ee5db5e5f51c3331e23115ec56297fb3b8590e13621694ddc1f21
description: For the managed package runtime, the following example accepts a list of prices and uses a formula to compute the total price.
products:
  - Omnistudio
release: "264"
---
# Create an Omnistudio Data Mapper Example with a Formula (Managed Package)

For the managed package runtime, the following example accepts a list of prices and uses a formula to compute the total price.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uSL/W3iE_K1RvR0Vc8PiS8XHYBJj1nFnbaZkUOuFSwySheA).

To create this Data Mapper Transform, perform these steps:

1. Go the Omnistudio Data Mapper Designer tab and click **New**. The Create dialog is displayed.
2. Specify a name for the Data Mapper and configure its settings as follows:
    
    - **Interface Type**: Transform
    - **Input Type**: JSON
    - **Output Type**: JSON
3. Click **Save**. The Data Mapper Interface page is displayed.
4. Go to the Formulas tab and click **Add Formula**.
5. In the **Formula** field, enter SUM(Products:Price).
6. In the **Formula Result Path** field, enter TotalPrice.
7. On the Transforms tab, expand the **Input JSON** pane and paste this JSON structure into it:
    
    ```
    {
        "CustomerName": "Bob Smith",
        "Products": [
            {
                "Name": "iPhone",
                "Price": 600
            },
            {
                "Name": "iPhone Case",
                "Price": 30
            },
            {
                "Name": "Ear Buds",
                "Price": 200
            }
        ]
    }
    ```
8. Expand the **Expected JSON Output** pane and paste this JSON structure into it:
    
    ```
    {
        "CustomerName": "Bob Smith",
        "TotalPrice": 830,
        "Products": [
            {
                "Name": "iPhone",
                "Price": 600
            },
            {
                "Name": "iPhone Case",
                "Price": 30
            },
            {
                "Name": "Ear Buds",
                "Price": 200
            }
        ]
    }
    ```
9. Click **Quick Match**. In the Quick Match window, click **Auto Match**, then click **Save**.
10. On the Preview tab, click **Execute**.
    
    If you have built the example correctly, the JSON structure in the Response pane matches the Expected JSON Output except for the order of the top-level nodes.
11. In the Input pane, change one or more of the prices, then click **Execute** again.
    
    Note how the `TotalPrice` value changes.