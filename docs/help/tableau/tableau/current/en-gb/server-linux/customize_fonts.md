---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 037b6f93a09dbe13474c795e7417f92024badb10ad15bba2e7c472f67ef481b8
title: Use Custom Fonts in Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebadf8124e506b16f43e1c8e3841fe0c6fa40391bd8d9b00aef8c2dee2506982
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Skip to main content](#main-content)

# Use Custom Fonts in Tableau Server

You can use custom fonts with Tableau Server. When you do this the safest way to guarantee that users have the experience you intend is to keep the following in mind:

\-- The fonts need to be installed on the computer where Tableau Server is running. After installing the fonts, restart Tableau Server to use the new fonts.
- The fonts need to be installed on any client computers that will connect to Tableau Server. You need to have the fonts installed locally in order for your browser to properly display them.
- As a best practice, use "web safe" fonts that are installed by default on all major browsers. This increases the likelihood that the fonts will display properly on client machines.
- Different browsers render the same fonts differently, so even when a client browser has the custom font installed, it may look different when viewed in different browsers. This can be especially noticeable with comments or titles where specific spacing is used for an intentional effect.

**Note:** For more information about installing fonts on Linux, refer to your Linux distribution's documentation and support.