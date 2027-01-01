---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b989496a72914562587f2fa8040dba4aad2dfaced7621652829845f573d22047
title: Enablement Compatibility with Other Products and Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_compatibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_compatibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7c4948d880b1f13ab9bae333cd2235e426f646f7a0af6f67e6a16175e045a41
description: Enablement Lite, full Enablement, and Partner Enablement functionality is compatible with other products and environments, including Government Cloud Plus and Industries solutions, with some limitations.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Compatibility with Other Products and Environments

Enablement Lite, full Enablement, and Partner Enablement functionality is compatible with other products and environments, including Government Cloud Plus and Industries solutions, with some limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Products and Editions

Full Enablement functionality is available with Sales, Service, and Salesforce Platform licenses in Enterprise, Performance, Unlimited, and Einstein 1 Sales Edition editions.

Partner Enablement functionality is available with Sales, Service, and Salesforce Platform licenses in Enterprise, Performance, and Unlimited editions if you have a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&language=en_US).

Enablement Lite functionality is available only with Sales in Enterprise, Performance, and Unlimited editions.

## Developer Edition

Full Enablement functionality is available with supported products in Developer Edition by default. No Enablement add-on license is required. When you sign up for a Developer Edition org, it includes Enablement licenses for up to five users for free. Enablement in Developer Edition has these limitations.

- Einstein Conversation Insights (ECI) isn’t available in Developer Edition.
- The free Enablement license in Developer Edition doesn't include an allocation of survey responses. However, if you turn on Surveys in Developer Edition, you can use assessment surveys with Feedback Request exercises in an Enablement program.

Partner Enablement functionality is available with supported products in Developer Edition if the org has Partner Relationship Management (PRM) enabled.

Enablement Lite functionality isn’t available in Developer Edition.

## Industries

Full Enablement is compatible with most Industries solutions that are available in Enterprise, Performance, Unlimited, and Developer editions.

Enablement Lite is compatible with most Industries solutions that are available in Enterprise, Performance, and Unlimited editions.

Partner Enablement functionality is supported in Experience Cloud sites built with these Industries templates.

- Automotive
- Aura-based B2B Commerce templates (no longer solid)
- Build Your Own (Aura)
- Customer Service
- Financial Services Client Portal
- Insurance Agent Portal
- Partner Central

## Government Cloud Plus

Enablement Lite and full Enablement are compatible with a Government Cloud Plus environment, with these limitations.

- Einstein Conversation Insights (ECI) isn’t available, so you can’t create measures for outcomes and milestones that reference ECI objects.
- Trailhead exercises aren’t supported.
- The “Build, Launch, and Track Programs” guidance set isn’t available for users with Enablement admin permissions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_important.png)

Important Partner Enablement functionality isn’t compatible with a Government Cloud Plus environment.

#### See Also

- [Considerations for Partner Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_partner_considerations.htm&release=264.0.0&type=5 "In general, Partner Enablement programs in supported Experience Cloud sites behave similarly to sales programs in Lightning Experience. Some details for creating and launching Partner Enablement programs are different, and other considerations apply when you’re getting started with a supported Experience Cloud site.")
- [Enablement Lite Considerations and Limitations](https://help.salesforce.com/s/articleView?id=sales.enablement_lite_limits.htm&release=264.0.0&type=5 "Enablement Lite applies limits on programs and users and doesn’t include some related features like you get with full Enablement. Upgrading from Enablement Lite to full Enablement affects the permissions you assign and the analytics that your team is using to track program progress. After your full Enablement license expires, you won't be able to switch back to Enablement Lite.")