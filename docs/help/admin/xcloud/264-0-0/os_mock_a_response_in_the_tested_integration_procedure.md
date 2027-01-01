---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9760e6978b2d09fe79046c88f853db5160d6ec6e08df36c53f733e47110381a7
title: Mock a Response in the Tested Integration Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_mock_a_response_in_the_tested_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_mock_a_response_in_the_tested_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b24c4cff59eccb081b927c3003d3211e3000742a3b3fcb419fa7ba52885b4d6
description: For the managed package runtime, before you create the example Test Procedure, add a Mock Response Map to the Integration Procedure to be tested.
products:
  - Omnistudio
release: "264"
---
# Mock a Response in the Tested Integration Procedure (Managed Package)

For the managed package runtime, before you create the example Test Procedure, add a Mock Response Map to the Integration Procedure to be tested.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Integration Procedures tab and open the Integration Procedure to be tested.
2. If the Integration Procedure is active, click **Deactivate Version** so you can edit it.
3. In the Procedure Configuration, click **Edit as JSON**.
4. Edit the `mockResponseMap` node as follows:
    
    ```
    "mockResponseMap": {
        "IfOtherState": {
            "DefaultSalesTax": 0.06
        }
    }
    ```
5. Click **Edit in Property Editor**.
6. Click **Activate Version**. The Integration Procedure to be tested must be active.