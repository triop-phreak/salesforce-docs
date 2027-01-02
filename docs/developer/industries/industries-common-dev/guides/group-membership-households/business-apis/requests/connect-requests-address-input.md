---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f513a05f2c55be24a1f42b2ddf90e9455187e597ee5807ab0c95076d1c1349d5
title: Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/requests/connect-requests-address-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-address-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2593ac16303c2df1da2e0a7fa3501c6afe35ca848d8d9674525c4fb2946afc5c
products:
  - Industry Solutions
---

# Address Input

Input representation of an account address or a party relationship group address.

## JSON Example



```nolang

       "billingAddress":{
          "street":"",
          "city":"Los Angeles",
          "state":"California",
          "country":"USA",
          "postalCode":"94263"
       },
       "shippingAddress":{
          "street":"",
          "city":"Los Angeles",
          "state":"California",
          "country":"USA",
          "postalCode":"94263"
       },
```

## Properties

| Name         | Type   | Description                                                 | Required or Optional | Available Version |
| ------------ | ------ | ----------------------------------------------------------- | -------------------- | ----------------- |
| `city`       | String | City of the account or the party relationship group.        | Optional             | 58.0              |
| `country`    | String | Country of the account or the party relationship group.     | Optional             | 58.0              |
| `postalCode` | String | Postal code of the account or the party relationship group. | Optional             | 58.0              |
| `state`      | String | State of the account or the party relationship group.       | Optional             | 58.0              |
| `street`     | String | Street of the account or the party relationship group.      | Optional             | 58.0              |
