---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93ae5ea1d6056d851592257b12f6d994fd83b9f411cb6dff7f3c395bce439faf
title: Rename Data JSON Nodes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_rename_data_json_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_rename_data_json_nodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87684447c99bf76565c2c76059c026ec97670fa2a493a2c0e7a63118eac5d832
description: For the managed package runtime, simplify and rename JSON node names by accessing the values in an Omniscript's data JSON. Access data sent into the Omniscript's data JSON from a parameter, an action's response data, or an element using merge fields.
products:
  - Omnistudio
release: "264"
---
# Rename Data JSON Nodes (Managed Package)

For the managed package runtime, simplify and rename JSON node names by accessing the values in an Omniscript's data JSON. Access data sent into the Omniscript's data JSON from a parameter, an action's response data, or an element using merge fields.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To rename a node:

1. From Omniscript Designer, click **Preview**.
2. Preview the Omniscript and view the resulting data JSON.
3. Locate the JSON node in the data JSON that you wish to rename.
4. Add a Set Values Action to the Omniscript.
5. In the Set Values Action, click **Add New Element Value**.
6. In the **Element Value Map**, in the **Element Name** field, enter the new JSON node name.
7. In the **Element Value Map**, in the **Value** field, enter the name of the JSON node you wish to rename using merge field syntax to map it to the new JSON node.
    
    Here's an example of a Set Values action's **Element Value Map** that renames responses and parameters:
    
    | Element Name | Value |
    | --- | --- |
    | FirstName | %FirstNameHTTPResponse% |
    | LastName | %LastNameHTTPResponse% |
    | Age | %AgeParameter% |
8. Preview the Omniscript again and view the new JSON node name.