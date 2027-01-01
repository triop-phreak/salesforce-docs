---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06b6627f907e5de23ea81abe5ca7ce554bd3119dcd34b769c40ea1ac3ea00ac1
title: Create a List Merge Example with Dynamic Output Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_list_merge_example_with_dynamic_output_fields_53990.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_list_merge_example_with_dynamic_output_fields_53990.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36087ed35f75146173252e38e44979ad3be663056ff7feea15430c2a49d5f2cd
description: The final Integration Procedure is a modified version of the previous example. It uses Dynamic Output Fields to eliminate the duplicate FN and LN JSON nodes from the output.
release: "264"
---
# Create a List Merge Example with Dynamic Output Fields

The final Integration Procedure is a modified version of the previous example. It uses **Dynamic Output Fields** to eliminate the duplicate `FN` and `LN` JSON nodes from the output.

If you’re using the designer on a managed package, you can download a data pack of this example from [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWqS/jG19Sgy5h1tcDvTBx3PWSIIg2GmdxH2xLcQAsGW3FBk).

1. [Create an Advanced List Merge Example](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_advanced_list_merge_example_53889.htm&release=264.0.0&type=5 "The next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.").
2. In the List Action, give the **Dynamic Output Fields** setting a value of `include`.
3. Go to the Preview tab.
4. Click **Edit as JSON**. If you’re using the designer on a managed package, click **Preview**, and then click **Edit as JSON**.
5. Click **Add New Key-Value Pair**. Enter `include` as the key, and `birthdate,street,state,city,lastName,firstName,id` as the value. Only commas, and not spaces, separate the node names.
6. Click **Execute**. The output is similar to this example:
    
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