---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 695e30c72c0ff291a9979c231d8ad34126941e1cf59f54a84e5ad31334a59a85
title: Rich Card Specifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_rcs_rich_card_specifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_rcs_rich_card_specifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50d0d3324c6b175388dd6e67ff9b1a035ebb0e98313775a9e74473bfb3ffdcb6
description: Learn about the supported media formats, layout options, and interactive elements available for RCS Rich Cards.
products:
  - Marketing
release: "264"
---
# Rich Card Specifications

Learn about the supported media formats, layout options, and interactive elements available for RCS Rich Cards.

## Supported Media

  
| Media Type | Format | Maximum File Size |
| --- | --- | --- |
| Images | .jpeg, .jpg, .png, .gif | 25 MB for CMS upload; 100 MB for external URL |
| Videos | .mp4, .mpeg | 25 MB for CMS upload; 100 MB for external URL |
| Document | .pdf | 100 MB |

## Rich Card Layouts

Select a layout based on how you want your media and text to look.

**Vertical Layout:** The media sits at the top of the card above your text. This layout supports customized media sizing options depending on your aspect ratio and design needs.

- **Small**: Displays media at a height of 112 DP with a 2:1 aspect ratio.
- **Medium**: Displays media at a height of 168 DP with a 16:9 aspect ratio.
- **Large**: Displays media at a height of 264 DP with a 7:3 aspect ratio.

![Vertical layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_rcs_vertical_layout.png)

**Horizontal Layout:** The media is positioned on the left or right side of the card. In this layout, the media has a fixed width of 128 DP, and the card height scales automatically to fit your text.

![Horizontal layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_rcs_horizontal_layout.png)

## Suggestions and Buttons

Each rich card supports up to four suggested replies or actions built directly into the card. You can also include up to 11 additional suggestions in a chip list below the card. Text for suggestions and buttons is limited to 25 characters.

**Suggestions:** Provide predefined text labels that allow users to send a response instantly without typing.

**Buttons:** Trigger specific actions that users can take, such as opening a URL, dialing a phone number, or a quick reply.