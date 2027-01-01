---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34c05cc8c70badad8393e14ffd928477f2e4aad9cfec97ab0a12e27497fab035
title: Edit Rows and Cells in the Layout Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_manage_editor_cells_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_editor_cells_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25a004252ef78ea73360b550073cdbc4223a2185e5b43145eb3fe8596fa58241
description: Easily manage your Point of Sale layout by adding, inserting, resizing, and deleting rows and cells. Customize cell padding and split cells horizontally or vertically for precise control, enhancing your design flexibility and efficiency.
products:
  - Commerce
release: "264"
---
# Edit Rows and Cells in the Layout Editor

Easily manage your Point of Sale layout by adding, inserting, resizing, and deleting rows and cells. Customize cell padding and split cells horizontally or vertically for precise control, enhancing your design flexibility and efficiency.

If you've used a spreadsheet application, such as Microsoft Excel or Google Sheets, you can think of a layout like a spreadsheet. A layout has to have at least one row. and you can add as many additional rows as you like. Initially, a row contains one cell. Each cell can be split one or more times. Rows and cells can be resized, copied, and deleted.

A row takes up the entire width of the app screen and has a specified height. The cell takes up the entire space inside of the row. A blank layout starts as one row with one cell inside it.

![A blank layout shows one row containing one cell.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_cell.png)

Each cell can be split one or more times. You can split a cell vertically or horizontally. When you perform a split, each cell takes up half of the space, but you drag the space separating the two cells to change how much space each cell takes up.

![Example shows a cell split horizontally and vertically.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_split_cells.png)

## Add a Row

Click **\+ ADD TOP ROW** or **\+ ADD BOTTOM ROW** above the layout preview.

![Screenshot shows the editor options for adding a row.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_add.png)

## Insert a Row

1. Select any cell in the row.
2. Click **Insert Above** or **Insert Below** from the toolbar.

![A screenshot shows the editor toolbar options for inserting a row.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_insert.png)

## Set a Row's Height

You can drag the bottom of the row to adjust its height.

1. Hover over the bottom edge of the row.
2. Click and drag up or down to adjust the row's height.

Alternatively, you can manually enter the row's height.

1. Select any cell in the row.
2. Expand Cell Operations in the toolbar
3. In the field, Set Row Height, enter the height in pixels.
4. Hit Enter or click the Save icon.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important For the alternative method, even though you selected a cell, the resize operation is performed on the entire row.

## Delete a Row

1. Hover over the row.
2. Click the Delete icon in the bottom right

## Copy a Row

You can copy a row by clicking the row's Copy icon.

1. Hover over the row.
2. Click the Copy icon in the bottom left.
3. Hover over another row.
4. Click the Paste icon in the bottom left.

![A screenshot highlight the icons for copying and pasting a row.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_copy.png)

Alternatively, you can use hotkeys to perform a row copy.

1. Select any cell in the row.
2. Press cmd + shift + c.
3. Select any cell in another row.
4. Press cmd + v.

## Split a Cell

You can split a cell by using the icons in the top right of the cell.

1. Hover over the cell.
2. Click the Horizontal Split or Vertical Split icon in the top right.

![A screenshot shows the icons for horizontally and vertically splitting a cell.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_split.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If a cell is too small, the icons don't appear when hovering over the cell.

Alternatively, right-click a cell and use the menu, or use the toolbar to the right of the layout preview to perform a cell split.

1. Select a cell.
2. Expand Cell Operations in the toolbar.
3. Click **Horizontal Split** or **Vertical Split**.

## Resize Split Cells

Split cells can be resized by hovering over the space between the cells. A blue outline appears around the cells to be resized.

1. Hover over the split.
2. Click and drag the blue line to perform the resize

## Adjust Cell Padding

Cells can have their padding adjusted using the layout editor.

1. Select a cell.
2. On the layout editor, go to **Cell Operations** | **Cell Padding**.
3. Customize the padding in pixels for the top, bottom, left, and right.

![A screenshot shows the settings for cell padding.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_editor_cells_rows_padding.png)

## Clear a Cell

1. Select the cell.
2. Press backspace/delete.

## Delete a Cell

1. Select the cell.
2. Hover over the cell and click the Delete icon in the bottom right OR press cmd + backspace/delete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note To undo deleting or clearing a cell, simply press cmd + z on your keyboard.

## Copy a Cell

1. Select the cell.
2. Press cmd + c.
3. Select another cell.
4. Press cmd + v.

## Layout Editor Hotkeys

 
| Action | Hot Keys |
| --- | --- |
| Undo | Ctrl + Z |
| Copy cell | Ctrl + C |
| Copy row | Ctrl + Shift + C |
| If a cell was copied, paste cell | Ctrl + V |
| If a row was copied, paste row | Ctrl + V |
| Cut cell or text overlay | Ctrl + X |
| Cut row | Ctrl + Shift + X |
| Empty cell | Delete |
| Delete cell | Ctrl + Delete |
| Delete row | Ctrl + Shift + Delete |