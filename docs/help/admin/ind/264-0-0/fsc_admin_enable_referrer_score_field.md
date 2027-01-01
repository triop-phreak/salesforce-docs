---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d2f95c9fe64948b22d8ef581e827533a2db94f208cc543ec1b8661be994ae0c
title: Show the Referrer Score Field to Experience Cloud Users (Managed Pacakge)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_referrer_score_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_referrer_score_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d5a4452f8b772e32b865239568e7d7f3e0abcc1a096da74cd6257c12ba315ae
description: Provide Experience Cloud users with the permissions they needed for the Referrer Score field to display in the Referrals Made Summary.
products:
  - Financial Services
release: "264"
---
# Show the Referrer Score Field to Experience Cloud Users (Managed Pacakge)

Provide Experience Cloud users with the permissions they needed for the Referrer Score field to display in the Referrals Made Summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Profiles that provide Experience Cloud access for users include:

- Customer Community Login User
- Customer Community Plus Login User
- Customer Community Plus User
- Customer Community User

1. From Setup, enter Profile in the Quick Find box, and then select **Profile**.
2. Click the name of the community user profile you want to update.
3. In Field-Level Security, click **View** next to User.
4. Click **Edit**.
5. Select Read Access for the Referrer Score field.
6. Save your changes and return to the profile.
7. In Field-Level Security, click **View** next to Contact.
8. Click **Edit**.
9. Select Read Access for the Referrer Score field.
10. Save your changes.