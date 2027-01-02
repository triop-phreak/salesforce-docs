---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03e2a0f31c33ab2a34b42200c040a49e3093ac10ceda5423fecd383e1366ac23
title: Embed Images of  Tableau Server Views
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4837cd3eb4104e0539e9ce6a077e6fd905704f1666533ee8121319b999e87833
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Embed Images of Tableau Server Views

In addition to embedding a view into a `<script>` or `<iframe>` tag you can also embed the view as an image. When you embed an image the view is not interactive; however, it is updated every time the page fully reloads, showing the latest data.

**Note:** This approach works only if users accessing the embedded image have an active web browser session with Tableau Server and are automatically signed in using Active Directory.

1. Navigate to the page where you want to embed the image.
2. Edit the page and add an `<img>` tag where the source is the URL you get when you click Share on a view and then click Copy Link. For example:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">