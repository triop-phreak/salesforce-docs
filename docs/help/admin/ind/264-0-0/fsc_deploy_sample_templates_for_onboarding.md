---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d0b35f7666a5bf7d4a582b97a8dfad515a547e932f4ea52948e99e1753e1089
title: Deploy the Sample Templates to Onboard Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_deploy_sample_templates_for_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_deploy_sample_templates_for_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12730a642db0893c75834d76a90a4229c0f147bec6bc9df80c4340496c124d68
description: Deploy the prebuilt templates for onboarding that add sample OmniScripts, Integration Procedures, Omnistudio Data Mappers, and assessment questions to your Salesforce org. After you deploy, you can customize the sample templates to suit your business needs.
products:
  - Financial Services
release: "264"
---
# Deploy the Sample Templates to Onboard Applicants

Deploy the prebuilt templates for onboarding that add sample OmniScripts, Integration Procedures, Omnistudio Data Mappers, and assessment questions to your Salesforce org. After you deploy, you can customize the sample templates to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114497e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114497e66 ">To deploy sample templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114497e66 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Turn on Discovery Framework in your Salesforce org. See [Enable Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_discovery_framework.htm&type=5&language=en_US).
- Turn on Import or Export in your Salesforce org. See [Configure Import or Export Settings](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_import_or_export_settings_beta.htm&type=5&language=en_US).
- Turn on Sample Onboarding Application Template in your Salesforce org. See [Enable Integrated Onboarding](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_integrated_onboarding.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Discovery Framework select **General Settings**.
2. Turn on **Sample Templates**.
3. To deploy the template, from Setup, in the Quick Find box, enter Discovery Framework Sample Templates, and then select **Discovery Framework Sample Templates**.
    1. To see a list of the assessment questions, OmniScripts, Omnistudio Data Mappers, and Integration Procedures that are included in the onboarding template, for FSC\_ONB v1, click **View Details**.
    2. For FSC\_ONB v1, click **Deploy**.
4. To view the deployment status, from Setup, in the Quick Find box, enter Deployment Status, and then select **Deployment Status**.

After you deploy the sample template, clone and activate the OmniScript in the template. From the App Launcher, find and select OmniStudio. In the OmniStudio app, from the navigation bar, select OmniScripts. It can take a little time for the OmniScripts app to show. Select **FSC\_Onboarding** and click **Create New Version**. Finally, click **Activate Version**.