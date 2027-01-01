---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5af9b1a5cf65d02d74c258509642cc8237960cec0da2d8fd466be1d55f9b07b2
title: Workflow for List Merge Action Examples (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_list_merge_action_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_list_merge_action_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af8dc748fb9110bc8f7f6d5976795ec3cc75e58cf7c9f16b3cad432493a5edbf
description: For the managed package runtime, three Integration Procedures with List Merge Actions demonstrate a basic list merge, an advanced list merge, and a list merge with dynamic output fields. Each example builds on the previous example.
products:
  - Omnistudio
release: "264"
---
# Workflow for List Merge Action Examples (Managed Package)

For the managed package runtime, three Integration Procedures with List Merge Actions demonstrate a basic list merge, an advanced list merge, and a list merge with dynamic output fields. Each example builds on the previous example.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To build these examples:

1. [Create a Basic List Merge Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_basic_list_merge_example.htm&release=264.0.0&type=5 "For the managed package runtime, the first Integration Procedure retrieves all Contacts with the same AccountId in two lists, one containing addresses, the other birthdates. It then merges the two lists into one.").
2. [Create an Advanced List Merge Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_advanced_list_merge_example.htm&release=264.0.0&type=5 "For the managed package runtime, the next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.").
3. [Create a List Merge Example with Dynamic Output Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_list_merge_example_with_dynamic_output_fields.htm&release=264.0.0&type=5 "For the managed package runtime, the final Integration Procedure is a modified version of the previous example. It uses Dynamic Output Fields to eliminate the duplicate FN and LN JSON nodes from the output.").

- **[Create a Basic List Merge Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_basic_list_merge_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the first Integration Procedure retrieves all Contacts with the same AccountId in two lists, one containing addresses, the other birthdates. It then merges the two lists into one.
- **[Create an Advanced List Merge Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_advanced_list_merge_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the next Integration Procedure is a modified version of the previous example. Instead of matching list items using Id fields, it uses the Advanced Merge feature to match first and last names.
- **[Create a List Merge Example with Dynamic Output Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_list_merge_example_with_dynamic_output_fields.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the final Integration Procedure is a modified version of the previous example. It uses **Dynamic Output Fields** to eliminate the duplicate `FN` and `LN` JSON nodes from the output.
- **[Use Advanced List Merge to Remove Duplicates (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_list_action_remove_duplicates.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the next Integration Procedure uses the Advanced Merge feature to remove duplicates from a list.