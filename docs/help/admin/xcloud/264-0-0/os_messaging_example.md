---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d282764ae58a11ef415a69d35d5c2f5509d37632a709ad64a88a1459c1d9ada
title: Messaging Example (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_messaging_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_messaging_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6b21922929395d816cb6efd1869049c3a318deaf08eaa41af6709ff2d344685
description: "For the managed package runtime, in this example, a Requirement message displays when a user is under the age of eighteen:"
products:
  - Omnistudio
release: "264"
---
# Messaging Example (Managed Package)

For the managed package runtime, in this example, a Requirement message displays when a user is under the age of eighteen:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- The Messaging element's **Validation Expression** fails when the **Birthdate** field has a value, and the **AgeFormula** element is less than eighteen:
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_messaging_element_properties.png)
- The Formula element uses the **AGE** function to return the age of the user based on the date entered into the **Birthdate** element:
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_formula_age.png)
- The Requirement message displays when the validation fails:
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_newport_messaging_requirement.gif)