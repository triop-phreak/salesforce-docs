---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268fd03eb92e7301efca3bf29736a55e5f8a7cb4fa3d9bafd66641e6c439c393
title: Manage API Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_api_access_control_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a33fc9c1af1b08e46e02c97d49e47d90da07f459937e30c5285ca9fe2efd664
description: Use API Access Control to manage access to your Salesforce APIs. With this feature, you can restrict all users from accessing your Salesforce APIs unless they’re pre-authorized through an approved (allowlisted) connected app. Or you can restrict only customers and partners from accessing your Salesforce APIs unless they’re using a connected app that is installed in your org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Manage API Access

Use API Access Control to manage access to your Salesforce APIs. With this feature, you can restrict all users from accessing your Salesforce APIs unless they’re pre-authorized through an approved (allowlisted) connected app. Or you can restrict only customers and partners from accessing your Salesforce APIs unless they’re using a connected app that is installed in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To enable this feature, request API Access Control from Salesforce Customer Support.

- **[Restrict Access to APIs with Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_all_users.htm&release=264.0.0&type=5)**  
    You can use API Access Control to restrict users from accessing your Salesforce APIs, unless they’re pre-authorized through an approved connected app. Connected apps integrate external applications with Salesforce APIs. With API Access Control, you can lock down all connected apps’ access to Salesforce APIs and then approve (allowlist) specific connected apps. Using profiles and permission sets, you can then grant users access to an approved connected app. These users can access APIs through the connected app.
- **[Restrict Customers and Partners from Accessing APIs](https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_external_users.htm&release=264.0.0&type=5)**  
    You can use API Access Control to restrict customers and partners from accessing APIs, unless they’re using a connected app that is installed in the Experience Cloud site. Connected apps integrate external applications with Salesforce APIs. You can select which connected apps to install in the Experience Cloud site to limit access to APIs.