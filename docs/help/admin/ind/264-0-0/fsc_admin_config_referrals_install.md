---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bc2c72758c6bda37f851baabd42d2a5a6222191788957d862d04b68cea643eb
title: Install Intelligent Need-Based Referrals and Scoring (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_referrals_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_referrals_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca28a78b6d1ac1e8337bb462c286a1388e0743f1509ca01684fa5bf790648bda
description: Install the unmanaged extension package for Intelligent Need-Based Referrals and Scoring (Financial Services Referral Ext) to provide access to referral dashboards and reports. The dashboards help users strengthen their referral networks, nurture relationships, and identify and reward top referrers.
products:
  - Financial Services
release: "264"
---
# Install Intelligent Need-Based Referrals and Scoring (Managed Package)

Install the unmanaged extension package for Intelligent Need-Based Referrals and Scoring (Financial Services Referral Ext) to provide access to referral dashboards and reports. The dashboards help users strengthen their referral networks, nurture relationships, and identify and reward top referrers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The package includes two dynamic dashboards. To install the package, your org must be under your Salesforce reports and dashboards limit. To extend your limit, contact Salesforce.

1. Copy http://industries.force.com/financialservicescloudextensionrb into your browser and press Enter.
2. If you received a password from Salesforce, enter it.
3. Select **Install for Specific Profiles**.
4. Scroll to the Advisor profile, and set the Access Level to **Full Access**. This step maps the cloned profile that you created as a pre-installation task to the Advisor profile provided in the package.
5. Repeat for the Personal Banker, Relationship Manager, and any other relevant profiles.
6. Select **Install**.
    
    If the installation takes a while, you can click **Done** and the installation completes in the background. Check your email for confirmation that the installation was successful.

If the package installation fails, see [Why did my installation or upgrade fail?](https://help.salesforce.com/s/articleView?id=xcloud.faq_distribution_installing_why_did_my_install.htm&type=5&language=en_US)

#### See Also

- [Report and Dashboard Limits, Limitations, Allocations, and Technical Requirements](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_dashboards_limits_overview.htm&type=5&language=en_US)