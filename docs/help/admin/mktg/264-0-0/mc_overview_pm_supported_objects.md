---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96d19f87bd58ab01fdda3786d86fcbe656f883027661c6355d48ce888fc5780
title: Package Manager Supported Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_pm_supported_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_supported_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44fffcc8f53df0000c27a19c5ad58cc4686dceb6df7ff5ea07d3b7ac1cfb6ecc
description: The Package Manager in Marketing Cloud Engagement supports these objects. Packages that contain unsupported objects display errors when packaged or deployed.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Package Manager Supported Objects

The Package Manager in Marketing Cloud Engagement supports these objects. Packages that contain unsupported objects display errors when packaged or deployed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71528e40">Object or Application</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71528e43">Features and Functionality</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71528e46">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">CloudPages</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <ul>
                <li>Microsites</li>

                <li>Microsite pages</li>

                <li>Microsite site maps</li>

                <li>Landing pages</li>

                <li>Landing page states</li>

                <li>CloudPagesURL AMPscript functions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">
              <ul>
                <li>CloudPagesURL includes only the referenced landing page and its states in the
                  CloudPages collection.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">Content Builder</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <ul>
                <li>Text</li>

                <li>Images</li>

                <li>Email messages</li>

                <li>Mobile messages</li>

                <li>Content blocks</li>

                <li>Templates</li>

                <li>CSS styling</li>

                <li>Locked content</li>

                <li>AMPscript</li>

                <li>Dynamic content</li>

                <li>Media files</li>

                <li>A/B test content</li>

                <li>Enhanced dynamic content</li>

                <li>Email Form blocks </li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">
              <ul>
                <li>Media files are imported, installed, republished, and remapped.</li>

                <li>All AMPscript is packaged and deployed, but only AMPscript that references supported
                  objects by ID is recognized. Their dependencies are automatically packaged.</li>

                <li>Package more images by configuring them as a reference URL instead of storing them as
                  individual items.</li>

                <li>Any content referenced by the ContentBlockByName AMPscript function is automatically
                  packaged.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">Journey Builder</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <p>Fully configured journeys, including:</p>
              <ul>
                <li>Data extension entry source and event definition</li>

                <li>Salesforce data entry source</li>

                <li>Wait activities</li>

                <li>Engagement split</li>

                <li>Random split</li>

                <li>Multi-criteria decision split</li>

                <li>Transactional email sends</li>

                <li>Path Optimizer</li>

                <li>Join activity</li>

                <li>Email sends</li>

                <li>SMS sends</li>

                <li>Mobile Push sends</li>

                <li>Salesforce activities</li>

                <li>Update contact</li>

                <li>API entry events</li>

                <li>Date-based entry events</li>

                <li>Journey templates</li>

                <li>Einstein STO activities</li>

                <li>WhatsApp activities</li>

                <li>In-app messages</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">
              <ul>
                <li>Includes Wait By Duration, Wait Until Date, Wait by Attribute, Wait Until Event, and
                  Wait Until Mobile Push. No specific date is included in the package.</li>

                <li>All email content is included, such as text, images, and personalization.</li>

                <li>User references must point to the System User. Other Salesforce object references
                  aren’t supported.</li>

                <li>Mobile SMS requires additional setup to work in the target account.</li>

                <li>Deployed push activity isn’t editable.</li>

                <li>Mobile SMS content is packaged but requires additional setup in the target account to
                  activate.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">Data Extension</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <ul>
                <li>Definition columns</li>

                <li>Attribute groups</li>

                <li>Shared data extensions</li>

                <li>Synchronized data extensions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">
              <ul>
                <li>Recreate the column or schema in a data extension.</li>

                <li>If a shared data extension in the package matches the name of an existing shared data
                  extension in the target environment, the existing shared data extension is referenced by
                  the respective deployed items in the package. Otherwise, the data extension deploys as a
                  new shared data extension at the top-level tenant account.</li>

                <li>A synchronized data extension must exist in the target business unit to deploy an item
                  that references that data extension. If Package Manager finds the referenced data
                  extension in the target business unit, it deploys the items referencing the data
                  extension. Otherwise, the deployment fails.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">Automations</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <p>Fully configured automations, including:</p>
              <ul>
                <li>Wait activity</li>

                <li>Fire event</li>

                <li>Email sends</li>

                <li>Filter activity</li>

                <li>Query activity</li>

                <li>Scheduled entry</li>

                <li>Triggered entry</li>

                <li>File transfer</li>

                <li>File import</li>

                <li>Data extract</li>

                <li>Verification</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">
              <ul>
                <li>All email and content assets are packaged with an Email Send automation.</li>

              </ul>
              <ul>
                <li>File Locations aren't included with File Transfer, Import, or Data Extracts. and must
                  be Ensure that you re-create these locations at the deployment business unit. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">Folders</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <ul>
                <li>Organize assets</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object or Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e40 ">Email Studio</td>

            <td data-label="Features and Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e43 ">
              <ul>
                <li>Triggered send</li>

                <li>User-initiated send</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d71528e46 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Package Manager Notifications](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_package_manager_notifications.htm&release=264.0.0&type=5 "If a packaged solution has unsupported objects, a notification appears before you deploy the package. To help you troubleshoot issues, review this list of in-app notifications.")