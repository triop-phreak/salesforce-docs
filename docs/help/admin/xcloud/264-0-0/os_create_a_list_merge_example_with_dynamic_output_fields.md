---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d8fcf555e6edce204d18aba549eb600b21c22cc3e70b695d4463ec008d8ec2
title: Create a List Merge Example with Dynamic Output Fields (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_list_merge_example_with_dynamic_output_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_list_merge_example_with_dynamic_output_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7cb68790e9edd55cf6c4a0e42b69c1dc07de3343a86e11c144577640fc75fb0
description: For the managed package runtime, the final Integration Procedure is a modified version of the previous example. It uses Dynamic Output Fields to eliminate the duplicate FN and LN JSON nodes from the output.
products:
  - Omnistudio
release: "264"
---
# Create a List Merge Example with Dynamic Output Fields (Managed Package)

For the managed package runtime, the final Integration Procedure is a modified version of the previous example. It uses **Dynamic Output Fields** to eliminate the duplicate `FN` and `LN` JSON nodes from the output.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Importing Omnistudio for Managed Packages data packs into Omnistudio orgs is supported, and conversion is automatic. However, importing Omnistudio DataPacks into Omnistudio for Managed Packages orgs isn't supported.

1. [Create an Advanced List Merge Example](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_advanced_list_merge_example.htm&release=264.0.0&type=5 "For the managed package runtime, the next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.").
2. In the List Merge Action, give the **Dynamic Output Fields** setting a value of `include`.
3. On the Preview tab, in the Input Parameters pane, click **Add New Key/Value Pair**. Enter `include` as the **Key** and `birthdate,street,state,city,lastName,firstName,id` as the **Value**. Note that only commas, and not spaces, separate the node names.
4. Click **Execute**. The output should look something like this:
    
    ```
    {
      "contactMerge": [
        {
          "birthdate": "1975-10-03",
          "street": "300 Broadway",
          "state": "FL",
          "city": "Orlando",
          "lastName": "Jones",
          "id": "0036100001E5xrWAAR",
          "firstName": "Cathy"
        },
        {
          "birthdate": "1976-10-04",
          "street": "400 Washington Blvd",
          "state": "AZ",
          "city": "Phoenix",
          "lastName": "Jones",
          "id": "0036100001E5xrvAAB",
          "firstName": "Doug"
        },
        {
          "birthdate": "1973-10-01",
          "street": "100 Main Street",
          "state": "CA",
          "city": "San Francisco",
          "lastName": "Smith",
          "id": "0036100001E5xqnAAB",
          "firstName": "Albert"
        },
        {
          "birthdate": "1974-10-02",
          "street": "200 Second Street",
          "state": "OR",
          "city": "Portland",
          "lastName": "Smith",
          "id": "0036100001E5xr2AAB",
          "firstName": "Ben"
        }
      ]
    }
    ```