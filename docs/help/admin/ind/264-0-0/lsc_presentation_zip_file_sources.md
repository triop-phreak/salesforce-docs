---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb28a91e4362f834913aafb956b333fbef63bb166b02c6d017357435838107f2
title: ZIP Files as Sources for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_zip_file_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_zip_file_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab1f8e13f2de452bc41d0c37ba4f2b00d60f2618fcd93afabd6cfed17651d2af
description: To use ZIP files as the source for Intelligent Content presentations, create a separate ZIP file for each page in the presentation. In each individual ZIP file, include the HTML content for the presentation page. In Life Sciences Customer Engagement, pages are grouped into presentations, and each page shows separately in the presentation player. Admins can also associate each presentation page with a product and a key message. Salesforce tracks presentation metrics for each page so that you can analyze and improve performance over time.
products:
  - Life Sciences
release: "264"
---
# ZIP Files as Sources for Presentations

To use ZIP files as the source for Intelligent Content presentations, create a separate ZIP file for each page in the presentation. In each individual ZIP file, include the HTML content for the presentation page. In Life Sciences Customer Engagement, pages are grouped into presentations, and each page shows separately in the presentation player. Admins can also associate each presentation page with a product and a key message. Salesforce tracks presentation metrics for each page so that you can analyze and improve performance over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Life Sciences Customer Engagement downloads presentations and pages, and the presentation player runs the HTML, CSS, and JavaScript code to show each page.

## Presentation Page Contents

In the ZIP file for each presentation page, include these items.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238384e80">Content</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238384e83">Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d238384e86">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e80 ">HTML files</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e83 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e86 ">
              <p>HTML files contain the code for each presentation page. </p>
              <p>For each HTML file name,
                use the format <samp class="filepath">XX_name.html</samp>, where XX is the slide number. In each ZIP
                file, start at slide 01, and increment sequentially for each additional slide.</p>
              <p style="margin-bottom:0;">In the
                HTML files, refer to CSS and JavaScript files for styles and actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e80 ">A JPEG file</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e83 ">Required</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e86 ">
              <p>JPEGs represent each slide’s thumbnail. </p>
              <p>For each JPEG file name, use the format
                <samp class="filepath">XX_thumbnail.jpg</samp>, where <code>XX</code> is the slide number that
                matches the corresponding HTML file. In each ZIP file, start at 01, and increment
                sequentially for each additional slide. Always use <code>thumbnail</code> after the slide
                number and <code>.jpg</code> as the extension.
              </p>
              <p style="margin-bottom:0;">Limit the thumbnail size to less
                than 3050 KB or 2.97 MB. The optimal resolution for each image is 328 by 232 pixels. For
                other resolutions, the image uses the Aspect Fill method.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Content" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e80 ">CSS and JavaScript files</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e83 ">Optional</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d238384e86 ">Static resources that the HTML files reference.</td>

          </tr>
        </tbody>
      </table>

## File Name Recommendations for ZIP Source Files

Follow these guidelines for ZIP file names. When admins upload presentation ZIP files to Life Sciences Customer Engagement, presentation pages are sorted alphabetically.

- Use the format XX\_name.zip for each page’s ZIP file name, where XX is the page number and name is a descriptive title. The page number can’t be longer than 2 characters. The descriptive title must contain at least 2 characters.
- Limit the file name size to 960 bytes or fewer.
- Valid characters are A–Z, a–z, and 0–9.
- HTML file names can’t include spaces.
- For presentations that admins upload in Life Sciences Customer Engagement:
    - These special characters are supported: -, ., \_, !, \*, ’, (, )
    - These special characters aren’t supported: /, \\, and combinations \`“ and \`”.
    - Avoid any other special characters.
- For presentations uploaded via the content management Connect API, special characters aren’t supported.
- File extensions are case-sensitive and must be in lowercase, for example, .jpg.
- Double-byte kana, katakana, and numbers are supported, but different operating systems can cause mutations.

## Content Recommendations for ZIP Source Files

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you create ZIP files on MacOS, the ZIP file can include a system folder. Make sure that you remove any system folders before admins upload ZIP files to Life Sciences Customer Engagement.

Follow these guidelines for presentation content in ZIP source files.

- Each presentation page ZIP file represents one page in the presentation player. Each ZIP file must contain at least one slide, including an HTML file and its corresponding JPEG thumbnail. File numbers don't continue across the presentation. In each ZIP file, start file numbering at 01, for example, use 01\_slide.html and 01\_thumbnail.jpg.
- When a presentation page ZIP file contains multiple slides, number the HTML files and their corresponding thumbnails sequentially within that ZIP. For example, use 01\_slide.html, 01\_thumbnail.jpg, 02\_slide.html, and 02\_thumbnail.jpg.
- Each HTML file must include a corresponding thumbnail.
- Thumbnails must be in JPEG format. PNG and GIF files aren’t supported.
- If one presentation page ZIP file contains more than 100 slides, we recommend creating separate page ZIP files for every set of 100 slides.
- Each presentation page ZIP file must be 1 GB or smaller.
- CSS and JavaScript files aren’t required in presentation page ZIP files.
- In each presentation page ZIP file, you can include multiple HTML, JPEG, CSS, and JavaScript files.
- HTML and JPEG files must be at the top level in each presentation page ZIP file. If you include multiple CSS and JavaScript files, you can create folders for these files.
- If you create a presentation as one HTML file and use `<div>` elements to represent each page, the content appears as a single presentation page in the presentation player.

## Add PDFs to Presentations

You can include PDF files in presentation page ZIP files and refer to the PDFs in a presentation page’s HTML code. This example presentation page HTML code includes a reference to a PDF.

```
<a href="dam/iselling/pdf/example.pdf">EXAMPLE PDF FILE</a>
```

## Add Videos to Presentations

You can include video files in presentation page ZIP files and refer to the videos in a presentation page’s HTML code. The video appears on that page in the presentation. The presentation player supports these video formats. In the HTML code, include the `type` attribute.

 
| Video Format | HTML Type Attribute |
| --- | --- |
| MP4 | "video/mp4" |
| MOV | "video/quicktime” |
| M4V | "video/x-m4v" |

This example presentation page HTML code includes a reference to an MP4 video file.

```
<video width="320" height="240" controls> <source src="./assets/movie.mp4" type="video/mp4"> Your browser does not support the video tag. </video>
```

## Use Videos for Remote Engagement

Videos are supported for remote sessions when your Salesforce org uses Twilio as the service provider. Embedded videos and animation can behave differently in the presentation player during remote sessions. To include animations, we recommend that you use HTML or JavaScript code instead.

## Link to External Content in Presentations

You can link to external web pages from the presentation page HTML code. Links to PDFs or external content open in a separate window. To link to an external web page, use this format.

```
<a href="https://www.google.com/">Google.com</a>
```

For details about the characters that you can include in URLs, see the RFC 3986 standard.

## Add More Content to Presentations

In presentation ZIP files, you can add more content as PDF files and use links to reference those files from any page in the presentation. To mark a PDF as additional context, add `isadditionalcontent_` as a prefix in the file name. To link to an additional content PDF file, use the `gotoSlide()` function.

When admins upload more content as part of a ZIP file presentation, the Additional Content checkbox is selected automatically on the presentation page record. Admins can also upload more PDFs as presentation source files when they upload or update presentations in bulk.

## Use Iframe in Presentations

You can use iframes in the presentation page HTML code. Scrolling is supported within the iframe. Life Sciences Customer Engagement supports these attributes.

- `allow`
- `height`
- `name`
- `sandbox`
- `src`
- `srcdoc`
- `width`

## Optimize ZIP File Performance on iPad

To make sure that presentations load quickly and perform well on iPads, follow these guidelines when you build presentation page ZIP files.

- Compress images before you add them to presentations.
- Avoid adding extensive JavaScript logic to each page, such as navigation bars, tabs, tooltips, and dropdown menus.
- Don’t use a content management system (CMS) to generate pages, as the CMS can add unnecessary code and slow down page load times.
- Divide complex pages into multiple simple pages. For example, if you have one page with horizontal or vertical tabs, create a separate page for each tab instead.
- Add a background, a simple image, or a color to the body tag that shows when the page is loading.
- Make sure that your users use supported mobile devices.

## Example HTML Page in ZIP File Presentations

This example HTML page lists all customers and prints their names.

```
<!DOCTYPE html>
<html>
    <head>
        <link type="text/css" rel ="stylesheet" href="media/css/style.css">
    </head>
    <body>
        <div id="screen-container">
        HELLO
            {{#customers}}  <!--this is a mustache loop -->
                <span id="doc_name" class="template">{{firstName }} {{ lastName }}</span>
            {{/customers}}
             ,<br/>DO YOU WANT TO START THE VISIT?</span>
        </div>
    </body>
</html>
```