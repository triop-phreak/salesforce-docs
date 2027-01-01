---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2922522db137c966432596c5c09682710f7e109339758b28cb81eb80a565aff8
title: Configure the External Client App’s Mobile App Settings and Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_external_client_app_mobile_settings_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_mobile_settings_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf3ed172cff6a7de256b5a2ce07748aa81073648c8ca69e0735f643c296546d
description: The mobile app plugin for an external client app enables mobile-specific features, such as screen lock upon a custom timeout value. Configure the external client app’s mobile app settings and policies in External Client App Manager.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure the External Client App’s Mobile App Settings and Policies

The mobile app plugin for an external client app enables mobile-specific features, such as screen lock upon a custom timeout value. Configure the external client app’s mobile app settings and policies in External Client App Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49878e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49878e69 ">To configure mobile app settings and policies for an external client
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49878e69 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

1. In External Client App Manager, [create an external client app](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&language=en_US).
2. In the external client app’s settings, click **Mobile App Settings** to expand the section.
3. Select **Enable Mobile**.
4. To enable screen lock of the app upon timeout, select **Screen lock**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note You configure the timeout value in Step 8.
5. Click **Create**.
6. Return to the list of external client apps in External Client App Manager, and then click the external client app that you created.
7. Click **Mobile App Policies** to expand the section.
8. In the **Lock Screen After** field, select the amount of time after which the mobile app locks and requires the app user to reauthenticate.
9. Save your work.