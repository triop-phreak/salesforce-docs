---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329867e124ad5f24128b70f55636b984649a4a689ec2c3e46f78b20182f1a024
title: Format Prompt Instructions with Text Styling in Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_prompt_builder_template_block_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_block_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c78f6305e4c1f6f5e238d52571659da6989bcd6a0c903432509cb9421bcef43
description: The Block Editor now supports rich text formatting in generative AI prompt templates. Headings, lists, bold, italic, underline, and dividers are preserved through save, Preview, and generative AI at run time.
products:
  - Cross Cloud
release: "264"
---
# Format Prompt Instructions with Text Styling in Prompt Builder

The Block Editor now supports rich text formatting in generative AI prompt templates. Headings, lists, bold, italic, underline, and dividers are preserved through save, **Preview**, and generative AI at run time.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations.

**When:** This change is available in Salesforce orgs upgraded to Winter ’27 starting the week of October 12, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**Why:** Structured, styled prompt instructions are easier to scan and maintain as templates grow more complex.

**How:** From Prompt Builder, create a prompt template or convert an existing template from the Classic Editor to the Block Editor. Then, format your prompt instructions.

- Type #, ##, or ### at the start of a block to convert it to a **Big**, **Medium**, or **Small** heading.
- Select text and use the toolbar, or press **Ctrl+B**, **Ctrl+I**, or **Ctrl+U** (Windows) or **Command+B**, **Command+I**, or **Command+U** (macOS), to apply bold, italic, or underline. Markdown syntax also works as you type: \*\*bold\*\*, \*italic\*, and \_\_underline\_\_.
- Type \- at the start of a block to create a bulleted list. Numbered lists are also supported.
- Type \--- to insert a horizontal divider between sections.
- Pasted Markdown, RTF, or HTML text keeps its formatting when you paste it into the canvas.

#### See Also

- [_Salesforce Help_: Understand the Block Editor](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_understand_block_editor.htm&type=5&language=en_US)
- [_Salesforce Help_: Author Prompt Templates with the Block Editor](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_author_with_block_editor.htm&type=5&language=en_US)
- [_Salesforce Help_: Keyboard Shortcuts for the Block Editor](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_keyboard_shortcuts.htm&type=5&language=en_US)