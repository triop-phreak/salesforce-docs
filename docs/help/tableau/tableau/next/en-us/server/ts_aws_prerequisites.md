---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0c4b08c3e0a98cdc83258ff4196434e7148021a1c53f19997c47e18c4f33a04
title: What You Need Before You Begin
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb3fec571a9b1f86a9ff2f942a224e84c2c67036585612ddabddcfb5f3e61241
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
    
    For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/v0.0/server/en-us/license_server_overview.htm).
- (Optional) A domain managed by Amazon Route 53.
- (Optional) An SSL certificate managed by AWS Certificate Manager in the region where you are deploying Tableau Server.
- Storage on Amazon EC2 instance (a general purpose SSD (gp2) is recommended).
- (Optional) An Elastic IP address if you aren't using ELB or Amazon Route53.