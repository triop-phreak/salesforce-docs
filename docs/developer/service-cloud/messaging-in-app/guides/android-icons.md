---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa4755f9167c25443fce58514b28b9aed8ddd187d3b7a465a983f0b615e552af
title: Customize Icons for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/android-icons.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/android-icons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae74061baceb44ad5ce0c33c8a6b93e6d33898feb05e44b93b0e10a8ff141bb6
products:
  - Digital Engagement
---
# Customize Icons for Android

You can customize the icons and images used throughout the SDK. To customize an image, add a drawable asset to your project using the associated keyword.

This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|   ✅   |          |


**tip:** Test any icon changes in light and dark mode.

| Token                       | Image                                                                                                                              | Description                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| smi_action_attach_file      | ![smi_action_attach_file](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_attach_file.png '{"class": "image-icon-md"}')           | Icon for attaching a file.                                                 |
| smi_action_attach_photo     | ![smi_action_attach_photo](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_attach_photo.png '{"class": "image-icon-md"}')         | Icon for attaching a photo.                                                |
| smi_action_cancel           | ![smi_action_cancel](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_cancel.png '{"class": "image-icon-md"}')                     | Icon representing the cancel action.                                       |
| smi_action_delete           | ![smi_action_delete](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_delete.png '{"class": "image-icon-md"}')                     | Icon representing the delete action.                                       |
| smi_action_download         | ![smi_action_download](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_download.png '{"class": "image-icon-md"}')                 | Icon representing the download action.                                     |
| smi_action_jump_to          | ![smi_action_jump_to](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_jump_to.png '{"class": "image-icon-md"}')                   | Icon representing the jump-to action.                                      |
| smi_action_scroll_to_bottom | ![smi_action_scroll_to_bottom](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_scroll_to_bottom.png '{"class": "image-icon-md"}') | Icon representing the scroll down action on the overlay badge in the feed. |
| smi_action_search           | ![smi_action_search](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_search.png '{"class": "image-icon-md"}')                     | Icon representing the message search action.                               |
| smi_action_send             | ![smi_action_send](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_send.png '{"class": "image-icon-md"}')                         | Icon representing the send button on the text input menu.                  |
| smi_action_share            | ![smi_action_share](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_share.png '{"class": "image-icon-md"}')                       | Icon representing the share action.                                        |
| smi_action_take_photo       | ![smi_action_take_photo](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_action_take_photo.png '{"class": "image-icon-md"}')             | Icon for taking a photo.                                                   |
| smi_add                     | ![smi_add](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_add.png '{"class": "image-icon-md"}')                                         | Icon representing the menu button on the text input.                       |
| smi_avatar_bot              | ![smi_avatar_bot](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_avatar_bot.png '{"class": "image-icon-md"}')                           | Default bot avatar shown in the chat feed.                                 |
| smi_avatar_user             | ![smi_avatar_user](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_avatar_user.png '{"class": "image-icon-md"}')                         | User avatar shown in search results.                                       |
| smi_chevron_right           | ![smi_chevron_right](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_chevron_right.png '{"class": "image-icon-md"}')                     | Icon representing a link to the preview that can be navigated.             |
| smi_icon_check              | ![smi_icon_check](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_check.png '{"class": "image-icon-md"}')                           | Icon representing a confirmed action.                                      |
| smi_icon_clock              | ![smi_icon_clock](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_clock.png '{"class": "image-icon-md"}')                           | Icon representing the image used for business hours banner.                |
| smi_icon_error              | ![smi_icon_error](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_error.png '{"class": "image-icon-md"}')                           | Icon representing an error.                                                |
| smi_icon_failed             | ![smi_icon_failed](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_failed.png '{"class": "image-icon-md"}')                         | Icon representing an error that occured while sending a message.           |
| smi_icon_file_csv           | ![smi_icon_file_csv](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_file_csv.png '{"class": "image-icon-md"}')                     | Icon representing a CSV file with extension .csv.                          |
| smi_icon_file_excel         | ![smi_icon_file_excel](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_file_excel.png '{"class": "image-icon-md"}')                 | Icon representing an Excel file with extension .xls or .xlsx.              |
| smi_icon_file_txt           | ![smi_icon_file_txt](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_file_txt.png '{"class": "image-icon-md"}')                     | Icon representing a text file with extension .txt.                         |
| smi_icon_file_word          | ![smi_icon_file_word](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_file_word.png '{"class": "image-icon-md"}')                   | Icon representing a word file with extension .doc or .docx.                |
| smi_icon_file_xml           | ![smi_icon_file_xml](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_file_xml.png '{"class": "image-icon-md"}')                     | Icon representing a XML file with extension .xml.                          |
| smi_icon_form               | ![smi_icon_form](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_form.png '{"class": "image-icon-md"}')                             | Icon representing the form message shown in the feed.                      |
| smi_icon_offline            | ![smi_icon_offline](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_offline.png '{"class": "image-icon-md"}')                       | Icon representing an offline state.                                        |
| smi_icon_pre_chat_receipt   | ![smi_icon_pre_chat_receipt](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_pre_chat_receipt.png '{"class": "image-icon-md"}')     | Icon representing a checklist in the pre-chat receipt.                     |
| smi_icon_read               | ![smi_icon_read](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_read.png '{"class": "image-icon-md"}')                             | Icon representing a read state.                                            |
| smi_icon_sending            | ![smi_icon_sending](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_sending.png '{"class": "image-icon-md"}')                       | Icon representing a message in transit.                                    |
| smi_icon_sent               | ![smi_icon_sent](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_icon_sent.png '{"class": "image-icon-md"}')                             | Icon representing a successfully sent message.                             |
| smi_image_icon              | ![smi_image_icon](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_image_icon.png '{"class": "image-icon-md"}')                           | Icon representing an image placeholder in the feed.                        |
| smi_no_search_results       | ![smi_no_search_results](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_no_search_results.png '{"class": "image-icon-md"}')             | Icon shown when there are no search results.                               |
| smi_options_menu_icon       | ![smi_options_menu_icon](https://developer.salesforce.com/docs/media/messaging-in-app/icons/smi_options_menu_icon.png '{"class": "image-icon-md"}')             | Icon representing the conversation options navigation action.              |
