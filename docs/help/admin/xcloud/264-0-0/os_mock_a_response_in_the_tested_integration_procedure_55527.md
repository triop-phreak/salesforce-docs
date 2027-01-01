---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2b6b750f7a9b6e756a4b3e18b9dce73332f28c2cd6a0d740eeb13c288adb306
title: Mock a Response in the Tested Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_mock_a_response_in_the_tested_integration_procedure_55527.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_mock_a_response_in_the_tested_integration_procedure_55527.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3272efe3af74a78e3bd0e0e3d6e2158b9eee5751a96e146f4fcb336bf6fb4209
description: Before you create the example Test Procedure, add a Mock Response Map to the Integration Procedure to be tested.
products:
  - Omnistudio
release: "264"
---
# Mock a Response in the Tested Integration Procedure

Before you create the example Test Procedure, add a Mock Response Map to the Integration Procedure to be tested.

1. Go to the Omnistudio Integration Procedures tab and open the Integration Procedure to be tested.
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