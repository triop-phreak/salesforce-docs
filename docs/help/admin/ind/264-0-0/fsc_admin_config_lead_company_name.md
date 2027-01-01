---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 711fa7d65986c07f099292a3b4929398d4cb60d2dfa7885cf6c7a59de3876eea
title: Configure Company Name Override for Leads (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_lead_company_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_lead_company_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3e8026641cd9ba4db3c52881bd8a9d7a4377b57e9898a4d64f0d9b2d3c76afc
description: You can configure the company name override in Custom Settings as part of configuring the B2C lead conversion process.
products:
  - Financial Services
release: "264"
---
# Configure Company Name Override for Leads (Managed Package)

You can configure the company name override in Custom Settings as part of configuring the B2C lead conversion process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

This override replaces the value of Company Name with the lead’s full name when saving a B2C lead. If the override is disabled, a B2C lead cannot be saved until the lead’s full name is entered in the Company Name field. By default, the override is enabled for System Administrator, Advisor, and Personal Banker profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This setting is only applicable to orgs using the individual object model, it has no effect in orgs where the person account model is in use.

1. From Setup, enter Custom Settings in Quick Find, then select **Custom Settings**.
2. Select **B2C Lead Company Name Config** and click **Manage**.
3. Next to the profile to amend, click **Edit**.
4. To turn off the override, clear Override Company Name.

If you want to apply this custom setting to other profiles or users, add them and select Override Company Name.