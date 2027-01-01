---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f2aa2ec9fb913f1df26d272eae9e52603b7e76c1e71d7abd40e9b42c7153a6e
title: Prerequisites for Intelligent Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b3a022e26bc9654836720948f96b7ed06ab4c00d15b97413f37779794052df0
description: Before you configure Intelligent Document Reader, create and configure a new AWS account and create an external credential.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Prerequisites for Intelligent Document Reader

Before you configure Intelligent Document Reader, create and configure a new AWS account and create an external credential.

- **[Create and Configure an AWS Account for Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intellligent_document_reader_create_configure_aws_account.htm&release=264.0.0&type=5)**  
    Intelligent Document Reader uses the Amazon Web Services Textract API for document data extraction. Before configuring Intelligent Document Reader, create an AWS account, set up an Identity and Access Management (or IAM) user, and assign Amazon Textract permissions.
- **[Create Credentials for Your Intelligent Document Reader AWS Account](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_aws_account_named_credential.htm&release=264.0.0&type=5)**  
    To authenticate the Amazon Web Services (AWS) account that you’re using for Intelligent Document Reader, create an external credential. Then create a named credential for the external credential.