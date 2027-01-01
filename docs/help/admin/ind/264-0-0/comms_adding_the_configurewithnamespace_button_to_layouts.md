---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d81a61ad2cc340f23ce99305f1a0f41de284ddf203b2c80d5907d2664d5e5f9
title: Adding the ConfigureWithNamespace Button to Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adding_the_configurewithnamespace_button_to_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adding_the_configurewithnamespace_button_to_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31e1b5892d645b590d553264c11ded7ea6ffed0fadf69915900609e022cc9af2
description: In Lightning mode, the ConfigureWithNamespace button has been added to the Order, Opportunity, and Quote layouts as a custom button by default. The Configure custom button no longer works. If upgrading from CME Winter ’19 to CME Summer ’19 or later, you can configure your own button to invoke CPQ using the Object Manager to add ConfigureWithNamepsace to the layout manually.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adding the ConfigureWithNamespace Button to Layouts

In Lightning mode, the ConfigureWithNamespace button has been added to the Order, Opportunity, and Quote layouts as a custom button by default. The **Configure** custom button no longer works. If upgrading from CME Winter ’19 to CME Summer ’19 or later, you can configure your own button to invoke CPQ using the Object Manager to add **ConfigureWithNamepsace** to the layout manually.

To add the **ConfigureWithNameSpace** button to a page layout:

1. In Lightning Experience, from Setup, in the **Quick Find** box, enter Object Manager.
2. Click **Object Manager**.
3. Click the object to which to add the button—**Opportunity**, **Order**, or **Quote**.
4. Click **Page Layouts**.
5. Click the page layout for your object record detail page, for example **Order (Vlocity Telecommunication Services) Layout**.
6. In the palette, click **Buttons**.
7. Drag the **ConfigureWithNameSpace** button from the palette to the Object **Detail**, **Custom Buttons** section.
8. Click **Save**.