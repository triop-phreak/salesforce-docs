---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 484ed4150928a7a4a4606d91e1ed968a2f27f6dbc2006d559b0291310ee45582
title: Set Up Medicare Sales Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_set_up_medicare_sales_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_set_up_medicare_sales_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62c7d5565c24dae995fe7c82fba103caff9eee1885e08ec55d5e0b13b82d6530
description: Guide sales representatives through an end-to-end experience for enrolling beneficiaries in Medicare health plans. Starting from a Salesforce person account, representatives can complete each stage of the Medicare sales journey in one flow without switching between multiple carrier systems.
products:
  - Health
release: "264"
---
# Set Up Medicare Sales Flow

Guide sales representatives through an end-to-end experience for enrolling beneficiaries in Medicare health plans. Starting from a Salesforce person account, representatives can complete each stage of the Medicare sales journey in one flow without switching between multiple carrier systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this feature is available only in English and may not be fully supported in other languages.

Medicare Sales Flow supports Medicare Advantage, Prescription Drug, and Special Needs plans. Sales representatives can use the flow to:

- Capture required disclaimers and beneficiary consent.
- Create and document the Scope of Appointment (SOA).
- Schedule appointments in accordance with the CMS 48-hour rule.
- Identify beneficiary needs and preferences.
- Search for providers and verify network participation.
- Search prescription drug formularies.
- Select and compare available plans.
- Create and review quotes.
- Capture enrollment details and beneficiary signatures.
- Submit enrollment applications.

The guided experience improves productivity during high-volume enrollment seasons and supports CMS compliance by incorporating consent and Scope of Appointment requirements. It also accelerates needs discovery, reduces administrative work, and keeps consent, appointment, preference, quote, and enrollment information together in Salesforce.

- **[Get Your Org Ready to Use Medicare Sales Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_org_set_up_for_medicare_sales.htm&release=264.0.0&type=5)**  
    Provision the packages and permission sets, and turn on the Data Cloud, provider search, and scheduler features that Medicare Sales Flow uses.
- **[Grant Object Access in the Salesforce Scheduler Permission Set](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_grant_scheduler_object_access.htm&release=264.0.0&type=5)**  
    Give the Salesforce Scheduler permission set access to the appointment objects that Medicare Sales Flow uses to schedule a visit.
- **[Configure the Field-Level Security Permissions for Medicare Sales Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_object_fls_for_medicare_sales_user.htm&release=264.0.0&type=5)**  
    Grant Visible access on the fields that the Medicare Sales Partner User profile uses to enroll a beneficiary.
- **[Define Sharing Settings for Medicare Sales Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_sharing_settings_medicare_sales.htm&release=264.0.0&type=5)**  
    Update the organization-wide default external access so Medicare sales users can create an identity and work with quotes, opportunities, and provider data.
- **[Configure Medicare Sales Flow Inputs](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_configure_medicare_sales_flow.htm&release=264.0.0&type=5)**  
    Provide the flow inputs required to identify the opportunity, catalog, territory, appointment type, sales stage, transaction type, and authorization forms used throughout Medicare Sales Flow. Optionally, configure compliance hours, scheduling policy details, and engagement channel type IDs to support appointment scheduling and compliance requirements.
- **[Add the Start Medicare Sales Flow Action](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_add_medicare_sales_action.htm&release=264.0.0&type=5)**  
    Add the Start Medicare Sales Flow action to the Person Accounts record page.