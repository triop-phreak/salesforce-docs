---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa0a31acd491d0997be247a90bda8f0cf0a0b142086826043ac9afca68fed2d
title: Add Namespace to Images on Header Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_namespace_to_images_on_header_components_649816.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_namespace_to_images_on_header_components_649816.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58589b587d6281ed558042a695ffb07e1b4e719cdad4418f203ba53b91564667
description: "For components that include background images, such as Policyholder site Header components, you need to add your namespace to the FlexCard to make the images show up. Here's how:"
products:
  - Insurance
release: "264"
---
# Add Namespace to Images on Header Components

For components that include background images, such as Policyholder site Header components, you need to add your namespace to the FlexCard to make the images show up. Here's how:

1. On the FlexCard, click **Deactivate**.
2. Select the **Block** element that contains the image.
3. On the right pane, click **Style**.
4. Scroll down to the **Appearance** section and go to the **Background Image Url** field.
    
    The URL for the image looks something like this:
    
    .../.../.../resource/InsNewportPortalImages/insHomeHeaderDesktop.png
5. Add the namespace of your org to the URL.
    
    For example:
    
    .../.../.../resource/vlocity\_ins\_\_InsNewportPortalImages/insHomeHeaderDesktop.png

As the card activates, a message tells you that the system is compiling an LWC.

This is the LWC you replace the out-of-the-box LWC with in the Experience builder, so that users can take advantage of your customizations.