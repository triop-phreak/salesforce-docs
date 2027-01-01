---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c867b01540adbbb0a9b437dce2292d3d9726aaa6b3641537d3c2cf52b5f1dbd
title: Use Standard and Custom Icons to Share Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_use_icons_to_share_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_use_icons_to_share_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aec64a57b885da9b71028c7e4340d34fe881eb715f0f6b2eb9dc6c0a3697125
description: Social Forward uses a default set of icons to represent the social networks supported within Email Studio. You can alter the appearence of icons to call attention to a section, such as changing the size or color of the icon. You can also alter the icon to better fit the design of your email. These steps allow you to change the icons used in Social Forward in a specific message without alterting the default icons.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Use Standard and Custom Icons to Share Content

Social Forward uses a default set of icons to represent the social networks supported within Email Studio. You can alter the appearence of icons to call attention to a section, such as changing the size or color of the icon. You can also alter the icon to better fit the design of your email. These steps allow you to change the icons used in Social Forward in a specific message without alterting the default icons.

This task require familiarity with HTML and AMPscript to make full use of the Social Forward section.

1. Begin your email in Email Studio using a template or by revising an existing email.
2. Click a content box and select Create Content.
3. Choose an HTML content box and click Next.
4. Click the Insert menu and select the Social Forward Area... option.
5. Enter the Shared Content Slot name, Title, and Description. Choose a CSS stylesheet if you wish. Click OKwhen you're finished.
6. Paste either the Standard Icon or the Custom Icon Base HTML Mark-up inside the two HTML region tags. You can find that code in the appropriate section below.
7. Paste the Social Specific HTML Mark-up wherever you want the icon to be located. We recommend placing it as close to the content to be shared as possible for best results, but you can locate the code anywhere in the email. Make sure the content slot name matches in the region tags and the code.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example

This example shows a standard email using content boxes to share content with a standard Facebook icon:

The Base HTML Mark-Up contains the general content in the box:

```html
<p>Standard Facebook Icon</p>
<table cellspacing="0" cellpadding="0" align="left">
    <tbody>
        <tr>
            <td align="right"><a href="https://example.com" conversion="false" title="" alias="">Share this link using the Facebook icon!</a></td>
        </tr>
    </tbody>
</table>
<p>This link takes you to Example.com.</p>
```

The Social Specific HTML Mark-Up contains the content specific to sharing the content in the box. Make sure the content slot name in the GetSocialPublishURL() function matches the name you gave your content slot in the Create Your Email steps.

```html
<p><a href="%%=GetSocialPublishURL('1','StandardFacebookShare')=%%" alias="Social Forward to Facebook" title="Publish to Facebook"><img src="http://image.preview.exacttarget.com/lib/ffcf14/m/1/social_default_facebook_icon.jpg" border="0" alt="Facebook" title="Facebook"></a></p>
```

This example shows a standard email using content boxes to share content with a custom Facebook icon.

The Base HTML Mark-Up contains the general content in the box.

```html
<p>Custom Facebook Icon</p>
    <table cellspacing="0" cellpadding="0" align="left">
        <tbody>
            <tr>
                <td align="right"><a href="https://example.com" conversion="false" title="" alias="">Share this link using the Facebook icon!</a></td>
            </tr>
        </tbody>
    </table>
<p>This link takes you to Example.com.</p>
```

The Social Specific HTML Mark-Up contains the content specific to sharing the content in the box. The difference between this Mark-Up and the Standard Icon Social Specific Mark-Up is the URL specified in the img src="" tag. Make sure the content slot name in the GetSocialPublishURL() function matches the name you gave your content slot in the Create Your Email steps.

`<p><a href="https://help.salesforce.com/s/%%=GetSocialPublishURL('1','CustomFacebookShare')=%%" alias="Social Forward to Facebook" title="Publish to Facebook"><img src="http://image.preview.exacttarget.com/lib/ff66157875/m/1/facebook-alt.png" border="0" alt="Facebook" title="Facebook"></a></p>`