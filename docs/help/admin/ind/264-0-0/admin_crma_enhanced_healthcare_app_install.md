---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac60eafca5ac3c92ca822f92d1ea87616b77e6466d46e4ca0ef37dc6c469c7c0
title: Install the Enhanced Analytics for Healthcare App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crma_enhanced_healthcare_app_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crma_enhanced_healthcare_app_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a84a2a23e5976d1b10ca002dc33de32dee25fbb2a09510a8c79c416937a50bb0
description: Save time by installing the Enhanced Analytics for Healthcare app and its related dashboards from within Health Cloud. The Health Cloud CRM Analytics Settings page is a simplified, one-stop solution to help you install, update, or delete the app’s dashboards.
products:
  - Health
release: "264"
---
# Install the Enhanced Analytics for Healthcare App

Save time by installing the Enhanced Analytics for Healthcare app and its related dashboards from within Health Cloud. The Health Cloud CRM Analytics Settings page is a simplified, one-stop solution to help you install, update, or delete the app’s dashboards.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175393e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175393e66 ">To install the app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175393e66 ">
              <p>HealthCare Analytics Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics Plus Admin
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

You can install dashboards of Utilization Management Analytics, Care Management Analytics, or both.

1. From Setup, in the Quick Find box, enter Health Cloud CRM Analytics Settings, and then select **Health Cloud CRM Analytics Settings**.
2. In the Select Categories and Install Dashboards section, click **Install Dashboards**.
3. Select Utilization Management Analytics, Care Management Analytics, Home Health Analytics, or select all, and click **Install Dashboards**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If your org isn’t provisioned with the Health Cloud or Health Cloud for Life Sciences permission set license, you can’t select a category. Reach out to Salesforce Customer Support for help.
4. In the Confirm Your Category Selections window, review the information, and click **Confirm**.
    
    You see a progress bar indicating the status of the app installation. You’ll also receive an email indicating the success or failure of the installation.