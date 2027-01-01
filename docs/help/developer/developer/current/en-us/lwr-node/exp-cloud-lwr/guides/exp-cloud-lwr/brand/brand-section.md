---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4796091992f788f403154a734f3797ed3d029f91e72263021836b73c77187dc7
title: Create a Color Palette for Page Sections and Columns
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-section.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdd63d4df780f5a6f876aca39ca0e677430e4f409929be846d8c1ad496fb905e
products:
  - Experiences
---

# Create a Color Palette for Page Sections and Columns

On many websites, it’s common to have sections of a page, such as the header, footer, or columns and banners, that use different colors from the overall site. For example, perhaps you want to create a header with a dark background and a light foreground, whereas the rest of your site does the opposite. To achieve this, you can create separate color palettes and apply them to these page areas.

1.  To create a color palette, in Experience Builder, open the Colors tab of the Theme panel and click **![Menu icon](https://developer.salesforce.com/media/exp-cloud-lwr/menu_icon.png)** | **Manage Color Palettes**.
2.  Click **New Palette** and give the palette a name.

    The new palette is created and selected in the Color Palette theme panel.

    ![Color Palette theme panel and Manage Color Palettes panel](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_manage_color_palettes.png)

3.  Update the palette’s color properties as needed in the Colors section of the Color Palette theme panel.
4.  To use the palette, select a Section or Columns component on the page and then choose the palette from the Color Palette menu on the component property panel.

    ![Color Palette menu on Section component property panel](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_select_color_palette.png)

You can also create a color palette directly from a Section or Columns component. In the Color Palette menu in the component property panel, click **New**. After you name and save the palette, the palette is assigned to that component, and the Color Palette theme panel opens. Edit the palette’s color properties in the theme panel as in step 3, and your changes are immediately applied to the component.

**See Also**

- [Color `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-color.md)
