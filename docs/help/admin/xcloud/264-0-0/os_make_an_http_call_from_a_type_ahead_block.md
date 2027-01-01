---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 813d94805fa95b8f481bacfe470fff5774a4f06517855e95f46b946760ade956
title: Make an HTTP Call from a Type Ahead Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_make_an_http_call_from_a_type_ahead_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_make_an_http_call_from_a_type_ahead_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9dee0a1d1ab6fe973f62007341d87ce37132690d77f61fb3beabf60162b22f
description: For the managed package runtime, retrieve data from a URL in your Type Ahead Block using an HTTP Action.
products:
  - Omnistudio
release: "264"
---
# Make an HTTP Call from a Type Ahead Block (Managed Package)

For the managed package runtime, retrieve data from a URL in your Type Ahead Block using an HTTP Action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. [Add a Type Ahead Block](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block.htm&release=264.0.0&type=5 "For the managed package runtime, configure how users can create and edit records in Edit Block.") to your Omniscript.
2. Drag the HTTP action into the Type Ahead Block. See [Omniscript Script Structure Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_script_structure_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, Omniscripts are defined by Administrators directly within the application.") for more information.
3. Configure your HTTP Action by entering your HTTP Path and your HTTP Method.
4. Add fields to your Type Ahead Block for the items that are being returned by the HTTP action.
5. (Optional) By default, user input will be filtered against a LIKE match. To return unfiltered results check the **Disable Data Filter** checkbox in the Type Ahead Block's properties.