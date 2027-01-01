---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a085cfebeff7d7bce1756aba00003e1ca47d61052592d22cd1348a8110fd44
title: Considerations for Setting Up and Using Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/notes_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.notes_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a1ffeb9007ee0deb5db7945426e0fd6095e5131dd440d3e0591d7f34bbfd19
description: Before setting up Notes, review considerations such as requirements to add the Notes related list to page layouts and information about Notes in the Salesforce mobile app.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Setting Up and Using Notes

Before setting up Notes, review considerations such as requirements to add the Notes related list to page layouts and information about Notes in the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs), Lightning Experience, and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- You can have the legacy and enhanced note-taking tools enabled at the same time in Salesforce. However, you can only read and edit notes by using the tool they were created with.
- If you use Notes, we suppress legacy note quick actions:
    - In the page layout editor
    - In the page layout, if you added a legacy note quick action before you enabled Notes
    - In Process Builder, when you enable new notes
- If you enabled **All Related Objects** for the User object in Feed Tracking, a note is shared with all users in your company when it’s posted:
    - To a feed that all users can see
    - To a profile
    - To a record
    - To a public group

## Notes Limitations

- Notes added to contacts and opportunities don’t roll up under the associated account.
- Notes aren’t automatically added to the parent account.
- The Notes related list isn't supported in Visualforce pages.
- The **New Note** button isn’t available on the Notes & Attachments related list, or as a global action in Lightning App pages in the Salesforce mobile app.
- You can't create custom fields on the Enhanced Notes object.
- You can't use flows to update the relationship field on a Note record.

## Using Notes in Experience Cloud Sites

- Only internal users can create notes and only in Salesforce Classic. Notes appear in the Notes & Attachment section of the record. After a note is created, both internal and Experience Cloud site users can access it. The site user's level of access on the note depends on their level of access on the record.
- Both internal and Experience Cloud site users (with Customer Community, Customer Community Plus, and Partner Community licenses) can create Enhanced Notes using the New Note quick action on the record detail page in Experience Builder sites. Notes are available in the Notes related list. Enhanced Notes aren’t available in sites created by using Salesforce Tabs +Visualforce.
- Enhanced notes created by internal users aren’t visible to Experience Builder site users.

## Where Are Notes Features Available?

- Automatic saving is only available in Lightning Experience.
- Reverting to earlier versions is only available in Lightning Experience.
- Adding images to notes is only available in Lightning Experience and Salesforce for iOS.
- Private notes work differently in the partner portal. For example, partners can only share private notes with administrators.
- When you create a new note in Lightning Experience, it appears in a docked composer. In Salesforce Classic, the new note displays in a window.
- Sharing notes is only available in Lightning Experience and Salesforce Classic.
- Seeing all notes that you own from the Notes tab is only available in Lightning Experience and the Salesforce mobile app.
- Creating tasks from notes is only available in the Salesforce mobile app.

## Using Notes in the Salesforce Mobile App

Review considerations about Notes on the Salesforce mobile app.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip To see the Save and Cancel buttons when adding a note in the Salesforce mobile app, turn the phone so the display shows in landscape mode.

- You can access all your notes from the Notes item in the navigation menu. The Salesforce Classic version of the desktop site doesn’t include a Notes tab. Instead, Salesforce Classic users can access notes from the **Files** tab.
- You can’t share notes with other users or groups.
- In Salesforce for Android, you can’t add images to notes. You can view images that were added from the desktop site. You can, however, add images to notes using Salesforce for iOS, version 10.0 or later.
- Some rich text options that are available in the desktop site, such as applying a bold or italic font or indenting a paragraph, aren’t available. But you can view formatting that was added from the desktop site.
- You can’t revert to previous versions of notes, but you can view previous versions.
- Spelling errors aren’t highlighted while creating or editing notes.

#### See Also

- [Set Up Notes](https://help.salesforce.com/s/articleView?id=sales.notes_admin_setup.htm&release=264.0.0&type=5 "Set up Notes to enhance your team’s productivity. Provide users with access to notes on a record page, utility bar, navigation bar, or in the Salesforce mobile app. When you configure Notes, users can add more detail by using rich text, lists, and images in their notes. They can also link notes to specific records for better organization and share them with colleagues to improve collaboration.")