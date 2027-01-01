---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7193763d4ab0792e47d9a2075f6fbcf96a9fe8da1476ee0b6e2e60276e446584
title: Test LWC Omniscript Data in the Omniscript Data Panel (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_lwc_omniscript_data_in_the_omniscript_data_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_lwc_omniscript_data_in_the_omniscript_data_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e1ef7f0e7a6a0b12e5c0355fc52b4bdf98e570103bc136fd2cf2f2cbd6540dd
description: For the managed package runtime, test data while previewing an LWC Omniscript by using the Omniscript Data panel.
products:
  - Omnistudio
release: "264"
---
# Test LWC Omniscript Data in the Omniscript Data Panel (Managed Package)

For the managed package runtime, test data while previewing an LWC Omniscript by using the Omniscript Data panel.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For information on loading larger data sets into Omniscript, see [Load Data into Omniscript Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_load_data_into_omniscript_elements.htm&release=264.0.0&type=5 "For the managed package runtime, populate Omniscript elements with data to prefill elements, create selectable options, dynamically display elements, and test functionality. Load data into your Omniscript using Omnistudio Data Mappers, Integration Procedures, HTTP Actions, URL parameters, or Apex.").

Test an LWC Omniscript's ContextId functionality by entering a recordId into the Data panel's ContextId field. Omniscript automatically generates the ContextId when the Omniscript is on a Record page. The ContextId can also be set manually using [Set Values](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_in_an_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, use the Set Values action to set element values in subsequent steps, rename JSON nodes, create dynamic values, and concatenate data. Set Values actions use merge fields to access JSON data in other Omniscript elements.") or dynamically by accessing the Id of the current user in [Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_environment_variables_in_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, you can use environment variables to define Default Values and Filter Values, and in Formulas."). Test additional data in Omniscripts by entering key-pair values into the data JSON.

1. Preview the Omniscript, and click **Data**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_os_data.png)
2. In the ContextId field, enter a Record ID.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_os_update.png)
3. Pass the Record ID into the ContextId JSON node by clicking **Update**.
4. To test additional data:
    1. Preview the Omniscript, and click **Data**.
    2. Click **Add New Key/Value Pair**, and enter a Key and a Value to pass into the data JSON.
    3. Click **Update** to preview the data.