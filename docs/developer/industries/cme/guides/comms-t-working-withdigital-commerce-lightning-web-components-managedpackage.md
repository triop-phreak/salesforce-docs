---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f60da25a4b7f73692e7b52025013661a9745b1b9dbc0b7413a13215483d7ec0c
title: Working With Digital Commerce Lightning Web Components in a Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-working-withdigital-commerce-lightning-web-components-managedpackage.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-working-withdigital-commerce-lightning-web-components-managedpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb17150b9f515244f7aee04ddb23e633e30918d0089d8c82783a929a5a7450c1
products:
  - Industry Solutions
---
# Working With Digital Commerce Lightning Web Components in a Managed Package

When using Digital Commerce Lightning Web Components (LWCs) in a managed package, you cannot display or read the source code, nor can you directly edit or change the HTML, CSS, or JavaScript. However, several options are available for developers to customize code by following the instructions below.

## Changing the Theme or the CSS

You can modify the theme or the CSS if you use the Newport Design System (NDS) library to contain the definitions of all of your CSS classes. You can get the source code from the [NDS Github repository](https://github.com/vlocityinc/newport-design-system), and you can also see an [example of NDS](https://newport.vlocinternal.com/?path=/story/docs--introduction-to-newport). To change the theme, you can change the CSS class definition at one location and all LWCs that use HTML with that CSS class name will change.

You can generate updated NDS files using the following command. Then, upload the file as a static resource to your org:

```nolang
npm run build
```

After uploading the file as a static resource, configure your Custom Settings with the static resource URL. Refer to the following figures:

![Code sample - Configure your Custom Settings with the static resource URL](https://developer.salesforce.com/docs/media/sdk_chg_theme_45d6f362171fd4ddf7fab67c74b22a73.png)

![Configure your Custom Settings with the static resource URL](https://developer.salesforce.com/docs/media/sdk_chg_theme_1.png)

## Replacing or Overriding the LWC HTML Template

You can replace or override the HTML template provided that the LWC meta.xml file contains the following command (which is already done for all Digital Commerce LWC managed packages):

```nolang
isExposed=true
```

Because isExposed=true is set, you can extend the LWC class (using object-oriented inheritance) and replace the original template with your own template.

![Code sample - Replace or override the LWC HTML template](https://developer.salesforce.com/docs/media/sdk_replace_lwc.png)

## Modifying a Small Portion of the LWC HTML Template

You can modify a select portion of the LWC HTML template without replacing all of the HTML.

Because isExposed=true in the meta.xml file, you can use placeholders in the original HTML source, called slots, and replace the placeholder code with your own HTML modifications. Slots are documented in the reference section.

![Code sample - Modify a small portion of the LWC HTML template](https://developer.salesforce.com/docs/media/sdk_modiry_portion.png)

## Replacing or Overriding LWC css if not using an NDS library

Using object-oriented inheritance, you can extend the LWC class and override the LWC css file. Refer to the following figures.

![Replace or override LWC css if not using an NDS library](https://developer.salesforce.com/docs/media/sdk_replace_css.png)

![Replace or override LWC css if not using an NDS library - results](https://developer.salesforce.com/docs/media/sdk_replace_css_1.png)

## Overriding a Specific LWC JavaScript Method

You can replace or override a specific Digital Commerce Lightning Web Component JavaScript method. You can then extend (using object-oriented inheritance) the LWC class and override the particular JavaScript method. All Javascript methods are documented in the reference documentation.

![Code sample - Override a specific LWC JavaScript method](https://developer.salesforce.com/docs/media/sdk_override_js.png)

## Configuring the SDK used by All Digital Commerce LWCs

You can configure the SDK used by all Digital Commerce Lightning Web Components. You can extend (using object-oriented inheritance) the getDigitalCommerceSDKInstance() LWC class and override the JavaScript method that initializes the SDK. You can then configure the SDK before it is used.

![Code sample - Configure the SDK used by all Digital Commerce LWCs](https://developer.salesforce.com/docs/media/sdk_configure_sdk_used.png)

## Reading the LWC HTML Source Code

Although the Digital Commerce Lightning Web Component HTML is hidden, you can view the code in the zip file stored in the VPL library.

![Code sample - Read the LWC HTML source code](https://developer.salesforce.com/docs/media/sdk_read_html.png)

## Reading the LWC CSS

All Digital Commerce CSS files are stored in an NDS library, which you can download from [https://github.com/vlocityinc/newport-design-system/blob/master/README.md](https://github.com/vlocityinc/newport-design-system/blob/master/README.md).

![Code sample - Read the LWC CSS](https://developer.salesforce.com/docs/media/sdk_chg_theme_45d6f362171fd4ddf7fab67c74b22a73.png)

## Reading the LWC JavaScript

Before customizing the JavaScript methods, you should first review the technical documentation, which lists and describes all of the LWC methods. For information about a particular method, you can examine the code using the Chrome inspector. The modules are listed by LWC name in the source tab of the code inspector.

![Code sample - Read the LWC JavaScript](https://developer.salesforce.com/docs/media/sdk_customize_js.png)
