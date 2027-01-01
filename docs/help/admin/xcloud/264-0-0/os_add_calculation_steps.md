---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d8ed6f9d136c5290f64c466afbde33a12aba6b43d0adc3a741bd2bad052fbf7
title: Add Calculation Steps (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_calculation_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_calculation_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff12c0812d02694a50a03f9b457c78a6cf5b52374ab4a15d1e7191f5d7eed0a2
description: For the managed package runtime, a calculation step includes one or more mathematical operations and/or functions.
products:
  - Omnistudio
release: "264"
---
# Add Calculation Steps (Managed Package)

For the managed package runtime, a calculation step includes one or more mathematical operations and/or functions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. On the Procedure Calculation tab of the calculation procedure's page, scroll down to the Calculation Steps section.
2. Click **\+ Add Step**
3. Select **Calculation**.
4. In the first field, enter a constant or a variable, then press Return.
5. Enter an operator and press Return. Choose from the following operators:
    
    - **+** (plus sign)
    - **–** (minus sign)
    - **\*** (asterisk)
    - **/** (backslash)
    - **^** (caret)
    - **(** (open parentheses)
    - **)** (closed parentheses)
6. Enter the next item and press Return.
7. Keep entering operators and items until you've completed the calculation.
8. To make this calculation step conditional, select **Conditional Step**.
    
    Enter the condition that will invoke this calculation step.
9. To include the calculation output in the calculation output data, select **Include in Calculation Output**.
10. Click **Save Calculation Procedure**.