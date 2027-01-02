---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11012cd35159adc319bae91b9b023e8db48668293dbee88ea91951f07b803277
title: Create Reports with Custom Apex Filter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-create-report-custom-apex-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-create-report-custom-apex-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4dba6f71a0cb9bf6e659b91a47dfe68b0dbd324877e7e8436e9c41e67332ccd
products:
  - Consumer Goods
---

# Create Reports with Custom Apex Filter

Along with standard filters, you can also define custom Apex filters that reference the attributes of the Promotion object.

Core examples are filtering by the promotion type and phase of the promotion. A custom example is linking one promotion to one specific event.

With that, the main benefit of a custom Apex filter is to offer the opportunity to filter promotions by promotion attributes that aren’t covered by standard filters. In addition to that, if all the values of the standard filter aren’t visible, you can limit the available filter values of a promotion attribute for a specific real-time report.

**note:** Custom Apex filters work only with single-select picklists, not with multi-select picklists.

## Report Configuration

In the report configuration, ensure that you define the custom Apex filters in the same section as standard filters.

**note:** You can't use a standard and custom filter with the same name (for example, promo_templatesfid) in the same report configuration.

## Example


```nolang
{
"type": "singleselect",
"label": "Promotion Type",
"name": "promo_templatesfid",
"source": {
"class": "TPM_RTRPromoTypeFilter_AMS",
"method": "Event"
},
"defaultValue": "<<FIRST_VALUE>>"
```

Here, `method` is the name of a parameter. This parameter is the `Developer_Name__c` field of a metadata type record.

However, you can also write a filter without parameters and discard the `method` line and modify the Apex code accordingly.

## Apex Class

To implement the new filter logic, create an Apex class. You can construct the code for all Apex filters as specified here:

1.  Implement `System.Callable`.
2.  Retrieve the user's sales organization for later use.
3.  Define the custom logic that returns a map with values.
4.  Define a public object call that the report always initially calls. When the public object is called, it calls the method with the custom logic and passes a string parameter (based on the value of `method` in the report configuration).

