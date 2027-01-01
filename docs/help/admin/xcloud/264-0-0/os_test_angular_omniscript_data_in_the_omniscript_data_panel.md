---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eefe94521bd3a355fd800640ee151e3dee2d809da53eccf40bd69fe3ba483b1
title: Test Angular Omniscript Data in the Omniscript Data Panel (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_angular_omniscript_data_in_the_omniscript_data_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_angular_omniscript_data_in_the_omniscript_data_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eb8f1c2c2add53da9319771baa5ec855342aafadcb8df699315405c455d225e
description: For the managed package runtime, test data while previewing an Angular Omniscript by using the Omniscript Data panel.
products:
  - Omnistudio
release: "264"
---
# Test Angular Omniscript Data in the Omniscript Data Panel (Managed Package)

For the managed package runtime, test data while previewing an Angular Omniscript by using the Omniscript Data panel.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Test an Angular Omniscript's ContextId functionality by entering a Record ID into the Data panel's ContextId field. Omniscript automatically generates the ContextId when the Omniscript is on a Record page. The ContextId can also be set manually using [Set Values](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_in_an_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, use the Set Values action to set element values in subsequent steps, rename JSON nodes, create dynamic values, and concatenate data. Set Values actions use merge fields to access JSON data in other Omniscript elements.") or dynamically by accessing the Id of the current user in [Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_environment_variables_in_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, you can use environment variables to define Default Values and Filter Values, and in Formulas.").

1. Preview the Omniscript, and click **Data**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/angular_os_data.png)
2. In the ContextId field, enter a Record ID.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/angular_os_fetch.png)
3. Pass the Record ID into the ContextId JSON node by clicking **Fetch**.
4. (Optional) Clear the data JSON when Fetch is clicked by checking **Clear Data on Fetch**.