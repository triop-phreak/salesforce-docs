---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 128a5bfdc2742f6bb3db4c88441a1903f920e55d10fd67bcd0810c34a4598d76
title: Lightning Knowledge User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_setup_users_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ab6b2729676713ab40ee9effca08df368040a0f23e92e039ab68259af8d05b3
description: Give your knowledge support reps access to articles in Lightning Knowledge. Specify which support reps in your company are Salesforce Knowledge users and can create, edit, archive, and delete articles. Create user profiles with the appropriate user permissions, and then assign users to these profiles.
products:
  - Service Cloud
release: "264"
---
# Lightning Knowledge User Access

Give your knowledge support reps access to articles in Lightning Knowledge. Specify which support reps in your company are Salesforce Knowledge users and can create, edit, archive, and delete articles. Create user profiles with the appropriate user permissions, and then assign users to these profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55227e56">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55227e56 ">To create or edit users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55227e56 ">Manage Internal Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55227e56 ">To assign Knowledge permissions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55227e56 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
          </td>

        </tr>
      </tbody>
    </table>

User permissions control access to different tasks in Salesforce Knowledge. By default, all internal users with Read permission can read published articles. Assign permissions to support reps and authors who publish, archive, delete, and manage articles.

Use permission sets or custom profiles to give service reps, authors, and other users the Knowledge access they need. For example, you can create a permission set named Article Manager that includes the permissions to create, edit, publish, and assign articles. You can then create a Knowledge Base Manager profile with permission to archive and delete articles.

## Considerations

- Lightning Knowledge uses user profile permissions or permissions sets to give support reps access to authoring actions. In contrast, Knowledge in Salesforce Classic uses public groups and article actions.
- To do more than read articles, support reps need the Knowledge User license. On the Users page in Setup, click **Edit** next to a user’s name, select **Knowledge User**, and save your changes.
- To see categories associated with Draft articles, standard Users must have permissions for Knowledge User and Manage Article.

## Lightning Knowledge Permissions

This table lists the required profile and object permissions for authoring tasks. For permissions in Salesforce Classic, see [Classic Knowledge User Access](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users.htm&release=264.0.0&type=5 "Specify which support reps in your company are Classic Knowledge users and give them access to article actions. Create user profiles with the user permissions they need, and then assign them to these profiles.").

  
| Lightning Knowledge Task | User Permissions | Knowledge Object Permissions |
| --- | --- | --- |
| Read and search published knowledge articles | Allow View Knowledge | Read |
| Read and search draft knowledge articles | Allow View Knowledge, View Draft Articles | Read |
| Read and search archived knowledge articles | Allow View Knowledge, View Archived Articles[1](#fntarg_1) | Read |
| Attach or detach published articles to objects and search articles | Allow View Knowledge | Read on Knowledge, Read and Edit on objects to which you attach or detach the article |
| Create articles | Manage Articles | Create, Read |
| Edit draft articles | Manage Articles | Read, Edit |
| Delete draft articles | Manage Articles | Read, Edit, Delete |
| Change the record type | Manage Articles | Create, Read, Edit |
| Change the article owner | Manage Articles | Read, Edit |
| Be an article owner | View Draft Articles | Read, Edit |
| Publish articles | Manage Articles, Publish Articles | Create, Read, Edit, Delete |
| Archive articles | Manage Articles, Archive Articles | Create, Read, Edit, Delete |
| Restore archived articles | Manage Articles, Archive Articles | Create, Read, Edit |
| Delete archived articles | Manage Articles, Archive Articles | Modify All Records |
| Assign articles | Manage Articles | Read, Edit |
| Edit published articles | Manage Articles | Create, Read, Edit |
| Submit articles for translation | Manage Articles, Article Translation–Submit for Translation | Create, Read, Edit |
| Delete draft translations | Manage Articles | Read, Edit, Delete |
| Edit translations | Manage Articles, Article Translation–Edit | Read, Edit |
| Publish translations | Manage Articles, Article Translation–Publish | Create, Read, Edit, Delete |
| Import articles | Manage Salesforce Knowledge, Manage Articles, Manage Knowledge Article Import/Export | Create, Read, Edit, Delete |
| Import and export articles for translation | Manage Salesforce Knowledge, Manage Articles, Manage Article Import/Export | Create, Read, Edit, Delete |
| Create data categories | Manage Data Categories, View Data Categories in Setup | None |

#### See Also

- [When Are Lightning Authoring Actions Available?](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_actions_reference.htm&release=264.0.0&type=5 "In Lightning Knowledge page layouts, actions are shown or hidden based on the article’s publication status. In Knowledge home, bulk actions appear on all list views for users with the appropriate permission.")
- [Classic Knowledge User Access](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users.htm&release=264.0.0&type=5 "Specify which support reps in your company are Classic Knowledge users and give them access to article actions. Create user profiles with the user permissions they need, and then assign them to these profiles.")

[1](#fnsrc_1) The View Archived Articles permission controls access only to articles where the latest or current version is archived. Read permission for Knowledge allows users to view past archived versions associated with articles currently in Published status.