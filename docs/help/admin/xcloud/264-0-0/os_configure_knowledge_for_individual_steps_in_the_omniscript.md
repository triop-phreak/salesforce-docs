---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6febd7bbee2f3b5db4e4340b198ead091bf53a2c9c7c682375b4a590218ba0cc
title: Configure Knowledge for Individual Steps in the Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_knowledge_for_individual_steps_in_the_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_knowledge_for_individual_steps_in_the_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99efa82a3e0d9bbbbdfeeb1b006c71bdb4dd0b03c1bc83ad99d34abd66c23f70
description: For the managed package runtime, after the initial configuration to set up your Omniscript to work with Salesforce Knowledge, integrate Knowledge in your Omniscript Steps. Configure options on each step to enable Knowledge and filter results.
products:
  - Omnistudio
release: "264"
---
# Configure Knowledge for Individual Steps in the Omniscript (Managed Package)

For the managed package runtime, after the initial configuration to set up your Omniscript to work with Salesforce Knowledge, integrate Knowledge in your Omniscript Steps. Configure options on each step to enable Knowledge and filter results.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before you begin, set up your Omniscript to work with Salesforce Knowledge. See [Set Up Omniscript to Work with Salesforce Knowledge (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omniscript_to_work_with_salesforce_knowledge.htm&release=264.0.0&type=5 "For the managed package runtime, to let users search and view Salesforce Knowledge articles in an Omniscript, integrate Salesforce Knowledge into the Omniscript. Omniscript also supports querying Lightning Knowledge.").

1. From the Omniscripts Designer, click the Step that you want to display the Knowledge component.
2. In the Properties panel, expand the **Knowledge Options** section, and click **Enable Knowledge**.
3. Update **Language** from the default value **English** to your preferred language.
4. Update **Public Status** from the default value Online to **Archive** or **Draft**.
5. In the **Keyword** field, enter the text to search for.
    
    This text can be literal text, such as Service Disconnect.
    
    Or you can use merge fields for variable data. For example, enter %RouterType% to enable your users to enter keywords to search for in a Text element whose **Name** is RouterType. For information on merge fields, see [Access Omniscript Data JSON with Merge Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_access_omniscript_data_json_with_merge_fields.htm&release=264.0.0&type=5 "For the managed package runtime, enable Omniscript elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is \"FirstName\": \"John\", then the merge field %FirstName% returns John.").
6. To filter articles by their [Data Category](https://help.salesforce.com/articleView?id=category_whatis.htm&type=5&language=en_US), enter a SOQL query in the **Data Category Criteria** field.
    
    For example, enter Troubleshooting\_\_c AT (Router\_\_c) to show articles from the subcategory `Router` under the parent category `Troubleshooting`.
    
    For more information on building queries for Data Categories, see [With Data Category filtering Expression](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_with_datacategory.htm)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    You don’t need to enter **WITH DATA CATEGORY** in your query.
7. If needed, when Filter Knowledge Search by Record Type or Lightning Knowledge is enabled in the Setup panel, enter the Record Type's API name in **Record Type Filter** to search those record types.
    
    For multiple Record Types, enter a comma-separated list with no spaces, such as FAQ,INFO.