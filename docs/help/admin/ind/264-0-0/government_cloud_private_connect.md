---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dcca7b8f4b0bde72a1a669c2db491d5a4490c0711f219f6bff11394524bbfae
title: Private Connect in Salesforce Government Cloud Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_private_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_private_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58ca645f8f537c4013a083f9228e0e14ce18f725449fba10aa386dd83fe77494
description: Use Government Cloud Plus and Amazon Web Services (AWS) to securely route traffic via internal connections instead of using the public internet. Salesforce Private Connect is a Federal Risk and Authorization Management Program (FedRAMP)-High Salesforce product built on AWS PrivateLink.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Private Connect in Salesforce Government Cloud Plus

Use Government Cloud Plus and Amazon Web Services (AWS) to securely route traffic via internal connections instead of using the public internet. Salesforce Private Connect is a Federal Risk and Authorization Management Program (FedRAMP)-High Salesforce product built on AWS PrivateLink.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Salesforce Government Cloud Plus runs in the AWS GovCloud-East region. Private Connect is not available for Government Cloud Plus - Defense.

Configuring Salesforce Private Connect in Government Cloud Plus follows the same process as in commercial environments. Connect your Government Cloud Plus orgs to Virtual Private Clouds (VPC) only in the AWS GovCloud regions. Customers must have a presence in AWS GovCloud-East. If necessary, customers can either migrate their AWS workload or set up a VPC in the AWS GovCloud-East region and access it via peering. In Salesforce, customers must select the AWS GovCloud - East region.

#### See Also

- [Introducing Salesforce Private Connect](https://developer.salesforce.com/blogs/2020/05/introducing-salesforce-private-connect)
- [Using Private Connect to Securely Connect Salesforce and AWS](https://developer.salesforce.com/blogs/2020/10/using-private-connect-to-securely-connect-data-between-salesforce-and-aws)
- [Secure Cross-Cloud Integrations with Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&type=5&language=en_US)