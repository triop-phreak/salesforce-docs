---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ea8a556b699718d37e49555c34ca26593d823ca2e35623ba328b52d26a563f
title: Third-Party App Launch Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/third_party_app_launch_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.third_party_app_launch_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eab29529d98f39efb57b2cd74839a7b80da5ed56d8946a1e6bb9b9c49c2e812
description: Create buttons on the display record pages of the Consumer Goods offline mobile app to open third-party apps. When sales reps open other apps along with the CG offline mobile app on their mobile device, they can handle multiple business processes simultaneously. This capability improves their productivity and efficiency. Create business logic methods to determine the button’s visibility and to ensure that you open the desired app. Create an event handler for the button click event and test the results on a mobile device.
products:
  - Consumer Goods
release: "264"
---
# Third-Party App Launch Button

Create buttons on the display record pages of the Consumer Goods offline mobile app to open third-party apps. When sales reps open other apps along with the CG offline mobile app on their mobile device, they can handle multiple business processes simultaneously. This capability improves their productivity and efficiency. Create business logic methods to determine the button’s visibility and to ensure that you open the desired app. Create an event handler for the button click event and test the results on a mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Salesforce developers implement communication with other allowlisted apps through deep links. You can pass relevant parameters from the Consumer Goods offline mobile app to other third-party apps by using deep links. The third-party apps use the data for the downstream process. Some backend processes are triggered when a sales rep taps a button to open third-party apps from the Consumer Goods offline mobile app.

![The backend processes that occur when a sales rep taps a button on the Consumer Goods offline mobile app to open a third-party app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_cloud_ui_plugins_and_app_to_app.png)

## View

The new button creates an event that ensures sales reps view the button on the app UI. The display process handles the event and the event’s visibility is bound to a business object method.

## Controller

The controller handles the button event and calls the method to open the third-party app.

## Model

The model determines if an account is specified and invokes the framework method to open the third-party app.

- **[Add a Button to Launch Google Maps](https://help.salesforce.com/s/articleView?id=ind.add_a_button_to_launch_google_maps.htm&release=264.0.0&type=5)**  
    Create a button on the Display Detail screen in the Consumer Goods offline mobile app to open Google Maps.
- **[Configure Button Visibility Settings](https://help.salesforce.com/s/articleView?id=ind.configure_button_visibility_settings.htm&release=264.0.0&type=5)**  
    In the Consumer Goods Cloud offline mobile app, create a business logic method to display the button that launches the third-party app. This method ensures that sales reps can view the button on the UI when they log in to the app.
- **[Add a Method to Launch Google Maps](https://help.salesforce.com/s/articleView?id=ind.add_a_method_to_launch_google_maps.htm&release=264.0.0&type=5)**  
    In your Consumer Goods Modeler workspace, add a method to the Display module to launch a third-party app from the Consumer Goods offline mobile app. Sales reps can tap the maps app launch button in CG offline mobile app to launch apps such as Google Maps. Customize the business logic method to pass the latitude and longitude parameters, so that sales reps navigate to the correct coordinates.
- **[Configure the Launch Button Click Event](https://help.salesforce.com/s/articleView?id=ind.configure_the_button_click_event.htm&release=264.0.0&type=5)**  
    In the Modeler workspace, create an event handler to handle the maps app launch button click event. The Google Maps app opens when a sales rep taps the launch button on a product display record page in the Consumer Goods Cloud offline mobile app. This UI action is known as an event.
- **[Test the Maps App Launch Button](https://help.salesforce.com/s/articleView?id=ind.test_the_button.htm&release=264.0.0&type=5)**  
    Test the button to open third-party apps on a mobile device. Check if Google Maps opens and shows the navigation to the customer’s location when you click the button in Consumer Goods Cloud offline mobile app.

#### See Also

- [Create a Deployment Package](https://help.salesforce.com/s/articleView?id=sf.se_task_create_deployment_package.htm&type=5&language=en_US)
- [Allowlisted Third-Party Apps](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_uri_allowlist.htm&type=5&language=en_US)