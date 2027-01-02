---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b9ea2b3006aa698dbe2e8db5548f3833a08215247ef39b20cadc98495371e59
title: Customize Icons for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/ios-icons.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-icons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 354015967e64247934d93c321958cb0e0c44e0fe750f8c1ae8f736b6746f6d23
products:
  - Digital Engagement
---
# Customize Icons for iOS

You can customize the icons and images used throughout the SDK. To customize an image, add an asset to your project's Assets catalog using the associated keyword.

This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|   ✅   |          |


**tip:** Test any icon changes in light and dark mode.

| Token                  | Image                                                                                                                 | Keyword                    | Description                                                       |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------- | :------------------------- | :---------------------------------------------------------------- |
| actionCancel           | ![action cancel](https://developer.salesforce.com/docs/media/messaging-in-app/icons/actionCancel.svg '{"class": "image-icon-md"}')                 | SMI.actionCancel           | Icon representing the cancel action.                              |
| actionDismiss          | ![action dismiss](https://developer.salesforce.com/docs/media/messaging-in-app/icons/actionDismiss.svg '{"class": "image-icon-md"}')               | SMI.actionDismiss          | Icon representing the action to dismiss the current view.         |
| actionJumpTo           | ![action jumpto](https://developer.salesforce.com/docs/media/messaging-in-app/icons/actionJumpTo.svg '{"class": "image-icon-md"}')                 | SMI.actionJumpTo           | Icon representing the jump-to action.                             |
| actionMenu             | ![action menu](https://developer.salesforce.com/docs/media/messaging-in-app/icons/actionMenu.svg '{"class": "image-icon-md"}')                     | SMI.actionMenu             | Icon representing the menu button on the text input.              |
| actionParticipantMenu  | ![action participant menu](https://developer.salesforce.com/docs/media/messaging-in-app/icons/threedots_vertical.svg '{"class": "image-icon-md"}') | SMI.actionParticipantMenu  | Icon representing the participant client menu action.             |
| actionSearch           | ![action search](https://developer.salesforce.com/docs/media/messaging-in-app/icons/actionSearch.svg '{"class": "image-icon-md"}')                 | SMI.actionSearch           | Icon representing the message search action.                      |
| actionSend             | ![action send](https://developer.salesforce.com/docs/media/messaging-in-app/icons/actionSend.svg '{"class": "image-icon-md"}')                     | SMI.actionSend             | Icon representing the send button on the text input menu.         |
| actionShare            | ![action share](https://developer.salesforce.com/docs/media/messaging-in-app/icons/square.and.arrow.up.svg '{"class": "image-icon-md"}')           | SMI.actionShare            | Icon representing the share action.                               |
| avatarBot              | ![bot avatar](https://developer.salesforce.com/docs/media/messaging-in-app/icons/botAvatar.svg '{"class": "image-icon-md"}')                       | SMI.avatarBot              | Default bot avatar shown in the chat feed.                        |
| avatarUser             | ![avatar user](https://developer.salesforce.com/docs/media/messaging-in-app/icons/avatarUser.svg '{"class": "image-icon-md"}')                     | SMI.avatarUser             | User avatar shown in search results.                              |
| backButtonArrow        | ![back button arrow](https://developer.salesforce.com/docs/media/messaging-in-app/icons/backButtonArrow.svg '{"class": "image-icon-md"}')          | SMI.backButtonArrow        | Arrow used for custom back button.                                |
| chevronRight           | ![cheveron right](https://developer.salesforce.com/docs/media/messaging-in-app/icons/chevronRight.svg '{"class": "image-icon-md"}')                | SMI.chevronRight           | Icon representing a link to the preview that can be navigated.    |
| iconCheckMark          | ![check mark](https://developer.salesforce.com/docs/media/messaging-in-app/icons/checkmark.svg '{"class": "image-icon-md"}')                       | SMI.iconCheckMark          | Icon representing a confirmed action.                             |
| iconClock              | ![clock](https://developer.salesforce.com/docs/media/messaging-in-app/icons/clock.svg '{"class": "image-icon-md"}')                                | SMI.iconClock              | Icon representing the image used for business hours banner.       |
| iconCSV                | ![CSV](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconCSV.svg '{"class": "image-icon-md"}')                                | SMI.iconCSV                | Icon representing a CSV file with extension `.csv`.               |
| iconDelivered          | ![delivered](https://developer.salesforce.com/docs/media/messaging-in-app/icons/delivered.svg '{"class": "image-icon-md"}')                        | SMI.iconDelivered          | Icon representing a successfully delivered message.               |
| iconError              | ![error](https://developer.salesforce.com/docs/media/messaging-in-app/icons/error.svg '{"class": "image-icon-md"}')                                | SMI.iconError              | Icon representing an error.                                       |
| iconExcel              | ![excel file](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconExcel.svg '{"class": "image-icon-md"}')                       | SMI.iconExcel              | Icon representing an Excel file with extension `.xls` or `.xlsx`. |
| iconFailed             | ![failed](https://developer.salesforce.com/docs/media/messaging-in-app/icons/failed.svg '{"class": "image-icon-md"}')                              | SMI.iconFailed             | Icon representing an error that occured while sending a message.  |
| iconForm               | ![form](https://developer.salesforce.com/docs/media/messaging-in-app/icons/list.svg '{"class": "image-icon-md"}')                                  | SMI.iconForm               | Icon representing the form message shown in the feed.             |
| iconFormCalendar       | ![form calendar](https://developer.salesforce.com/docs/media/messaging-in-app/icons/event.svg '{"class": "image-icon-md"}')                        | SMI.iconFormCalendar       | Icon representing the date form type.                             |
| iconFormFailed         | ![form failed](https://developer.salesforce.com/docs/media/messaging-in-app/icons/error.svg '{"class": "image-icon-md"}')                          | SMI.iconFormFailed         | Icon representing an error state for the submit form action.      |
| iconFormOptionSelected | ![form option selected](https://developer.salesforce.com/docs/media/messaging-in-app/icons/checkmark.svg '{"class": "image-icon-md"}')             | SMI.iconFormOptionSelected | Icon representing the selected option in a form menu.             |
| iconImagePlaceholder   | ![image placeholder](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconImagePlaceholder.svg '{"class": "image-icon-md"}')     | SMI.iconImagePlaceholder   | Icon representing an image placeholder in the feed.               |
| iconMessageBadge       | ![message badge](https://developer.salesforce.com/docs/media/messaging-in-app/icons/arrowdown.svg '{"class": "image-icon-md"}')                    | SMI.iconMessageBadge       | Icon representing the message overlay badge in the feed.          |
| iconOffline            | ![offline](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconOffline.svg '{"class": "image-icon-md"}')                        | SMI.iconOffline            | Icon representing an offline state.                               |
| iconPreChatReceipt     | ![prechat receipt](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconPrechatReceipt.png '{"class": "image-icon-md"}')         | SMI.iconPreChatReceipt     | Icon representing a checklist in the pre-chat receipt.            |
| iconRead               | ![read](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconRead.svg '{"class": "image-icon-md"}')                              | SMI.iconRead               | Icon representing a read state.                                   |
| iconSending            | ![sending](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconSending.svg '{"class": "image-icon-md"}')                        | SMI.iconSending            | Icon representing a message in transit.                           |
| iconSent               | ![sent](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconSent.svg '{"class": "image-icon-md"}')                              | SMI.iconSent               | Icon representing a successfully sent message.                    |
| iconTxt                | ![text file](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconTxt.svg '{"class": "image-icon-md"}')                          | SMI.iconTxt                | Icon representing a text file with extension `.txt`.              |
| iconWord               | ![word file](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconWord.svg '{"class": "image-icon-md"}')                         | SMI.iconWord               | Icon representing a word file with extension `.doc` or `.docx`.   |
| iconXML                | ![xml file](https://developer.salesforce.com/docs/media/messaging-in-app/icons/iconXML.svg '{"class": "image-icon-md"}')                           | SMI.iconXML                | Icon representing a XML file with extension `.xml`.               |
