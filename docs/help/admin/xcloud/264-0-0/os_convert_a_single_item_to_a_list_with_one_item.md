---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82ba72e16c68aeb5db66fba0c919e56dd82bf279958b84a54453b3af4f2ec222
title: Convert a Single Item to a List with One Item (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_convert_a_single_item_to_a_list_with_one_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_convert_a_single_item_to_a_list_with_one_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ce0493f92256f0eca45add62aebeece93bd54147e7e37c8c942273f94dd1440
description: For the managed package runtime, in some cases, a component's output that isn't in list format must pass to another component that only accepts a list. You can use the Output Data Type setting in an Omnistudio Data Mapper Transform to perform this conversion.
products:
  - Omnistudio
release: "264"
---
# Convert a Single Item to a List with One Item (Managed Package)

For the managed package runtime, in some cases, a component's output that isn't in list format must pass to another component that only accepts a list. You can use the **Output Data Type** setting in an Omnistudio Data Mapper Transform to perform this conversion.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uTx/UYFJnROoSVhUuC9glpQBp9rXrZz1F4pADepGa1MQ358).

To create a Data Mapper Transform that puts an item in a list:

1. Go the Data Mapper Designer tab and click **New**. The Create dialog is displayed.
2. Specify a name for the Data Mapper and configure its settings as follows:
    
    - **Interface Type** — Transform
    - **Input Type** — JSON
    - **Output Type** — JSON
3. Click **Save**. The Transforms tab of the Data Mapper Interface page is displayed.
4. Expand the **Input JSON** pane and paste the following JSON data into it:
    
    ```
    {
      "Contact": {
        "Id": "0036100000423z8AAA",
        "FirstName": "Amy",
        "LastName": "Smith"
      }
    }
    ```
5. Click the **+** icon and add the following mapping:
    
    - **Input JSON Path** — Contact
    - **Output JSON Path** — Contacts
    - **Output Data Type** — List<Map>
    
    Note that you only have to create a mapping for the top-level node.
6. Expand the Current JSON Output pane. Its contents should look like this:
    
    ```
    {
      "Contacts": [
        {}
      ]
    }
    ```
7. Go to the Preview tab and click **Execute**. The Response should look like this:
    
    ```
    {
      "Contacts": [
        {
          "LastName": "Smith",
          "FirstName": "Amy",
          "Id": "0036100000423z8AAA"
        }
      ]
    }
    ```