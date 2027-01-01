---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96a7ddd53f0c06c95b1557dcaecb39584e1fc5df2857d3cf30440653a53cfccd
title: Configure Digital Experience for Site Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_configure_digital_experiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_configure_digital_experiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caf2e6b0681649ed7aad83c3ad4f57538372c561e3c98b29a31dbe8d24edc21c
description: Set up Experience Cloud for users to configure site and investigator assessments.
products:
  - Life Sciences
release: "264"
---
# Configure Digital Experience for Site Management

Set up Experience Cloud for users to configure site and investigator assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250595e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250595e55 ">To configure digital experience:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250595e55 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Study Manager for Site Management</p>
            </td>
          </tr>
        </tbody>
      </table>

Before you configure digital experience for site management, make sure that you assigned the Assessment Envelope for Site Management in Experience Cloud permission set to your users.

1. In the Site Management guided setup, under Configure Digital Experiences, click **Enable Digital Experiences** next to Enable Digital Experiences. On the settings page, click **Enable**.
2. In the Site Management guided setup, under Configure Digital Experiences, click **Go to Assessment Setup** next to Configure External User Assessments.
3. Enable the external user assessments.
4. Set an expiration period for the assessment envelope.
5. In Send Email Assessment Flow, select **Send Assessment Envelope Email**. Save your changes.
6. Complete the steps under the Get Your Org Ready to Use Assessments, Create Assessments with Discovery Framework, and Add the Assessment Component to Pages sections.
7. To send assessments to multiple care program sites:
    
    1. Under Configure Digital Experiences, click **Go to Setup** next to Update Site URL in Bulk Send Assessment Email Flow. The flow opens in Flow Builder.
    2. In the Toolbox section in Flow Builder, select the ExperienceCloudSiteUrl constant, and update URL in the Value field as required.
    
    If required, use the Send Assessments to Care Program Sites in Bulk screen flow to add an action in the Care Program Sites list view to send assessments to multiple sites.

- **[Configure External User Assessments for Site Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_configure_external_user_assessments.htm&release=264.0.0&type=5)**  
    Help study managers send site feasibility questionnaire to the clinical trial sites. When the questionnaire is sent, the investigators at the sites receive a link to complete the assessment on the Experience Cloud portal within a specific date.

#### See Also

- [_Salesforce Help_: Configure Digital Experiences Settings](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&language=en_US)
- [_Salesforce Help_: Add the Assessment Component to Record and App Home Pages](https://help.salesforce.com/s/articleView?id=ind.add_assessment_component_to_patient_page.htm&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&language=en_US)
- [_Salesforce Help_: Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&language=en_US)