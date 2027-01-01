---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06ba07a70194093e1b2a628b8f1340b5b2c3f08a56ac1db6cefd093c68f6c17d
title: Configure for Deployment from a JSON File (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_for_deployment_from_a_json_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_from_a_json_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e293d87ef5e89d370dfe8447b7f6c1a6a73d866955b09cda3e232b127bef713
description: For the managed package runtime, you can specify a DataPack as a Source and deploy to either an org or a Git repository Target. The DataPack must include all the objects you want to deploy in a single JSON file.
products:
  - Omnistudio
release: "264"
---
# Configure for Deployment from a JSON File (Managed Package)

For the managed package runtime, you can specify a DataPack as a Source and deploy to either an org or a Git repository Target. The DataPack must include all the objects you want to deploy in a single JSON file.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Follow the instructions for deploying between orgs. See [Configure for Deployment Between Orgs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&release=264.0.0&type=5 "For the managed package runtime, you must configure a source org and a target org. Both orgs should have the same Omnistudio runtime.").
2. In step 5, select **Import JSON** from the Source drop-down list and browse for the file.