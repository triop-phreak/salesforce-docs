---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45f005d0cfcbfc5c8c641857624aac02bd30e3a89352218bbd515e2626d8059d
title: Use Custom Fonts in Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/en-gb/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e92a79935773530720d052685dda4499c2ad8134d0f9485f108445c9b3db82b3
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Skip to main content](#main-content)

# Use Custom Fonts in Tableau Server

You can use custom fonts with Tableau Server. When you do this the safest way to guarantee that users have the experience you intend is to keep the following in mind:

\-- The fonts need to be installed on the computer where Tableau Server is running. On Windows servers, install the fonts for all users (select Install for all users). After installing the fonts, restart Tableau Server to use the new fonts.
- The fonts need to be installed on any client computers that will connect to Tableau Server. You need to have the fonts installed locally in order for your browser to properly display them.
- As a best practice, use "web safe" fonts that are installed by default on all major browsers. This increases the likelihood that the fonts will display properly on client machines.
- Different browsers render the same fonts differently, so even when a client browser has the custom font installed, it may look different when viewed in different browsers. This can be especially noticeable with comments or titles where specific spacing is used for an intentional effect.

**Note:** For more information about installing fonts in Windows, see the [Microsoft Knowledgebase](https://support.microsoft.com/en-gb/kb/314960).