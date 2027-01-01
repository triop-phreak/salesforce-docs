---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e4ab0fa203121ee8e4c149112a7755de7553a0e2fee62a388c6717bfe55a67f
title: Configure Your Experience Cloud Site with the Care Plan Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_configure_care_plan_component_community_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_configure_care_plan_component_community_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c72cd4ddf8a3053216b6ce2439f57cf7664a718a17c4a938680128b2bb740966
description: Build your Experience Cloud site and add the IndustriesHCCarePlanManager Flexcard to your site so that authenticated users can create and update care plans.
products:
  - Health
release: "264"
---
# Configure Your Experience Cloud Site with the Care Plan Component

Build your Experience Cloud site and add the IndustriesHCCarePlanManager Flexcard to your site so that authenticated users can create and update care plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139139e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139139e66 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139139e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Build and configure your Experience Cloud site.
    1. From Setup, under Digital Experiences, click **All Sites**.
    2. Click **New**, select a template, and then click **Get Started**.
    3. Enter a name and URL for your site and click **Create**.
    4. On the Workspaces page, click **Builder**.
    5. To open the General settings, click ![Experience site builder settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/exp_site_builder_settings.png).
    6. To make sure that only authenticated users can access care plans from your site, deselect **Guest users can see and interact with the site without logging in**.
2. Add the IndustriesHCCarePlanManager Flexcard to your Experience Cloud site.
    
    We recommend adding it to the Account Detail page.
    
    1. In the Builder toolbar, click the dropdown next to the page name.
    2. If you don’t see Account Detail in the list of pages, create an Account object page.
    3. To see the list of Experience site builder components, click ![Experience site builder components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/exp_site_builder_components.png).
    4. From the list of available components, drag the Flexcard component onto the Account Detail page.
    5. In the properties pane for the Flexcard, in the Flexcard Name field, select **IndustriesHCarePlanManager**.
    6. In the Exposed Attributes field, enter {"DecisionTableName":"ICMRec"}.
3. Add profiles that can access your site.
    1. On the Workspaces page, click **Administration**, and then click **Members**.
    2. Add the Customer Community Plus User profile to Selected Profiles.
    3. Add the Integrated Care Management for Experience Cloud Sites permission set to Selected Permission Sets.
    4. Save your work.
4. Publish and activate your site.