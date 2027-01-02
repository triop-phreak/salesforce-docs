---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ae2abfc52b2466f5e7c186b711a85412a04b4170a640e0f6d9d8e86c68e27d4
title: Address Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-address-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-address-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f0d36d93d2c7e8b801178ca2c590305b5e632c2890970643f92d881b4990b5b
products:
  - Nonprofit
---

# Address Details

Input representation of the donor's address details.

## JSON Example



```nolang
{
  "street": "123 Main Street",
  "city": "Oakland",
  "state": "CA",
  "postalCode": "94610",
  "country": "US"
}
```

## Properties

| Name         | Type   | Description               | Required or Optional | Available Version |
| ------------ | ------ | ------------------------- | -------------------- | ----------------- |
| `city`       | String | City of the donor.        | Required             | 60.0              |
| `country`    | String | Country of the donor.     | Required             | 60.0              |
| `postalCode` | String | Postal code of the donor. | Required             | 60.0              |
| `state`      | String | State of the donor.       | Required             | 60.0              |
| `street`     | String | Street name of the donor. | Required             | 60.0              |
