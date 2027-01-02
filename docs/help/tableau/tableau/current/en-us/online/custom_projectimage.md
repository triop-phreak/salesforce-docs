---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc3726d2cd956899d8c05d6eb58680be6d89712bdc6e9cdcd3e4b1d983bc2139
title: Add a Project Image
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/custom_projectimage.md
canonical_url: https://help.tableau.com/current/online/en-us/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9982e5918ee441f11cca7b535d3613c8a0b009f5939ec08188c9056b80da1870
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Skip to main content](#main-content)

# Add a Project Image

To help distinguish projects you manage on Tableau Cloud (and help your users find them), you can add an image that appears in the thumbnail. Your image must meet the following requirements:

- The image must be accessible using HTTPS protocol. Shared network directory and related protocols (UNC, SMB, AFP, NFS, etc) are not supported. HTTP protocol for project images is not supported by Google Chrome.
- All users who access the project must have, at a minimum, "read-only" permission on the target image.
- The image must be common internet format: .jpg, png, or gif.

![Custom Explore page with projects sorted into IT, Development, Customer Solutions, and Statistics.](/tableau/current/en-us/online/en-us/Img/custom_projectimage.png)

## Set a project image

1. Sign in to a site on Tableau Cloud. In the list of Top-level Projects you have access to, select or navigate to the project you want to update. In this example, we'll add an image to the Statistics project folder.
    
    If you're not sure where to find a child project, use the Explore drop-down list and select All Projects.
2. Click the Details icon (i), to open the Project details dialog box, and then click Edit.
    
    ![Project detail page showing owner, created date, and options to edit, change owner, and delete project.](/tableau/current/en-us/online/en-us/Img/custom_projectimage_2.png)
3. In the About field, you can enter a description for your project (optional), for example "Global and US statistics." At the end of the project description, add the URL for your image using the following syntax:
    
    `!http://www.example.com/image.png!`
    
    ![Project detail page showing global and US statistics with options for project details and editing.](/tableau/current/en-us/online/en-us/Img/custom_projectimage_3.png)
    
    Select Show formatting hints to see how you can format description text.
    
    **Note:** Images embedded in project descriptions cannot be resized or positioned. Recommended size is (300 x 184 pixels). Images that are not 300 x 184 pixels may be stretched, shrunk, or cropped to fit the width of the thumbnail. In addition, they must be added at the end of the project description and be enclosed in **!** (exclamation marks), otherwise they will not be displayed as the thumbnail.
4. Click Save.
    
    ![Custom Explore page with projects sorted into IT, Development, Customer Solutions, and Statistics.](/tableau/current/en-us/online/en-us/Img/custom_projectimage_4.png)