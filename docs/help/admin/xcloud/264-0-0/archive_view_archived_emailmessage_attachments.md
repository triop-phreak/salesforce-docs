---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5f52aaa4d7f2962b64e1774d298f7d21835e9dc30d6136805abf8a77470a9fa
title: Show Archived Files on Email Messages in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_view_archived_emailmessage_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_view_archived_emailmessage_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 290b9829b08abc52113532cbb05f28600bfec2e76e224ed559491fef25a535b3
description: To show archived files, such as attachments, on email message records, embed the Archive component in a Visualforce page. Then add the page to the email message page layout.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Show Archived Files on Email Messages in Lightning Experience

To show archived files, such as attachments, on email message records, embed the Archive component in a Visualforce page. Then add the page to the email message page layout.

| Task | User Permissions Needed |
| --- | --- |
| To create Visualforce pages: | Customize Application |
| To edit page layouts: | Customize Application |

In Lightning Experience, you can't add the Archive component to an email message page layout by dragging it into the layout. Instead, embed the Archive component in a Visualforce page. Then add that page to the layout as a section.

The email message stays in Salesforce. The Archive component shows only the archived files that are related to the email message. Users can preview and download the files.

1. From Setup, in the Quick Find box, enter Visualforce Pages, select **Visualforce Pages**, and then click **New**.
2. Enter a label and a name, such as `Archive_EmailMessage_Files`.
3. On the **Visualforce Markup** tab, replace the existing code with this snippet.
    
    ```
    <apex:page standardController="EmailMessage" showHeader="false" sidebar="false">
        <apex:includeLightning />
        <div id="archiveWidget" style="min-height:400px;"></div>
        <script>
            $Lightning.use(
                "runtime_platform_trustedservicesarchive:archivedWidgetsForClassic",
                function() {
                    $Lightning.createComponent(
                        "runtime_platform_trustedservicesarchive:singleRelatedRecordsArchivedWidgetForClassic",
                        {
                            recordId: "{!EmailMessage.Id}",
                            objectApiName: "EmailMessage",
                            archivedEntityName: "ContentDocument"
                        },
                        "archiveWidget"
                    );
                }
            );
        </script>
    </apex:page>
    ```
4. Click **Save**.
5. Give users access to the Visualforce page.
    1. In the Visualforce Pages list, click the name of the page that you created.
    2. Click **Security**.
    3. Add each profile that needs to see the archived files to **Enabled Profiles**, and then click **Save**.
6. From the object management settings for email message, go to **Page Layouts**, and then select the layout that you want to edit.
7. In the palette, select **Visualforce Pages**, and then drag your page into a section of the layout.
8. Click the wrench icon (**Properties**) for the Visualforce page, and then set these properties.
    
    - Width (Pixels or %): `100%`
    - Height (Pixels): at least `400`
    - Show scrollbars: selected
9. Click **OK**, and then click **Save**.
10. Assign the Archive View Archived Records permission set to users who need to see the archived files.

On an email message record, the Archive component lists the archived files.

#### See Also

- [Add the Archive Component to Lightning Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_archive_widget_to_lightning_pages.htm&release=264.0.0&type=5 "Add an Archive component to Lightning Experience record pages by using one of these procedures.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)