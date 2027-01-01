---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fc101bec307bf472ac9a6de9bb6478e5ec346c7c718705e120c39e3516eb113
title: Add Dynamic Images to Messaging Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_components_images_dynamic.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_components_images_dynamic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47f17a568faa6c0ff48de00e08af88fceb57efa507009dabaeccbad3b85212df
description: If you want a messaging component to show different images depending on the situation, define the images in the Messaging Component Builder by using parameters or sObject formulas. Adding dynamic images to messaging components is more advanced than adding static images, but it’s an effective way to personalize messages sent to customers.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add Dynamic Images to Messaging Components

If you want a messaging component to show different images depending on the situation, define the images in the Messaging Component Builder by using parameters or sObject formulas. Adding dynamic images to messaging components is more advanced than adding static images, but it’s an effective way to personalize messages sent to customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_components_images_dynamic__d447e766"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_components_images_dynamic__d447e766" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
              LINE, and Bring Your Own Channel</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34290e98">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34290e98 ">To create messaging components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34290e98 ">
              <p>Customize Application AND View Setup and Configuration </p>
              <p>OR</p>
              <p style="margin-bottom:0;">System
                Administrator </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34290e98 ">To send and receive messages in Messaging:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34290e98 ">Messaging Agent</td>

          </tr>
        </tbody>
      </table>

When a service rep or bot sends a messaging component with dynamic images, Salesforce provides the right images based on parameters that you set. For example, in a list of the customer’s three most recently purchased products, show an image of each product next to the product name. Or in an enhanced link messaging component, show a URL and image that vary depending on the season or the end user’s location.

Images can be provided as Image ID parameters or URL parameters, depending on how your image is stored in Salesforce. Alternatively, define images using an sObject formula.

## Provide Images via an Image ID Parameter

Here are the high-level steps to add dynamic images to messaging components with image ID parameters.

![Steps to add dynamic images: Create messaging component, add component formats, upload images, create custom parameter to provide image, set component format properties to reference parameter, create flow, add flow to Service Console, and agent runs flow to send component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/images_params_1.png)

Let’s walk through these steps to create an enhanced link messaging component with a dynamic image.

1. Create the messaging component in Setup.
    1. From Setup, enter Messaging Components in the Quick Find box, and then select **Messaging Components**.
    2. Click **New Component**.
    3. Complete the flow to create your enhanced link. Because an image is required, upload a generic image.
        
        When the component is created, the Messaging Component Builder opens.
2. Add one or more [supported formats](https://help.salesforce.com/s/articleView?id=service.messaging_component_formats.htm&release=264.0.0&type=5 "With messaging components, you can send structured content such as questions with options in enhanced Messaging channels and Enhanced Chat. Learn the purpose, format, and setup process of each component type.") to the component.
    1. From the Details tab in the Messaging Component Builder, click **Add Format** and select a format, such as Rich Link.
    2. For each format that you add, click its name in the navigation menu and check the properties pane to see how many images you can include. Look for properties with “Image” in the title. The Rich Link format has one image property.
        
        ![Rich Link format with Image Configuration property highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/images_params_2.png)
3. In a separate browser tab, prepare the images that you plan to use in your messaging component. Upload them as files or assets, or store them in a custom field that contains a URL leading to the image.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)
    
    Tip If you save the images as files or assets, perform a query from the Salesforce Developer Console to gather the image ID of the associated ContentVersion or ContentAsset record. You can then reference this ID in your flow. ContentVersion IDs start with `069`, while ContentAsset IDs start with `03S`. In this example ContentVersion URL, the ID is 0691Q00000YOjliQAD: `https://yourwebsite.com/lightning/r/0691Q00000YOjliQAD/view`.
4. Back in the Messaging Component Builder, create a custom parameter to provide the link image.
    1. From the Parameters tab, click **New** in the Custom Parameters section.
        
        You can add up to 5 custom parameters.
    2. Enter a name and API name, and select **ImageId** as the type.
    3. Select **Required** if the parameter must be provided for the component to be sent.
        
        The flow to insert the component fails if it doesn’t provide this parameter.
    4. Leave **List** deselected. Image parameters can’t be lists.
        
        ![Parameters tab with custom parameters highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/images_params_4.png)
5. Update each format’s image properties to use image parameters.
    1. Click a format name in the navigation menu, such as Rich Link.
    2. For each image property, select the **Parameters** type and select an image parameter. If you don’t want to include an image, leave the type as None.
        
        ![Image Configuration property with Parameters type and an image parameter selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/images_params_5.png)
6. On the Flows page in Setup, create a screen flow that service reps can run to send the messaging component to a customer. While flows are highly customizable, refer to these steps for guidance.
    1. Create a text variable named recordId and make it available for input. This resource stores the ID of the messaging session.
    2. Create a second text variable named imageId and make it available for input. This resource stores the ID of the image asset.
    3. Add a screen containing an Enhanced Message component.
    4. In the inputs section of the Enhanced Message component, enter your recordId variable as the Messaging Session ID and select the messaging component.
    5. In the custom parameters section of the Enhanced Message component, select the custom imageId parameter and imageId variable.
        
        ![Enhanced Message component in a flow with Configure Custom Parameters section highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/images_params_6.png)
    6. Add other flow logic to define when a particular image is used. For example, use a decision element paired with assignment elements to populate the imageId variable with a specific ContentVersion ID based on the user’s location. Or, add a Get Records screen that retrieves a ContentVersion or ContentAsset record matching your criteria.
    7. Save, debug, and activate your flow.
7. Add the flow to your Messaging Session page layout. See [Add Messaging to the Service Console](https://help.salesforce.com/s/articleView?id=service.livemessage_create_console_app.htm&release=264.0.0&type=5 "Configure the Service Console to put all messaging tools at your team's fingertips. Add Omni-Channel, customize the Messaging Session page layout, and make the Send Message global action available. Optionally, customize the Enhanced Conversation component and add messaging components to the Service Console.").
8. To send the messaging component in a messaging session with its images populated, the service rep runs the flow in the Service Console.

## Provide Images via a MESSAGINGIMAGE Formula

On some image properties on messaging component formats, the Type field on the image property doesn’t show Parameter as an option. In these properties, you can instead provide the image dynamically with a `MESSAGINGIMAGE` formula. 

A `MESSAGINGIMAGE` formula transforms an image URL into an image in a messaging component. It contains two parameters.

- The `imageUrl` parameter defines the custom object field containing the image URL.
- The `mimeType` parameter defines the content type, such as jpeg, jpg, or png.

The formula takes this format: `MESSAGINGIMAGE(imageUrl, mimeType)`. Here’s a simple example formula from an image property on the List Selector format: `MESSAGINGIMAGE(Image__c, “image/jpeg”)`

![Image Configuration option with type Formula and the example formula provided](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/images_formula_1.png)

The button text is provided via a standard parameter, shown in the Button Configuration section. The accompanying flow can then define which records are shown as list options, while the `MessagingImage` formula transforms each record’s image URL into the image shown with the list option.