---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcc67fdda14a5802f2e21023e3eda4daf60f0a8f440ede051c7c21f8237200ac
title: Considerations and Limitations for Installing Government Cloud Packages and AppExchange Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_installing_app_exchange_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_installing_app_exchange_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57dfa07d1064d19c369d2f9081f93837bbd8c115599210f5b30dde58ef0e7b49
description: Review essential guidelines before installing packages and AppExchange apps in Salesforce Government Cloud. Learn how to filter for packages and apps for government agencies while addressing compliance and security considerations.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Considerations and Limitations for Installing Government Cloud Packages and AppExchange Apps

Review essential guidelines before installing packages and AppExchange apps in Salesforce Government Cloud. Learn how to filter for packages and apps for government agencies while addressing compliance and security considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

A managed package is a container that includes the components of a Salesforce application, and it’s a mechanism for installing apps in Salesforce. Unmanaged packages can be used to distribute open-source projects to developers or as a one-time drop of applications that require customization after installation. When installing managed or unmanaged packages in Government Cloud, consider the location of the package subscriber org.

## Considerations for Installation

- All managed and unmanaged packages in Government Cloud are supported when the package subscriber is located in Government Cloud.
- Managed and unmanaged packages in Government Cloud are unsupported when the package subscriber org is outside Government Cloud.
- We recommend customers engage with a third-party assessment organization (3PAO) or their internal risk management organization to determine the controls relevant to a native app.

## Limitations for Salesforce Partners

The License Management App (LMA) manages licenses for your AppExchange solutions. Some limitations to the LMA in Government Cloud apply.

- Partner support access isn’t supported for the LMA within Government Cloud.
- Partners can’t update the license of a Government Cloud subscriber org from an LMA outside of Government Cloud.

#### See Also

- [Using AppExchange with Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_app_exchange.htm&release=264.0.0&type=5 "Scale your Salesforce Government Cloud org and boost agency efficiency with AppExchange. Discover, install and use specialized third-party apps that enhance and extend Government Cloud functionality while maintaining compliance with government security standards.")