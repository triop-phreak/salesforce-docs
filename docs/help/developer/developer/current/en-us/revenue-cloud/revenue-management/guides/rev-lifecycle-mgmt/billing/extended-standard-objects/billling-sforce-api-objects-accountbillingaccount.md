---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23aa4ab892313d655e4f81fe57986ce06f5cd73f951a5f6a06ac3c8813a2e189
title: Billing Fields on AccountBillingAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billling-sforce-api-objects-accountbillingaccount.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billling-sforce-api-objects-accountbillingaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5e6092cc7c3de556c6066c12d7934b758650cf4072aac5d6ab9acd1095d4104
products:
  - Revenue Cloud
---

# Billing Fields on AccountBillingAccount

Standard fields extend the AccountBillingAccount object for use in Billing to represent information about default billing accounts. This object is available in API version 63.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules

You need the Billing Admin permission set, Billing Operations User permission set, or Billing Customer Service User permission set access to this object.

**See Also**  


-   [*Energy and Utilities Cloud Developer Guide*: AccountBillingAccount](https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_accountbillingaccount.htm)

## Fields

### IsDefaultBillingAccount

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the account is the default billing account ( `true`) or not ( `false`).

The default value is `false`.

