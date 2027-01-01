---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d71818366e5c50d0a1882b45eac17b53bd28c39109758eae812e71b9ebc50ad
title: Create an External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devop_center_create_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devop_center_create_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88d47b62e0448831b95213c58f1a93038beb541a66f900045a3cb4d503111ca4
description: External client apps provide single sign-on (SSO) and use OAuth protocols to authorize third-party applications. When you configure the app and assign appropriate permission sets, DevOps Center appears in the App Launcher.
products:
  - Salesforce Platform
release: "264"
---
# Create an External Client App

External client apps provide single sign-on (SSO) and use OAuth protocols to authorize third-party applications. When you configure the app and assign appropriate permission sets, DevOps Center appears in the App Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6635e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6635e75 ">To create local external client apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6635e75 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

Before you start, identify and save your DevOps Center URL. Go to My Domain in Setup. Copy the Current My Domain URL value under My Domain Details. Replace the <my\_url> placeholder with this value to format your custom URL: https://<my\_domain>/sf\_devops/DevOpsCenter.app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note Starting with the 260 release, DevOps Center is transitioning from connected apps to external client apps.

1. From Setup, in the Quick Find box, enter External Client Apps, and then select **External Client App Manager**.
2. Click **New External Client App**.
3. On the Settings tab, enter these details in the Basic Information section.
    
    - External Client App Name: DevOps Center
    - API Name: DevOps\_Center
    - Contact Email: support@salesforce.com
    - Distribution State: Local
4. In the API (Enable OAuth Settings) section, select **Enable OAuth**.
    
    Enabling OAuth is required for the profile and permission set assignment options to appear on the Policies tab, even if you don't plan to use OAuth for authentication.
5. Set any other parameters based on your business requirements, and save your changes.
6. On the Policies tab, click **Edit**, and then configure the App Policies section.
7. In the Start Page field, select **Custom**.
8. In the Custom Start URL field, enter the DevOps Center URL that you saved.
9. Save your changes.

#### See Also

- [_Salesforce Help_: External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US)