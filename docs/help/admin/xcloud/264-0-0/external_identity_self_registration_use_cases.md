---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6974701f2a258203d826815f50ea5b8eb1dfefbedfb93e77b196c2400ed5cfb
title: Self-Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_self_registration_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94cb440c9c31ee9e76c383d3ca3380194b3eaf2a95d4c8e89010d226f8f70d00
description: Use self-registration to invite new visitors to join your Experience Cloud site. When new users access your site’s login page, they see a self-registration option that leads them to a page where they can sign up. Depending on your use case, you can configure self-registration for business accounts, which allows users to register themselves as contacts under an account associated with a company. Or you can configure self-registration for person accounts to support a business-to-consumer (B2C) model where users register as individuals.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Self-Registration

Use self-registration to invite new visitors to join your Experience Cloud site. When new users access your site’s login page, they see a self-registration option that leads them to a page where they can sign up. Depending on your use case, you can configure self-registration for business accounts, which allows users to register themselves as contacts under an account associated with a company. Or you can configure self-registration for person accounts to support a business-to-consumer (B2C) model where users register as individuals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note

To avoid unexpected errors or delays, keep platform [limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) in mind when you customize your self-registration Apex logic. If your site has a lot of traffic, we recommend you [configure asynchronous self-registration](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_self_reg_apex.htm&language=en_US). This allows multiple users to self-register at the same time.

Implement self-registration for these use cases.

## Self-Registration for Business Accounts

If multiple users want to register as part of an organization, you can configure self-registration to associate them with a business account in Salesforce. When these users visit your site login page, they can self-register by entering their information, such as their name and email address. This information attaches them as contacts to the business account.

## Self-Registration for B2C

If your company serves B2C users, use self-registration to save users under person accounts. With person accounts, users can self-register as individuals rather than as contacts of a larger business account.

- **[Set Up Accounts for Self-Registration](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_account.htm&release=264.0.0&type=5)**  
    Depending on your use case, decide which account type you want new users to be saved under when they self-register.
- **[Configure Self-Registration](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_configure.htm&release=264.0.0&type=5)**  
    After you set up an account for your new customers, configure self-registration for your site.