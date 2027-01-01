---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8597d62e144e7e1c396cd60cb00cf3c24f0174bdb8b47bbd76bab033b9fc0e8
title: Set a Favicon.ico for a B2C Commerce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_a_favicon.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_a_favicon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff2f2968755e51bdb57217d604346db4ae7070dde2383cf02a7c953fd4cafd50
description: A favicon.ico in B2C Commerce, also known as a shortcut icon, website icon, tab icon, URL icon, or bookmark icon, is a file containing one or more small icons, associated with a particular website or web page. Use a favicon.ico to represent your site in the browser's address bar, next to the site's name in a list of bookmarks, and in the browser's tab.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set a Favicon.ico for a B2C Commerce Site

A favicon.ico in B2C Commerce, also known as a shortcut icon, website icon, tab icon, URL icon, or bookmark icon, is a file containing one or more small icons, associated with a particular website or web page. Use a favicon.ico to represent your site in the browser's address bar, next to the site's name in a list of bookmarks, and in the browser's tab.

Sites provide their favicon.ico in two places, and a client can decide to use either.

- URL specified in HTML, in a <link> tag within the <head> tag - potentially more than one (since 2010)
- Served from the root directory. For example, https://www.site.com/favicon.ico (since 1999)

B2C Commerce doesn't serve custom files from the root directory. To use a favicon.ico on your site, B2C Commerce places the file you specify in your cartridge's directory. That file becomes the default favicon.ico.

1. To set a favicon.ico in B2C Commerce, place your favicon.ico file in a cartridge at this location. `*/cartridge/static/default/images/favicon.ico`
2. Make sure the file is found in the site's cartridge path and activate the code version.
    
    The file is now served at the site's root directory as the default icon.

The Salesforce Reference Architecture (SFRA) (Storefront Reference Architecture) reference site implements <head> meta tags but not the well-known favicon.ico served from the root. A custom implementation does both.