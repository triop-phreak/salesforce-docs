---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96761450595cc01c5c916383bd0f2641ce86f0bd1622df6e94d4ef6dfd054c01
title: Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-address.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd654341cb5ca9e289c1636d6d184ed84cc47f75fbdc526951bc7b7ef3106d57
products:
  - Work.com
---

# Address

Work.com uses the Address standard object to store data about a workplace location address. The Workplace Command Center managed package installs custom fields for the Address standard object.

The VisitorAddressId field on the [Location](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-location.md) object relates address data to a location.

## Custom Fields

| Field               | Type     | Properties                                                         | Description                                                                                                                                                                                                                                                         |
| ------------------- | -------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| wkcc\_\_County\_\_c | string   | Create, Filter, Group, Nillable, Sort, Update                      | For locations within the United States, use this field for the county in which a location is found. For locations outside the United States, this field can be used for the local municipality name. Available in API version 50.0 and later.                       |
| wkcc\_\_Region\_\_c | picklist | Create, Filter, Group, Nillable, Restricted picklist, Sort, Update | The geographic region to which a location belongs. The values for this picklist are managed by Salesforce and can’t be edited. The valid values are: <ul><li>`AMER`</li><li>`APAC`</li><li>`EMEA`</li><li>`LATAM`</li></ul>Available in API version 50.0 and later. |
