---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac38544bb8a56042262184c5ee4e50477a3b53e1e61ea9563b6210f164b93304
title: VPLS360_InvoiceInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-invoiceinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-invoiceinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e8a977a213b086938e19d145f1592f1cacc063c74eb1af5359a025dc8bfc983
products:
  - Media
---

# VPLS360_InvoiceInfo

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
	"Billing": [{
			"InvoiceAmount": "$67.50",
			"InvoiceDate": "7-April-2020",
			"InvoiceDownload": "/resource/VPLS360Invoice/VPLInvoices/VPLInvoiceApr2020.pdf",
			"PaymentStatus": "Failed"
		},
		{
			"InvoiceAmount": "$67.50",
			"InvoiceDate": "7-March-2020",
			"InvoiceDownload": "/resource/VPLS360Invoice/VPLInvoices/VPLInvoiceMarch2020.pdf",
			"PaymentStatus": "Paid"
		}
	]
}	

```

## Called By

-   Flows:


    -   Self care: Billing Card on Overview Page

-   Components:


    -   LWC: vplS360SelfCareOverviewBillingCard.js

    -   LWC: vplS360SelfCareBillingDetails.js


## Calls

None.

