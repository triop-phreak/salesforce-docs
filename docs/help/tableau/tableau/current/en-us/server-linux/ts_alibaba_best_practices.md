---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d58ac59addf3b38d5c31b929349b43c44955cc69051996f34ff459a560068a7
title: Best Practices for Installing Tableau Server in the Alibaba Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 709bdefd5eb054d66ed2221d9fb4a45f4df4f2bed6fcb44eb4017da92dbde861
description: This feature is retired.
---
[Skip to main content](#main-content)

# Best Practices for Installing Tableau Server in the Alibaba Cloud

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

The following best practices make installing Tableau Server in the cloud a better experience.

- Read the Tableau Server [Plan Your Deployment](https://help.tableau.com/current/server-linux/en-us/plan.htm) section.
- Read the Tableau Server on [Alibaba Cloud Prerequisites](https://help.tableau.com/current/server-linux/en-us/ts_alibaba_prerequisites.htm).
- Read the Tableau Server [Security Hardening Checklist](https://help.tableau.com/current/server-linux/en-us/security_harden.htm).
- If you’re new to the cloud, use the [Alibaba Cloud free trial](https://www.alibabacloud.com/campaign/free-trial) to get familiar with working in the cloud before you deploy Tableau Server on the Alibaba Cloud.
- Read about and understand [network topology](https://www.alibabacloud.com/help/doc-detail/34217.htm) on the Alibaba Cloud and how to architect it.

## Keeping Costs Down

The Alibaba Cloud offers cloud-based services on a pay-as-you-go basis. Costs are determined by the services you run and amount of time you use them. Different combinations of instance types and sizes have different costs. For more information about services pricing, see [Alibaba Cloud pricing](https://www.alibabacloud.com/pricing). You can estimate your total monthly costs using the [Alibaba Cloud price calculator](https://www.alibabacloud.com/pricing-calculator#/).

To help monitor and control usage costs on an ongoing basis, you can set up a billing alert on the Alibaba Cloud to send email when your monthly Alibaba Cloud costs reach your predefined spending threshold:

1. In the Alibaba Cloud console, click Billing Management.
2. On the Account Overview page, next to Monthly Spending Alert, click Setting.
3. In the Monthly Spending Alert dialog box, turn on monthly spending alerts, enter the spending threshold, and set the email recipient who should be notified when spending reaches the threshold you've set.
4. Click Save.

For more information about how to track your spending, see [How to see the instance spending](https://www.alibabacloud.com/help/doc-detail/106929.htm) at the Alibaba website.