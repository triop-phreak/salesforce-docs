---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b4b3ef41d39e791914465fe096f1a8f6d06197ac90e9b9f5ad3bcdf42186bc7
title: Supported Platform Features and Components in Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_supported_platform_features_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_supported_platform_features_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5224778686e777ff3900cfcf22153ac29da9356739e4f75ce68d5729d6fd03c3
description: Learn which automation features Life Sciences Cloud supports in Lightning Experience and which automation features the Life Sciences Cloud mobile app supports. Also, learn which Salesforce Platform features, Lightning templates, and standard Lightning page components the Life Sciences Cloud mobile app supports.
products:
  - Life Sciences
release: "264"
---
# Supported Platform Features and Components in Life Sciences Cloud

Learn which automation features Life Sciences Cloud supports in Lightning Experience and which automation features the Life Sciences Cloud mobile app supports. Also, learn which Salesforce Platform features, Lightning templates, and standard Lightning page components the Life Sciences Cloud mobile app supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

This page documents the Salesforce Platform features, automations, and Lightning components that the Life Sciences Cloud mobile app supports, and how and when they run compared to Lightning Experience. For a feature-by-feature comparison of the mobile app and desktop UI, see [Compare the Life Sciences Cloud Mobile App and Desktop Site](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_desktop_comparison.htm&release=264.0.0&type=5 "Here are some highlights of how the Life Sciences Cloud mobile app compares with the desktop site.").

Feature-specific limitations also apply. For Managed Event workflows, the supported mobile experience is the Life Sciences Cloud mobile app, not the standard Salesforce mobile app. Workflow Platform Event actions aren't available on mobile, and workflow component actions have their own restrictions.

The Life Sciences Event Workflow component can't be embedded directly in Experience Cloud. A custom integration can exchange event data, but direct field updates don't automatically invoke workflow action scripts. See [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.").

## Supported Automation Features in Life Sciences Cloud

Learn which automation features Lightning Experience supports, and which automation features the Life Sciences Cloud mobile app supports when users are online or offline.

The Life Sciences Cloud mobile app uses an offline-first architecture with a local database on the device. Field reps can create and edit records without a connection, so server-side automations don't run at the moment a record is saved on the device. Instead, the app defers server-side execution until it syncs with the Salesforce platform. At sync, automations such as Apex triggers, flows, and platform events run on the server. Plan your automation design around this behavior, because logic that a user expects to run at save time on the desktop site runs only after a sync on the mobile app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e101">
              <p style="margin-bottom:0;"><strong>Feature / Automation Type</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e108">
              <p style="margin-bottom:0;"><strong>Desktop (Lightning Web)</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e115">
              <p style="margin-bottom:0;"><strong>Mobile App (Online)</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e122">
              <p style="margin-bottom:0;"><strong>Mobile App (Offline)</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Agentforce (Note summarization using a prompt feature that runs on the server side and
              updates the record in Salesforce, which syncs to the Life Sciences Cloud mobile app)</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Supported. Agents require the Salesforce Server connectivity.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Not supported.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Life Sciences Cloud Trigger Handlers</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Supported. Life Sciences Cloud triggers on the Life Sciences Cloud mobile app are not
              native Apex triggers. However, the logic is simulated in the iOS framework to work on local
              devices.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Supported. Life Sciences Cloud triggers on the Life Sciences Cloud mobile app are not
              native Apex triggers. However, the logic is simulated in the iOS framework to work on local
              devices.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Apex Trigger (Insert, After, Delete, Undelete)</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Not supported. Triggers don’t execute locally in the Life Sciences Cloud mobile app.
              Instead, they fire on the Salesforce platform server-side when the mobile app initiates a
              sync.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Not supported. Triggers don’t execute locally in the Life Sciences Cloud mobile app.
              Instead, they fire on the Salesforce platform server-side when the mobile app initiates a
              sync.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Flow - Before Save &amp; After Save (Automations)</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Not supported. Flows don’t execute locally in the Life Sciences Cloud mobile app.
              Instead, they run on the Salesforce platform and are triggered server-side when the mobile
              app synchronizes its data. Approval Work Items and Orchestration Work Guide components are
              also not supported on the mobile.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Not supported. Flows don’t execute locally in the Life Sciences Cloud mobile app.
              Instead, they run on the Salesforce platform and are triggered server-side when the mobile
              app synchronizes its data. Approval Work Items and Orchestration Work Guide components are
              also not supported on the mobile.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Lightning Web Components (LWC)</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Limited connectivity support. LWCs requiring server data only function with an active
              internet connection. Offline use causes load failures or errors.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Custom LWCs lack native SQLite access in the Life Sciences Cloud mobile app because
              they run in an isolated JavaScript context. Without a built-in bridge API, developers must
              create a custom Swift-based iOS bridge to query or modify local data, as this functionality
              is not provided out-of-the-box.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Mulesoft-based Automation</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Not supported. Mulesoft -based automation executes on the Salesforce platform
              server-side when the Life Sciences Cloud mobile app initiates a sync.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Not supported. Mulesoft -based automation on the Salesforce platform server-side when
              the mobile app initiates a sync.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Platform Events &amp; Change Data Capture</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Not supported. Platform Events execute on the Salesforce platform server-side when the
              Life Sciences Cloud mobile app initiates a sync.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Not supported. Platform Events execute on the Salesforce platform server-side when the
              Life Sciences Cloud mobile app initiates a sync.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Screen Flows</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Not supported.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Not supported.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Transaction Boundaries</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Supported. Transaction boundaries occur on the Salesforce platform server-side when
              the Life Sciences Cloud mobile app initiates a sync. This deferred transaction model explains
              why server-side automations (triggers, flows, platform events) don't execute locally on the
              device.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Supported. Transaction boundaries occur on the Salesforce platform server-side when
              the Life Sciences Cloud mobile app initiates a sync. This deferred transaction model explains
              why server-side automations (triggers, flows, platform events) don't execute locally on the
              device.</td>

          </tr>
          <tr class="">
            <td data-label="Feature / Automation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e101 ">Validation Rules</td>

            <td data-label="Desktop (Lightning Web)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e108 ">Supported</td>

            <td data-label="Mobile App (Online)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e115 ">Supported. Validation messages are shown before the record is saved. No sync
              required.</td>

            <td data-label="Mobile App (Offline)" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e122 ">Supported. Validation messages are shown before the record is saved. No sync
              required.</td>

          </tr>
        </tbody>
      </table>

## Supported Platform Features in Life Sciences Cloud

Learn which Salesforce Platform features are supported in the Life Sciences Cloud mobile app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e311">
              <p style="margin-bottom:0;">Platform Features</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e317">
              <p style="margin-bottom:0;">Supported?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e323">
              <p style="margin-bottom:0;">Comments</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Account Hierarchy</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">Use Dynamic Tree View Components for Life Sciences as a replacement.</td>

          </tr>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Bulk Update on List View</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">Partially Supported</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">The Life Sciences Cloud mobile app supports simultaneous updates for up to 100 account
              or account-related records only. This feature is unavailable for non-account parent objects,
              such as Account Plans or other Life Sciences Cloud-specific objects.</td>

          </tr>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Chatter</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">Chatter is not supported as a comprehensive collaboration tool within the Life
              Sciences Cloud mobile app, meaning features like feeds, groups, posts, and comments are
              unavailable. Furthermore, the application lacks a native user interface for engaging with
              Chatter groups or feeds.</td>

          </tr>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Console App Navigation</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">The Salesforce Console framework isn’t supported within the Life Sciences Cloud mobile
              app. Therefore, features such as utility bars, subtabs, workspace tab navigation, and
              split-view workspaces are unavailable.</td>

          </tr>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Einstein Activity Capture (EAC) for Calendar Sync</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">EAC calendar sync partially supports Life Sciences Cloud via standard events, email
              and tasks but lacks native ProviderVisit (Visit) support. Evaluate AppExchange
              products/vendors if you’re looking for Visit specific sync features.</td>

          </tr>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Permission Set Groups</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">Permission Set Groups aren’t supported on the Life Sciences Cloud mobile app. Instead,
              use profiles or individual permission sets to assign user permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Platform Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e311 ">Recently Viewed List View on Objects</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e317 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e323 ">Across all objects, the standard Recently Viewed filter and list view functionality is
              unsupported within the Life Sciences Cloud mobile application.</td>

          </tr>
        </tbody>
      </table>

## Mobile Support for Lightning Page Templates

In the Life Sciences Cloud mobile app, Lightning page templates support the mobile form factor, allowing organizations to design pages tailored specifically for field rep workflows on handheld devices. When you build Life Sciences Cloud pages for mobile app deployment, select a phone form factor template in the Lightning App Builder to ensure the layout and components render correctly within the mobile runtime.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e442">
              <p style="margin-bottom:0;"><strong>Template Type</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e449">
              <p style="margin-bottom:0;"><strong> Supported Layout</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e442 ">App Page</td>

            <td data-label="Supported Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e449 ">One Region</td>

          </tr>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e442 ">Home Page</td>

            <td data-label="Supported Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e449 ">Standard Home Page</td>

          </tr>
          <tr class="">
            <td data-label="Template Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e442 ">Record page</td>

            <td data-label="Supported Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e449 ">Header and One Region</td>

          </tr>
        </tbody>
      </table>

## Mobile Support for Standard Lightning Page Components

Salesforce designs standard Lightning components, many of which are available for use on Lightning pages. This section outlines which components the Life Sciences Cloud mobile app supports or doesn't support. Also, learn about the custom Lightning page components available in Life Sciences Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e514">
              <p style="margin-bottom:0;"><strong>Component Name</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e521">
              <p style="margin-bottom:0;"><strong>Supported?</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e528">
              <p style="margin-bottom:0;"><strong>Comments</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Accordion</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Life Sciences Cloud mobile app fully supports the Accordion component.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Activities</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">
              <p>The standard Salesforce Activity Timeline component isn't compatible with the Life
                Sciences Cloud mobile app. Instead, the app uses a custom Activity Timeline designed to
                support a specific range of objects. The app doesn’t natively show standard events, tasks,
                or other objects. However, it includes out-of-the-box support for the these features:</p>
              <ul>
                <li>Assessment Task</li>

                <li>Email Transaction</li>

                <li>Medical Inquiry</li>

                <li>Survey Response</li>

                <li>Visit</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">App Launcher</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Life Sciences Cloud mobile app doesn't support the App Launcher component.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Blank Space</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Life Sciences Cloud mobile app doesn't support the Blank Space component, which is
              a layout utility.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">CRM Analytics Collection, CRM Analytics Dashboard (Aura), CRM Analytics Dashboard
              (LWC)</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Life Sciences Cloud mobile app doesn't support CRM Analytics. For mobile data
              visualization, use Salesforce Reports, dashboards, and Tableau Next instead.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Dynamic Related List–Single</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Life Sciences Cloud mobile app doesn't support the Dynamic Related List–Single
              component. Instead, use the Related List – Life Sciences component, which is purpose-built
              for the Life Sciences Cloud mobile app. The Related List – Life Sciences component supports
              filtering (restricted to simple WHERE clauses that use {recordId}), and supports
              customizable columns and headers.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Dynamic Record Forms</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">
              <p>The Life Sciences Cloud mobile app supports Dynamic Record Forms when Dynamic Forms for
                Mobile is turned on at the organizational level. Before implementation, confirm object
                compatibility by verifying the availability of the Fields tab within the Lightning App
                Builder. To ensure app stability, avoid these configuration conflicts:</p>
              <ul>
                <li>Component Redundancy: Avoid placing both a Record Detail component and Dynamic Forms on
                  a single page, as this redundancy disrupts visibility logic and causes action bar
                  overlaps.</li>

                <li>Legacy Conflicts: Make sure that Dynamic Forms aren't paired with legacy Aura
                  components. These configurations can cause infinite refresh loops and UI flickering on
                  mobile record pages.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Highlights panel</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Highlights Panel is supported from the compact layout and actions pulled from the
              Salesforce Mobile and Lightning Experience section of the page layout.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">List View</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The standard Salesforce List View component is unsupported within the Life Sciences
              Cloud mobile app. Instead, use the Life Sciences Lists and Filters features, which you
              configure via the Admin Console.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Recent items</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Partially supported</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">Across all objects, the standard Recently Viewed filter and list view functionality,
              and the Salesforce Recent Records Lightning component, are unsupported within the Life
              Sciences Cloud mobile app. The Life Sciences Cloud mobile app provides a native Recent Items
              capability. However, it's restricted to a predefined set of objects and you can’t configure
              it through the Lightning App Builder. Users can navigate back to recently accessed
              records—including Accounts, Visits, Medical Inquiries, Presentations, or Time Off
              Territory—directly from primary pages like the Home page.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Record Detail</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Record Detail component renders fields and sections derived from the object's
              assigned page layout. Within the Lightning record page environment, the specific fields and
              sections presented to users are governed by their unique profile settings and page layout
              assignments.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Related List – Life Sciences</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Related List – Life Sciences component, also known as the Generic Related List or,
              is a purpose-built custom component optimized for the Life Sciences Cloud mobile app. It’s
              designed to replace standard Salesforce related list components to ensure native
              compatibility and functionality within mobile workflows.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Related list – Single</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Partially supported</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Related List – Single component is supported within the Life Sciences Cloud mobile
              app. However, use the Related List – Life Sciences component for mobile workflows.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Related List Quick Links</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Related List Quick Links component enables hoverable previews and mass actions
              within the desktop interface. The component is unsupported within the Life Sciences Cloud
              mobile app.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Related Lists</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">Use the Related Lists component to incorporate all pertinent child records within your
              Lightning page layout. To ensure visibility, confirm that the assigned user page layouts are
              configured with the specific related lists intended for mobile or desktop
              deployment.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Related Record</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Report Chart &amp; Dashboard</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Partially supported</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">
              <p>When you finalize the report and dashboard configuration, you can integrate these assets
                into Lightning page components to facilitate data visualization across both the Customer
                Engagement home page and record detail pages. These standard components are available for
                deployment via the Lightning App Builder.</p>
              <ul>
                <li>Dashboard: Supported on the home page</li>

                <li>Report Chart: Supported on the home page and Lightning record pages</li>

              </ul>
              <p>Furthermore, users can access reports and dashboards through dedicated navigation tabs
                within the Life Sciences Cloud mobile app.</p>
              <p><strong>Limitations for Bar and Column Charts</strong></p>
              <p>Within the Life Sciences Cloud mobile app, standard bar and column charts are
                automatically rendered as stacked charts.</p>
              <p><strong>Unsupported Chart Types</strong></p>
              <p>These chart types are currently unsupported within the Life Sciences Cloud mobile
                app:</p>
              <ul>
                <li>Funnel charts</li>

                <li>Scatter charts</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Rich Text</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Partially supported</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">
              <p>The Life Sciences Cloud mobile app supports the Rich Text Area (RTA) component. However,
                the integration of images requires specific configuration for proper rendering.</p>
              <p>The Salesforce Platform documentation doesn't explicitly categorize Rich Text as a
                standalone Lightning component. However, technical guidance confirms its compatibility with
                the Life Sciences Cloud mobile app.</p>
              <p>To ensure images render within the Rich Text Area, use Files with Public Distribution
                enabled. Avoid standard copy and paste actions. Instead, drag images directly from the
                browser into the component.</p>
              <p><strong>Key Considerations:</strong></p>
              <ul>
                <li>iPad Rendering: When configured using the drag method, the RTA component shows
                  correctly within the Life Sciences Cloud mobile app.</li>

                <li>Image Restrictions: Because the RTA servlet restricts mobile client access, standard
                  copy and paste methods are unsupported. The mandatory workaround requires the use of
                  Public Distribution files and drag functionality.</li>

                <li>Search Limitations: Rich Text fields are excluded from Global Search results within the
                  Life Sciences Cloud mobile app, regardless of search layout configurations.</li>

                <li>Height Configuration: The Lightning App Builder lacks a native option to manually
                  adjust the height of the Rich Text area specifically for iPad layouts.</li>

              </ul>
              <p style="margin-bottom:0;">In short, while Rich Text is operational on the Life Sciences Cloud mobile app,
                successful image management relies on using publicly distributed files via the drag
                technique.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Salesforce Surveys</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Tabs</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">Yes</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">The Tabs component is fully supported within the Life Sciences Cloud mobile
              app.</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e514 ">Visualforce Page</td>

            <td data-label="Supported?" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e521 ">No</td>

            <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e528 ">Custom actions enable the invocation of Lightning components, flows, Visualforce
              pages, or canvas apps to run business-specific logic. Use these actions to streamline
              repetitive workflows and make sure that processes remain tailored to unique organizational
              requirements.</td>

          </tr>
        </tbody>
      </table>

## Custom Lightning Page Components for Life Sciences Cloud

Life Sciences Cloud offers a collection of purpose-built custom components optimized for the platform's primary workflows. Any custom Lightning components developed for the Lightning App Builder are available within the components pane. This enables streamlined integration and advanced layout personalization to meet specific organizational requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e920">
              <p style="margin-bottom:0;">Display Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116619e926">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Account Affiliations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows account relationships and affiliations, such as hospital networks and parent
              organizations.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Account Management Dashboard</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows account health, activities, and key performance indicators.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Account Map Display</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows account locations and geographic distribution in an interactive map.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Account Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows key metrics activities and insights specific to Life Sciences Customer
              Engagement.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Account Team View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows account team members and their roles.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Account Territory Fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows territory assignment and alignment information for the account.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Expenses List View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows expenses associated with visits, meetings, or activities.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Generic Related List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows child records with Life Sciences Cloud-specific functionality.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Highlights Panel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows key fields and compact layout at the top of a record page for quick access to
              important information.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Manage Visitors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows meeting attendees and participants for a visit.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Multi-Entity Record View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows information from multiple related records simultaneously.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Next Best Actions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows AI-driven recommendations for the next best actions to take with the
              account.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Next Best Action Score Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows details of Next Best Action (NBA) scores and recommendations.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">OPTS Web View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Embedded web view component (purpose specific to org configuration)</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Ratings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows account or contact ratings and classifications.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Record Signature View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows captured signatures or provides signature capture functionality.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Related List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows a single related list showing child records related to the current
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Survey List View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows a list of surveys associated with the current record.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Video Call Recording List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows a list of recorded video calls and remote engagement sessions.</td>

          </tr>
          <tr class="">
            <td data-label="Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e920 ">Visit Survey List View</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116619e926 ">Shows a list of surveys completed during visits.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Custom Lightning Page Components](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_custom.htm&language=en_US)
- [Standard Lightning Page Components](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components.htm&language=en_US)
- [Lightning Page Templates](https://help.salesforce.com/s/articleView?id=platform.lightning_page_templates.htm&language=en_US)