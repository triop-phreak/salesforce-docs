---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b68f4e09e1c2e53648378bec36c565fd4d43d186d27efeb3feee7122eee7e8f1
title: Permissions for Chat Support Supervisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_support_supervisor_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_support_supervisor_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a53197f90b12d4c2c842924daa1c00d2851908b3582d2467d70d9e13f373db10
description: You must enable certain permissions for Chat support supervisors so that they have all the tools they need to monitor agents’ activities and review customers’ information.
products:
  - Service Cloud
release: "264"
---
# Permissions for Chat Support Supervisors

You must enable certain permissions for Chat support supervisors so that they have all the tools they need to monitor agents’ activities and review customers’ information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

## General Permissions

 
| Necessary Permission | Description |
| --- | --- |
| “API Enabled” | Required for all Chat users |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19678e118">Optional Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19678e121">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Optional Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e118 ">“Assign Chat Skills to Users”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e121 ">
              <p style="margin-bottom:0;">Enables supervisors to assign skills to agents.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Object Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.73913043478261%">
          <col style="width:17.391304347826086%">
          <col style="width:26.08695652173913%">
          <col style="width:34.78260869565217%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19678e165">Record Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19678e168">Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19678e171">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19678e174">Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d19678e165 ">Chat Sessions</td>

            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Read”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to view session records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Create”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to create session records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Session records are created automatically and are meant to provide a paper
              trail that provides information about the time that agents spend online. We don’t
              recommend tampering with these records, but you can give supervisors the ability to
              create them manually.</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Edit”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to edit session records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Session records are created automatically and are meant to provide a paper
              trail that provides information about the time that agents spend online. We don’t
              recommend tampering with these records, but you can give supervisors the ability to
              edit them.</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Delete”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to delete session records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Session records are created automatically and are meant to provide a paper
              trail that provides information about the time that agents spend online. We don’t
              recommend tampering with these records, but you can give supervisors the ability to
              delete them.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d19678e165 ">Live Chat Transcripts</td>

            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Read”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to view chat transcripts</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Create”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to create chat transcripts</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Chat transcripts are created automatically and are meant to provide a paper
              trail about your agents’ interactions with customers. We don’t recommend tampering
              with these records, but you can give supervisors the ability to create transcripts
              manually.</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Edit”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to edit chat transcripts</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Chat transcripts are created automatically and are meant to provide a paper
              trail about your agents’ interactions with customers. We don’t recommend tampering
              with these records, but you can give supervisors the ability to edit
              transcripts.</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Delete”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to delete chat transcripts</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Chat transcripts are created automatically and are meant to provide a paper
              trail about your agents’ interactions with customers. We don’t recommend tampering
              with these records, but you can give supervisors the ability to delete
              transcripts.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d19678e165 ">Live Chat Visitors</td>

            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Read”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to view visitor records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Create”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to create visitor records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Visitor records are created automatically and are meant to provide a paper
              trail that associates your customers with their chat transcripts. We don’t recommend
              tampering with these records, but you can give supervisors the ability to create
              them manually.</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Edit”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to edit visitor records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Visitor records are created automatically and are meant to provide a paper
              trail that associates your customers with their chat transcripts. We don’t recommend
              tampering with these records, but you can give supervisors the ability to edit
              them.</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Delete”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to delete visitor records</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">Visitor records are created automatically and are meant to provide a paper
              trail that associates your customers with their chat transcripts. We don’t recommend
              tampering with these records, but you can give supervisors the ability to delete
              them.</td>

          </tr>
          <tr class="">
            <td data-label="Record Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d19678e165 ">Quick Text</td>

            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Read”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to view Quick Text messages</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Create”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to create Quick Text messages</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Edit”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to edit Quick Text messages</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e168 ">“Delete”</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e171 ">Enables supervisors to delete Quick Text messages</td>

            <td data-label="Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d19678e174 ">None</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Chat Session Records](https://help.salesforce.com/s/articleView?id=service.live_agent_session_records.htm&release=264.0.0&type=5 "Every time your agents log in to Chat, a Chat session record is automatically created. These session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers.")
- [Chat Transcripts](https://help.salesforce.com/s/articleView?id=service.live_agent_chat_transcripts.htm&release=264.0.0&type=5 "A chat transcript is a record of a chat between a customer and an agent. Salesforce automatically creates a transcript for each chat session.")
- [Chat Visitor Records](https://help.salesforce.com/s/articleView?id=service.live_agent_visitor_records.htm&release=264.0.0&type=5 "Every time an agent chats with a customer, Salesforce automatically creates a visitor record that identifies the customer’s computer.")
- [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US)