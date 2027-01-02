---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c8d7934c0bc226635f1b7c1c550cab2f8084f4b04382d74e0cd2a2afe6a4d4f
title: What You Need Before You Begin
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/en-us/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c1a7a5bbd92598ac1475951780b0b6dea3ba47ee7fa35a180f1c29a25f0c2cc
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# What You Need Before You Begin

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

Before deploying Tableau Server on AWS, you must have the following:

- An AWS account.
- An Amazon EC2 key pair.
    
    For more information, see [Amazon EC2 Key Pairs and Windows Instances](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) in the _Amazon EC2 User Guide for Windows Instances_ at the AWS website.
- A Tableau Server license.
    
    - For a standalone Tableau Server deployment, you must [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales) for a product key.
    - For a cluster-based deployment, you need a user-based license (which covers all authorized users of Tableau Server), a core-based license (with a minimum of 16 cores), or a Tableau Server subscription license. To obtain a product key, [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales).
    
    For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/current/server/en-us/license_server_overview.htm).
- (Optional) A domain managed by Amazon Route 53.
- (Optional) An SSL certificate managed by AWS Certificate Manager in the region where you are deploying Tableau Server.
- Storage on Amazon EC2 instance (a general purpose SSD (gp2) is recommended).
- (Optional) An Elastic IP address if you aren't using ELB or Amazon Route53.