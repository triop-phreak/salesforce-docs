---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d68662ad1f7cb1f9df6b9481c2af1e6d798ea669ac5f751f2602c97d723fa9a7
title: Use Custom Fonts in Your Experience Builder Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-customize-font.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-font.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02ad366167f622e245bee927829f53c229a566d89b23facfd3836b3a15313f71
products:
  - Experiences
---

# Use Custom Fonts in Your Experience Builder Site

Upload custom fonts as static resources and use them for primary and header fonts throughout your site. If you’ve more than one font file to upload, use a .zip file.

1.  In Setup, enter `Static Resources` in the Quick Find box, and then select **Static Resources**.

2.  Click **New**, upload the file, and give the static resource a name. Keep a note of the resource name.

    If your site has public pages, select **Public** in the Cache Control setting. If you don’t make the font resource publicly available, the page uses the browser’s default font instead.

3.  In Experience Builder, open the CSS editor by clicking **Theme** | **![Open Menu](https://developer.salesforce.com/media/communities-dev/community_builder_manager3.png)** | **Edit CSS**.

4.  Use the `@font-face` CSS rule to reference the uploaded font.

    For example:

    
    ```nolang
    @font-face {
        font-family: 'myFirstFont';
        src: url('/myPartnerSite/s/sfsites/c/resource/MyFonts/bold/myFirstFont.woff') format('woff');
    }
    ```

    **note:** format() is an optional hint that describes the format of the font referenced in the URL.

    -   To reference a single font file, use the syntax /_path_prefix_/s/sfsites/c/resource/_resource_name_, where _path_prefix_ is the URL value that was added when you created the site, such as myPartnerSite.

        For example, if you upload a file called myFirstFont.woff and name the resource MyFonts, the URL is /myPartnerSite/s/sfsites/c/resource/MyFonts.

    -   To reference a file in a .zip file, include the folder structure but omit the .zip file name. Use the syntax /_path_prefix_/s/sfsites/c/resource/_resource_name_/_font_folder_/_font_file_.

        So if you upload fonts.zip, which contains bold/myFirstFont.woff, and you name the resource MyFonts, the URL is /myPartnerSite/s/sfsites/c/resource/MyFonts/bold/myFirstFont.woff.

5.  In the Theme panel, select **Fonts**, select the Primary Font or Header Fonts dropdown list, and then click **Use Custom Font**.

    ![Use Custom Font button in Theme panel](https://developer.salesforce.com/media/communities-dev/community_builder_customfont1.png)

6.  Add the font family name that you entered in the CSS editor—for example, `myFirstFont`—and save your changes.

    ![Enter font family name in Use Custom Font dialog box](https://developer.salesforce.com/media/communities-dev/community_builder_customfont3.png)


