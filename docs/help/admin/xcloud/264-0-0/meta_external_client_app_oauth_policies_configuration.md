---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 322ca7fe0b3291143f8b09bc44bba69bf03b681f80a5dc3aabf4f6e63943cf09
title: External Client App OAuth Policies Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/meta_external_client_app_oauth_policies_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_oauth_policies_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1c41b7d146f813838a7ec8a8f9d9c649b3ed49f700a9aad39ecedd501d9dd1
description: The OAuth policies file is an important part of the external client app OAuth plugin that is generated with default values during deployment. Admins for the subscriber org configure the OAuth policies file for their specific use case.
products:
  - Security
  - Cross Cloud
release: "264"
---
# External Client App OAuth Policies Configuration

The OAuth policies file is an important part of the external client app OAuth plugin that is generated with default values during deployment. Admins for the subscriber org configure the OAuth policies file for their specific use case.

Along with the OAuth policies file, a separate directory is created called extlClntAppOauthPolicies. Admins have the option to provide their own policies file that must be follow a set naming convention: \[ECAPP\_OAUTH\_POLICY\].ecaOauthPlcy-meta.xml. If no policies file exists, one is created with default values for required settings when the external client app is deployed.