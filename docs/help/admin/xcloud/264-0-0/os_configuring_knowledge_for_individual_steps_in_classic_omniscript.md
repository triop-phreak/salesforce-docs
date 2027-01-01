---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 282a4e0a25d6419be201a1a10a704e8012a16b3c1eac05b619b4a53446f1b131
title: Configuring Knowledge for Individual Steps in Classic Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configuring_knowledge_for_individual_steps_in_classic_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_knowledge_for_individual_steps_in_classic_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32e9d8f58d8c219f53b37ed2a1f0032f1a515a31d05a71a047e4a30986513c28
description: For the managed package runtime, after finishing the Initial Configuration for the Knowledge Component in an Omniscript, you can configure the integration with Knowledge for the Omniscript Steps.
products:
  - Omnistudio
release: "264"
---
# Configuring Knowledge for Individual Steps in Classic Omniscript (Managed Package)

For the managed package runtime, after finishing the Initial Configuration for the Knowledge Component in an Omniscript, you can configure the integration with Knowledge for the Omniscript Steps.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To configure Knowledge at the step level:

1. From the Omniscript Designer, click the Step that should display the Knowledge component.
2. Under Show Persistent Component, select **vlcKnowledge**.
3. Expand the **Knowledge Options** section.
4. **Language** is defaulted to **English** and **Publish Status** to **Online**.
5. In the **Keyword** field, enter one or more static values, such as a literal string, or a merge field to build the query string. For information on merge fields see, [Access Omniscript Data JSON with Merge Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_access_omniscript_data_json_with_merge_fields.htm&release=264.0.0&type=5 "For the managed package runtime, enable Omniscript elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is \"FirstName\": \"John\", then the merge field %FirstName% returns John.").
6. In the **Data Category Criteria** field, enter a query for the Data Category. This helps to filter the articles. For example, **Type\_\_c AT (Internet\_\_c)**. Note that you do not need to enter **WITH DATA CATEGORY**. See [With Data Category filtering Expression](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_with_datacategory.htm) from the **Force.com SOQL and SOSL Reference** for more information on building queries for Data Categories.
7. (Optional) When lightning knowledge is enabled, enter article **Record Type**s into the **Record Type Filter** field to filter the record types queried by the step.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omniscript_lightning_knowledge_step.png)