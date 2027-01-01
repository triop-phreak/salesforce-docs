---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 597f537d1fb74b59809b6756279f1c4b9791a64ff600a4f1e8bd810e7bfdbc32
title: Data Capture Flow Screen Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95beaa68e52e2717468f9f0da67d7ffbb3b37e88cd91b8478d59b681046d419
description: The screen components that you can add to Data Capture flows are simplified Lightning Web components. For ease of use, they have fewer properties than standard screen components.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Components

The screen components that you can add to Data Capture flows are simplified Lightning Web components. For ease of use, they have fewer properties than standard screen components.

Data Capture supports [conditional visibility](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_conditional_visibility.htm&language=en_US) and [global variables](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_global_variables.htm&language=en_US) for these screen components. See [Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_limitations.htm&release=264.0.0&type=5 "Learn more about Data Capture limitations and best practices.").

 
| Display Components | Description |
| --- | --- |
| [Display Text](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_display_text.htm&language=en_US) | Display information in a flow screen. |
| [Repeater](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_repeater.htm&language=en_US) | Collect information about multiple items of the same type on a screen with the Repeater component. To use the output of the component elsewhere in the flow, loop over the output and save the relevant data in a variable. Use the variable to build a list of records. See [Data Capture Limitations and Guidelines](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_limitations.htm&release=264.0.0&type=5). |
| [Section](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_section.htm&language=en_US) | Organize screen components and record fields to give your users a better experience. |

 
| InPUT Components | Description |
| --- | --- |
| [Address](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_address.htm&language=en_US) | Enter an address or latitude and longitude of a location. |
| [Checkbox](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_checkbox.htm&language=en_US) | Select one option. |
| [Checkbox Group](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_checkbox_group.htm&language=en_US) | Select multiple options. |
| [Counter](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_counter.htm&language=en_US) | Enter or select a number in a counter. |
| [Date](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_date.htm&language=en_US) | Select a date or date range. |
| [Date & Time](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_date_time.htm&language=en_US) | Select a date and a time. |
| [Email](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_email.htm&language=en_US) | Enter an email address. |
| [Long Text](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_long_text.htm&language=en_US) | Enter up to 1,000 characters. |
| [Lookup](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_lookup.htm&release=264.0.0&type=5 "Lets users search for and select one or more Salesforce records, even when working offline. For example, mobile workers can look up a contact and the flow can use the value to populate another field, such as the contact’s address. Alternatively, mobile workers can look up an asset, capture data about the asset in the form, and the flow can update the asset’s record with these details.") | Search for and select single or multiple Salesforce records. |
| [Matrix](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_matrix.htm&language=en_US) | Configure a set of questions (rows), with the same set of choices for the answers (columns). |
| [Name](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_name.htm&language=en_US) | Enter a person's name. |
| [Multiple Image Preview](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_multi_image.htm&release=264.0.0&type=5 "Lets users view a full gallery of related images directly in the form. They can view thumbnails, tap to expand them, and swipe through the images even when working offline. These images are related to a record, such as a work order. By linking the component to a record, the images you want to display can be uploaded to that record even after the form has been created.") | Preview a gallery of images. |
| [Numeric](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_number.htm&language=en_US) | Enter a number. |
| [Phone](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_phone.htm&language=en_US) | Enter a phone number. |
| [Picklist](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_picklist.htm&language=en_US) | Select values from lists you define. |
| [Radio Buttons](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_radio_buttons.htm&language=en_US) | Select one option. |
| [Short Text](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_short_text.htm&language=en_US) | Enter up to 255 characters. |
| [Signature](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_signature.htm&language=en_US) | Collect a signature. |
| [Single Image Preview](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_image_preview.htm&language=en_US) | View image files. |
| [Toggle](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_toggle.htm&language=en_US) | Flip a toggle. |
| [Upload File](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_upload_file.htm&language=en_US) | Upload and attach files to records. |
| [Upload Image](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_upload_image.htm&language=en_US) | Upload image files. |