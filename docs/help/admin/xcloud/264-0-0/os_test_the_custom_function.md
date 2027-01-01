---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c61e58ba815a5ebc673dc6541f9f2a34aa7eab1fd5dbdfcee9b1c8eb5955e198
title: Test the Custom Function (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_the_custom_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_custom_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b771532f28968c27544efa07dc913c72306b71b7b874304003e32d020d7eb92
description: For the managed package runtime, to verify that you have configured the custom function correctly, go to the Omnistudio Data Mapper Designer Formula tab, add a formula, and type the first letter of the function name. The list of available functions is displayed, and if your configuration is correct, your function is listed.
products:
  - Omnistudio
release: "264"
---
# Test the Custom Function (Managed Package)

For the managed package runtime, to verify that you have configured the custom function correctly, go to the Omnistudio Data Mapper Designer Formula tab, add a formula, and type the first letter of the function name. The list of available functions is displayed, and if your configuration is correct, your function is listed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, you can create a Data Mapper to test the SUM function:

1. Go to the Data Mapper Designer and click **New**.
2. Set the Interface Type to Transform and the Input Type and Output Type to JSON. Click **Save**.
3. Go to the Transforms tab and provide the following Input JSON:
    
    ```
    {
      "a": 2,
      "b": 3
    }
    ```
4. Go to the Formulas tab and click **Add Formula**.
5. Enter SUM(a, b) in the Formula field and total in the Formula Result Path.
6. Go to the Transforms tab, click **Quick Match**, and click **Auto Match**.
7. Go to the Preview tab and click **Execute**. The Response should look like this, although the items might be in a different order:
    
    ```
    {
      "a": 2,
      "b": 3,
      "total": 5
    }
    ```