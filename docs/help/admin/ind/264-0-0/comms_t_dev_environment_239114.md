---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5d2c6d5c50322113c9957eae17ca23a021ed0b93787eba829098cd4ce367ae2
title: Deploy Custom Extensions to the DEV Environment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_dev_environment_239114.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_dev_environment_239114.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13242ed4f273725ee757fc02a4b8821bd8e575155f3c94bce5f7277198cd7214
description: Deploy custom OM extensions to the DEV environment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Deploy Custom Extensions to the DEV Environment

Deploy custom OM extensions to the DEV environment.

1. Develop a new module in the custom code repository.
2. Include your new service into env\_repo//<Env name>project-services.yaml.j2.
3. Add any secrets to env\_repo//<Env name>config/secrets/.
4. Commit and push your changes. Encrypt your secrets if you have changed them.
5. Run the corresponding Jenkins pipeline to build and deploy.