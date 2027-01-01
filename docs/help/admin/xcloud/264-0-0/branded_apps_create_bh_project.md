---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0c536e33743f4d91e8c2c96d279469c8fccea14809ce36162b8962abc07afe2
title: Set Up a Binary Handoff Project for Experience Cloud Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_create_bh_project.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_create_bh_project.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b12ebb9d001f646b35d9ed4ad79d97940f6a3cdf471718b61e38a77095154b8
description: Use the binary handoff distribution method to have Salesforce build your app and provide you with the binary file (.ipa or .aab) for manual signing and distribution. This method is ideal for organizations with security protocols that require in-house code signing or specific internal distribution processes. Use the binary handoff distribution when you’re certain you don’t want to change the distribution method, because you can't change it to fully managed or binary upload.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Up a Binary Handoff Project for Experience Cloud Apps

Use the binary handoff distribution method to have Salesforce build your app and provide you with the binary file (.ipa or .aab) for manual signing and distribution. This method is ideal for organizations with security protocols that require in-house code signing or specific internal distribution processes. Use the binary handoff distribution when you’re certain you don’t want to change the distribution method, because you can't change it to fully managed or binary upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23389e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e87 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e87 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e87 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e87 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

Before you create a project, make sure that you have an active Experience Cloud site.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important After you request the app binary, the distribution method is locked to Binary Handoff and can’t be changed.

When you use Binary Handoff, Salesforce builds the app binary and delivers it to you, but your organization maintains full control over the signing identity and store submission.

1. From Setup, in the Quick Find box, enter Mobile Publisher, and then select Mobile Publisher.
2. Click Create New App.
3. Select **External Client App** and click **Next**.
4. Select **Experience Builder Site** as the app type and click **Next**.
5. Enter a project name and click **Next**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)
    
    Important You can’t change the project name after you save it. The project name is only seen internally, not by the app users.
6. Click Start for the platform (iOS or Android) you want to configure.
7. In the Set Up the Mobile App section, click Start.
8. Click Change App Distribution Method, select Binary Handoff, and click Done.
9. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)
    
    Important For Android apps, register your app in Firebase using the Customer Store Identifier field in the Setup UI to obtain the google-services.json file. If your app uses deep links, supply the SHA-256 value in the setup form. You can find the value in your Google Play console, in **Test & Release** | **App Integrity** | **App Signing** | **Play App Signing** | **Settings**.
    
    Complete the Customer Store Identifier and all other required fields on the form.
10. Click Submit.
11. In the Set Up an External Client App section, click **Start** to configure and deploy your ECA to production.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note To test your app in a sandbox, deploy the ECA to the sandbox org after deploying to production. During ECA setup, you can also turn on push notifications by adding your Apple APNs key (.p8 file) or Google Firebase Admin SDK JSON file.
12. From the main Mobile Publisher Setup page, click Request Binary. Salesforce builds the app binary and delivers it to you. You can also just directly download the binary in Mobile Publisher.

After receiving the binary, you're responsible for re-signing it with your own signing certificates and private keys and submitting it to the app stores. The Setup UI also provides a link to a re-signing script alongside the binary download, which you can use to help re-sign the app with your own signing certificates and private keys before submitting it to the app stores.

- **[Set Up Environments for a Binary Handoff Project for the Experience Cloud Mobile Apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_set_up_env.htm&release=264.0.0&type=5)**  
    Set up Apple and Google environments for binary handoff projects.