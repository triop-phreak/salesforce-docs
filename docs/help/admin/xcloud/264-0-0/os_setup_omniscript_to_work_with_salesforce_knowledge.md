---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 234ba240a209941ac1e62d9b02dba63616b84787c5d90e7156938a9466497a02
title: Set Up Omniscript to Work with Salesforce Knowledge (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setup_omniscript_to_work_with_salesforce_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omniscript_to_work_with_salesforce_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ffe9c0022feb6ac8f1567b649761ed1a3a90257beaaa410900de12d3799ae5
description: For the managed package runtime, to let users search and view Salesforce Knowledge articles in an Omniscript, integrate Salesforce Knowledge into the Omniscript. Omniscript also supports querying Lightning Knowledge.
products:
  - Omnistudio
release: "264"
---
# Set Up Omniscript to Work with Salesforce Knowledge (Managed Package)

For the managed package runtime, to let users search and view Salesforce Knowledge articles in an Omniscript, integrate Salesforce Knowledge into the Omniscript. Omniscript also supports querying Lightning Knowledge.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Enable Salesforce Knowledge.
- (Optional) Enable Lightning Knowledge.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip Because search results display a maximum of 2000 results, set up search filters so users can refine their criteria for more accurate results.

To set up Omniscript for Salesforce Knowledge:

1. From the Setup panel, expand the **Knowledge Options** section and select **Enable Knowledge**.
2. (Optional) To integrate Lightning Knowledge with Omniscript, select **Use Lightning Knowledge**. Lightning Knowledge must be enabled in your org.
3. (Optional) To open Knowledge articles outside of an Omniscript using the **Vlocity Omniscript Knowledge Base** component in a Community or Lightning page, select **Display Outside Omniscript**.
4. If needed, to filter Knowledge articles by record type, select **Filter Knowledge Search by Record Type**.
    
    Knowledge searches use only the types listed in the Record Type Filter property for the step.
5. To search only specific fields in articles, use the Knowledge Article Type Query Fields Map section.
    1. In **Article/Record Type API Name**, enter the Article Type API name for Classic Knowledge or enter the Record Type API name when **Use Lightning Knowledge** is enabled.
    2. In **Field API Name**, enter the API name of the field to include in searches, such as Title.
        
        For multiple fields, enter a comma-separated list with no spaces, such as Title, namespace\_\_richText\_\_c,Summary.
        
        The Omniscript preview displays these fields.
6. To query additional fields and record types, click **\+ Add New Knowledge Type Field Map** and repeat step 5.
7. If **Use Lightning Knowledge** is enabled, enter the Lightning Knowledge object's API name into the **Lightning Knowledge Object API Name** field, such as namespace\_\_Knowledge\_\_kav.
8. (Optional) In **Label**, enter the text displayed above the Knowledge component, such as Suggested Articles.