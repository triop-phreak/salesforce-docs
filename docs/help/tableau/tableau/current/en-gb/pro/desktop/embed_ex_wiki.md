---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a59e2a0c8c586c2f770b81cd3a0c1247f035ceb53f3c9fa3cfdf895595344e93
title: Embed Views into Wikis
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2582342ddcd9bb51a58381fa2215b1986a3b64fb4b01c82f330f34437aaa9c1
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
    
    ![A Tableau sign-in page with fields for username and password.](/tableau/current/en-gb/pro/desktop/en-gb/Img/embedded14.png)