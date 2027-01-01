---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36785e2935e1ea7c88a3c518ececd2987a68f1cfee8a8ed859f8c1bc2975545d
title: Test a Calculation Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_a_calculation_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_a_calculation_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc1aaf26e30b63e38971a1bd7b8034809a48801a734d3e86fd3ff43432e381f0
description: For the managed package runtime, we recommend that you use the Simulator tab to test the calculation procedure you just created before going on to create other calculation procedures, Integration Procedures, or Omniscripts.
products:
  - Omnistudio
release: "264"
---
# Test a Calculation Procedure (Managed Package)

For the managed package runtime, we recommend that you use the Simulator tab to test the calculation procedure you just created before going on to create other calculation procedures, Integration Procedures, or Omniscripts.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. On the calculation procedure page, click the **Simulate** tab.
2. Enter or change the information in the available fields.
3. To see only the end results of the calculation, click **Simulate Final Step**.
    
    Vlocity shows the results of the final calculation step. It also shows the Input JSON (with all the values you entered in step 2 of the test) and the Output JSON.
    
    OR
4. To see the results of every calculation step you entered and the final result, click **Simulate All Steps**.
    
    Vlocity shows the results of every step in the calculation procedure, the variables of all the values for each step, the Input JSON, and the Output JSON.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
    
    Tip
    
    If you tried Simulate Final Step and didn't get the correct result, do Simulate All Steps then examine the results starting with the first step to see which calculation step isn't working right.