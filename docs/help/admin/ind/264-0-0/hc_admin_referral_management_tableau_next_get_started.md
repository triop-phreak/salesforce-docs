---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83d06d260883e5211e1dae0ff6548ea504aff47b7a783571f28272879ea480fd
title: Get Started with the Tableau Next Dashboard for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_tableau_next_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f825258c953b640059b8fbcfc5d53d610fe8174f7b0c896ef902bcec6932236
description: Install the data kit, validate the data streams, deploy the app framework template, and turn on the dashboard in the Referral Management app to start tracking pipeline health, conversion, and revenue.
products:
  - Health
release: "264"
---
# Get Started with the Tableau Next Dashboard for Referral Management

Install the data kit, validate the data streams, deploy the app framework template, and turn on the dashboard in the Referral Management app to start tracking pipeline health, conversion, and revenue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Before you begin, confirm that Health Cloud, Data 360, and Tableau Next are set up in your org. If the older CRM Analytics dashboards are turned on, turn them off first, because the two experiences can't run at the same time.

- **[Turn On Required Add-On Licenses](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_addon_licenses.htm&release=264.0.0&type=5)**  
    To provide the entitlements the Tableau Next dashboard depends on, turn on the required Data Cloud, Tableau Next, and Health Cloud add-on licenses in your org.
- **[Turn On Service Appointments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_service_appts.htm&release=264.0.0&type=5)**  
    To capture the appointment side of the referral pipeline, turn on Field Service and Service Appointments in your org.
- **[Turn On Person Accounts](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_person_accounts.htm&release=264.0.0&type=5)**  
    To represent patients as accounts in the referral pipeline, turn on Person Accounts in your org.
- **[Install the Health Referral Analytics Data Kit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_data_kit.htm&release=264.0.0&type=5)**  
    To create the data streams that power the Tableau Next dashboard, install the Health Referral Analytics data kit.
- **[Validate Data Streams and Field Mappings](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_validate_data_streams.htm&release=264.0.0&type=5)**  
    To confirm the data kit deployed cleanly, verify each data stream and its field mappings before you install the app template.
- **[Install the C360 Semantic Data Model](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_semantic_model.htm&release=264.0.0&type=5)**  
    To provide the base semantic layer that the Clinical Referral Analytics template extends, install the C360 Semantic Data Model.
- **[Deploy the Referral Analytics App Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_deploy_template.htm&release=264.0.0&type=5)**  
    To install the Tableau Next dashboard along with its supporting semantic and visualization layers, deploy the Clinical Referral Analytics app framework template.
- **[Preview the Dashboard in Tableau](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_preview_dashboard.htm&release=264.0.0&type=5)**  
    To confirm the Tableau Next dashboard deployed correctly, preview it in Tableau.
- **[Inspect the Referral Analytics Semantic Model](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_inspect_semantic_model.htm&release=264.0.0&type=5)**  
    To review the metrics and dimensions that drive the Tableau Next dashboard, open the semantic model that the Clinical Referral Analytics template deploys.
- **[View the Referral Management Dashboard](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_view_dashboard.htm&release=264.0.0&type=5)**  
    To check the health of your referral pipeline at a glance, open the Tableau Next dashboard in the Referral Management app.