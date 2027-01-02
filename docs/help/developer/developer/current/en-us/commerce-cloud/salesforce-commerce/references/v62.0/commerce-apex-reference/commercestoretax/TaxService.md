---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 420a9924b1e86f0a820de9d5897da3ca5a643824eb4992d6cda668edcaee9b47
title: commercestoretax.TaxService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestoretax/TaxService.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ea01c7be9204d991ee3e91330b98158bcfd2f5b9504c616c4655676033947de
products:
  - B2B Commerce
---
# commercestoretax.TaxService

Apex class for Tax Service.

## Methods

### `global processGetStoreTaxesInfo(GetStoreTaxesInfoRequest request)`

Given a [commercestoretax.GetStoreTaxesInfoRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/GetStoreTaxesInfoRequest.md), return the [commercestoretax.GetStoreTaxesInfoResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/GetStoreTaxesInfoResponse.md) that fetches the taxation information in the context of web store and ship-to-address.

#### Parameters

| Param     | Description                                                                    |
| --------- | ------------------------------------------------------------------------------ |
| `request` | The input request contains Product Ids, Ship-to-Address and other information. |

#### Returns

| Type                      | Description                                         |
| ------------------------- | --------------------------------------------------- |
| GetStoreTaxesInfoResponse | Taxation information configured for this web store. |

#### Example

```apex
TaxService.processGetStoreTaxesInfo(getStoreTaxesInfoRequest);
```

### `global processCalculateTaxes(CalculateTaxesRequest request)`

Given a [commercestoretax.CalculateTaxesRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequest.md), return the [commercestoretax.CalculateTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesResponse.md) that represents the calculated tax values for the given products.

#### Parameters

| Param     | Description                                                                      |
| --------- | -------------------------------------------------------------------------------- |
| `request` | The input request contains CalculateTaxesRequestItemGroup and other information. |

#### Returns

| Type                   | Description              |
| ---------------------- | ------------------------ |
| CalculateTaxesResponse | Calculate taxes response |

#### Example

```apex
TaxService.processCalculateTaxes(calculateTaxesRequest);
```

---
