---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2135e9af7623552efe8692b123e8f556e63983cc03de13256299fdc02dc67e8
title: Launch Web Console
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/webconsole/guides/get-started/setup/launch.md
canonical_url: https://developer.salesforce.com/docs/platform/webconsole/guide/launch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 423c244a8f3b03a48a95da8fcb05a540f50c249e0f52d2ff963f16768f7cc4de
products:
  - Salesforce Platform
---
# Launch Web Console

When Web Console is enabled, you can open it from these locations on the Setup page.

- Gear icon

  1. Click the gear (![Gear icon](https://developer.salesforce.com/media/webconsole/gear_icon.png)) icon.
  2. Select the **Web Console** option.

     ![Select the Web Console option](https://developer.salesforce.com/media/webconsole/platform_ide_option2.png '{"class": "image-sm image-framed"}')

- **Edit** links on the Apex Classes, Apex Jobs, and Apex Triggers pages.

  **note:** You can't edit an Apex object in a production org. Hence, the **Edit** links aren't visible in a production org.

  1. From Setup, in the Quick Find box, enter `Apex Classes`, `Apex Triggers`, or `Apex Jobs`.
  2. Click the **Edit** link before an Apex object name, or click **Web Console** to edit the object in Web Console. In this example, a list of Apex classes displays on the **Apex Classes** page. Clicking the **Edit** link opens the class in the Web Console.
     **note:** If Web Console isn’t enabled, the Apex objects open in the Developer Console.
     ![Editing an Apex class](https://developer.salesforce.com/media/webconsole/DC_Disabled_Apex.png '{"class": "image-framed"}')
