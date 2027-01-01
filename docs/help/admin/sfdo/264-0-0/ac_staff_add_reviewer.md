---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68014a67781ea6d90b21b38471b0885a25ec7f95cbf2d69d19322e4c2e882d56
title: Add a Reviewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_staff_add_reviewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_staff_add_reviewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa51620594a3d07e029094dc07793277a91e4cd6394b027ca826aa506d14c602
description: You can quickly add a reviewer directly from the Application or Application Review record pages. Or you can use the Application list view to select multiple Applications and assign multiple reviewers.
products:
  - Education
release: "264"
---
# Add a Reviewer

You can quickly add a reviewer directly from the Application or Application Review record pages. Or you can use the Application list view to select multiple Applications and assign multiple reviewers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note Typically, only certain admissions staff members can add reviewers. If you can't complete these steps, you don't have the correct permissions.

- **[Manage Reviews for a Single Application](https://help.salesforce.com/s/articleView?id=sfdo.ac_staff_add_reviewer.htm&release=264.0.0&type=5)**  
    Add a reviewer from the Application or Application Review record page.
- **[Assign Reviewers to Multiple Applications](https://help.salesforce.com/s/articleView?id=sfdo.ac_staff_add_reviewer.htm&release=264.0.0&type=5)**  
    Assigning reviewers to multiple applications is similar to adding reviewers to a single application. However, you can’t manage existing assignments; you can only add reviewers. If Admissions Connect finds duplicate user reviews (because you’re trying to add a reviewer to an application that they’re already assigned to), it lets you know of the duplicate and ignores the duplicate when you save. That way, the assignments for new reviewers are saved successfully.

## Manage Reviews for a Single Application

Add a reviewer from the Application or Application Review record page.

1. From the app, open an Application or Application Review record.
2. In the Application Reviews tab, click **Add Reviewers** or **Manage**.
    
    ![Reviewer Management component showing the Add Reviewers button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/application_reviewer_add.png)
3. In the Manage Application Reviews window, search for Users or Queues to add as reviewers.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)
    
    Tip To see search results, type at least three characters.
    
    Keep these things in mind.
    
    - If an assigned Application Review hasn't started yet, it can be removed.
    - If you remove assignments, you must save your changes to delete those Application Review records.
    - If you accidentally remove an assignment for a User, click **Cancel** instead of re-adding them.
    - Queues can be assigned to review the same Application multiple times, but you can't assign Queues more times than there are members. In addition, Queues must have at least one member, otherwise you see an error when assigning an Application Review.
    - Users can only be assigned to review an Application once.
    - To search a queue, it must support Application Reviews. If you want to assign a specific queue but don't see it listed, reach out to your Admissions Connect administrator.
    - Search results include only up to five reviewers. Similar names prevent the system from displaying some users.
4. Optionally, select or deselect **Notify new reviewers** to send Users you just assigned a Salesforce notification. Notifications aren't sent to Queues.
5. Save your changes.

## Assign Reviewers to Multiple Applications

Assigning reviewers to multiple applications is similar to adding reviewers to a single application. However, you can’t manage existing assignments; you can only add reviewers. If Admissions Connect finds duplicate user reviews (because you’re trying to add a reviewer to an application that they’re already assigned to), it lets you know of the duplicate and ignores the duplicate when you save. That way, the assignments for new reviewers are saved successfully.

1. From the app, in the navigation menu, select **Applications**.
2. Select any list view, such as **All**.
3. Select the checkboxes next to the Applications you want to assign reviewers to.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)
    
    Tip Use Cmd+Shift (on MacOS) or Ctrl+Shift (on Windows) to select multiple records at a time.
4. Click **Assign Reviewers**.
    
    ![Sample list view showing the Assign Reviewers button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/application_reviewer_add_mass.png)
5. In the Assign Application Reviewers window, search for users or queues to add as reviewers. When you're done with your assignments, click **Next**.
6. Review your assignment details and totals, then save your changes. Admissions Connect checks for and provides a list of errors, duplicates, and queues without enough members.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)
    
    Note The error information is informational only. You can still assign the reviews that don't have issues.
7. Click **Go Back to List** to exit.
    
    Any issues, including those previously found, are listed on the page again.