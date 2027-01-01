---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5d313ff2563085142e442b94e946360d873e403dba147ddcb932909fd0bdff
title: Understanding Bot Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96230acd7f4acfa8f645a93e178a807537a9214f2321400a73812a4e6b2b7faf
description: Enable your team to collaborate building Einstein Bots and intent models. Manage Bots and Manage Bots Training Data permissions allow users to access different parts of the bot depending on their needs.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Understanding Bot Permissions

Enable your team to collaborate building Einstein Bots and intent models. Manage Bots and Manage Bots Training Data permissions allow users to access different parts of the bot depending on their needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Einstein Bots is a team effort. The permission structure is built to accommodate many types of users while maintaining control over who can change the bot structure.

To view Einstein Bots inside Salesforce, users must have View Set up and Configuration and Lightning User Experience permissions assigned to their profile. Users with these permissions are shown a read-only experience of the Bot Builder.

In addition, you can assign users the following app permissions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25.510204081632654%">
        <col style="width:74.48979591836735%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15001e64">Permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15001e67">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d15001e64 ">Manage Bots</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15001e67 ">Designed for bot administrators, Manage Bots allows the user to access features in the
            Bot Builder. Users can create and edit dialogs, edit bot information, add channels, and build
            bot transfers. Users with the Manage Bots permission can access all features included inside
            the Manage Bots Training Data permission to build and manage intent models.</td>

        </tr>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d15001e64 ">Manage Bots Training Data</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15001e67 ">
            <p>Manage Bots Training Data allows users who want to help build and maintain intent
              models to access intents, utterances, and bot training. This permission is perfect for users
              who don’t need access to make structural changes to the bot. Users with this permission can
              access Einstein Intent Sets, which aid in uploading and migrating intent data across bots and
              orgs. Manage Bots, Manage Bots Training Data, and Modify Metadata are system permissions
              within Permission Sets. </p>
            <p style="margin-bottom:0;">Users with the Modify Metadata or Customize Application permission
              have the same access as users with the Manage Bots and Manage Bots Training Data
              permission.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d15001e64 ">Feature-Specific Permissions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15001e67 ">Some features require additional permissions. Review the relevant feature
            requirements.</td>

        </tr>
      </tbody>
    </table>

After you set up Einstein Bots, the sfdc.chatbot.service permission set is added to your org and assigned to the Basic Chatbot User. To expand a bot's access to additional features, objects, and capabilities, [create a Custom Chatbot User](https://help.salesforce.com/s/articleView?id=service.bots_service_add_profile.htm&release=264.0.0&type=5 "Expand a bot’s capabilities with a Custom Chatbot User. By default, each bot is assigned to the Basic Chatbot User. If you want a bot to use features or objects that require additional permissions, assign it to a custom user.").