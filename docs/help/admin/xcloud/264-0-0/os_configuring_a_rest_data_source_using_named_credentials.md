---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce00a20470a9f725249a9e8ff9c849c057da98d8d8326a5af52cc361b4d9f47a
title: Configuring a REST Data Source Using Named Credentials (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configuring_a_rest_data_source_using_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_a_rest_data_source_using_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f502ab2e94fa31857e027732a3e00979481d96c734debd87b2e96cc08a04d8d
description: For the managed package runtime, configure a REST data source using Named Credentials to authenticate Apex callouts.
products:
  - Omnistudio
release: "264"
---
# Configuring a REST Data Source Using Named Credentials (Managed Package)

For the managed package runtime, configure a REST data source using Named Credentials to authenticate Apex callouts.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To create a named credential, see [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm).

To configure a REST data source:

1. On the Vlocity Cards tab, click **New** to configure a data source for a new card component, or select an existing component to configure its data source.
2. In the Cards Designer, in the Layout or Cards pane, from the **Data Source** picklist, select **REST**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/restdatasource.png)
3. From the **Subtype** picklist, select **Named Credential**.
4. In the **Path** box, enter the REST endpoint URL.
5. Specify the REST method:
    
    - `GET`—Requests data specified by the parameters of the URL.
    - `POST`—Sends JSON data specified in the Body text area.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/screenshot___rest___post.png)
    
    You can use Context Variables to pass inherited values with either method.