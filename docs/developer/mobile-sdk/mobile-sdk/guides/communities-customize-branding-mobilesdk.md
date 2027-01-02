---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 899ebebbd5f28456c079aeb97d3cc0d13c266d716eb3ccfc00d0e9c319d08b77
title: Brand Your Experience Cloud Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-customize-branding-mobilesdk.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-customize-branding-mobilesdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 009963c4a40ac7220e60b84f41127c37869f17d8e6b73170be87e45ec1bdf2c0
products:
  - Mobile App
---
# Brand Your Experience Cloud Site

If you are using the Salesforce Tabs + Visualforce template, you can customize the look and feel of your Experience Cloud site in Experience Workspaces. You can customize by adding your company logo, colors, and copyright. Customizing these elements ensures that your Experience Cloud site matches your company’s branding and is instantly recognizable to your site members.



**note:** **Mobile SDK does not support building apps that wrap Experience Builder sites.**



1.  Open [Experience Workspaces](https://help.salesforce.com/s/articleView?id=sf.networks_community_workspaces_access.htm&type=5).

2.  Click **Administration** | **Branding**.

3.  Use the lookups to choose a header and footer for the Experience Cloud site.

    The files you’re choosing for header and footer must have been previously uploaded to the Documents tab and must be publicly available. The header can be .html, .gif, .jpg, or .png. The footer must be an .html file. The maximum file size for .html files is 100 KB combined. The maximum file size for .gif, .jpg, or .png files is 20 KB. Let’s say you have a header .html file that’s 70 KB and you want to use an .html file for the footer. The footer .html file can be only 30 KB.

    The header you choose replaces the Salesforce logo below the global header. The footer you choose replaces the standard Salesforce copyright and privacy footer.

4.  To select from predefined color schemes, click **Select Color Scheme**. To select a color from the color picker, click the text box next to the page section fields.

    Some of the selected colors impact your Experience Cloud site login page and how your site looks in the Salesforce mobile app as well.

    | Color Choice      | Where it Appears                                                                                                                                                                               |
    | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | Header Background | Top of the page, under the black global header. If an HTML file is selected in the Header field, it overrides this color choice.Top of the login page.Login page in the Salesforce mobile app. |
    | Page Background   | Background color for all pages in your Experience Cloud site, including the login page.                                                                                                        |
    | Primary           | Tab that is selected.                                                                                                                                                                          |
    | Secondary         | Top borders of lists and tables.Button on the login page.                                                                                                                                      |
    | Tertiary          | Background color for section headers on edit and detail pages.                                                                                                                                 |

5.  Click **Save**.
