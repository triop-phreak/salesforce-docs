---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa97770ee4c6f68a6a1bb55ed378680b3e898e37b07638e7c39a5cdb4a695ed
title: Add Custom Fonts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-custom-fonts.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-custom-fonts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16767decda7924dfe5f0336e18658cf52590d0ccf7d5431b94a9f6073fd55284
products:
  - Experiences
---

# Add Custom Fonts

You can add custom fonts by uploading the font file as a static resource. Alternatively, you can reference a file that’s hosted externally.

## Upload Fonts as a Static Resource

To upload your custom font as a static resource and reference it within the head markup:

1.  In Setup, in the Quick Find box, enter `Static Resources`, and then select **Static Resources**.
2.  Click **New**, upload the file, and give the static resource a name. Keep a note of the resource name. If your site has public pages, select **Public** in the Cache Control setting. If you don’t make the font resource publicly available, the page uses the browser’s default font instead.

    ![Static Resource and set Cache Control to Public for guest users](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_font_new_static_resource.png)

3.  To add a reference to the font in your site’s head markup, return to Experience Builder, and click **Settings** | **Advanced** | **Edit Head Markup**.

    ![Head Markup from Settings > Advanced in Experience Builder](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_custom_font_edit_head_markup.png)

4.  Insert the `@font-face` declaration. For example:

    ```nolang
    <link rel="stylesheet" href="{ basePath }/assets/styles/dxp-styling-hooks.min.css?{ versionKey}" />
    <link rel="stylesheet" href="{ basePath }/assets/styles/dxp-slds-extensions.min.css?{ versionKey}" />
    
    <style>
       @font-face {
          font-family: 'myFirstFont';
          /* Replace myFonts with your resource name */
          src: url('{ basePath }/sfsites/c/resource/myFonts') format('woff');
       }
    </style>
    ```

    Salesforce automatically replaces the `` `{ basePath }` `` variable is with your site's base URL path at run time. For example:

    If your site URL is `` `https://mycompany.force.com/customerportal`, then `{ basePath }` `` resolves to `` `/customerportal` ``.

    The full font URL becomes: `` `https://mycompany.force.com/customerportal/sfsites/c/resource/MyFonts` ``.

    Always use `` `{ basePath }`  ``(with the curly braces and spaces) exactly as shown in the examples. Don't replace it with your site path.

    -   To reference a single font file, use the syntax `{ basePath }/sfsites/c/resource/STATIC_RESOURCE_NAME`.

        For example, if you upload a font file called `myFirstFont.woff` and name the resource MyFonts, the URL is `{ basePath }/sfsites/c/resource/MyFonts`.

        Where `STATIC_RESOURCE_NAME` is a variable.

    -   To reference a font file within a .zip file, include the folder structure, but omit the .zip file name. Use the syntax `{ basePath }/sfsites/c/resource/STATIC_RESOURCE_NAME/FONT_FOLDER/FONT_FILE`.

        For example, if you upload a file called `fonts.zip`, which contains `bold/myFirstFont.woff`, and you name the resource MyFonts, the URL is `{ basePath }/sfsites/c/resource/MyFonts/bold/myFirstFont.woff`.

        Where `STATIC_RESOURCE_NAME`, `FONT_FOLDER`, and `FONT_FILE` are variables.

5.  In the Text section of the Theme panel, click the Base Font Family dropdown list or the Font Family dropdown list for a specific text property, and select **Use Custom Font**.

    ![Text panel showing Base Font Family and Font Family dropdown lists](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_custom_font_picklist.png)

6.  Add the font family name that you entered in the Head Markup editor—for example, `myFirstFont`—and save your changes.

    ![Confirmation window for adding a custom font](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_custom_font_modal.png)


**tip:** LWR sites support WOFF2 (\`.woff2\`), WOFF (\`.woff\`), TrueType (\`.ttf\`), and OpenType (\`.otf\`).

Make sure that the font file format, for example, woff, matches your markup. Also make sure that your fallback values, such as Helvetica and sans-serif, are properly defined for your brand. To learn more, see [@font-face](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face).


## Example

When you upload a font as a Static Resource, declare it in Head Markup, and apply it in the Theme panel, use the following pattern:

`<style> @font-face { font-family: 'YourFontName'; src: url('{ basePath }/sfsites/c/resource/YourStaticResourceName') format('woff2'); font-weight: 400; }</style>`

If you have multiple font weights from a zip file, use the following pattern:

`<style> @font-face { font-family: 'BrandFont'; src: url('{ basePath }/sfsites/c/resource/CustomFonts/Regular.woff2') format('woff2'); font-weight: 400; } @font-face { font-family: 'BrandFont'; src: url('{ basePath }/sfsites/c/resource/CustomFonts/Bold.woff2') format('woff2'); font-weight: 700; }</style>`

Then enter: `BrandFont, Arial, sans-serif`. Don't forget to set Cache Control to Public for unauthenticated guest user access and always include fallback fonts.

## Use Externally Hosted Fonts

You can use fonts hosted outside Salesforce, such as [Google Fonts](https://fonts.google.com/). To access externally hosted files, update the Content Security Policy (CSP) for your org by adding the hosts to your list of trusted URLs. Otherwise, an error appears indicating that you don't have access to the resource.

For example, for Google Fonts, add:

-   `https://fonts.googleapis.com` to access the Google Fonts style sheet
-   `https://fonts.gstatic.com` to access fonts from Google Font

For details on how to add a Trusted URL with the required CSP directives, see [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5).

