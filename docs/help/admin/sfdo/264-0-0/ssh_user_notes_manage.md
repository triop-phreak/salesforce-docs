---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4719fa7c5fd7abf5983a056e1daca8ab9e8bc1193b82f18357b1914ee82b8ae5
title: Manage Notes (Support Staff)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_user_notes_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 536731fb206f5b857e13f4308e274704e4de8c5c9e853be8844bf3788f821ef2
description: Learn how to control the visibility of support notes, work with shared notes, and more in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Manage Notes (Support Staff)

Learn how to control the visibility of support notes, work with shared notes, and more in Student Success Hub.

- **[Control the Visibility of Your Notes](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5)**  
    We talk a lot about context when it comes to Notes: Who or what is the Note related to? Whether it's a student Case, a Success Plan, an Alert—or not related to any record at all—the relationship determines who can see the Note. It's important to understand the visibility settings and how to restrict or expand visibility.
- **[Share a Note with Another User](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5)**  
    You can share a Note with any User (but not with a Contact). Sharing gives the User access to view the Note only, not access to view any of the records related to the Note unless the User otherwise has access to the related record. If the Note is related to a student record, the User you share the Note with can be, but doesn't have to be, a member of the student's success team.
- **[Access Notes Shared with You](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5)**  
    If someone shares a Note with you, you receive an email notification. Follow the link in the email to view the Note. Or, go to a Notes list view and select the Shared with Me list view.
- **[Manually Relate a Note to a Record](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5)**  
    Sometimes a Note contains information about other people or activities in Student Success Hub. You can relate the Note to other records so that it's visible to the people who need to see it. For example, a Note about student Elijah mentions his tutor, Amanda. Let's relate the Note to Amanda's record in Student Success Hub.
- **[Revert to an Earlier Version of a Note](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5)**  
    From the Notes page you can see earlier versions of a Note, and revert to one of the earlier versions if you need to.

## Control the Visibility of Your Notes

We talk a lot about context when it comes to Notes: Who or what is the Note related to? Whether it's a student Case, a Success Plan, an Alert—or not related to any record at all—the relationship determines who can see the Note. It's important to understand the visibility settings and how to restrict or expand visibility.

A Note's visibility is clearly marked.

Visibility Set by Record

Visibility Set by Record means that anyone who has access to view the record that the Note is related to can view the Note, too. For example, a Note related to a student record Case is visible to any User who has access to view the Case. Notes can be related to multiple records.

Private

Private means the Note is just for your own files and can't be viewed by other support staff unless you [selectively share it](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_notes_manage.htm&release=264.0.0&type=5 "Learn how to control the visibility of support notes, work with shared notes, and more in Student Success Hub.") with people who need to know.

There's one exception: Your Student Success Hub administrator has full access to all Notes, including private Notes.

In higher ed Student Success Hub orgs, students can't see Notes in the portals, either.

To make a Note private, create it without any relationship to another record. Or, restrict the Note's visibility when you relate it to other records. On the Note, click **Add to Records**, search for and select the record you want to relate the Note to, and select **Prevent note from being viewed by other users with access to this record**.

## Share a Note with Another User

You can share a Note with any User (but not with a Contact). Sharing gives the User access to view the Note only, not access to view any of the records related to the Note unless the User otherwise has access to the related record. If the Note is related to a student record, the User you share the Note with can be, but doesn't have to be, a member of the student's success team.

The Users you share with receive an email notification about the shared Note.

1. Open the Note and click **Share**.
2. In the Share With field, make sure the People icon is selected. Then, search for and select one or more Users to share the Note with.
3. To restrict the Note from being shared further, expand the Who Can Access section and select **Prevent others from sharing and unsharing**.
4. Add an optional message.
5. Click **Share**.

## Access Notes Shared with You

If someone shares a Note with you, you receive an email notification. Follow the link in the email to view the Note. Or, go to a Notes list view and select the Shared with Me list view.

![Look in the Notes list view called Shared with Me](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_user_notes_list_shared_with_me.png)

1. To share a Note that's been shared with you, click **Share** on the Note.
2. In the Share Note window, expand the **Who Can Access** section.
3. If the User you want to share with isn't in the list of those who have Viewer access, add them in the Share With field.
4. Click **Share**.

If the User who originally shared with you prevented further sharing, you see an error.

## Manually Relate a Note to a Record

Sometimes a Note contains information about other people or activities in Student Success Hub. You can relate the Note to other records so that it's visible to the people who need to see it. For example, a Note about student Elijah mentions his tutor, Amanda. Let's relate the Note to Amanda's record in Student Success Hub.

1. Open the Note, and then click **Add to Records**.
    
    In this example, the Note is already related to Elijah's student record 00001026.
    
    ![The Add to Records window with a callout on the Records with this note section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_user_notes_add_record.png)
2. Click the selector in the search field and select the type of record that you're relating the Note to. In this example, we choose Contact because a Chemistry tutor would be represented by a Contact record.
    
    ![Click the selector and choose the type of record that you're relating the Note to](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_user_notes_share_contact.png)
3. Search for and select the appropriate record. In this example, we specify Elijah's tutor, Amanda.
    
    ![The Contact Amanda Peterson selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_user_notes_share_contact_specified.png)
4. To relate the Note to additional records, click in the search field next to Amanda's name. Then, search for another Contact record, or select and search for a different type of record.
5. Click **Add**.

On Amanda's Contact record, you'll see the Note in the Notes related list—just as you'd expect.

![The Notes related list on the Contact record shows the manually related Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_user_notes_contact_related_list.png)

## Revert to an Earlier Version of a Note

From the Notes page you can see earlier versions of a Note, and revert to one of the earlier versions if you need to.

1. Click the app navigation menu arrow and select **Notes**.
2. Select a Note from the list view.
    
    - To see revisions to the Note, click **View Version History**.
    - To revert to a previous version of the Note, click **Restore**. Otherwise, click **Back**.

Even after reverting, you don't lose the history of previous versions. They all remain available from the View Version History menu.