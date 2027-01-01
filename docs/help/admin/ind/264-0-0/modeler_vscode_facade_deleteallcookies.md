---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d64b2f540831c1f88e6d82bc46d8d7387bfde68f97cd1812961bb00aefb286e1
title: deleteAllCookies()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_deleteallcookies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_deleteallcookies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d18b6db6098e7f666d295662f4277459d15fa5ac4de9d48c180e8e988b72c8a
description: This function deletes all the cookies from the system by calling HTML APIs.
products:
  - Consumer Goods
release: "264"
---
# deleteAllCookies()

This function deletes all the cookies from the system by calling HTML APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To delete cookies on the iOS platform, following sub method is called:

deleteCookiesAsync(): This function calls the facade API listCookiesAsync() to list and delete the cookies.