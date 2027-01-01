---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97ae09a403e5b7dea51bcc9616555d71d75e65fa759c85e76be32460b597c0d1
title: "Guide: Set Up Account Engagement+"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_mc_setup_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_setup_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 985006f1451a933630ac444c6e2d413e0d616e06cc99a8ed24ebaa61a83d5f45
description: Whether you are setting up Marketing Cloud Account Engagement+ for the first time or enhancing your current implementation, it’s important to tackle configuration tasks in a specific order. This guide outlines common, required tasks, but doesn’t include every configuration option. Always review the provided Salesforce Help topics and resources for more information and in-depth steps.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Guide: Set Up Account Engagement+

Whether you are setting up Marketing Cloud Account Engagement+ for the first time or enhancing your current implementation, it’s important to tackle configuration tasks in a specific order. This guide outlines common, required tasks, but doesn’t include every configuration option. Always review the provided Salesforce Help topics and resources for more information and in-depth steps.

**Two Apps?**

When you renew or purchase Account Engagement, you get the Account Engagement app and the next-gen Marketing app in Lightning Experience. In addition to the B2B marketing capabilities you know, the next-gen app offers unified data foundations, expanded messaging channels, and Agentforce productivity tools.

Watch on YouTube: [What’s Next for Account Engagement](https://www.youtube.com/watch?v=tpwbPgJ-bis)

## 1\. Planning and Strategy

Gather your team to talk through your implementation needs, strategies, and tactics. This section provides some guidance about the types of considerations to discuss before you begin.

Before you start, we recommend identifying stakeholders in these roles.

Data Manager

Someone who understands and configures identity resolution, data streams, data model, and data graphs.

Marketing Admin

A marketing lead who knows what marketers need and manages your marketing assets and automations.

Salesforce Admin

This power user is familiar with the Salesforce Platform, and manages licenses and your CRM objects.

Compliance Lead

A compliance-minded thinker on your team, who guides decisions regarding how you manage consent across Account Engagement and next-gen email.

Discuss how you plan to use these apps together and which to use as your single source of truth for certain functions. As of Winter ’26, we recommend following this scenario:

- Salesforce CRM is your source for people details, including prospects, leads, and contacts.
- Account Engagement is your source for scoring and grading information.
- Data 360 is the aggregation layer that can read both data sources. Through data mapping and building data graphs, you can read available data and act on it.
- To help comply with consent regulations, you can match email consent records between the two apps.

Next, verify that you have these prerequisites in place. Current customers don't need to reinstall the package and can start at Step 2.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:35%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e134">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e137">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e140">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e134 ">
              <p><strong>1. Install the package</strong>
              </p>
              <p>Install the <span>Account Engagement</span> managed package and grant
                access to admins only.</p>
              <p style="margin-bottom:0;">For new customers, this task is a prerequisite to all
                other configuration work. Skip this step if you already use <span>Account Engagement</span>.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e137 ">
              <p><a href="https://pardot-appexchange.herokuapp.com/" target="_blank">Package Heroku site</a></p>
              <p style="margin-bottom:0;">Don’t use the main AppExchange site.
              </p>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e140 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_install_package.htm&amp;type=5&amp;language=en_US" target="_blank">Install the AppExchange Package for Account
                Engagement</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e134 ">
              <p><strong>2. Verify your licenses</strong>
              </p>
              <p style="margin-bottom:0;">Confirm that you have the no-cost Salesforce Foundations add-on, and a <span>Marketing Cloud Next</span> Growth or Advanced edition license. </p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e137 ">Your account executive can help you confirm or change your licenses.</td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e140 ">n/a </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e134 ">
              <p><strong>3. Protect your data</strong>
              </p>
              <p style="margin-bottom:0;">Turn on the Data Protection and Privacy setting in Salesforce Setup. This setting
                is a prerequisite for configuring consent tools.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e137 "><strong class="uicontrol">Salesforce Setup</strong></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e140 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Getting Started with Marketing Cloud
                Next</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e134 ">
              <p><strong>4. Prepare for user access</strong></p>
              <p>If you haven't already, activate Salesforce
                User Sync, so that you can apply Salesforce permission sets to <span>Account Engagement</span> users.</p>
              <p style="margin-bottom:0;">In a new org, User Sync isn't
                fully active. For new customers, transfer user management to Salesforce first, and
                then create users and add permissions.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e137 ">
              <p>Transfer management at <span class="menucascade"><strong class="uicontrol">Account Engagement Settings</strong> | <strong class="uicontrol">User Management</strong></span>
              </p>
              <p style="margin-bottom:0;">Assign user permissions at <span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Users</strong> | <strong class="uicontrol">Permission Sets</strong></span></p>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e140 ">
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_setup_user_sync_transfer.htm&amp;type=5&amp;language=en_US" target="_blank">Transfer User Management to Salesforce</a></p>
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_permissions_ref.htm&amp;type=5&amp;language=en_US" target="_blank">User Permissions in Marketing Cloud
                  Next</a></p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_user_access.htm&amp;type=5&amp;language=en_US" target="_blank">Manage User Access</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e134 ">
              <p><strong>5. Add integration permissions</strong></p>
              <p style="margin-bottom:0;">To move data among Salesforce apps, add
                the Account Engagement Integration User permission set to the B2BMA Integration
                User.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e137 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Users</strong> | <strong class="uicontrol">Permission Sets</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e140 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&amp;type=5&amp;language=en_US" target="_blank">Account Engagement Integration User</a></td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_warning.png)

Warning **Note**: Marketing Cloud Next relies on Data 360 for data storage, transformation, and activation. Certain settings and decisions that you make during configuration are irreversible or very difficult to change.

We recommend that you don’t yet implement multiple business units. However, you can start planning your business units and data partitioning strategy now.

## 2\. Begin Setup for Next-Gen Tools

You're ready to set up domain authentication and configure Marketing Cloud Next, so that the foundation for next-gen functionality is available for the connections that you make from Account Engagement later.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:35%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e346">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e349">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e352">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>1. Enable <span>Marketing Cloud Next</span></strong>
              </p>
              <p style="margin-bottom:0;">Complete the prerequisites to enable <span>Marketing Cloud Next</span>, including
                turning on Data 360. Most of these tasks initiate automatically, but you must
                select the data space to use for marketing.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Basic Settings</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&amp;language=en_US&amp;type=5" target="_blank">Getting Started with Marketing Cloud
                Next</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>2. Deploy Marketing data streams</strong>
              </p>
              <p style="margin-bottom:0;">Create and connect necessary objects and fields by deploying a collection of
                preconfigured data kits.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Basic Settings</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&amp;language=en_US&amp;type=5" target="_blank">Install and Deploy Data Streams</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>3. Verify fields and mapping</strong>
              </p>
              <p style="margin-bottom:0;">Open the Sales and Service data streams in Data 360, and make sure that source
                fields are mapped to Lead and Contact DMOs.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Data 360</strong> | <strong class="uicontrol">Data Streams</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import_prospect_data.htm&amp;type=5&amp;language=en_US" target="_blank">Create a Data Stream and Add Fields for Contacts
                and Leads</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>4. Authenticate an email sending domain</strong>
              </p>
              <p>Next-gen email sending is powered by Unified Messaging, which is different from
                the current <span>Account Engagement</span> system.</p>
              <p style="margin-bottom:0;">Get details from
                the Messaging setup section, and work with your IT team to update records with
                your domain registrar.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Authenticated Domains</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_domain.htm&amp;type=5&amp;language=en_US" target="_blank">Authenticate a Domain for Unified
                Messaging</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>5. Verify a tracker domain</strong>
              </p>
              <p style="margin-bottom:0;">To report on the activity that’s related to the links and forms you build, verify
                a tracker domain in <span>Account Engagement</span>.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Account Engagement Settings</strong> | <strong class="uicontrol">Domain Management</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_first_party_cookie_add_tracker_domain.htm&amp;type=5&amp;language=en_US" target="_blank">Add a Tracker Domain in Account
                Engagement</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>6. Set up Salesforce CMS</strong>
              </p>
              <p style="margin-bottom:0;">Next-gen tools store assets in CMS workspaces, which have separate settings and
                user roles.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Marketing app</strong> | <strong class="uicontrol">Content</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_contributors_workspace.htm&amp;type=5&amp;language=en_US" target="_blank">Add Workspace Contributors to Marketing Cloud
                  Next</a>
              </p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_contributors_site.htm&amp;type=5&amp;language=en_US" target="_blank">Add Site Contributors</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>7. Review the Email Preference Page</strong>
              </p>
              <p style="margin-bottom:0;">Your org contains a default email preference page, which includes a B2B marketing
                subscription. You can add or remove subscriptions now or later.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><span class="menucascade"><strong class="uicontrol">Marketing app</strong> | <strong class="uicontrol">Consent</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_manage_preference_pages.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Preference Pages</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>8. Create a domain reputation warming plan</strong>
              </p>
              <p style="margin-bottom:0;">After you authenticate a domain in Unified Messaging, establish your email
                sending reputation by creating a warming plan.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 ">Your implementation partner or account executive</td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_reputation_create.htm&amp;type=5&amp;language=en_US" target="_blank">Sending Reputation and IP Warming</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e346 ">
              <p><strong>9. Enable predictive AI features</strong>
              </p>
              <p style="margin-bottom:0;">To use predictive AI features, such as Send Time Optimization and Metrics Guard,
                review the policies and turn them on.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e349 "><strong class="uicontrol">Salesforce Setup</strong></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e352 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&amp;type=5&amp;language=en_US" target="_blank">Enable AI Features</a></td>

          </tr>
        </tbody>
      </table>

## 3\. Connect Data 360

Now you’re ready to set up the connections between Account Engagement and Data 360. If your org already uses the v2 Salesforce connector, skip to Step 2.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:35%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e631">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e634">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e637">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e631 ">
              <p><strong>1. Set up the Salesforce v2 connector in Account Engagement</strong>
              </p>
              <p style="margin-bottom:0;">At first login, this connector is paused. To allow <span>Account Engagement</span> data to sync to Salesforce, verify that your
                connector user has the Account Engagement Connector User permission set, and
                unpause the connector.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e634 "><span class="menucascade"><strong class="uicontrol">Account Engagement Settings</strong> | <strong class="uicontrol">Connectors</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e637 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_v2_setup_add_connector.htm&amp;type=5&amp;language=en_US" target="_blank">Configure and Unpause the Salesforce v2
                Connector</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e631 ">
              <p><strong>2. Add the Data Cloud connector</strong>
              </p>
              <p style="margin-bottom:0;">To ingest and organize Account Engagement data in Data 360, add the connector in
                Salesforce Setup.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e634 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Account Engagement</strong> | <strong class="uicontrol">Data Cloud Connectors</strong> | <strong class="uicontrol">Get Started</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e637 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_configure_connector.htm&amp;language=en_US&amp;type=5" target="_blank">Configure the Data 360 Connector in Account
                Engagement</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e631 ">
              <p><strong>3. Deploy <span>Account Engagement</span> data kits</strong>
              </p>
              <p style="margin-bottom:0;">Create these marketing data streams: email activity, forms, landing pages, and
                prospects. As you go, match the refresh schedules with your settings on the <span>Marketing Cloud Next</span> data streams. </p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e634 "><span class="menucascade"><strong class="uicontrol">Data 360</strong> | <strong class="uicontrol">Data Streams</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e637 ">
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import_prospect_data.htm&amp;language=en_US&amp;type=5" target="_blank">Ingest Prospect Data</a></p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_ingest_asset_and_activity_data.htm&amp;type=5&amp;language=en_US" target="_blank">Ingest Asset and Activity Data</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e631 ">
              <p><strong>4. Map Data 360 objects</strong></p>
              <p style="margin-bottom:0;">Connect <span>Account Engagement</span>
                data to the Individual object that identifies people in <span>Marketing Cloud Next</span>. From the Contact and Lead data lake objects (DLOs),
                click <strong>Review</strong>, and map necessary fields to the Individual data model object
                (DMO).</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e634 ">
              <p><span class="menucascade"><strong class="uicontrol">Data Streams</strong> | <strong class="uicontrol">Lead </strong></span></p>
              <p>and</p>
              <p style="margin-bottom:0;"><span class="menucascade"><strong class="uicontrol">Data Streams</strong> | <strong class="uicontrol">Contact </strong></span></p>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e637 ">
              <p>Video: <a href="https://salesforcedatacloud.hubs.vidyard.com/watch/wt7AwddFnfFESbjhYkogCC" target="_blank">What are DLOs and DMOs?</a></p>
              <p style="margin-bottom:0;">Video: <a href="https://salesforce.vidyard.com/watch/VqQZSb9nbcJWBu1QnJMTwx" target="_blank">Custom Fields for Segmentation</a> (jump to
                2:25)</p>
            </td>

          </tr>
        </tbody>
      </table>

## 4\. Resolve and Harmonize Data

Salesforce next-gen capabilities are built on Data 360, which supports the ingestion and structuring of data from multiple sources. During this phase, you can decide how to relate objects and prioritize data from different sources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:35%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e818">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e821">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e824">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e818 ">
              <p><strong>1. Add Identity Resolution rulesets</strong>
              </p>
              <p style="margin-bottom:0;">Decide how to identify related person data, such as by using exact or fuzzy
                matching on name, email address, or phone number. Then, generate the recommended
                ruleset from the Basic Settings page. The identity resolution process
                automatically resolves most merges.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e821 "><span class="menucascade"><strong class="uicontrol">Data 360</strong> | <strong class="uicontrol">Identity Resolutions </strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e824 ">
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Identity Resolution Rulesets for Marketing Cloud Next</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e818 ">
              <p><strong>2. Create at least one data graph</strong>
              </p>
              <p style="margin-bottom:0;">Data graphs organize and provide data to the next-gen tools that you use to
                create dynamic and personalized content. Decide how different object data relates
                to the Individual object, and add those relationships to a data graph. </p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e821 "><span class="menucascade"><strong class="uicontrol">Data 360</strong> | <strong class="uicontrol">Data Graphs</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e824 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Personalization Features in Marketing Cloud
                Next</a></td>

          </tr>
        </tbody>
      </table>

## 5\. Consent Alignment

When you first start sending messages with Account Engagement+, you can choose between original Account Engagement tools and the next-gen toolset in the Marketing app. The two systems manage consent differently, and must be aligned, which you can turn on as part of your implementation.

The B2B Email Consent subscription is a unified container for consent data, which saves the Prospect Email Opted Out status for all subscriptions. Over time, when consent status changes via either app, Data 360 evaluates and stores the newest data.

You can monitor progress in Data Explorer, which displays up to 100 records at a time. For greater visibility, an admin can use [Data Cloud Query API](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-queryservices-overview.html).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:35%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e924">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e927">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e930">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e924 ">
              <p><strong>1. Set up consent matching</strong>
              </p>
              <p>To connect <span>Account Engagement</span> subscriptions to your default
                B2B email subscription, select a match option.</p>
              <p style="margin-bottom:0;">If you don't plan to use <span>Account Engagement</span> builders or lists, you can skip this
                step.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e927 "><span class="menucascade"><strong class="uicontrol">Account Engagement Settings</strong> | <strong class="uicontrol">Optimizer </strong> | <strong class="uicontrol">Enable Marketing Cloud</strong> | <strong class="uicontrol">Manage Email Consent and Subscriptions</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e930 ">
              <p>Knowledge: <a href="https://help.salesforce.com/s/articleView?id=005225288&amp;type=1&amp;language=en_US" target="_blank">Understanding Consent Differences Between
                  Apps</a>
              </p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_match_email_consent_with_marketing_cloud.htm&amp;type=5&amp;language=en_US" target="_blank">Automatically Match Overall
                  Consent</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e924 ">
              <p><strong>2. Make a note of your settings</strong>
              </p>
              <p style="margin-bottom:0;">After you understand how data is shared and stored in each app, document the
                configuration for future imports and updates.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e927 ">n/a</td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e930 ">
              <p>Knowledge: <a href="https://help.salesforce.com/s/articleView?id=005225288&amp;type=1&amp;language=en_US" target="_blank">Understanding Consent Differences Between
                  Apps</a></p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&amp;type=5&amp;language=en_US" target="_blank">Understanding Consent Concepts in Marketing Cloud
                  Next</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e924 ">
              <p><strong>3. Import consent data</strong>
              </p>
              <p style="margin-bottom:0;">To import consent data to <span>Marketing Cloud Next</span>, download the sample CSV
                file and make sure that timestamps are formatted correctly.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e927 "><span class="menucascade"><strong class="uicontrol">Marketing app</strong> | <strong class="uicontrol">Consent</strong> | <strong class="uicontrol">Import</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e930 ">
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_match_email_consent_with_marketing_cloud.htm&amp;type=5&amp;language=en_US" target="_blank">Automatically Match Overall Consent</a>
              </p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_import_format.htm&amp;type=5&amp;language=en_US" target="_blank">Formatting Marketing Consent Import
                  Files</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## 6\. Marketing Settings and Assets

At this point, you’re ready to move on to the settings and tasks that support your ongoing marketing efforts, such as web tracking and asset management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:35%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e1071">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e1074">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e1077">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1071 ">
              <p><strong>1. Configure web tracking</strong>
              </p>
              <p style="margin-bottom:0;">Create site connectors, and copy the provided next-gen tracking script into the
                <code>&lt;head&gt;</code> tag of your web pages. To avoid data redundancy,
                disable or skip enabling web tracking in <span>Account Engagement</span>
                .
              </p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1074 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Webpage Embed Codes</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1077 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Configure Web Tracking</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1071 ">
              <p><strong>2. Copy files to Salesforce CMS</strong>
              </p>
              <p>If you have any list emails or images in <span>Account Engagement</span>
                that you want to use with next-gen tools, use Copy to CMS. </p>
              <p style="margin-bottom:0;">Review the new
                versions and update any formatting issues that can appear during
                translation.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1074 "><span class="menucascade"><strong class="uicontrol">Account Engagement app</strong> | <strong class="uicontrol">Content</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1077 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_copy_content.htm&amp;type=5&amp;language=en_US" target="_blank">Prepare Content for Marketing Cloud
                Next</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1071 ">
              <p><strong>3. Create forms with next-gen tools</strong>
              </p>
              <p>Unfortunately, forms aren’t copied with the other assets and must be rebuilt.
              </p>
              <p style="margin-bottom:0;">For existing customers, we recommend practicing the new tools by creating
                one of your priority lead capture forms.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1074 "><span class="menucascade"><strong class="uicontrol">Marketing app</strong> | <strong class="uicontrol">Content</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1077 ">
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_create.htm&amp;language=en_US&amp;type=5" target="_blank">Create and Manage a Form</a></p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_generate_leads.htm&amp;type=5&amp;language=en_US" target="_blank">Create and Manage a Form</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1071 ">
              <p><strong>4. Share CMS workspaces</strong>
              </p>
              <p style="margin-bottom:0;">To share <span>Account Engagement</span> assets or content repositories
                with other parts of your business, configure workspace sharing in Salesforce
                CMS.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1074 "><span class="menucascade"><strong class="uicontrol">Marketing app</strong> | <strong class="uicontrol">Content</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1077 ">
              <p>Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_mc_campaigns_copy_content.htm&amp;type=5&amp;language=en_US" target="_blank">Prepare Content for Marketing Cloud Next</a>
              </p>
              <p style="margin-bottom:0;">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_content_workspaces.htm&amp;type=5&amp;language=en_US" target="_blank">Organize and Share Content and
                  Workspaces</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1071 ">
              <p><strong>5. Install analytics dashboards</strong>
              </p>
              <p style="margin-bottom:0;">Review the prerequisites and install Marketing Performance. The default
                dashboards use the Calculated Insights you configured earlier–allow up to 24 hours
                for that data to appear.</p>
            </td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1074 "><span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Marketing Performance</strong></span></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1077 ">Help: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Marketing Performance</a></td>

          </tr>
        </tbody>
      </table>

## Appendix: Data Sync Alignment

Occasionally, data from Account Engagement, Marketing Cloud Next, and Data 360 can come into conflict and you must make manual updates.

**GDPR: Right to be Forgotten**

When you delete a prospect in Account Engagement, it isn’t automatically deleted in Marketing Cloud Next or Data 360.

After you delete a prospect in Account Engagement, a Data Cloud Architect must delete the individual record and consent data from the Profile Explorer. See [Account Engagement Opted Out Sync Behavior Overview](https://help.salesforce.com/s/articleView?id=000395298&type=1&language=en_US) in Salesforce Knowledge.

**Reacquired or “Ghost” Leads**

Remember to manually remove prospect data from Data 360 when needed.

When someone whose data is already in your system submits a new lead capture form, Data 360 recognizes their email address and overwrites their consent status to Opted Out. To capture updated consent, include an explicit Opt In checkbox in every lead capture form. See [Understanding Consent Differences](https://help.salesforce.com/s/articleView?id=005225288&type=1&language=en_US) in Knowledge.

**Merge Conflicts**

Account Engagement supports merging of multiple prospect records, and those updates are typically caught by the identity resolution tool in Data 360. However, this identity resolution is based on the most recent update–lower priority data can be stored over preferred field values if the lower priority fields were updated more recently.

For high-value account merges, we recommend highlighting critical records and manually verifying that the correct data is stored and that any existing consent records aren’t orphaned. See [Configure Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&type=5&language=en_US) in Salesforce Help.

## Messaging Setup and Authentication

Managing email and tracking in Marketing Cloud Next is different from Account Engagement. Here’s an overview of important email setup and authentication terms and setup recommendations.

**Email Sending**

Behind the scenes, the two apps use a different email sending pipeline and present a different user experience for configuration. Here’s what to know about setting up an authenticated domain.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e1338">In <span>Account Engagement</span></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e1343">In <span>Marketing Cloud Next</span></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="In Account Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1338 ">
              <p>Who: An admin and a web administrator</p>
              <p>Where: <span class="menucascade"><strong class="uicontrol">Account Engagement Settings</strong> | <strong class="uicontrol">Domain Management</strong></span></p>
              <p>What: Add TXT records to DNS configuration.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_email_authentication_generate_dkim.htm&amp;type=5&amp;language=en_US" target="_blank">Implement DKIM Authentication for Account
                  Engagement Email</a></p>
            </td>

            <td data-label="In Marketing Cloud Next" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e1343 ">
              <p>Who: An admin and a web administrator</p>
              <p> Where: <span class="menucascade"><strong class="uicontrol">Salesforce Setup</strong> | <strong class="uicontrol">Unified Marketing</strong> | <strong class="uicontrol">Authenticated Domains</strong></span></p>
              <p>What: Delegate a subdomain with your web registrar.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_and_authenticate_a_sending_domain.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up and Authenticate a Sending
                  Domain</a></p>
            </td>

          </tr>
        </tbody>
      </table>

**Tracker Domains**

Account Engagement supports configuring a separate domain for web and email link tracking, which is called a tracker domain. It’s typically a subdomain of your authenticated domain, and relies on a CNAME record. In Marketing Cloud Next, an admin must enable web tracking so that a marketer can create tracked links in the Content tab.

See [Create and Manage Tracked Links](https://help.salesforce.com/s/articleView?id=mktg.mktg_tracking_custom_link_create.htm&type=5&language=en_US).