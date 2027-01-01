---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c2ed7f4527b2ac8650536afc44383e4fa13c32488da6fe3b325047724c9aa8
title: Configure Field-Level Security for Analytics Cloud Integration Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_sla_breach_likelihood_prior_authorization_review_crm_analytics_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_sla_breach_likelihood_prior_authorization_review_crm_analytics_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ad1b4c01f7312ffeb49944abd74fafb4cbeb6780e5927de0afe0e6a33f4d35f
description: Provide Analytics Cloud integration users required access to the fields used by the apps created by using the Prior-Authorization Review SLA Breach Likelihood template or the Services Pathway and Bundling Recommendations template.
products:
  - Health
release: "264"
---
# Configure Field-Level Security for Analytics Cloud Integration Users

Provide Analytics Cloud integration users required access to the fields used by the apps created by using the Prior-Authorization Review SLA Breach Likelihood template or the Services Pathway and Bundling Recommendations template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209665e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209665e66 ">To assign user permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209665e66 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the object management settings for the object with the fields that you want to provide access to, and click **Fields & Relationships**.
2. Select the field you want to edit, and then click **Set Field-Level Security**.
    - For the list of fields used by the app created by using the Prior-Authorization Review SLA Breach Likelihood template, see [Sync Data from Necessary Objects to Generate SLA Breach Predictions](https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_sla_breach_likelihood_prior_authorization_review_sync_your_local_data.htm&release=264.0.0&type=5 "The machine learning model requires features from certain Salesforce objects to generate the SLA breach score for prior authorization requests.").
    - For the list of fields used by the app created by using the Services Pathway and Bundling Recommendations template, see [Sync Data from Necessary Objects to Generate Services Pathway and Bundling Recommendations](https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_sync_local_data.htm&release=264.0.0&type=5 "The Einstein Discovery model needs features from specific objects to generate the recommended list of services to include in authorization requests.").
3. Select **Visible** for the Analytics Cloud Integration User.
4. Save your changes.