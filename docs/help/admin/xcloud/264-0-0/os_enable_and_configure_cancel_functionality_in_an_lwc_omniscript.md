---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c2bcd814f62f24aa151ef0b4f7d94a70aa66fe5000508550741f0b9efb3fd72
title: Enable and Configure Cancel Functionality in an LWC Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_and_configure_cancel_functionality_in_an_lwc_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_and_configure_cancel_functionality_in_an_lwc_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e418e8a3cc5c30797cca92254649da9bf597d66d8e8e8b8980f38c904200aab0
description: For the managed package runtime, navigate users to different Salesforce experiences after canceling an Omniscript by configuring cancel options.
products:
  - Omnistudio
release: "264"
---
# Enable and Configure Cancel Functionality in an LWC Omniscript (Managed Package)

For the managed package runtime, navigate users to different Salesforce experiences after canceling an Omniscript by configuring cancel options.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Omniscript's cancel functionality enables users to cancel out of an Omniscript from a Step by clicking a cancel link. The cancel link directs the user to a Salesforce experience set in the cancel options or a Navigate Action.

1. From Omniscript's Setup, expand **Cancel Options** and click **Enable Cancel**.
    
    Enabling users to cancel an embedded Omniscript also enables them to cancel the parent Omniscript and any other Omniscripts embedded in the parent. Similarly, enabling users to cancel the parent Omniscript enables them to cancel all embedded Omniscripts. In both cases, a cancel link is included in all parent and child Omniscripts.
2. In **Field Label**, enter the cancel option's display text. The text displays as a clickable link in every Step.
3. To display a prompt message when a users cancels the Omniscript, check **Show prompt before cancel?** and enter text into **Cancel Message**.
    
    Users can return to the Omniscript or confirm the cancellation.
4. To replace the existing entry in the browser history when a user cancels, set the **Replace?** property to **Yes**.
    
    Enabling the property prevents users from navigating back to the Omniscript.
5. Determine the Salesforce experience to which the cancel link directs by clicking and selecting a **Page Reference Type**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209356e120">
                  <p style="margin-bottom:0;">Page Reference Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209356e126">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">App</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Launch a standard or custom app that is available from the app
                    launcher. Connected apps are not supported.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Community Named Page</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Direct users to a named page in a community.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Component</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Navigate to an Aura or Lightning web component.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Current Page</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Trigger a page update on the current page once a user completes the
                    Omniscript.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Knowledge Article</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Display knowledge articles in the Omniscript.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Login</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Open a community login page.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">LWC Omniscript</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Launch another LWC Omniscript.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">Named Page</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Open a standard named page.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Navigation Item</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Open a page that displays mapped content on a CustomTab.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Object</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Direct users to a standard or custom object page.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Record</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Open a page that interacts with a Salesforce record.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Record Relationship</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Open a record relationship page.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e120 ">
                  <p style="margin-bottom:0;">Web Page</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209356e126 ">
                  <p style="margin-bottom:0;">Open an external URL.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. For the selected Page Reference Type, enter additional **Target Parameters** to pass to the experience. For information about Page Reference Types, see [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_page_reference_type).

- **[Add Cancel Options to a Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_cancel_options_to_a_navigate_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, prior to Vlocity Insurance and Health Summer ’20, add cancel functionality to an LWC Omniscript by using the Navigate Action.