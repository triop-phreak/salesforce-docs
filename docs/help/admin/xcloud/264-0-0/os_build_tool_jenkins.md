---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9127c59b9b9db698f8b7b8d5cb0035b987ff8af13f6bbf29f45bf4b3c6127e9a
title: Run Salesforce CLI Commands in Jenkins (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_jenkins.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_jenkins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b67356529a2ff7894ecf18c397b6dcbc284cde16fa42619fa529bf7e577c5a25
description: For the managed package runtime, you can run Salesforce CLI commands in Jenkins.
products:
  - Omnistudio
release: "264"
---
# Run Salesforce CLI Commands in Jenkins (Managed Package)

For the managed package runtime, you can run Salesforce CLI commands in Jenkins.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. To run Salesforce CLI commands in Jenkins (or any other server) you must set up JWT Authorization.
2. To set up Jenkins for this project, first add the JWT Bindings.
    
    ![Add JWT bindings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_build_jwt_bindings.png)
3. Then add the build step.
    
    ![Add the build step](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_build_add_build_step.png)