---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19f12686b160d834d282a2dd164b2d4944c5706871cde499213edb67f417b607
title: Service Console Components in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_console_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_console_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d36a5ed48392027808701e33eca05d3dba3bd24417da370d216a2e1f24897eb8
description: Service Console for Manufacturing empowers customer service representatives (CSRs) to get a holistic view of a contact, promptly resolve customer queries, and get alerts about critical activities. Asset Service Console for Manufacturing gives CSRs a 360-degree view of an asset and its activities, such as its major milestones, service performed on it, and its related cases and warranties. Service console components are versatile capabilities that can be customized within these consoles or extended to work with other standard pages.
products:
  - Manufacturing
release: "264"
---
# Service Console Components in Manufacturing Cloud

Service Console for Manufacturing empowers customer service representatives (CSRs) to get a holistic view of a contact, promptly resolve customer queries, and get alerts about critical activities. Asset Service Console for Manufacturing gives CSRs a 360-degree view of an asset and its activities, such as its major milestones, service performed on it, and its related cases and warranties. Service console components are versatile capabilities that can be customized within these consoles or extended to work with other standard pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Service Console for Manufacturing

The Service Console for Manufacturing helps CSRs deliver personalized, intelligent service interactions to customers. From a single page, CSRs can get visibility into activities related to a customer, look into customer requests and resolve them, and proactively perform actions. The Service Console for Manufacturing brings together service console components and Platform capabilities to help CSRs make the most out of every interaction.

## Asset Service Console for Manufacturing

The Asset Service Console for Manufacturing lets CSRs enhance every part of an asset’s lifecycle. CSRs can use it to keep tabs on activities related to the asset, track its major milestones, and capture granular information about its sale and usage. CSRs can also manage cases, work orders, warranties, and claims for an asset.

## Service Console Components in Manufacturing Cloud

Manufacturing Cloud for Service comes with service console components, a suite of capabilities that enable CSRs to fine-tune different aspects of the service experience. Service console components include Identity Verification, Timeline, Record Alerts, Audit Trail, Action Launcher, and Service Process Studio. Service Console for Manufacturing and Asset Service Console for Manufacturing come with some preconfigured service console components.

Service console components can be customized within the consoles to meet your business needs. For example, you can customize the preconfigured timeline in the Service Console for Manufacturing to show information about sales agreements related to a contact. Service console components can also be configured individually and extended to work with different standard pages. For example, you can add a timeline on the Account record page to show information about work orders related to the account.

## How Do Different Capabilities Come Together?

Here’s how different capabilities work within the Service Console for Manufacturing and the Asset Service Console for Manufacturing and as separate service console components.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91436e112">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91436e115">Included in the Service Console for Manufacturing?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91436e118">Included in the Asset Service Console for Manufacturing?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91436e121">How Can You Use It With Different Standard Apps?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Identity Verification </td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with a Verify Customer Identity flow.</p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">You can use the preconfigured Verify Customer Identity flow, the preconfigured
                flow available with Industry Service Excellence, or create your own flow. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Record Alerts </td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with a Record Alerts component. </p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with a Record Alerts component. </p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">You can add the Record Alerts component to other pages, such as Account and Sales
                Agreements, and configure record alerts based on your business use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Timeline</td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with a Timeline component and a preconfigured timeline called
                Interaction Timeline that shows engagement interaction records related to a
                contact. You can create timelines that show other records for the console, too. </p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with a Timeline component and a preconfigured timeline called
                Asset Timeline that shows work orders and work order line items records related to
                an asset. You can create timelines that show other records for the console, too. </p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">You can configure a timeline to show any records and add the Timeline component
                to any standard app page, such as Account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Audit Trail </td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">Audit Trail works with identity verification records. CSRs can view customer
                identity verification logs using Audit Trail.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Actions &amp; Recommendations</td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with an Actions &amp; Recommendations component. It lists and
                recommends flows.</p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with an Actions &amp; Recommendations component. It lists and
                recommends flows.</p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">You can add the Actions &amp; Recommendations component to other pages, such as
                Account and Sales Agreements, and configure it based on your business use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Action Launcher</td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p>No</p>
              <p style="margin-bottom:0;">If you’ve configured Action Launcher for your org, you can manually add the
                Action Launcher component to the console page layout. </p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p>No</p>
              <p style="margin-bottom:0;">If you’ve configured Action Launcher for your org, you can manually add the
                Action Launcher component to the console page layout. </p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">You can add the Action Launcher component to any standard app. It lists
                Salesforce Flow, OmniScripts, and Quick actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Knowledge </td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p>Yes</p>
              <p style="margin-bottom:0;">The console comes with a Knowledge component.</p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">Knowledge is a standard platform capability. You can add the Knowledge component
                to a custom Lightning console app.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e112 ">Milestones</td>

            <td data-label="Included in the Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e115 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Included in the Asset Service Console for Manufacturing?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e118 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="How Can You Use It With Different Standard Apps?" class="slds-cell-wrap" style="vertical-align:top;" headers="d91436e121 ">
              <p style="margin-bottom:0;">You can add the Events and Milestones component to the Account, Contact, or Asset
                record page layouts to show details about key moments in the lifecycle of these
                records.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Service Console for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_service_console_parent.htm&release=264.0.0&type=5 "The Service Console for Manufacturing ties together powerful components that elevate the productivity of customer service representatives (CSRs) and present a 360-degree view of the customer. The console can help CSRs quickly resolve customer cases, proactively address issues, and take advantage of upsell opportunities, like warranty renewals and related subscriptions.")
- [Manage the Asset Service Lifecycle in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_asset_console_parent.htm&release=264.0.0&type=5 "Manage every stage in an asset’s service lifecycle and get visibility into all the activities related to an asset. Use the powerful Asset Service Console for Manufacturing to stay on top of the changes related to an asset, to view the major milestones of the asset, and to capture the key details of the asset. Manage asset service operations, orchestrate onsite services, provision service entitlements, and boost service team productivity. Link assets with related accounts and contacts. Get visibility into the operations of your asset fleets.")