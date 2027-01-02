---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd3a227929a805ce9dbfa2f9d7dcce42be2aab63c07398ba6ceb5f2aba7ac1c5
title: Embed Views into Wikis
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f4071a0d6ebb4741b425939119142b4541442565ed66e4dda1b62c786a80439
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
    
    ![A Tableau sign-in page with fields for username and password.](/tableau/next/en-gb/pro/desktop/en-gb/Img/embedded14.png)