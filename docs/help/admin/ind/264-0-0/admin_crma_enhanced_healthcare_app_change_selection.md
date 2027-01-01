---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df35133021d414439e3cbfdd0082b30d00995135f7ee773702b2312cb87b2193
title: Change Category Selections After Installing the Enhanced Analytics for Healthcare App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crma_enhanced_healthcare_app_change_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crma_enhanced_healthcare_app_change_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed7fb22923d374205e8968fbc807554318c109fef2c24584b17aa546a5761af6
description: Keep up with ever-changing business needs by fine-tuning your Enhanced Analytics for Healthcare app. After installation, you can change category selections, and subsequently install new dashboards and update or delete existing ones. And there is no need to re-install the app, as you can change categories directly from the Health Cloud CRM Analytics Settings page.
products:
  - Health
release: "264"
---
# Change Category Selections After Installing the Enhanced Analytics for Healthcare App

Keep up with ever-changing business needs by fine-tuning your Enhanced Analytics for Healthcare app. After installation, you can change category selections, and subsequently install new dashboards and update or delete existing ones. And there is no need to re-install the app, as you can change categories directly from the Health Cloud CRM Analytics Settings page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196149e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196149e66 ">To change category selections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196149e66 ">
              <p>HealthCare Analytics Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics Plus Admin
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Updating the app and its related categories to the latest version overrides saved dashboard settings such as data security, colors, labels, actions, dataflows, recipes, and deployed models.

1. From Setup, in the Quick Find box, enter Health Cloud CRM Analytics Settings, then select **Health Cloud CRM Analytics Settings**.
2. In the Select Categories and Install Dashboards section, click **Install Dashboards**.
    
    You’ll see that your previous category selections are retained.
3. Depending on your business need, select or deselect Utilization Management Analytics, Care Management Analytics, or both.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If your org isn’t provisioned with the Health Cloud or Health Cloud for Life Sciences permission set license, you can’t select a category. Reach out to Salesforce Customer Support for help.
4. Click **Change Category Selections**.
5. In the Confirm Your Category Selections window, review the information, and click **Confirm**.
    
    The app is updated and the dashboards of the selected categories are installed, updated, or deleted as listed:
    
    - Retain a previously selected category and update the installed dashboards to the latest version. Deselect the category to uninstall the dashboards.
    - Select a previously unselected category to install the related dashboards.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note To see a list of auto-installed apps and their installation status, in Setup, search for and select Auto-Installed Apps, then click the Requests tab.