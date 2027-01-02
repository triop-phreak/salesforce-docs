---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6145c88269027d9417e2adb6d007db3f61592b8f50c90e5da55d85cdbdd26204
title: Embed Views into Wikis
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b7c4d0a4a93675dda4a53de6bc73830dd80b52aab895033f2bbd0a46ceb235e
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Embed Views into Wikis

You can easily embed a view into a wiki or other web page simply by putting the view inside an `<iframe>` tag.

1. Navigate to the wiki page you want to embed a view into.
2. Edit the page and add an `<iframe>` where the source is the URL you get when you click Share on a view and then click Copy Link. For example:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Save your changes.
    
    If you use Tableau Server and both it and the wiki are configured to use Active Directory to automatically authenticate users, they will immediately see the view. Otherwise, users will be asked to sign in before they can see the view.
    
    ![A Tableau sign-in page with fields for username and password.](/tableau/next/en-us/pro/desktop/en-us/Img/embedded14.png)