---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12c21cf8ba3e7cb33e28048e03b7097efce5fcd074508eef7e9d8af989acc06f
title: User Access Management in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba3c1324ad8e514164a7496e6a9829620010b89bc3f2d13f3209e42ca656695d
description: Use Agentforce to troubleshoot user access issues, review the permissions and access that users have, and understand how access is configured.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# User Access Management in Setup with Agentforce

Use Agentforce to troubleshoot user access issues, review the permissions and access that users have, and understand how access is configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22282e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to user access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22282e125">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22282e128">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22282e131">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Get information on supported tasks for user access management</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“What can you do related to user access management for permissions?”</li>

                <li>“How can you help me manage user record access?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Review what object, field, and user permissions a user has or doesn’t have</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“What level of access does Lincoln Ulrich have to the Account object?”</li>

                <li>“Can Lance Park create permission sets?”</li>

                <li>“Is Jessica Tanaka able to update the Priority field on cases?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Review what access users, groups, and roles have to a record and why they have this
              access</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Tell me who has access to the Acme Account record and how they have this access.”</li>

                <li>“Explain why Lincoln Ulrich has Read Only access to the Acme Account.”</li>

                <li>“Which users, groups, or roles can edit the Project Q4 Deal Opportunity record?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Troubleshoot access issues related to object, field, and user permissions</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Explain why Erin Donaghue is able to update the Status field on cases.”</li>

                <li>“Confirm that Ada Balewa doesn’t have the ability to edit opportunities.”</li>

                <li>“Why can’t Erica Douglass export reports?” </li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Troubleshoot access issues related to record access</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Why can’t Candance Evans see the contact record for Jane Doe at TechGlobal Corp?”</li>

                <li>“Why is Jay McRose able to edit case number 00000001?”</li>

                <li>“Why can Erin Donaghue only see case 00000002?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Troubleshoot access issues related to external client app access</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Can you check whether Kathy Cooper has access to external client application Example
                  Integration?”</li>

                <li>“Confirm if Matt Wilson is assigned to the external client application Sample ECA.”
                </li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">See what permissions are required for a Salesforce task or feature</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“What permissions do I need to convert leads?”</li>

                <li>“Provide a list of user permissions required for managing permission sets.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Compare the record access that two different users have</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Can you show me what access Lance Park has versus what Ada Balewa has for account
                  Acme, and detail how each user’s access is derived for this record?”</li>

                <li>“Why can Linda Rosenberg edit contact Jane Doe but Erica Douglass can’t?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Get a list of all profiles, permission sets, or permission set groups</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“List of all profiles.”</li>

                <li>“Show me all permission sets.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create or update custom permission sets</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Create a permission set that grants read and edit permissions on Account.”</li>

                <li>“Update permission set Sales_Operations to enable the ability to create
                  dashboards.”</li>

                <li>“Create a permission set named ‘Report Management’ with a description of ‘Enables user
                  to make report changes’.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create or update custom permission set groups</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Can you add the Full Account Access permission set to the Sales Manager permission set
                  group?”</li>

                <li>“Remove the Case Management permission set from the Service_Rep permission set
                  group.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Get information about existing permission sets and their enabled permissions</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Is there a permission set that allows a user to convert leads?”</li>

                <li>“Show me permission sets that have Edit Account permissions enabled.”</li>

                <li>“Do I have a permission set that grants access to cases?” </li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create, manage, or update sharing sets</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Create a sharing set to share cases with the Customer Community Plus User profile,
                  with read access.”</li>

                <li>“Update sharing set ShareCaseRecords. Create a new access mapping to map users to the
                  account.”</li>

                <li>“List all sharing sets.”</li>

                <li>“View details of the ShareCaseRecords sharing set.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Get information about internal and external organization-wide default sharing
              settings</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“What’s the OWD for the Contact object?”</li>

                <li>“What is the organization wide default for Opportunity?”</li>

                <li>“What is the org wide default for Case object?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Update internal and external organization-wide default sharing settings</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Set the internal org-wide default access for the Account object to Private.”</li>

                <li>“Change the OWD for the Contact object to Controlled by Parent.”</li>

                <li>“Update the external organization-wide default access for the Knowledge object to
                  Public Read-Only.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Ask questions about what sharing rules for specific objects grant access to a
              specified user, role, or public group</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Show me all criteria-based Account sharing rules that are currently granting access to
                  Erin Donaghue.”</li>

                <li>“Which sharing rules for the Opportunity object are applied to the Sales Director role
                  and its subordinates?”</li>

                <li>“What account sharing rules are set up for the Key Accounts Onboarding public
                  group?”</li>

                <li>“List sharing rules for accounts.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create sharing rules</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Create a sharing rule that shares Campaign records with Type=Email with the Sales Reps
                  group. Give this group Read/Write access.”</li>

                <li>“Add a sharing rule that gives read access to the Customer Specialist role to cases
                  whose Priority=High.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Review what public groups a user belongs to and filter by name</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“List the public groups for user Nina Gupta that have ‘Project’ in their name.”</li>

                <li>“Show me the public groups for user Samir Patel that contain the word ‘Regional’.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create a public group</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Create a public group that has ‘Grant Access Using Hierarchies’ disabled.”</li>

                <li>“Create a public group for the specified purpose or team.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">
              <p>Delegated Administrator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Review the membership of a specific public group, including users, roles, and nested
              public groups</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Display the members assigned to the ‘Global Marketing Leaders’ public group.”</li>

                <li>“What’s the current membership of the ‘Asia Delivery Managers’ public group”</li>

                <li>“Are there any roles or other groups included in the ‘Finance Department’ public
                  group?”</li>

                <li>“Show me all members in the ‘Car Models’ public group.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">
              <p>Manage Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">The “Enhanced Public Group Assignment” setting enabled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create or update a queue’s details and supported objects</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Create a queue named Tier 2 Support.”</li>

                <li>“Update the email for the Sales queue.”</li>

                <li>“Add Case support to the Billing queue.”</li>

                <li>“Change the routing configuration for the Service queue.”</li>

                <li>“Add public group Sales Reps and role Sales Directors to Sales queue.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">List all queues or public groups</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“List all queues.”</li>

                <li>“Show me all public groups.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Add or remove users from permission sets, permission set groups, public groups, and
              queues </td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Add user Mary Green to the ‘Service Cloud Users’ and ‘Service Cloud Management’
                  permission set groups.”</li>

                <li>“Remove user Matt Wilson from the permission set Sales_App_Access.”</li>

                <li>“Add user Anthony Hall to the ‘Level 2 Support’ queue and remove him from the
                  ‘Escalation Support’ queue.” </li>

                <li>“Remove the user Caleb Dunn and Jerry from ‘All Employees’ public group.” </li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">
              <p>Assign Permission Sets </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Troubleshoot user access with the Setup Audit Trail</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Why can’t Erica Douglass manage users anymore? What changed?”</li>

                <li>“Help me understand why user Candace Evans can’t edit account records since last
                  week.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Create or update user roles in the org role hierarchy</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Update the report label (RollupDescription) of the SalesManager Role to 'To Manage
                  Sales Department'“ </li>

                <li>“Change the label of the Support role to Customer Support“</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">
              <p>Manage Roles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Roles</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e125 ">Summarize permission sets, profiles, and permission set groups</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e128 ">
              <ul>
                <li>“Summarize the Full Account permission set“</li>

                <li>“Give me an overview of the System Administrator profile“</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22282e131 ">None</td>

          </tr>
        </tbody>
      </table>

## User Access Management Considerations

- In questions about a user’s permissions, if the user is assigned permissions via a session-based permission set, the permissions are returned whether the permission set is activated or not.
- You can ask questions about and reference both criteria-based and owner-based sharing rules. However, you can create only criteria-based sharing rules via the agent, and they must contain only a single criteria condition.
- Questions related to guest user access aren’t supported.
- If the organization-wide default is set to Controlled by Parent for an object, responses about related sharing rules and record access can be inaccurate.
- You can’t edit the organization-wide defaults for Calendar or Price Book via the agent.
- Responses related to a user’s ability to delete or transfer a record aren’t always accurate.
- Responses about a user’s ability to edit a record don’t reflect whether the user has the required Edit permission for the related object.
- For questions and requests related to the Setup Audit Trail:
    - Questions related to which user changed a specific setting or configuration aren’t supported. Agent responses also don’t reflect changes made by AI agents or delegate administrators.
    - For questions related to user access that use information from the Setup Audit Trail, only changes related to permission sets, permissions set groups, profiles, roles, user access policies, organization-wide defaults, and user records are considered.
    - You can search and filter Setup Audit Trail entries returned matching specific criteria. However, these capabilities aren’t supported when using the Setup Audit Trail to troubleshoot user access.
    - When a value has multiple words, an entry matches only when it contains all of them, not just one. For example, “Manage Users” matches only records that contain both ”Manage” and “Users.”
    - Some entries are based on the type of change rather than a recorded value, such as custom objects or sharing rules (recorded only as sharing). Requests about these entries can return no results when named directly.
    - Filtering matches the recorded values for a change, such as object, field, user, or permission names, not the descriptive words that Salesforce generates. For example, for the change “Changed Account sharing model to Private,” filtering for “Account” or “Private” works, but “sharing model” or “changed” returns no results.
    - The search doesn’t recognize alternate names, paraphrases, or singular and plural variations. It recognizes only a fixed set of abbreviations: permission set (PS), permission set group (PSG), permission set license (PSL), organization-wide default (OWD), field-level security (FLS), modify all data (MAD), and view all data (VAD).
    - The search matches the recorded values and the English abbreviations, not the translated text shown on the page. As a result, a name in another language can fail to match when typed as displayed.
    - Short words can match unrelated records when the recorded values contain the same letters.