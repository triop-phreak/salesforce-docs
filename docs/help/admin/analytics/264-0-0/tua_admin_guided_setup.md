---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93339741f6e7a6aad01f51b0bc43a5fa683d59aebfb6986c8384ad64ffbe53f4
title: Guided Tableau Next Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a750db7b12537c079f477c531a01e60550e16b1ce50046a281f569c3bd152888
description: Get up and running with Tableau Next through the guided setup process. Configure Data 360, choose admin users, activate AI features, and define data security policies for standard objects.
products:
  - Tableau Next
release: "264"
---
# Guided Tableau Next Setup

Get up and running with Tableau Next through the guided setup process. Configure Data 360, choose admin users, activate AI features, and define data security policies for standard objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

- **[Install Data 360 Components](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Tableau Next automatically enables Data 360 and creates a Data 360 instance when it is provisioned. We’ll notify admins when the org is ready for Tableau Next setup.
- **[Enable Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Turn on Tableau Next. This also assigns you a Data Cloud Architect and Tableau Unmetered Admin permission set.
- **[Select Admin Users](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Choose users to manage Tableau Next. They’re assigned the Tableau Unmetered Admin and Data Cloud Architect permission sets.
- **[Turn On AI Features](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Set up Tableau Agents and grant agent access to Tableau Next admins. Manage agent access for other Tableau Next users.
- **[Set Up Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Connect Salesforce objects to the C360 semantic model. Choose default data access and review access policies. Manage Tableau Next users.
- **[Connect Standard Objects](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Import records from standard objects into Data 360. Tableau Next creates the C360 semantic model if it doesn’t already exist.
- **[Secure Your Data](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Select the default data access level and choose record-level access policies for data in standard objects.
- **[Select Tableau Next Users](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Grant users access to Tableau Next.
- **[Start Exploring Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_guided_setup.htm&release=264.0.0&type=5)**  
    Tableau Next setup is complete.

## Install Data 360 Components

Tableau Next automatically enables Data 360 and creates a Data 360 instance when it is provisioned. We’ll notify admins when the org is ready for Tableau Next setup.

If Data 360 is already active and a Data 360 instance is present, Tableau Next uses that instance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Data 360 is not automatically enabled in sandbox, scratch, demo, or trial orgs.

## Enable Tableau Next

Turn on Tableau Next. This also assigns you a Data Cloud Architect and Tableau Unmetered Admin permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51457e234">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51457e234 ">To enable Tableau Next:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51457e234 ">System Administrator</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Tableau Next and then select **Tableau Next Setup**.
2. Enable Tableau Next.
    
    If Tableau Next is already enabled, someone in your org has already done this or set up Marketing Performance for Marketing Cloud.

## Select Admin Users

Choose users to manage Tableau Next. They’re assigned the Tableau Unmetered Admin and Data Cloud Architect permission sets.

1. Select **Add Admins**.
2. Search for and select users.
3. Save your selections.

New Tableau Next admins will receive an email inviting them to Tableau Next.

## Turn On AI Features

Set up Tableau Agents and grant agent access to Tableau Next admins. Manage agent access for other Tableau Next users.

1. Turn on **AI features.**
    
    - Tableau Next enables Agentforce and creates the **Analytics and Visualization V2**, **Semantic Modeling**, and **Analytics Authoring** agents.
    - Tableau Next admins are granted Tableau Agent access by default. A custom permission set is created for each agent and assigned to the Tableau Next admins.
    - **Semantic Authoring**, **Metric Insight Summaries**, and **Data Q&A Indexing and Semantic Enrichments** are turned on.
2. (optional) After Tableau Next users have been added, select **Manage** to assign agent access.

For manual setup or more details on Tableau Agents, follow [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&release=264.0.0&type=5 "Configure users, turn on organization features, and create and activate an agent for analytics and visualizations in Tableau Next.").

## Set Up Tableau Next

Connect Salesforce objects to the C360 semantic model. Choose default data access and review access policies. Manage Tableau Next users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51457e452">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51457e452 ">To connect objects, configure access, and manage Tableau Next users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51457e452 "><span>Tableau Unmetered Admin or Tableau Next Admin</span></td>

            </tr>
          </tbody>
        </table>

## Connect Standard Objects

Import records from standard objects into Data 360. Tableau Next creates the C360 semantic model if it doesn’t already exist.

1. Select **Choose Objects**.
2. Select and confirm objects. If an object isn't already connected, Tableau Next will create a data stream, connect it to a Data Lake Object (DLO), map the DLO to a Data Model Object (DMO), and build the DMO into the C360 semantic model.
    
    The list of available objects will show only standard objects you have access to.
3. Close the window at any time. To review the connection status or connect additional objects, select **Choose Objects** again.

We’ll notify you when the objects are connected.

## Secure Your Data

Select the default data access level and choose record-level access policies for data in standard objects.

1. Select **Configure Access**.
2. Choose the default visibility for records based on ownership and then click **Next**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d51457e575-option" id="d51457e579">Owner Only</th><td style="vertical-align:top;" headers="d51457e575-desc d51457e579">Users can view records they own.</td></tr><tr class=""><th style="vertical-align:top;" headers="d51457e575-option" id="d51457e588">Role Hierarchy</th><td style="vertical-align:top;" headers="d51457e575-desc d51457e588">Users can view records they own and records owned by users below them in the role hierarchy.</td></tr><tr class=""><th style="vertical-align:top;" headers="d51457e575-option" id="d51457e597">Manager Hierarchy</th><td style="vertical-align:top;" headers="d51457e575-desc d51457e597">Users can view records they own and records owned by users below them in the manager hierarchy.</td></tr></tbody></table>
3. Review the list of default policies and choose which to include.
4. Many objects have Owner Id fields. For each object that doesn’t have an Owner Id, choose the user-related field that defines ownership for records in that object.
5. Apply selected governance policies.

Review [Data Governance and Sharing in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&release=264.0.0&type=5 "Tableau Next has a multi-layered access control structure powered by flexible Salesforce permission sets, Data 360 governance policies, and sharing settings on each Tableau Next asset.") for details about governance concepts and policy management.

## Select Tableau Next Users

Grant users access to Tableau Next.

To configure users, see [Manage Tableau Next Users](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_user_setup.htm&release=264.0.0&type=5 "Grant users access to Tableau Next and create groups for sharing Tableau Next assets.").

To create groups of users for ease of asset sharing, see [Create an Analytics Group](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_analytics_groups.htm&release=264.0.0&type=5 "Analytics groups help manage your users’ access to assets in Tableau Next.").

## Start Exploring Tableau Next

Tableau Next setup is complete.

To set up and configure additional Tableau Next functionality, see [Set Up Tableau Next Features](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_feature_setup.htm&release=264.0.0&type=5 "Activate and configure additional Tableau Next functionality. Connect Slack, turn on Metric Insight Summaries, and control other capabilities.").

To explore data and insights, see [Creating Visualizations and Dashboards in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create.htm&release=264.0.0&type=5 "Explore data in a semantic model and surface insights that you can act on by building visualizations on related data in your workspace to draw conclusions and make business decisions. Take data visualization to the next level with dashboards, where you can add interactivity, enhance data exploration, and provide a clear overview of the critical information that you need in one place.").