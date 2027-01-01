---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c20a057f5ff9193a9ba0bb2759edbf5fda33afd89000c4f80a859c9b0c613db
title: Create and Publish an App by Using Mobile Publisher for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_how_it_works_commun.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_how_it_works_commun.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d79aef254aeb745abfaede595aa00bba716d34d7ef1fed86fce1796e9c00c4f9
description: To publish an app using Mobile Publisher for Experience Cloud, sign up for the Mobile Publisher program and create developer accounts with the app platforms where you plan to distribute. Select the Experience Cloud site you want to turn into an app, and then build your app and package it for distribution. Test your app thoroughly before distribution.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create and Publish an App by Using Mobile Publisher for Experience Cloud

To publish an app using Mobile Publisher for Experience Cloud, sign up for the Mobile Publisher program and create developer accounts with the app platforms where you plan to distribute. Select the Experience Cloud site you want to turn into an app, and then build your app and package it for distribution. Test your app thoroughly before distribution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21629e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21629e87 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21629e87 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21629e87 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21629e87 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. Sign up for the Mobile Publisher program. Contact your Salesforce sales rep for more information.
2. If you plan to distribute your app publicly, create developer accounts with Apple and Google for application store distribution.
3. Identify the Experience Cloud site from which you want to create a Mobile Publisher app. You can create up to five iOS Mobile Publisher apps and five Android Mobile Publisher apps per org.
    
    Experience Cloud sites are built on one of two frameworks—Lightning Web Runtime (LWR) or Aura. Each framework supports specific templates. Mobile Publisher for Experience Cloud supports all Aura templates and the Build Your Own (BYO) LWR template.
4. [Choose your app distribution method and type](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution.htm&release=264.0.0&type=5 "Choose how you want to get your app into the hands of your users.").
5. [Prepare your branded assets](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_prepare_assets_commun.htm&release=264.0.0&type=5 "Preparing your branded assets is an important part of the process of creating a Mobile Publisher for Experience Cloud app. Let’s discuss some of the branding details so you can get started with your Mobile Publisher project.").
6. [Create a new Mobile Publisher project](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_create_project_commun.htm&release=264.0.0&type=5 "Create a Mobile Publisher project for an Experience Cloud app.").
7. [Build your Mobile Publisher for Experience Cloud app](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_build_project_commun.htm&release=264.0.0&type=5 "Build a Mobile Publisher for Experience Cloud app by configuring these Experience Cloud features.").
8. [Request the beta version of your mobile app](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_beta_request.htm&release=264.0.0&type=5 "Google and Apple provide programs that give your organization the ability to thoroughly test your Android and iOS apps before publishing them.").
9. [Thoroughly preview and test the beta version of your branded app](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_beta_test.htm&release=264.0.0&type=5 "Install the beta version of your app and see how your company’s branded assets look on a mobile device.").
    
    To preview and test your mobile app, use [Publisher Playground](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground.htm&release=264.0.0&type=5 "The Publisher Playground app is a non-branded version of the Mobile Publisher for Experience Cloud app. This app lets you quickly preview and evaluate the in-app experience of your Experience Cloud sites before you purchase any Mobile Publisher licenses.") and the [Playground App Virtual Device.](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_playground_app_simulator.htm&release=264.0.0&type=5 "The Playground App Virtual Device Builds enable you to review and debug your Experience site on your local desktop machine. You can use Playground App Virtual Device Builds to test your Experience site’s iOS and Android app implementations.")
10. [Submit your app to Google Play and the Apple App Store for approval](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_submit_approval.htm&release=264.0.0&type=5 "After testing of the beta version of your app is complete, the next step is to submit the app to the application stores for approval."). The application store approval process can take from one day to two weeks.
11. See your branded app listed in Google Play and the App Store.

After your app is available to download from Google Play and the App Store, maintenance is easy. For example, if your app branding changes, you can make an unlimited number of edits to your assets. After you’ve completed the changes to your branding, submit the app again and the branding updates.

#### See Also

- [Requirements for Mobile Publisher for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_requirements_commun.htm&release=264.0.0&type=5 "Mobile Publisher for Experience Cloud supports various mobile platforms, with minimum iOS and Android requirements.")
- [Limitations for Mobile Publisher for Experience Cloud LWR Sites](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_lwr_gaps.htm&release=264.0.0&type=5 "Experience Cloud sites are built on one of two frameworks—Lightning Web Runtime (LWR) or Aura. Each framework supports specific templates. Mobile Publisher for Experience Cloud supports all Aura templates, the Build Your Own (BYO) LWR template, and the Commerce Store (LWR) template. Some limitations apply only to apps created from LWR sites. If your users need features that aren’t available with the BYO LWR template, use a site built with an Aura template instead.")
- [Identify the Version of Your Experience Cloud App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_builder_app_version.htm&release=264.0.0&type=5 "Identify the version of your branded Experience Cloud app to ensure that the latest version is available for your users for download.")
- [Mobile Publisher for Experience Cloud Best Practices and Troubleshooting](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_troubleshooting.htm&release=264.0.0&type=5 "Here’s some best practices and troubleshooting when using Mobile Publisher for Experience Cloud.")