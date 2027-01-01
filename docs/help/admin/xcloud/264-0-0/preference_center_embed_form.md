---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faefecf1eac7da9196d1f66470038b035a7c725312d6574c55153416c5b411cc
title: Embed Your Preference Form into An External Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/preference_center_embed_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.preference_center_embed_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27d1e991473b425ce795be40b2d5fe368a8dbf3ac8718136b5bc4989ba38fd65
description: Use the embed code, which contains the head style sheet link and the HTML script, to retrieve and embed the preference form into your site.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Embed Your Preference Form into An External Site

Use the embed code, which contains the head style sheet link and the HTML script, to retrieve and embed the preference form into your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can only retrieve the embed code for published preference forms.

1. From the Preference Manager dashboard, find the name of the form that you want to make accessible. On the right side of the row, click the down arrow to reveal your options.
2. Click **Get embed code**, and copy the head style sheet and HTML scripts.
    
    ![Image shows the embed code window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/preference_center_embed_code.png)

The embed code contains the head style sheet link and the HTML script used to retrieve and embed the preference form into your site. The head style sheet script contains the CSS code to render the form components using the Salesforce Lightning Design System. You can override these settings with your own CSS customizations.

For example, radio button lists are vertical by default, but you can customize the CSS to make the list vertical in your preference form.

```
<style type="text/css">
.slds-form-element__control .slds-radio{
   display : inline-block !important;
}
</style>
```

The HTML script contains a div tag, a script that loads the preference form code, the form configuration options, and any access token names. For example, the HTML script for an unauthenticated user can look like:

```
<div id="pref-center-main"></div>
<script id="preference-center" src="https://<mydomainname>.my.salesforce.com/prefcenter/preference-center-0.0.2/js/main.js" 
  pref-center-host="https://<mydomainname>.my.salesforce.com"
  pref-center-name="SubscriptionCenter"
  pref-center-param="pctoken"></script>
```

The elements of the HTML script give details about the preference form.

- pref-center-host—where the form is hosted. This parameter is used for unauthenticated users.
- pref-center-param—the URL parameter that contains the access token. You can change this parameter name.
- pref-center-name—the API name of the preference form.
- network-base-path—use instead of pref-center-host when you want users to log in to your site to access the form. This approach doesn’t use the access token. Instead, it passes the user ID as the record ID.