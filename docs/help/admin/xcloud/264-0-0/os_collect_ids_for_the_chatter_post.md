---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9420a9c24e143049e0173fbe7b461d58a00b4874c1985575683884c1f3df4c09
title: Collect Ids for the Chatter Post (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_collect_ids_for_the_chatter_post.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_collect_ids_for_the_chatter_post.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cb918a1cbbd201735abdb955330f3de6fab915295b7e861b328bff92aac1c6c
description: For the managed package runtime, before you can create the Integration Procedure example with the Chatter Action, you must collect the Ids needed for assembling the Chatter post.
products:
  - Omnistudio
release: "264"
---
# Collect Ids for the Chatter Post (Managed Package)

For the managed package runtime, before you can create the Integration Procedure example with the Chatter Action, you must collect the Ids needed for assembling the Chatter post.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the People tab.
2. Go to the record pages of three users and get their Ids from the browser URL.
    
    Each Id looks something like this: `00561000000hjm3AAA`.
3. Choose which user will receive the Chatter post.
    
    This user’s Id will be the **Subject Id** of the Integration Procedure's Chatter Action. You will return to this user’s record page later to verify that the user received the Chatter post.
4. Go to the Files tab, click **Upload Files**, and upload an image file of your choice.
5. Select **View File Details** from the down-arrow menu for that file.
6. While on the file's detail page, get the Id from the browser URL.

What’s next: [Create the Integration Procedure with the Chatter Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_chatter_action.htm&release=264.0.0&type=5 "For the managed package runtime, after you collect the Ids needed for assembling a Chatter post, you can create an Integration Procedure that sends a Chatter post to a user. The example post includes text, an image, and mentions of two other users.").