---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc07a31ebaa2fb905a3b84a3b47d8907d7a19a8aa2b0c0e7c50d10ced80e415d
title: Add Customer Onboarding Button to Action Launcher in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_customer_onboarding_button_to_action_launcher_in_communications_cloud_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_customer_onboarding_button_to_action_launcher_in_communications_cloud_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da8491b5afba963b6dcc34bcef0e73221fb4f6803f6a93d16dc76205812ab7f7
description: To help sales reps and customer service reps to quickly onboard a customer from the Communications Service Console, add the Customer Onboarding button to the Action Launcher.
products:
  - Communications
release: "264"
---
# Add Customer Onboarding Button to Action Launcher in Communications Service Console

To help sales reps and customer service reps to quickly onboard a customer from the Communications Service Console, add the Customer Onboarding button to the Action Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37943e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e69 ">To add the Customer Onboarding button to Action Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37943e69 ">
              <p>Business Process for Communications </p>
              <p>AND</p>
              <p>Industry Service
                Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Console for Communications</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industry Service Excellence, and select **Deployments**.
2. Click **New Deployment**, and then click **Next**.
3. Enter Customer Onboarding as the label and API name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note You can enter any name for the deployment.
4. In the Guidance to Show section, select **flows**, and then click **Next**.
5. Move the Account object to the Selected Objects section, and click **Next**.
6. Select the **Customer Onboarding** flow, and click **Next**.
7. To add Customer Onboarding flow, click ![Add a flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/add.png).
8. Save your changes.
9. From the App Launcher, find and select **Communications Service Console**.
10. Open any account page.
11. From the Setup menu, select **Edit Page**.
    
    The account page opens in the Lightning App Builder.
12. Drag the Action Launcher component to the record page layout.
13. Select the Action Launcher deployment that you created.
14. Save and activate your changes.
15. On the App Default tab, select **Communications Service Console**, and then click **Next**.
16. Save your changes.