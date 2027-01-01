---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 191e685366383276d626639a6fba20ae0029a0f130f7960fd2d9fd56c781ae27
title: Media:ASM:SalesRep
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_media_asm_salesrep_248526.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_media_asm_salesrep_248526.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 662ada35794f5e23f4a9e9d1a7c5468dba4130ac8a993a3376bdf32d4802d72e
description: The Media:ASM:SalesRep sample permission set enables sales representatives to set up and manage metadata within the Advertising Sales Management application. It also enables sales representatives to create opportunities and initiate the DocGen process after a media plan has been created.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Media:ASM:SalesRep

The Media:ASM:SalesRep sample permission set enables sales representatives to set up and manage metadata within the Advertising Sales Management application. It also enables sales representatives to create opportunities and initiate the DocGen process after a media plan has been created.

## Object Level Access

The following table lists the recommended level of access for the objects that are part of the Media:ASM:SalesRep permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303864e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303864e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdCreativeSizeType</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdOrderItem</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdQuote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdQuoteLine</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdServerAccount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdSpaceCreativeSizeType</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdSpaceGroupMember</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">AdSpaceSpecification</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">CustomerInteraction__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">CustomerInteractionTopic__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">MediaChannel</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">MediaContentTitle</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read, Update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">RelationshipGraph__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">RelationshipGraphNodeType__c</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Bunders</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Vlocity DataRaptors Map Items</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Vlocity UI Facets</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Vlocity UI Layouts</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Vlocity Sections</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e40 ">
              <p style="margin-bottom:0;">Vlocity UI Templates</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d303864e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users of the Media:ASM:SalesRep permission set also require access to the following:

- Apex Classes
    
    - APIGraphV1Controller
    - LookupRequestResultController
    - RelationshipGraphController
    - ActionDisplayController
    - BusinessProcessController
    - BusinessProcessDisplayController
    - CardCanvasController
    - ComponentController
    - FlexRuntime
    - LookupRequestResultController
    - ProductConfigurationController
    - SimpleDecompositionController
    - SummaryConfigController
    - XOMOffPlatformAccessConfigController
- Visualforce Page Access
    
    - AdvProductSearchPage
    - CommunityCanvas
    - ConsoleCards
    - UniversalCardPage
    - XOMViewOrderDecomposition
- System Preferences
    
    - Apex REST Services
    - API Enables
    - Assign Topics
    - Create and Customize List Views
    - Create and Customize Reports
    - Create and Set Up Experiences
    - Lightning Experience User
    - Manage Multi-Faction Authentication in User Interface
    - Manage Public Classic Email Templates
    - Manage Public Lightning Email Templates
    - Manage Public List Views
    - Modify Metadata Through Metadata API Functions
    - Report Builder
    - Report Builder (Lightning Experience)
    - Run Flows
    - Run Reports
    - View All Custom Settings
    - View Dashboards in Public Folders
    - View Event Log Files
    - View Health Check
    - View Login Forensics Events
    - View Real-Time Event Monitoring Data
    - View Reports in Public Folders
    - View Roles and Role Hierarchy
    - View Setup and Configuration