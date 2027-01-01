---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2807bc246ddfe576fb18872e2008a45de193d6db23d13414aeeb6a1d2a7ca57a
title: Initial Configuration for the Knowledge Component in Classic Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_initial_configuration_for_the_knowledge_component_in_classic_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_initial_configuration_for_the_knowledge_component_in_classic_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 276e683620b83c44308f85433cb856ff03494560f2d084b2eefc4f896775b3e9
description: For the managed package runtime, if your organization has Salesforce Knowledge enabled, you can integrate it with Omniscript to enable users to search and view Salesforce Knowledge articles in the Omniscript. Omniscript also supports querying Lightning Knowledge once it has been enabled.
products:
  - Omnistudio
release: "264"
---
# Initial Configuration for the Knowledge Component in Classic Omniscript (Managed Package)

For the managed package runtime, if your organization has Salesforce Knowledge enabled, you can integrate it with Omniscript to enable users to search and view Salesforce Knowledge articles in the Omniscript. Omniscript also supports querying Lightning Knowledge once it has been enabled.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before enabling Lightning Knowledge, see [Lightning Knowledge Limitations](https://help.salesforce.com/articleView?id=knowledge_lightning_limitations.htm&language=en_US).

To configure the Knowledge component in an Omniscript, follow the instructions below:

1. From the Script Configuration section, expand the **Persistent Component** section.
2. Click the **vlcKnowledge** tab.
3. Enter a display label for the component and click **Render**.
4. (Optional) Beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, in LWC Omniscripts, select **Display Outside Omniscript** to enable Omniscripts to display Knowledge base articles outside of the Omniscript. For information on configuring this option, see [Opening Knowledge Base Articles Outside of a Classic Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_opening_knowledge_base_articles_outside_of_a_classic_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, launch Knowledge articles outside of an Omniscript using the Vlocity Omniscript Knowledge Base component in a Community or Lightning page.").
5. Expand the Knowledge Options section and click **Enable Knowledge**.
6. In the Knowledge Article Type Query Fields Map, on the left side, enter the **Article Type API** name. When Lightning Knowledge is enabled, enter the **Record Type API** name.
7. On the right side, enter the field API Name for the article body.
8. To query multiple fields for the article type, enter each field, comma-separated with no spaces. For example **Summary,vlocitycmt\_\_articleBody\_\_c**. Click **+Add New Key/Value Pair** to query additional Article Types.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_omniscript_knowledgearticletypequeryfieldsmap.png)
    
    When using Lightning Knowledge, perform the following steps:
9. In Knowledge Options, click **Lightning Knowledge**.
10. Enter the Lightning Knowledge object's **API name** into the **Lightning Knowledge Object API Name** field.
11. Lightning Knowledge queries **Record types** instead of Article types. To query multiple fields for the record enter each field, comma-separated with no spaces. For example **Summary\_\_c,Body\_\_c**.Click **+Add New Key/Value Pair** to query additional Record Types.