---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 799719e4535a6d9e54d41ffe70a89d2ad419032c7bcfd53f705a24225e7b2d49
title: Deploying Vlocity Order Management Plus to a System Integration Test Environment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_deploying_vlocity_order_management_plus_to_a_system_integration_testenvironment_239993.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_deploying_vlocity_order_management_plus_to_a_system_integration_testenvironment_239993.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 481a5629fd14e3f44708f67bbdc2691abcc78dc9ac6ecb6f88a9904ac004d9ec
description: "To deploy Industries Order Management Plus to a System Integration Test environment:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Deploying Vlocity Order Management Plus to a System Integration Test Environment

To deploy Industries Order Management Plus to a System Integration Test environment:

1. Check out the environment repository.
2. Update `product-services.yaml.j2` with the product build number you want to deploy, using a global search and replace.
3. Update `project-services.yaml.j2` with the project build you want to deploy, using a global search and replace.
4. Add these files to staging and commit.
5. Go to the corresponding pipeline on Jenkins at `http://jenkins.<Cluster name>.<Customer>.xom.vloc-dev.com/job/vof_env_sit_<name>`.
6. Provide `productBuild` in buildVersion and `projectBuild` in flywayVersion.
7. Click Build.
    
    The rest of the deployment procedure is executed by the Jenkins pipeline.