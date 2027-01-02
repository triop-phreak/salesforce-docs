---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe9e3b46f159c103aa0d8fc8e96f3d4ed42b15e039cfd849186e53f44994d989
title: Add Web Images Dynamically to Worksheets
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/image_role.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/image_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fe96ab89df4e91e67b490fa3b125b0a5a2a88753e40cba2552fa292a208526d
description: Assign an image role to URL fields to add web images dynamically to worksheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Add Web Images Dynamically to Worksheets

At Tableau, we know that images are a powerful tool when analysing data. Imagine that you're looking at a viz of monthly shoe sales. The data is telling you that you sold more high heels than wedges, but you can't picture the difference in the two types of shoe. That's where Image Role comes in. You can dynamically add web images to your worksheets and use them in your headers to add visual detail.  
  
![Viz with images of shoes along with the shoe type and sales](/tableau/current/en-gb/public/desktop/en-gb/Img/imagerole_1.png)  

## Prepare your data source

Image Role can be assigned to discrete dimension fields that contain URLs that point to web images. To prepare your data, be sure that your image fields meet the requirements set by Tableau to be assigned an image role:

- Make sure your URLs navigate to .png, .jpeg, .jpg, .svg, .webp, .jfif, .ico, or .gif image files.
- Verify that each URL begins with http or https. If a transport protocol isn’t included, Tableau assumes https.
- Optimise the number of images used in your data set. Usually, you can load up to 500 images per field.
- Ensure that each image file is smaller than 200 kb.

**Note:** If you're using Tableau 23.1 or earlier, your URLs must navigate to image files with .jpg, .jpeg or .png file extensions.  
  
In Tableau 23.2 and later, .gif files are supported, but .gif **animations** will only show on Tableau Cloud and Tableau Server with a client-side render. In Tableau Desktop and Tableau Server with a server-side render, the .gif file will show as a static image.  
  
Depending on the complexity of your viz, Tableau may default to a server-side render, which limits the number of images to 100 per field. To learn more about complexity settings and server-side rendering, see [Configure Client-Side Rendering.](https://help.tableau.com/current/server/en-gb/browser_rendering.htm)

### Example data set:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: -1788px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Product Name</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Product Image URL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Product Sales</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flats</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/flats.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12,118</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">High Heels</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/highheels.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15,865</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Running Shoes</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/runningshoes.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14,200</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wedges</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">https://img.example.com/wedges.png</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">8,665</td></tr></tbody></table>

## Assign an image role to your URLs

After you’ve connected to your data source, you can assign an Image Role to your URLs from either the Data Source page or on the Data pane in a worksheet.

### From the Data Source page:

1. Locate the column that has image URLs.
2. Right-click (control-click on Mac) the icon on the top left of the column and select Image Role > URL.  
    The icon changes to an image icon, and your images are ready to use.  
      
    ![Data source option to assign an image role to URLs](/tableau/current/en-gb/public/desktop/en-gb/Img/imagerole_3.png)

### From a worksheet:

1. Open a new worksheet.
2. Locate a discrete dimension field that has image URLs.
3. Right-click (control-click on Mac) the dimension field and select Image Role > URL.  
    The icon changes to an image icon, and your images are ready to use.  
      
    ![Data pane option to assign an image role to data](/tableau/current/en-gb/public/desktop/en-gb/Img/imagerole_2.png)

## Add images to your visualisations

From your worksheet, drag the Image Role field onto the Rows or Columns shelf. You can now see images along with their associated data on your viz.  
  
![Create an image role in the data pane.](/tableau/current/en-gb/public/desktop/en-gb/Img/imagerole_addtoviz2.gif)

## Share your visualisations

You can export your workbooks with images and share them. Be sure that the images used in your vizzes are available to be viewed by everyone you share your vizzes with. For example, if you’re using images that are hosted on an internal server behind a firewall, be sure that everyone you share the viz with has sufficient permissions to access the images. In this example, users who view the viz while connected to the same server shouldn’t have any issues seeing the images. But users who export the viz to a PDF on a Tableau Cloud server may not be able to see the images.

If you export your workbook and your viewer attempts to open it in Tableau 2022.3 or earlier, your viewer won’t be able to see the images.

**Note:** It’s a best practice to always align an Image Role field with a text description to make the content accessible for screen readers and other accessibility software.

## Troubleshoot image connections

Sometimes images won't be displayed if you exceed the number of images allowed per field, have large image files on a complex viz or are viewing the viz on a mobile device. This section helps you troubleshoot those errors.

### None of the images are being displayed in my viz

There are too many images in the viz

Depending on the complexity of your viz, you can typically load 500 images per field. If you have a complex viz, it may default to server-side rendering. With server-side rendering, you can load 100 images per field.

If you get an error message that there are too many images in the viz, filter out images and try again.

Tableau couldn't access the images

If you receive broken image icons instead of your images, first confirm that you have sufficient permissions to view the images (or if, for example, they're behind a firewall). Tableau must be able to access the images, and the images can't require a separate authentication to view them.

If you're sure that you have permission to view the images and they're within the size requirements, check that web images are enabled on your settings page.

In Tableau Desktop:

1. From your workbook, click Help in the toolbar.
2. Select Settings and Performance > Set Dashboard Web View Security.
3. Make sure that Enable Web Page Objects and Web Images is ticked.

In Tableau Cloud:

1. From the home page, click Settings.
2. Under general, scroll down and locate Web Page Objects and Web Images.
3. Make sure that Enable Web Page Objects and Web Images is ticked.

### Some of the images aren't displaying in my viz

The image file is too large

Each image file must be smaller than 200 kb to render. Check your image file size and try again.

You're using an earlier version of Tableau

If you’re using Tableau 23.1 or earlier, only .png, .jpeg and .jpg image files are supported. Upgrade your version of Tableau or use a supported file type for the version of Tableau you're using.

The image URL must begin with http or https

Each image URL must begin with either http or https. Tableau doesn't currently support FTP/SMTP calls. Verify your URL format and try again.

The image file must be a URL

An Image Role can be assigned to only URLs that navigate to .png, .jpeg, or .jpg, .svg, .webp, .jfif, .ico, .bmp or .gif image files. Verify your URL format and try again.

The image file type isn’t supported

An Image Role can be assigned to only URLs that navigate to .png, .jpeg, or .jpg, .svg, .webp, .jfif, .ico, .bmp or .gif image files. Verify your URL format and try again.

If you’re using Tableau 23.1 or earlier, only .png, .jpeg and .jpg image files are supported. Upgrade your version of Tableau or use a supported file type for the version of Tableau you're using.  
In Tableau 23.2 and later, .gif files are supported, but .gif **animations** will only show on Tableau Cloud and Tableau Server with a client-side render. In Tableau Desktop and Tableau Server with a server-side render, the .gif file will show as a static image.  

The image file contains bad characters

An Image Role can't be assigned to URLs that have the following characters:

< > & \\ ^ '

or the following character sequences:

.. \\\\. \\r \\n \\t

Verify that your URL doesn't contain any of these characters or character sequences and try again.

### The images aren't being displayed outside of my worksheet

The images aren't displaying in Viz in Tooltip

Viz in Tooltip is processed with server-side rendering, which allows you to load up to 100 images per field. Verify that you have fewer than 100 images per field and try again.

For more about server and client-side rendering, see [Configure Client-Side Rendering.](https://help.tableau.com/current/server/en-gb/browser_rendering.htm)

For more about using Viz in Tooltip, see [Create Views in Tooltips (Viz in Tooltip).](https://help.tableau.com/current/pro/desktop/en-gb/viz_in_tooltip.htm)

The images aren't being displayed in View Thumbnail

View Thumbnail is processed with server-side rendering, which allows you to load up to 100 images per field. Verify that you have fewer than 100 images per field and try again.

For more about server and client-side rendering, see [Configure Client-Side Rendering.](https://help.tableau.com/current/server/en-gb/browser_rendering.htm)

The images aren't being displayed when I export my workbook

All exports and export-related features are processed with server-side rendering, which allows you to load up to 100 images per field. Verify that you have fewer than 100 images per field and try again.

The images aren't being displayed on a mobile device

Mobile devices have a lower complexity threshold than computers, so the processing is completed through server-side rendering, which allows you to load up to 100 images per field. Verify that you have fewer than 100 images per field and try again.

You can change the complexity settings on your mobile device. For more info on complexity thresholds, see [Configure the complexity threshold for computers and mobile devices.](https://help.tableau.com/current/server/en-gb/browser_rendering.htm#configure-the-complexity-threshold-for-computers-and-mobile-devices)