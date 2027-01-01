---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 981ff1242cceee4630e40ce9a8300564a10443162aa4f53f735d723391e8447b
title: Enable Azure AD with Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_enable_azure_ad.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_enable_azure_ad.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad0248ed6d3e64c99d831fe795316a1009db4aedabb20517a6555623436fe72f
description: Enable single sign-on to Point of Sale CMS using Azure Active Directory (AD) and simplify user access management. Configure Azure AD, add users to Point of Sale CMS, and resolve common issues. Users can access the CMS through a custom URL.
products:
  - Commerce
release: "264"
---
# Enable Azure AD with Point of Sale CMS

Enable single sign-on to Point of Sale CMS using Azure Active Directory (AD) and simplify user access management. Configure Azure AD, add users to Point of Sale CMS, and resolve common issues. Users can access the CMS through a custom URL.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This article applies to the legacy platform. If you're on Hyperforce, configure CMS SSO through Salesforce Core instead. See [Point of Sale Single Sign-On](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_single_signon.htm&release=264.0.0&type=5 "Point of Sale Single Sign-On (SSO) lets users sign in with a single set of credentials and access components such as the Content Management System (CMS) and the POS app. Point of Sale supports common identity providers (IdPs), including OneLogin and Azure Active Directory (Azure AD).").

Azure Active Directory (AD) is Microsoft’s Enterprise cloud-based identity and access management (IAM) solution. With Azure AD, administrators can help employees sign up for many services and use them anywhere over the cloud with one set of login details. This article gives you an overview of what is required to use Azure AD for authentication to log into Point of Sale Content Management System (CMS).

## Prerequisites

- Customer Success is added to Point of Sale CMS users as an administrator
- Provide your Customer Success team with the "Application (Client) ID" and "Directory (Tenant) ID" from your Azure portal. You get the Redirect URLs for both the Staging and Production environments. After Azure AD and Point of Sale are set up, the merchant can access the CMS through a special URL.
- Customer to configure Azure AD for Point of Sale CMS

- **[Configuring Azure AD](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_configure_azure_ad.htm&release=264.0.0&type=5)**  
    Set up Azure Active Directory (AD) to work with Point of Sale CMS.
- **[Managing Point of Sale CMS Users](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_managing_users.htm&release=264.0.0&type=5)**  
    Manage access to the Content Management System (CMS) by adding or removing users.
- **[Accessing Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_accessing_retail_cloud_cms.htm&release=264.0.0&type=5)**  
    Access the Point of Sale Content Management System (CMS) using a custom URL after configuring Azure AD. Merchants use their designated URL slug and environment to reach the CMS.
- **[Troubleshooting](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_troubleshooting_and_faq.htm&release=264.0.0&type=5)**  
    Use the Azure AD sign-in logs to debug Point of Sale CMS user issues.