---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 879ee7151dbc4cea0b6b88617da972f55e7510bbdc8fca23a70fb1f7e66f1294
title: startThirdPartyAsync(url, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_startthirdpartyasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startthirdpartyasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4c0b336f42d46ed2de172aa24852683cce0fb8dff0188754afdb7a2b4db8695
description: You can call third-party apps from within the Consumer Goods Cloud (CG Cloud) offline mobile app on Android.
products:
  - Consumer Goods
release: "264"
---
# startThirdPartyAsync(url, jsonParams)

You can call third-party apps from within the Consumer Goods Cloud (CG Cloud) offline mobile app on Android.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Third party integration is already enabled on iOS platforms. Click here to view the list of third party applications whose URI schemes are allowlisted on the iOS platform, to enable their integration with CG Cloud application.

## Parameters

- `url (String)`: The URI scheme of the application to be launched.
- `jsonParams (Object)`(Optional): A optional JSON object with keys and values as String. This will be passed as data to the launched third-party application.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

- On the iOS platform, jsonParams is not supported and completely ignored. Any additional parameter must be part of the url parameter.
- For more information about adding additional parameters to the url parameter, see the mailto example under the Examples section.

## Returns

A promise.

## Sample Code

```

Facade.startThirdPartyAsync("geo:");
Facade.startThirdPartyAsync("mailto:example@example.com?subject=Hi");
Facade.startThirdPartyAsync("sms:123456789");
Facade.startThirdPartyAsync(100).then(function() {
}, function (err) {// err -> 'url input parameter is not valid'
});
```