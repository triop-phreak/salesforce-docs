---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef0c24d972ff19af89075a0ca92ed1fad4c660baafc8c348ee9b26d245ac9b21
title: Troubleshooting Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c7a2d76cb63d301eee33d775e4be4e13d44c3b3860a9bd4f6c08e7eada8fe5d
description: Use this table to resolve common issues with Order Management.
products:
  - Life Sciences
release: "264"
---
# Troubleshooting Order Management

Use this table to resolve common issues with Order Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

 
| Issue | Resolution |
| --- | --- |
| On an iPad, the Quote Details page shows field labels as @ tags instead of the actual field values. Desktop users see the correct labels and values on the same page. | The Quote Details layout uses Field Section components to add fields under the Details tab. Field Section components render correctly on the web only. For iPad, add a Record Detail component instead of, or in addition to, the Field Section components. On pages that support both desktop and iPad, desktop users see the Field Section components and iPad users see the Record Detail component. |
| On a quote line item, the Price Waterfall breakdown shows more than one row for the same tier discount, instead of a single consolidated row. The Pricing Simulation view for the same line shows the tier discount correctly, with no duplicate rows. | This is a known issue in Revenue Lifecycle Management (RLM) Order Capture. There's no workaround currently. For the most accurate breakdown of a line's tier discounts, use the Pricing Simulation view instead of the Price Waterfall breakdown. |
| On an iPad, opening or creating a quote fails with the error: "Invalid configuration for lists. Field database wasn’t found or there’s no access to that field." Quote creation is blocked, with no workaround. | The Quote layout or related list on iPad references an Opportunity field that isn't available or accessible in the mobile quote configuration. Remove the Opportunity field reference from the mobile Quote layout, or make the field available and accessible to the mobile context. |
| A field rep can't tap Net Unit Price to open the Price Waterfall popover. | Confirm that Price Waterfall is turned on and that quote statuses are configured. Have the field rep log out and log back in. |
| The Price Waterfall popover opens but appears empty. | The quote has a status field that doesn't match the configured quote statuses. Compare the quote's status picklist value against the statuses configured for the open and closed lists, including case. A case mismatch causes this issue. |
| The Price Waterfall popover works online but appears empty offline. | Turn on Price Waterfall Persistence. |
| Some quote line items show Price Waterfall data, but others don't. | This is expected behavior. Only quote line items that resulted from a waterfall-eligible pricing rule show Price Waterfall data. |
| Price Waterfall data for a quote that closed last week is gone. | The data retention window expired. By default, Price Waterfall retains data for 7 days after a quote's last modified date. To retain data longer, increase the Waterfall Open Quotes Retention Days setting. |
| After a field rep's territory changes, they briefly see Price Waterfall data from their old territory. | This is expected behavior. Clearing the territory-switch cache takes one sync cycle to complete. |
| The Waterfall Open Quotes Retention Days setting is set to 30 days, but field reps can see Price Waterfall data for only 15 days. | Price Waterfall data retention is capped at 15 days, regardless of the retention days setting. |
| Price Waterfall is turned off, but field reps can still see old Price Waterfall data. | The old data hasn't synced yet. Sync the device to clear the stale data. |
| Mobile metadata generation fails and the Life Sciences Cloud mobile app can't publish updated metadata org-wide. | Turn on Order Capture on in an org where Life Sciences Cloud mobile metadata publishing is in use. Order Capture controls the Retail Execution and Assortment objects that the mobile metadata validator requires. |
| A field rep can't add any configurable products to a quoted order. The Validate Mandatory Quote Fields flow blocks the action with a validation error. | This is a known issue in Life Sciences Cloud Order Management. There's no workaround at this time. |
| A header-level discount doesn't apply to a quote, with no error shown. | Discount distribution service requires its header discount type, value, and distribution logic inputs to resolve to a value. Check the List Group and Assignment elements that map these inputs, and confirm you selected the correct context tag. Orgs with multiple similarly named tags can accidentally map the wrong one. An unresolved input fails silently instead of showing an error. |
| Generating a quote PDF fails if the number of quote ine items is more than 750. | Quotes with up to 700 line items generate successfully. There's no workaround for quotes above that range at this time.For handling upto 2,000 products, use the Related Record Table component to configure quote line items in the Quotes page. |
| A quote created and saved on iPad doesn't lock or follow its approval workflow, even though Generic Workflow is configured for its record type. | The quote's record type can be cleared on save if RecordTypeId isn't included in the active Sales Transaction Context. Add RecordTypeId to your Sales Transaction Context extension so it isn't nullified on save. |
| A field rep's iPad shows pricing that doesn't match a recently updated price book, pricing procedure, or decision table. | Regenerate the metadata cache. Mobile pricing runs offline from cached data, so pricing configuration changes don't reach iPads until the cache refreshes. |
| A field rep unable to see quote line group in an iPad. | Quote Line Group isn't supported on iPad. |
| If you get "System.CalloutException: Unable to tunnel through proxy. Proxy returns HTTP/1.1 403 Forbidden" when Base64 encoding, your org's network proxy is blocking the external domain. | Contact your IT/network team to whitelist it, or use the Static Resource approach. |
| A photo that a field rep captures during a store check syncs successfully, but isn't visible after the device syncs. | Update the Image object's metadata cache configuration to use Background as the attachment download method, then resync the device. |