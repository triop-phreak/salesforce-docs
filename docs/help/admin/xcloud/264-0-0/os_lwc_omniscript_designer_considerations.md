---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63b0c4ce1c8662558a1a8ff7727a35668fa17ee0199112d28d0a3ca2d744b5f0
title: LWC Omniscript Designer Considerations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_lwc_omniscript_designer_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_omniscript_designer_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecfa47910140f6f25277586afc4d374221cd34c95c40cb280a3a7804710a7009
description: For the managed package runtime, the Vlocity LWC Omniscript Designer does not support all of the elements, functionality, and deployment options available in the Classic Omniscript Designer.
products:
  - Omnistudio
release: "264"
---
# LWC Omniscript Designer Considerations (Managed Package)

For the managed package runtime, the Vlocity LWC Omniscript Designer does not support all of the elements, functionality, and deployment options available in the Classic Omniscript Designer.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For information on new features and enhancements exclusive to the LWC Omniscript Designer, and newly supported elements and properties, see [LWC Omniscript Designer Changes and Enhancements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_omniscript_designer_changes_and_enhancements.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with the Vlocity Insurance and Health Spring '20, the Vlocity LWC Omniscript Designer includes new features and changes to existing features.").

## Considerations for Vlocity Insurance and Health Summer '20

These elements, properties, and functionalities are not supported in Vlocity Insurance and Health Summer '20.

## Unsupported Functionality

- Copy individual Data JSON nodes in Preview
- Delete
- [Testing additional data when in Preview](https://help.salesforce.com/s/articleView?id=xcloud.os_test_angular_omniscript_data_in_the_omniscript_data_panel.htm&release=264.0.0&type=5 "For the managed package runtime, test data while previewing an Angular Omniscript by using the Omniscript Data panel.")
- Close or open all steps
- Select Elements do not highlight dropdown items on keystroke

## Considerations for Vlocity Insurance and Health Spring '20

These elements, properties, and functionalities are not supported in Vlocity Insurance and Health Spring '20 .

## Unsupported Elements

- Set Errors - Available beginning with Vlocity Insurance and Health Summer '20.
- Matrix Action - Available beginning with Vlocity Insurance and Health Summer '20.

## Unsupported Properties

- [Edit Block New LWC Component Override](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_edit_block_new_lwc.htm&release=264.0.0&type=5 "For the managed package runtime, customize an LWC Edit Block's new entry card by extending the Edit Block New LWC. Exclusive to the Card edit mode, the Edit Block New LWC overrides the new entry card.") - Available beginning with Vlocity Insurance and Health Summer '20
- [Edit Block Label LWC Component Override](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_edit_block_label_lwc.htm&release=264.0.0&type=5 "For the managed package runtime, customize an LWC Edit Block's Label for the Cards and Long Cards edit modes by extending the Edit Block Label LWC. Exclusive to Cards and Long Cards edit mode, the Edit Block Label LWC overrides the original labels, including global actions.") - Available beginning with Vlocity Insurance and Health Summer '20
- [Edit Block's SObject Mapping](https://help.salesforce.com/s/articleView?id=xcloud.os_display_sprites_in_edit_block.htm&release=264.0.0&type=5 "For the managed package runtime, display Sprites to indicate information about an Edit Block record entry using the Default Svg Sprite and Default Svg Icon properties. For example, a User icon can indicate if the entry is a Contact record. Omnistudio supports the Lightning Design System icons. To dynamically display different sprites, map values of the SVG Controlling Element to SLDS icons in the SVG Controlling Element Map.") - Available beginning with Vlocity Insurance and Health Summer '20
- Cancel Options. See [Enable and Configure Cancel Functionality in an LWC Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_and_configure_cancel_functionality_in_an_lwc_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, navigate users to different Salesforce experiences after canceling an Omniscript by configuring cancel options.") - Available beginning with Vlocity Insurance and Health Summer '20.

## Unsupported Functionality

- [Multi-language Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, allow a single Omniscript to run in multiple languages using Salesforce custom labels.") - Available beginning with Vlocity Insurance and Health Summer '20
- Copy Individual Data JSON nodes in Preview
- SEO - Available beginning with Vlocity Insurance and Health Summer '20
- Delete
- Export - Available beginning with Vlocity Insurance and Health Summer '20
- [Testing additional data when in Preview](https://help.salesforce.com/s/articleView?id=xcloud.os_test_angular_omniscript_data_in_the_omniscript_data_panel.htm&release=264.0.0&type=5 "For the managed package runtime, test data while previewing an Angular Omniscript by using the Omniscript Data panel.")
- Full-Width Preview - Available beginning with Vlocity Insurance and Health Summer '20
- Close or open all steps
- Select Elements do not highlight dropdown items on keystroke

## Permanently Unsupported

These functionalities, elements, and properties in Vlocity Insurance and Health Spring '20 and future releases.

- Review Action
- Post to Object Action
- Submit Action
- Done Action
- Persistent Component
- [Available For Prefill When Hidden](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.") (Prefilled by default)