---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e0e94f94de82e8d6bdd533a941baa982b5f8dfc922c4fb09575a1f8dfd1afe5
title: Configure External Video Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_configure_external_video_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_configure_external_video_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 859025cd34c2955fbfae783a626f3b543200f2b1e801568a6179e787dab0077e
description: Virtual Calls integrates with Amazon Web Services (AWS) Chime SDK to offer your users an easy-to-use, feature-rich video platform. You must work with your AWS admin to complete the integration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure External Video Service

Virtual Calls integrates with Amazon Web Services (AWS) Chime SDK to offer your users an easy-to-use, feature-rich video platform. You must work with your AWS admin to complete the integration.

The [Guidance for Configuring Virtual Calls on Salesforce Using Amazon Chime](https://aws.amazon.com/solutions/guidance/configuring-virtual-calls-on-salesforce-using-amazon-chime/). This page includes detailed information about the architecture, security, and product used to create the virtual care video services. The AWS admin can follow instructions for predeployment, deployment, and upgrading an existing deployment.

Suggestions for inputs into the AWS setup:

AWS Setup Values  
| AWS Field | Input |
| --- | --- |
| Username | Salesforce admin username |
| Password | Salesforce admin password |
| Standard name | https://MyDomainName.lightning.force.com |
| Endpoint URL | https://MyDomainName.lightning.force.com/services/oauth2/token |
| Platform Event Endpoint | https://MyDomainName.lightning.force.com/services/data/v55.0/sobjects/ServiceProviderEvent |

The Service Account—AWS username is populated with Virtual Calls User. Create this user by choosing a password.

After the Virtual Calls user is created, then create an access key. This access key includes a Client ID and Client secret. You use these values to create a Named Credential in Salesforce.