---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6402524ef67bd13beae8f5626927d6b78ea74c3aa217c1489a084a70a9930e8
title: Select a Deployment in the Actions & Recommendations Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_guided_action_use_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_use_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61eae67dd135fe9241a55b69c37742516705ced1331dca384f6fec001e030a1a
description: Add the component to your Lightning pages, and select a deployment.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Select a Deployment in the Actions & Recommendations Component

Add the component to your Lightning pages, and select a deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Lightning console
                apps are available for an extra cost to users with Salesforce Platform user licenses for
                certain products. Some restrictions apply. For pricing details, contact your Salesforce
                account executive. </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2758e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2758e84 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2758e84 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2758e84 ">To view Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2758e84 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2758e84 ">To view Actions &amp; Recommendations deployments in component properties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2758e84 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Edit a record page in Lightning App Builder.
2. Drag the Actions & Recommendations component to a location on the page.
    
    For the Service Console app, we recommend adding the component to the left pinned sidebar.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)
    
    Note You can add the component to Lightning console and standard navigation pages for most objects. To learn about supported objects, refer to the [Lightning Flow for Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/guided_engagement_support.htm) (English only).
3. In component properties, select a deployment.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)
    
    Tip We recommend that you configure and select a deployment. A deployment lets you specify the actions that users can start from the component when they click Add. Also, you can reuse a deployment on different pages.
4. Save, and activate your page if necessary.
    
    ![Select the deployment in component properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/console/images/guided_action_deployment_lab.png)