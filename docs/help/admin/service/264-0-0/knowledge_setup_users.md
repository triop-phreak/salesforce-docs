---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6ee7bf3c33fee6dfa61021bcf54057f4a1eff3a576e0893ae42f178f7bb6a49
title: Classic Knowledge User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_setup_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca4fe8f81dcf349bf9a24d77fbaa3432da582b2fc42fcd8568f6336f66f06971
description: Specify which support reps in your company are Classic Knowledge users and give them access to article actions. Create user profiles with the user permissions they need, and then assign them to these profiles.
products:
  - Service Cloud
release: "264"
---
# Classic Knowledge User Access

Specify which support reps in your company are Classic Knowledge users and give them access to article actions. Create user profiles with the user permissions they need, and then assign them to these profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88808e56">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e56 ">To create or edit users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e56 ">Manage Internal Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e56 ">To create article types and article actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e56 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important

To maintain access to Knowledge, you or your admin must run the [Lightning Knowledge Migration Tool](https://help.salesforce.com/s/articleView?id=service.knowledge_migration_tool.htm&type=5&language=en_US) before June 1, 2025. All orgs are required to migrate from Classic Knowledge to Lightning Knowledge.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Not sure if you heard… Knowledge is available in Lightning Experience! To save yourself time and enjoy the full power of the Salesforce platform, we recommend getting started with [Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_parent_admin.htm&release=264.0.0&type=5 "Manage your knowledge base in Lightning Experience. With Lightning Knowledge, you get the benefits of standard objects that work like other Salesforce objects."). Going forward, new features are available exclusively in Lightning Knowledge.

By default all internal users can read articles. However some licenses like the Knowledge Only User licenses, require the “AllowViewKnowledge” permission on the user’s profile. To give a user the “AllowViewKnowledge” permission on their profile, activate the permission on a cloned profile and assign the cloned profile to the user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note To do more than read articles, support reps need the Knowledge User license.

- From Setup, enter Users in the Quick Find box, then select **Users**.
- Click **Edit** next to the user's name or click **New** to create a user.
- If you are creating a user, complete all the required fields.
- Select the Knowledge User checkbox.
- Click **Save**.

See

User permissions control access to different tasks in Classic Knowledge. We recommend using permission sets or custom profiles to grant users the permissions they need. For example, you can create a permission set called “Article Manager” that includes the permissions to create, edit, publish, and assign articles.

Refer to this table for details on permissions associated with Classic Knowledge tasks. Refer to [Lightning Knowledge User Access](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users_lex.htm&release=264.0.0&type=5 "Give your knowledge support reps access to articles in Lightning Knowledge. Specify which support reps in your company are Salesforce Knowledge users and can create, edit, archive, and delete articles. Create user profiles with the appropriate user permissions, and then assign users to these profiles.") on permissions associated with Lightning Knowledge.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d88808e183">Salesforce Knowledge Task</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e186">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To create article types:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">“Manage Salesforce Knowledge” (This permission is on by default in the System
            Administrator profile.)</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To manage article actions:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Salesforce Knowledge”</p>
            <p style="margin-bottom:0;">This permission is on by default in the System
              Administrator profile.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To create articles from cases using the simple editor:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">“Read” and “Create” on the article type</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To create articles from cases using the standard editor:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p style="margin-bottom:0;">“Read” and “Create” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To search articles from cases and attach articles to cases:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p style="margin-bottom:0;">“Read” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To create articles from answers:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p style="margin-bottom:0;">“Read” and “Create” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To search for and read articles from the Article or Knowledge tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p style="margin-bottom:0;">“Read” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To create or edit articles from the Article Management tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p style="margin-bottom:0;">“Read”, “Create”, and “Edit” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To edit draft articles from the Article Management tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p style="margin-bottom:0;">“Read” and “Edit” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To delete articles from the Article Management tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Edit”, and “Delete” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A delete article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To publish articles from the Article Management tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Create”, “Edit”, and “Delete” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A publish article action, set on <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To assign articles for the Article Management tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p style="margin-bottom:0;">“Read” and “Edit” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To edit published or archived articles:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Create”, and “Edit” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A publish or archive article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To archive articles from the Article Management tab:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Create”, “Edit”, and “Delete” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">An archive article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To submit articles for translation:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Create”, and “Edit” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A translate article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To delete translated articles:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Edit”, and “Delete” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A delete article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To publish translated articles:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Create”, “Edit”, and “Delete” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A publish article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To edit translated articles:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Articles” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p>“Read”, “Create”, and “Edit” on the article
              type</p>
            <p>AND</p>
            <p style="margin-bottom:0;">A translate article action, set on the <a href="https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&amp;release=264.0.0&amp;type=5" title="Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.">Article Actions Setup
                page</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To import articles:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Salesforce Knowledge” (This permission is on by default in the System
              Administrator profile.)</p>
            <p>AND</p>
            <p>“Manage Articles”</p>
            <p>AND</p>
            <p>“Manage
              Knowledge Article Import/Export”</p>
            <p>AND</p>
            <p style="margin-bottom:0;">“Read”, “Create”, “Edit”, and
              “Delete” on the article type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To import and export translated articles:</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">
            <p>“Manage Salesforce Knowledge” (This permission is on by default in the System
              Administrator profile.)</p>
            <p>AND</p>
            <p>“Manage Articles” (This permission is on by
              default in the System Administrator profile.)</p>
            <p>AND</p>
            <p>“Manage Knowledge
              Article Import/Export” (This permission is on by default in the System Administrator
              profile.)</p>
            <p>AND</p>
            <p style="margin-bottom:0;">“Read”, “Create”, “Edit”, and “Delete” on the article
              type</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Knowledge Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e183 ">To create data categories</td>

          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e186 ">“Manage Data Categories” permission. This permission is on by default in the
            System Administrator profile.</td>

        </tr>
      </tbody>
    </table>

To enable service reps to perform their specific tasks, create [public groups](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_assign_users.htm&release=264.0.0&type=5 "Salesforce Knowledge uses public groups as a way to assign users to specific tasks related to articles. When you assign article actions to a public group, you can grant users in that group the ability to do things like publish articles with a specified validation status. Public groups are also used in approval processes to manage the publishing workflow.") for each role and assign only the necessary [article actions](https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&release=264.0.0&type=5 "Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.") to those groups.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example Your Salesforce Knowledge service reps are a mixture of different levels of job experience and expertise in the products and services your company offers. These examples outline four basic types of users and some of the permissions they need to perform their jobs.

Scott: The Reader

Scott Jackson is relatively new to the company, so he’s a basic service rep of the knowledge base. Currently, he has read-only access to articles, so he can search and view articles. Readers don’t author or publish, so he won’t belong to a public group or need to submit articles for approval. He needs the following permissions to perform his job.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:36.06527815345776%">
                  <col style="width:16.988549274186276%">
                  <col style="width:11.699576232981697%">
                  <col style="width:11.847443873410874%">
                  <col style="width:11.699576232981697%">
                  <col style="width:11.699576232981697%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e601">Scott</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e604">Permission</th>
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d88808e607">Article
                      Type-Specific Permissions</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e613">Salesforce Knowledge Functionality</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e616">Manage Articles</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e619">Read</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e622">Create</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e625">Edit</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e629">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e601 d88808e613 ">Search articles from and attach articles to cases</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e604 d88808e616 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e619 "><a name="knowledge_setup_users__image_jgg_ws1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_jgg_ws1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e622 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e625 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e629 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e601 d88808e613 ">Search for and read articles from the Articles tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e604 d88808e616 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e619 "><a name="knowledge_setup_users__image_wcs_ws1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_wcs_ws1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e622 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e625 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e607 d88808e629 ">&nbsp;</td>

                  </tr>
                </tbody>
              </table>

Amber: The Candidate

Amber Delaney is a candidate-level support rep and can create and publish articles with statuses of either Work in Progress or Not Validated. If Amber works on an article with a different validation status, she must send it to a queue for approval before it’s published.

Amber is part of the KCS Candidate public group and submits the articles she can’t publish to the Publishing External queue. She needs the following permissions to perform her job duties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:36.22007316454779%">
                  <col style="width:16.632257597160343%">
                  <col style="width:11.7497917345793%">
                  <col style="width:11.898294034553949%">
                  <col style="width:11.7497917345793%">
                  <col style="width:11.7497917345793%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e724">Amber</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e727">Permission</th>
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d88808e730">Article
                      Type-Specific Permissions</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e736">Salesforce Knowledge Functionality</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e739">Manage Articles</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e742">Read</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e745">Create</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e748">Edit</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e752">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e724 d88808e736 ">Search articles from and attach articles to cases</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e727 d88808e739 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e742 "><a name="knowledge_setup_users__image_pgf_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_pgf_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e745 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e748 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e752 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e724 d88808e736 ">Search for and read articles from the Articles tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e727 d88808e739 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e742 "><a name="knowledge_setup_users__image_ewd_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ewd_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e745 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e748 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e752 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e724 d88808e736 ">Create or edit article from the Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e727 d88808e739 "><a name="knowledge_setup_users__image_ohw_ws1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ohw_ws1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e742 "><a name="knowledge_setup_users__image_i4c_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_i4c_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e745 "><a name="knowledge_setup_users__image_o4g_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_o4g_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e748 "><a name="knowledge_setup_users__image_gll_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_gll_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e752 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e724 d88808e736 ">Edit draft articles from the Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e727 d88808e739 "><a name="knowledge_setup_users__image_vnx_ws1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_vnx_ws1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e742 "><a name="knowledge_setup_users__image_shb_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_shb_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e745 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e748 "><a name="knowledge_setup_users__image_chk_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_chk_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e752 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e724 d88808e736 ">Edit published or archived articles</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e727 d88808e739 "><a name="knowledge_setup_users__image_oqy_ws1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_oqy_ws1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e742 "><a name="knowledge_setup_users__image_uxz_ws1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_uxz_ws1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e745 "><a name="knowledge_setup_users__image_bxh_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_bxh_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e748 "><a name="knowledge_setup_users__image_mz3_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_mz3_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e730 d88808e752 ">&nbsp;</td>

                  </tr>
                </tbody>
              </table>

Anne: The Contributor

As a contributor, Anne Murphy is a more advanced Knowledge user. She understands the standards for articles in the organization and can create articles and publish articles with Validated Internal status. She can also work on articles authored by other users if they have either Work in Progress or Not Validated statuses, and can change them to Validated Internal. Since she doesn’t have permission to publish articles to an external audience, she must submit those customer-facing articles to the Publishing External queue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In Salesforce Classic, if you don't have the "Manage Articles" permission, you don't see draft articles. However, you can still approve draft articles by going to the Knowledge approval page.

Anne is a member of the Contributor public group and she needs the following permissions to perform her job duties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:36.51834133693648%">
                  <col style="width:15.945733744773314%">
                  <col style="width:11.846549929702194%">
                  <col style="width:11.996275129183633%">
                  <col style="width:11.846549929702194%">
                  <col style="width:11.846549929702194%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e962">&nbsp;</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e964">Permission</th>
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d88808e967">Article
                      Type-Specific Permissions</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e973">Salesforce Knowledge Functionality</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e976">Manage Articles</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e979">Read</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e982">Create</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e985">Edit</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e989">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Create articles from cases using the simple editor</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_qkv_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_qkv_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 "><a name="knowledge_setup_users__image_dgx_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_dgx_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Create articles from cases using the standard editor</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_epv_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_epv_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_xst_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_xst_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 "><a name="knowledge_setup_users__image_zhy_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_zhy_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Search articles from and attach articles to cases</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_nqs_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_nqs_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Create articles from answers</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_qnr_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_qnr_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 "><a name="knowledge_setup_users__image_xmz_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_xmz_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Search for and read articles from the Articles tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_nmq_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_nmq_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">&nbsp;</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_u5x_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_u5x_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_w4m_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_w4m_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 "><a name="knowledge_setup_users__image_nx1_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_nx1_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 "><a name="knowledge_setup_users__image_bhc_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_bhc_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">&nbsp;</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_fyy_xs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_fyy_xs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_vll_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_vll_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 "><a name="knowledge_setup_users__image_emd_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_emd_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Delete articles (version or entire) from Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_u31_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_u31_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_gjk_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_gjk_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 "><a name="knowledge_setup_users__image_vn2_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_vn2_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 "><a name="knowledge_setup_users__image_lpf_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_lpf_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Assign articles from Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_xpb_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_xpb_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_l2j_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_l2j_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 "><a name="knowledge_setup_users__image_bm3_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_bm3_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">&nbsp;</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_w5c_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_w5c_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_ud3_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ud3_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 "><a name="knowledge_setup_users__image_z5j_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_z5j_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 "><a name="knowledge_setup_users__image_ncm_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ncm_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e962 d88808e973 ">Archive articles from the Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e964 d88808e976 "><a name="knowledge_setup_users__image_gsf_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_gsf_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e979 "><a name="knowledge_setup_users__image_fzg_ys1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_fzg_ys1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e982 "><a name="knowledge_setup_users__image_gwk_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_gwk_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e985 "><a name="knowledge_setup_users__image_cdn_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_cdn_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e967 d88808e989 "><a name="knowledge_setup_users__image_yyn_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_yyn_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                  </tr>
                </tbody>
              </table>

Pat: The Publisher

Pat Brown is Knowledge domain expert and is responsible for reviewing and publishing articles to an external audience. He is a member of the Publisher public group. Pat also belongs to the Publishing External queue. He needs the following permissions to perform his job duties.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:36.51834133693648%">
                  <col style="width:15.945733744773314%">
                  <col style="width:11.846549929702194%">
                  <col style="width:11.996275129183633%">
                  <col style="width:11.846549929702194%">
                  <col style="width:11.846549929702194%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e1374">&nbsp;</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e1376">Permission</th>
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d88808e1379">Article
                      Type-Specific Permissions</th>
                  </tr>
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88808e1385">Salesforce Knowledge Functionality</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e1388">Manage Articles</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e1391">Read</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e1394">Create</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e1397">Edit</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d88808e1401">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Create articles from cases using the simple editor</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_s2v_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_s2v_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_thw_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_thw_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Create articles from cases using the standard editor</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_l25_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_l25_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_spy_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_spy_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_aqx_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_aqx_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Search articles from and attach articles to cases</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_hwz_zs1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_hwz_zs1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Create articles from answers</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_wx1_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_wx1_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_jyb_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_jyb_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Search for and read articles from the Articles tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 ">&nbsp;</td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_mcd_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_mcd_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 ">&nbsp;</td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Create or edit article from the Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_yl2_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_yl2_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_vrf_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_vrf_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_vfh_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_vfh_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_xm3_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_xm3_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Edit draft articles from the Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_hbk_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_hbk_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_udl_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_udl_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_otm_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_otm_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Delete articles (version or entire) from Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_x14_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_x14_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_b2p_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_b2p_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_ojq_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ojq_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 "><a name="knowledge_setup_users__image_mn5_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_mn5_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Publish article from Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_eyz_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_eyz_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_g5y_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_g5y_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_ttx_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ttx_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_dtw_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_dtw_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 "><a name="knowledge_setup_users__image_ytv_1t1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ytv_1t1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Assign articles from Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_h1b_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_h1b_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_uwg_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_uwg_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 ">&nbsp;</td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_mgm_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_mgm_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Edit published or archived articles</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_fgc_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_fgc_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_ltf_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ltf_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_hc3_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_hc3_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_ydl_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ydl_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Salesforce Knowledge Functionality" class="slds-cell-wrap" style="vertical-align:top;" headers="d88808e1374 d88808e1385 ">Archive articles from the Article Management tab</td>

                    <td data-label="Manage Articles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1376 d88808e1388 "><a name="knowledge_setup_users__image_pjd_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_pjd_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Read" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1391 "><a name="knowledge_setup_users__image_wn2_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_wn2_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Create" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1394 "><a name="knowledge_setup_users__image_edj_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_edj_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Edit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1397 "><a name="knowledge_setup_users__image_ybk_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_ybk_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                    <td data-label="Delete" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d88808e1379 d88808e1401 "><a name="knowledge_setup_users__image_fnn_bt1_scc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="knowledge_setup_users__image_fnn_bt1_scc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span></td>

                  </tr>
                </tbody>
              </table>

How they all work together

Each user profile defines a service rep's permission to perform different job duties and functions. To enable service reps to perform these functions, you create [public groups](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_assign_users.htm&release=264.0.0&type=5 "Salesforce Knowledge uses public groups as a way to assign users to specific tasks related to articles. When you assign article actions to a public group, you can grant users in that group the ability to do things like publish articles with a specified validation status. Public groups are also used in approval processes to manage the publishing workflow.") for each role and assign only the necessary [article actions](https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&release=264.0.0&type=5 "Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.") to that group. The criteria you create in the [approval process](https://help.salesforce.com/s/articleView?id=service.knowledge_actions_create.htm&release=264.0.0&type=5 "Knowledge actions are templates that link a workflow action to an article type. When knowledge actions are enabled, you can use them to link article types to specific workflow article actions, such as publishing. For example, if you want each FAQ to publish as a new version when it completes the approval process, you can create a knowledge action that links an FAQ article to the Publish as New action. Then, when you create an approval process for FAQs, select the new Knowledge action.") defines which [validation status](https://help.salesforce.com/s/articleView?id=service.knowledge_validation_picklist.htm&release=264.0.0&type=5 "When the Validation Status field is enabled on the Knowledge Settings page, you can create picklist values that show the state of the article. For example, values could be Validated, Not Validated, or Needs Review.") can be automatically approved and published and which article must be approved and published by a domain expert.

For example, Anne, the Contributor, can create a Validated External article, but based on the article actions assigned to her public group, the approval process sends her article to Pat, the Publisher, to be published. Pat, as a Publisher, can publish his own articles without submitting them to a queue.

The following table lists the job functions that each role needs to perform on articles in the organization

    
| Job Function | Reader | Candidate | Contributor | Publisher |
| --- | --- | --- | --- | --- |
| Create and publish Work in Progress | No | Automatically approved and published | Automatically approved and published | Yes |
| Create and publish Not Validated | No | Automatically approved and published | Automatically approved and published | Yes |
| Create and publish Validated Internal | No | Needs approval | Automatically approved and published | Yes |
| Create and publish Validated External | No | Needs approval | Needs approval | Yes |
| Update and publish Work in Progress | No | No | Automatically approved and published | Yes |
| Update and publish Not Validated | No | No | Automatically approved and published | Yes |
| Update and publish Validated Internal | No | No | Automatically approved and published | Yes |
| Update and publish Validated External | No | No | Needs approval | Yes |

- **[Create Public Groups for Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_assign_users.htm&release=264.0.0&type=5)**  
    Salesforce Knowledge uses public groups as a way to assign users to specific tasks related to articles. When you assign article actions to a public group, you can grant users in that group the ability to do things like publish articles with a specified validation status. Public groups are also used in approval processes to manage the publishing workflow.
- **[Assign Article Actions to Public Groups](https://help.salesforce.com/s/articleView?id=service.knowledge_article_actions.htm&release=264.0.0&type=5)**  
    Article actions let support reps participate in the article publishing process. By default, all article actions are assigned to users with the “Manage Articles” user permission. Support reps can complete an action as long as they have the correct article type permission. You can control article action access by assigning public groups to article actions and adding support reps the relevant public groups. To further restrict actions like publishing, you can create approval processes that allow support reps to publish only those articles that have specific validation statuses. For example, many contributors can write many articles but you can create an approval process so no articles are published until they are reviewed and validated by a qualified author.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")