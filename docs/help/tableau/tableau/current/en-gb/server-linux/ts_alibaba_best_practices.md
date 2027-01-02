---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81af638ec9c5ac402cfa96ac58ab62c3acf1a693845a863ca47ca179dd66d0c7
title: Best Practices for Installing Tableau Server in the Alibaba Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cda3dafcb881184c239ef5fe0cc46814e01c18edcbf3bedec53f83a9c2ff1a96
description: This feature is retired.
---
[Skip to main content](#main-content)

# Best Practices for Installing Tableau Server in the Alibaba Cloud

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
- Read the Tableau Server on [Alibaba Cloud Prerequisites](https://help.tableau.com/current/server-linux/en-gb/ts_alibaba_prerequisites.htm).
- Read the Tableau Server [Security Hardening Checklist](https://help.tableau.com/current/server-linux/en-gb/security_harden.htm).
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