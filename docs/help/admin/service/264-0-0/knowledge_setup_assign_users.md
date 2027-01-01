---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4452a2acf8427c77229f3cb86888cd96031ca7912a7d1afdf70548bd28de12
title: Create Public Groups for Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_setup_assign_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_setup_assign_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab8a09daf9a940b699e6e3fe7fcb5c7f77a54bbfc37264b2e60660a2f8499a62
description: Salesforce Knowledge uses public groups as a way to assign users to specific tasks related to articles. When you assign article actions to a public group, you can grant users in that group the ability to do things like publish articles with a specified validation status. Public groups are also used in approval processes to manage the publishing workflow.
products:
  - Service Cloud
release: "264"
---
# Create Public Groups for Knowledge

Salesforce Knowledge uses public groups as a way to assign users to specific tasks related to articles. When you assign article actions to a public group, you can grant users in that group the ability to do things like publish articles with a specified validation status. Public groups are also used in approval processes to manage the publishing workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152342e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152342e56 ">To create or edit a public group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152342e56 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152342e56 ">To create or edit another user’s personal group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152342e56 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

For example, when a member of the [Candidate](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users.htm&release=264.0.0&type=5) public group submits an article with the status Work in Progress for approval, it is automatically approved and published. If the same service rep submits an article with Validated Internal status, it moves to the Publishing External queue to be reviewed before being published.

1. From Setup, enter Public Groups in the Quick Find box, then select **Public Groups**.
2. Click **New**, or click **Edit** next to the group you want to edit.
3. Enter the following information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:40.5%">
              <col style="width:59.5%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong>Field</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong>Description</strong>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <samp class="parmname">Label</samp>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The name used to refer to the group in any user interface pages.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Group Name</samp> (public groups only)</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">The unique name used by the API and managed packages.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Grant Access Using Hierarchies</samp> (public groups
                  only)</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>
                    <span>To allow automatic access to records using your role hierarchies, select
                      <strong class="uicontrol">Grant Access Using Hierarchies</strong>. When selected, any
                      records shared with users in this group are also shared with users higher in
                      the hierarchy.</span>
                  </p>
                  <p>Deselect <strong class="uicontrol">Grant Access Using Hierarchies</strong> if you're
                    creating a public group with All Internal Users as members, which optimizes
                    performance for sharing records with groups.</p>
                  <p style="margin-bottom:0;">If <strong class="uicontrol">Grant Access Using Hierarchies</strong> is deselected, users
                    that are higher in the role hierarchy don't receive automatic access. However,
                    some users can still access records they don't own. Examples of such users
                    include users with the View All Records and Modify All Records object
                    permissions and the View All Data and Modify All Data system permissions.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <samp class="parmname">Search</samp>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>From the Search dropdown, select the type of member to add. If you
                    don't see the member you want to add, enter keywords in the search box
                    and click <strong class="uicontrol">Find</strong>.</p>
                  <p style="margin-bottom:0;">For account owners to see child
                    records owned by high-volume Experience Cloud site users, they must be members
                    of any share groups with access to the site users' data.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <samp class="parmname">Selected Members</samp>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Select members from the Available Members box, and click
                  <strong class="uicontrol">Add</strong> to add them to the group.
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <samp class="parmname">Selected Delegated Groups</samp>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">In this list, specify any delegated administration groups whose members can
                  add or remove members from this public group. Select groups from the Available
                  Delegated Groups box, and then click <strong class="uicontrol">Add</strong>. This list
                  appears only in public groups.</td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note When you edit groups, sharing rules are automatically reevaluated to add or remove access as needed. If these changes affect too many records at once, a message appears warning that the sharing rules aren’t automatically reevaluated, and you must manually recalculate them.

Now assign only the necessary actions to your groups so the selected members can perform their tasks while keeping the integrity of your knowledge base.

#### See Also

- [Create Workflow Actions for Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_actions_create.htm&release=264.0.0&type=5 "Knowledge actions are templates that link a workflow action to an article type. When knowledge actions are enabled, you can use them to link article types to specific workflow article actions, such as publishing. For example, if you want each FAQ to publish as a new version when it completes the approval process, you can create a knowledge action that links an FAQ article to the Publish as New action. Then, when you create an approval process for FAQs, select the new Knowledge action.")
- [Assign Article Actions to Public Groups](https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&release=264.0.0&type=5 "Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.")
- [Classic Knowledge User Access](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users.htm&release=264.0.0&type=5 "Specify which support reps in your company are Classic Knowledge users and give them access to article actions. Create user profiles with the user permissions they need, and then assign them to these profiles.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")