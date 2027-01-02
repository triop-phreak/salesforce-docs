---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20bd48e4c887466fc194833833a3c0910d0d03eb182327fcf53e4cabc67b3cde
title: Format at the Workbook Level
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/formatting_workbook.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/formatting_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b5d7841b20461b7a5ea1ff05993d4cb23f5681da91bd11344a1e92d52030e9b
description: Format fonts, titles, and lines at the workbook level for consistency across views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Format at the Workbook Level

You can quickly change how fonts, titles and lines look in every view in a workbook by specifying format settings at the workbook level, instead of the worksheet level.

For example, you might want to use a specific font, size and colour so that all views adhere to your company's brand. You might also want to remove grid lines from your views – or make them more noticeable by increasing their pixel size or colour.

You can also change the theme used by your workbook. Themes control items like the default font, colours and line thickness. When you create a new workbook, it automatically uses the Default theme, which uses visual best practices.

## Change lines in your workbook  

You can change every type of line for all views in your workbook, or you can change just certain types of lines, such as trend lines. You can also turn off certain types of lines, including grid lines.

When you make changes to the line settings in your workbook, a grey dot appears next to the setting in the Format Workbook pane. You can quickly switch back to default settings using the Reset to Defaults button.

In Tableau, line opacity is linked to line colour. If you set a line's opacity at the workbook level, all worksheets in the workbook will receive the workbook's colour setting for that line as well. If you need to change line opacity and maintain different colour settings for a line type, change opacity at the worksheet level instead of at the workbook level.

1. On the Format menu, select Workbook.
2. The Format Workbook pane replaces the Data pane on the left and provides a series of drop-down lists where you can change all line settings in a workbook.
    
    ![The Lines formatting options on the Format Workbook dialog.](/tableau/current/en-gb/public/desktop/en-gb/Img/workbook_lines.png)

To confirm that your change has been applied to every view in your workbook, you can use thumbnails. Right-click a thumbnail, and select Refresh All Thumbnails.

## Change fonts in your workbook

You can change all fonts in your workbook or you can change fonts for only certain areas, such as just worksheet titles.

1. On the Format menu, select Workbook.
2. The Format Workbook pane replaces the Data pane on the left and provides a series of drop-down lists where you can change all font settings in a workbook, as well as the font settings for titles of worksheets, stories and dashboards.
    
    Note: If you are editing your workbook online, the Format Workbook pane will appear on the right.
    
    ![The Format Workbook dialog.](/tableau/current/en-gb/public/desktop/en-gb/Img/wksht_7.png)
    
    If you have made font changes at the worksheet level, such as on a filter card or a worksheet title, changing the font at the workbook level will overwrite those changes.

## Upgrade or change your workbook theme (Tableau Desktop only)

If your workbook is set to a theme other than Default, it will retain that theme when you upgrade from one version of Tableau to another, but you can easily change the theme to Default. Conversely, you can change your workbook's theme from Default to a different, earlier theme.

If you upgraded from version 9.3 to version 10.x and your theme was set to Default in version 9.3, it will be set to Previous in version 10.x. After you switch to the Default theme, check your workbook to confirm that items are sized appropriately. You might need to make some manual adjustments.

1. On the Format menu, select Workbook Theme.
2. Choose a theme.
    
    ![Option to apply the default workbook theme.](/tableau/current/en-gb/public/desktop/en-gb/Img/format_workbook3.png)
    
    Each theme is associated with a different version of Tableau Desktop.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">This workbook theme...</th><th style="text-align: left;">Is associated with these Tableau versions...</th></tr><tr><td>Smooth</td><td>Version 10.x and newer</td></tr><tr><td>Clean</td><td>Versions 8.0.x – 9.3.x</td></tr><tr><td>Modern</td><td>Versions 3.5 – 7.0.x</td></tr><tr><td>Classic</td><td>Versions 1.0 – 3.2</td></tr></tbody></table>

## Reset a workbook to its default settings

When you make changes to your workbook's font settings, a grey dot appears next to the setting in the Format Workbook pane. You can quickly switch back to default settings using the Reset to Defaults button.

1. On the Format menu, select Workbook.
2. In the Format Workbook pane, click Reset to Defaults.
    
    ![Format Workbook dialog with Worksheet Titles set to Verdana 15 point.](/tableau/current/en-gb/public/desktop/en-gb/Img/formatting_reset_defaults.png)

## Other articles in this section