---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8047b25e19547ae330a227fec6af5d46031130427c299231543cbd12a7b62c20
title: Steps (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8d8100e0a4b9a8a173d402904cb2c76f08550a0520fe7ab13fca4a2306035fa
description: For the managed package runtime, each Step element in an Omniscript presents a page to the user that prompts for input or displays information. For navigation, all Steps except the first have a Next button, and all except the last have a Previous button.
products:
  - Omnistudio
release: "264"
---
# Steps (Managed Package)

For the managed package runtime, each Step element in an Omniscript presents a page to the user that prompts for input or displays information. For navigation, all Steps except the first have a Next button, and all except the last have a Previous button.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

You can drag any Omniscript element into a Step except a child Omniscript or another Step. An action element in a Step renders as a button that performs the action when clicked.

Whether fields are required or validated isn't set at the Step level, but in the properties for the elements within the Step. However, if a required field has no value or a field fails validation, the user can't proceed to the next Step.

## Step Properties

Steps have the common properties **Name** and **Field Label**, plus Knowledge Options, Error Messages, Messaging Framework properties, and the Conditional View property **Show Element If True**.

The following table describes general properties unique to Step elements. All these properties are optional.

 
| Property | Description |
| --- | --- |
| Chart Label | Label for the Step in the Step Chart, which lists all the Steps and shows which Step the user is in. If no Chart Label is specified, the Field Label is used. |
| Instruction | Explains to the user what to do in the Step. Supports merge fields, rich text, and images. |
| Allow Save for Later | Displays the **Save for later** button on the page if checked, which is the default. |

The following table describes Button Properties for Step elements. All these properties are optional.

 
| Property | Description |
| --- | --- |
| Previous Label | Label for the Previous button. The default is Previous. |
| Next Label | Label for the Next button. The default is Next. You can change it to a value such as Add to Cart or Place Order. |
| Previous Width, Next Width | Width of the button on the page, with a range of 1-12. The default is 3. |
| Save Label | Label for the Save for Later button. The default is Save for later. |
| Save Message | Label for the Save for Later confirmation prompt. The default is Are you sure you want to save it for later? |