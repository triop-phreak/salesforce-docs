---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b65587b3cabf99677e7ff05345703d97770be1568f7a2df82ced3a2ecbb00295
title: Navigate to an App (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_an_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_an_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c01bb9b468663fc71d106e6e348c9a80108f3d6df4e3963523c8f2ff044bbed6
description: For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, Direct users from an Omniscript to a standard App, custom App, or a page within an App using Navigate Action's App PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to an App (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, Direct users from an Omniscript to a standard App, custom App, or a page within an App using Navigate Action's App PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

- Configure the Navigate Action's additional properties and view alternative page reference types. See [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").
- Ensure the App you're using is available in the Salesforce App Launcher. For more information, see [App Launcher](https://help.salesforce.com/articleView?id=identity_app_launcher.htm&language=en_US).

1. Set the **PageReference type** property to **App**.
2. In the **App Name** field, enter the **appId**, or enter the **appDeveloperName** with the appropriate namespace.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54778e109">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54778e115">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d54778e109 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">appId</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54778e115 ">
                  <p style="margin-bottom:0;">The AppDefinition object's <strong class="uicontrol">DurableId</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d54778e109 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">appDeveloperName</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54778e115 ">
                  <p>The concatenation of the app’s namespace and developer name. The
                    app's namespace is standard, custom, or a managed package
                    namespace. The Developer name is viewable in the App Manager. For
                    more information on appDeveloperName, see <a href="https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_page_reference_type" target="_blank">PageReference Type</a>
                  </p>
                  <p>Syntax Examples:</p>
                  <ul>
                    <li>
                      <p>Standard: <kbd>standard__Account</kbd>
                      </p>
                    </li>

                    <li>
                      <p>Custom: <kbd>vlocity_cmt__CustomAccountApp</kbd>
                      </p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. (Optional) In the **Target Parameters** field, enter JSON to specify the app page and additional attributes. The Target Page field represents the App's pageRef property.
    
    ```
    {"type": "standard__navItemPage","attributes": {"apiName": "vlocity_cmt__CustomAccountApp"}}
    ```
4. Activate and preview the Omniscript to test the behavior of the navigation.