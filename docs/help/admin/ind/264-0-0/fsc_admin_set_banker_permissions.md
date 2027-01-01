---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91485e44de6286ca144f91e31342062e2e093e685f468672c5d75a2652a380d9
title: Set Object Field Permissions for the Personal Banker Profile (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_banker_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_banker_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dea17988c6cad01a732fc821fd9bbb7555a24e024712066a1fb74d33abc4bfa
description: Give your personal banker users appropriate access to Account and Contact fields.
products:
  - Financial Services
release: "264"
---
# Set Object Field Permissions for the Personal Banker Profile (Managed Package)

Give your personal banker users appropriate access to Account and Contact fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the **Personal Banker** profile name.
3. Assign the required field-level access for the Account object.
    1. Under Standard Field-Level Security in the Field-Level Security section, click **View** next to Account.
    2. For each Account field in the Object Field Permissions table, enable the listed Read Access and Edit Access.
4. Save your changes.
5. Assign the required field-level access for the Contact object.
    1. Under Standard Field-Level Security in the Field-Level Security section, click **View** next to Contact.
    2. For each Contact field in the Object Field Permissions table, enable the listed Read Access and Edit Access.
6. Save your changes.
    
    Object Field Permissions    
    | Object | Field Name | Read Access | Edit Access |
    | --- | --- | --- | --- |
    | Account | External Referrer | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Individual Type | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |  |
    | Account | Internal Referrer | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Last Transaction Date | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |   |
    | Account | Last Transaction Date - Joint Owner | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Last Transaction Date - Primary Owner | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Number of Fin. Accounts - Joint Owner | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Number of Fin. Accounts - Primary Owner | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Total Number of Financial Accounts | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |   |
    | Account | Total Outstanding Credit | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |   |
    | Account | Total Outstanding Credit - Joint Owner | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Total Outstanding Credit - Primary Owner | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Account | Total Revenue | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Contact | Customer Timezone | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Contact | Email Verified | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Contact | External Referrer | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Contact | Internal Referrer | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Contact | Marketing Opt-Out | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |
    | Contact | Referrer Score | ![check mark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_jigsaw_industry_selector_solid_check.png) |  |