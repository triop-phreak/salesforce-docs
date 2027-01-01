---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dd6cc9e5a58080e869137e5a06ecfa7533ab5bad108322fc5dc0881fe0c111d
title: Tips for Using the CMS Email and Print Template Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_tinymce_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_tinymce_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd421f4d907a646532dd10f5a971bb8acd255c5dfdffaf3c084b92535a020a31
description: Discover essential tips and tricks for using TinyMCE in Point of Sale CMS to create efficient and visually appealing print and email templates. Learn how to optimize your content creation process and enhance user experience with practical techniques.
products:
  - Commerce
release: "264"
---
# Tips for Using the CMS Email and Print Template Editor

Discover essential tips and tricks for using TinyMCE in Point of Sale CMS to create efficient and visually appealing print and email templates. Learn how to optimize your content creation process and enhance user experience with practical techniques.

## Adjusting the Height of Rows By Dragging

You can adjust the height of elements inside your template to reduce the appearance of space and padding. This can be done by finding the outermost container and selecting the border and dragging either up or down to resize the container.

Example: In this example, there is extra space above the Subtotal: line and after the Order Status: line. The goal is to remove that space to create a more condensed layout.

![The drag handle used to adjust the height of a row.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_tinymce_tips_dragging.png)

First, find the bottom border container for the section. It should be represented by a dotted line. In the screenshot, it is highlighted and numbered 1.

Hover your cursor over the line and click and hold to select it. While holding down, move the line upwards until the space at the top and bottom has been reduced.

It should look like this now:

![A layout resulting from dragging to adjust a row height.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_tinymce_tips_dragged.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

The outer container border may not be on screen if the content area is larger than your screen size. If this is the case then scroll down until you find it. See the second example in the video below.

See this video example:[https://drive.google.com/file/d/1zcOfmR16TT1yxewl1w8V8FyuW6\_CcqMr/view?usp=share\_link](https://drive.google.com/file/d/1zcOfmR16TT1yxewl1w8V8FyuW6_CcqMr/view?usp=share_link)

## Adjusting the Height of Rows and Cells Manually

You may not be able to adjust the height of a row without changing the height of an adjacent row or cell by dragging the border scrubber for the said row. For example, you try dragging the scrubber to shrink a row but the row above it grows as you shrink it. This is because the adjacent row is wrapped in a container with a fixed height. When this happens you can try adjusting the height of rows and cells individually by right-clicking on the item and selecting row or cell properties.

Example: The original row below has white space above and below the content. In this example, you will remove it.

![Layout showing additional white space above and below row content.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_tinymce_tips_white_space_start.png)

1. Step 1 - Adjust the row height
    1. Right-click on the row.
    2. Select **Row** > **Row Properties**.
    3. Adjust the height of the row to 150px.
2. Step 2 - Adjust the cell heights
    
    After completing Step 1 the row height will appear to be the same. That is because the child cells also have height values that need to be modified.
    
    1. Right-click on the left cell (the one with the text “Subtotal:”... etc.).
    2. Change the height to the height you used in Step 1. In this example, it's 150px.
    3. Click Save.
    4. Right-click on the right cell (the one with the email tags $sub\_total... etc.).
    5. Change the height to the height you used in Step 1. In this example, it's 150px.
    
    It should look like this now:![A layout showing the white space above and below a row removed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_tinymce_tips_white_space_done.png)
3. Step 3 - Keep adjusting
    
    Getting your desired results may require trying several different values, and then testing the results by printing or sending the template.

## Adjusting the Height of Parent Table to Use Height Auto

After you adjust the height of any parent table, the editor will hardcode a height property on the style tag. (For example., `<table style=“height: 2400px”>`). If your content does not at least fill that height perfectly, the table will render with extra space between rows to fill the height.

![A screen shows extra vertical space in a layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_tinymce_tips_auto_height.png)

To fix this:

1. Right-click the parent table.
2. Select **Table Properties** from the popup menu.
3. Set the height to auto.
4. Save your template.
5. Test by sending a test email.