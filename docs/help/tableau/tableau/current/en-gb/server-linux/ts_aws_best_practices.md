---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d2d787991d1a80b8fbb6e0869658cab3ca0ff0546d16be0c40c1e73dbe0d841
title: Best Practices for Installing Tableau Server on Amazon Web Services
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c69bc9521cc269240004a51e8c977d74db988cec029dcef8adb51b5249c8697
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Best Practices for Installing Tableau Server on Amazon Web Services

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

The following best practices make installing Tableau Server in the cloud a better experience.

- Read the Tableau Server [Plan Your Deployment](https://help.tableau.com/current/server-linux/en-gb/plan.htm) section.
- Read [What You Need Before You Begin](https://help.tableau.com/current/server-linux/en-gb/ts_aws_prerequisites.htm).
- Read the Tableau Server [Security Hardening Checklist](https://help.tableau.com/current/server-linux/en-gb/security_harden.htm).
- If you’re new to the cloud, use the [AWS Free Tier](https://aws.amazon.com/free/) to get familiar with working in the cloud before you deploy Tableau Server on AWS.
- Read about and understand [network topology on AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) and how to architect it.
- Use an [Amazon elastic network interface](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) to provide a static MAC address for your Amazon EC2 instance.

## Keeping Costs Down

AWS offers cloud-based services on a pay-as-you-go basis. Costs are determined by the services you run and amount of time you use them. Different combinations of instance types and sizes have different costs. For more information about services pricing, see [AWS Pricing](https://aws.amazon.com/pricing/) at the AWS website. You can estimate your total monthly costs using the [AWS Simple Monthly Calculator](http://calculator.s3.amazonaws.com/index.html) at the AWS website. You can also compare on-premises vs the cloud using the [AWS Total Cost of Ownership (TCO) Calculators](https://aws.amazon.com/tco-calculator/) at the AWS website.

To help monitor and control usage costs on an ongoing basis, you can use Amazon CloudWatch to alert you when your monthly AWS costs reach your predefined spending threshold. For more information, see [Monitor Your Estimated Charges Using Cloudwatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) in the _Amazon CloudWatch User’s Guide_ at the AWS website.