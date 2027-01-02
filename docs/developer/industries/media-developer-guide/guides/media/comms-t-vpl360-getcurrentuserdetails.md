---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2282e3880df0074b31f349c1db458b68b907393c31e5ce828556fd0db72439c9
title: VPL360_GetCurrentUserDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-getcurrentuserdetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-getcurrentuserdetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28a314a199a0389f0d61aadc9d91bb408fa8239f796596bb8ca3846091a5857b
products:
  - Media
---

# VPL360_GetCurrentUserDetails

This Integration Procedure is used in the self care portal to get user details after the subscriber has logged in.

## Sample Input

This Integration Procedure fetches details of the logged in user. No input is required.

## Sample Output


```nolang
{
	"accountId": "",
	"firstName": "Jane",
	"licensed": true,
	"userId": "0054W00000CRVRaQAP",
	"userName": "jane.s@example.org"
}

```

## Called By

-   Flows:


    -   Self care: Fetch Details Before Loading Landing Page

-   Components:


    -   LWC: vplS360SelfCareLanding.js


## Calls

-   Remote Action: GetUserData


    -   Class: VPLUserDetails

    -   Method: getUserData


