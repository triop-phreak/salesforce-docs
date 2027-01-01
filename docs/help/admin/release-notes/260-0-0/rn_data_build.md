---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5eaf04aba330a358a3024ebd9710efe10613a6dc44a21f282d0b2b9a155197
title: Build and Share Functionality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_data_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_build.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f813074002ba8722b2424a5907985d68efe4ab2ffbf13ed08bbe837b29ca474d
description: Extend the use of Data 360 by building a sharing functionality using data kits and packages.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Build and Share Functionality

Extend the use of Data 360 by building a sharing functionality using data kits and packages.

- **[Clean Up Data 360 Metadata in Older Sandboxes](https://help.salesforce.com/s/articleView?id=release-notes.rn_cleanup_data360_metadata_in_older_sandbox.htm&release=260&type=5)**  
    Remove outdated Data 360 metadata from sandboxes created before August 2024 and use them for a new setup without a refresh. The cleanup process identifies any non-Data 360 entities that reference Data 360 entities and packages containing outdated metadata.
- **[Deploy Data Kits Across Data Spaces](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_deploy_datakits_locally_across_dataspaces.htm&release=260&type=5)**  
    Replicate your Data 360 metadata and process definitions between data spaces within the same sandbox. Previously, to replicate configurations, such as calculated insights and segments, you manually recreated them in each data space. This process was time-consuming and prone to error. With local data kit deployment, you can create a standard data kit in your default data space. Then, deploy the data kit to other data spaces to ensure consistency and centralized governance. This feature supports standard data kits only. It doesn’t support DevOps data kits.
- **[Extend Data 360 by Using Custom Code with Code Extension (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_code_extension.htm&release=260&type=5)**  
    With code extension, you can bring your custom Python code into Data 360 to extend Data 360's native capabilities. If native Data 360 features don't meet your business requirements, deploy your custom logic across supported Data 360 features such as batch data transforms. For example, if you need advanced data transformations for your business use case, you can deploy custom business logic to Data 360 to implement your requirements. Data Custom Code SDK is the toolkit for creating and validating custom code for code extension.
- **[Protect Active Connector Settings in Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=release-notes.rn_protect_active_connector_settings_during_devops_datakit_deployment.htm&release=260&type=5)**  
    Ensure configuration stability and reduce the manual work required to re-authorize connections in Data 360 sandboxes. If a connector is active in the target org, DevOps data kit deployments now ignore changes to connector attributes to avoid overwriting your settings. This protection applies to all data stream connectors.