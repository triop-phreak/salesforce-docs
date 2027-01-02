---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6170b4169b5e941044eaa274bebdf2bd51451066cc066ef9b944e10245d61477
title: VPLS360_BillingSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-billingsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-billingsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63fdcdf43a0c6bcb077cd9395bfafde57583105f685185bc383277c6538827a9
products:
  - Media
---

# VPLS360_BillingSummary

This Integration Procedure fetches stub data for the billing summary and for invoices.

## Sample Input


```nolang
{
	"userId": "0054W0100087rTN"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|userId|Required|

## Sample Output


```nolang
{
	"AccountId": "",
	"AssetActivationDate": "",
	"AssetCreatedDate": "",
	"AssetInstallDate": "",
	"BillingInfo": [{
		"InvoiceAmount": "$67.50",
		"InvoiceDate": "7-Jan-2021",
		"InvoiceDownload": "/resource/VPLS360Invoice/VPLInvoices/VPLInvoiceJan2020.pdf",
		"PaymentStatus": "Paid"
	}],
	"DueMonthly": "$67.50",
	"LastPaymentDate": "2020-04-07",
	"MonthlyCharges": 67.5,
	"PaperlessBilling": "off",
	"Payment": null,
	"nextpaymentdate": "2020-05-07"
}

```

## Called By

-   Flows:


    -   Self care: Billing Card on Overview Page

-   Components:


    -   LWC: vplS360SelfCareOverviewBillingCard.js

    -   LWC: vplS360SelfCareBillingDetails.js


## Calls

-   Data Mapper: FetchAccountMasterDetails

-   Integration Procedure: VPL360_InvoiceInfo


