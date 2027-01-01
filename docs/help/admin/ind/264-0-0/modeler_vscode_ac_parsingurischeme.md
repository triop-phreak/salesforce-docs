---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 557b2bf70459ffc5cb1b068560b844d6ed92e03f202ecff837ced3da6e303d8a
title: Parsing URI Scheme (Android and iOS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_parsingurischeme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_parsingurischeme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66761961fe2d8f8a0e0ea43bd0bb647cc15acb2827b6e92d1edf58b01e1734a0
description: To eliminate manual entry when logging in to the Consumer Goods Cloud offline mobile app, tap the link in the email attachment or use the QR code that contains the link. The consumer key, the call back URL, and the optional My Domain ID are parsed from the URI and takes you directly to the login page.
products:
  - Consumer Goods
release: "264"
---
# Parsing URI Scheme (Android and iOS)

To eliminate manual entry when logging in to the Consumer Goods Cloud offline mobile app, tap the link in the email attachment or use the QR code that contains the link. The consumer key, the call back URL, and the optional My Domain ID are parsed from the URI and takes you directly to the login page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Before you tap the link, ensure that the Consumer Goods mobile offline app is closed.

The structure of the link is:

```
consumergoodscloud://firstTimeLaunch?sfConsumerKey=[consumer_key]&sfConsumerSecret=[consumer_secret]
&sfCallbackURL=[callback_URL]&customDomain=[domainID]('My Domain' id of sf-Org - Optional*)
```

The URI used here must meet the URI standards. After you click the link with the optional parameter, customDomain, you’re redirected to the Salesforce page and the Use Custom Domain option in the login page isn’t displayed. If this parameter isn’t used, then the Use Custom Domain option is displayed in the login page.

Use this process only during the first initialization. Otherwise, the parameters are skipped.

The deployment proceeds post the successful login.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Reinstall the application if there’s any incorrect input in the QR code or the link.