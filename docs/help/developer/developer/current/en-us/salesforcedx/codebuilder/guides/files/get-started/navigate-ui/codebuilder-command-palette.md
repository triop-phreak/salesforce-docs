---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b06b4572b443033f95279823ffcf6bcf466007ee7225654f28344ab5b11bc0
title: Command Palette
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/get-started/navigate-ui/codebuilder-command-palette.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-command-palette.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ef199c1224b30f2a5be20632800a7348b7111db55b0d97ff4e2e9aff52981fc
products:
  - Agentforce
---
# Command Palette

The Command Palette provides access to commands for Salesforce development.

To see commands relevant to Salesforce development, press Ctrl+Shift+P (Windows or Linux) or ⇧⌘P (macOS), and search for a command. In this example, SFDX commands are shown.

![Command Palette, filtered to show developer commands](https://developer.salesforce.com/docs/platform/media/shared/command_palette.png '{"class": "image-lg image-framed"}')

When a command finishes running (due to success, failure, or cancellation), a notification shows in the Output tab. For example, if you select `SFDX: Create Apex Class` command to create a class, the Output tab shows the command status.
![Notification that shown the logs](https://developer.salesforce.com/docs/platform/media/shared/command_output.png '{"class": "image-lg image-framed"}')

In the Output tab you can:

- Set a filter on the output data. For example, you can set a filter to show log record that contains a certain text.
- Select the type of output, such as output of configured tasks and extension-specific logs.

  ![Drop-down list that shows different types of output](https://developer.salesforce.com/docs/platform/media/shared/output_dropdown.png '{"class": "image-xs image-framed"}')

- Clear the output window (![Clear Output button](https://developer.salesforce.com/docs/platform/media/shared/clear_output.png '{"class": "image-icon-md"}')).
- Turn auto-scrolling off (![Button to turn auto-scrolling off](https://developer.salesforce.com/docs/platform/media/shared/auto_scrolling.png '{"class": "image-icon-md"}')).
- Set log levels.
- View more actions you can perform, by clicking the ellipsis.

