---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af1da5737601f17de01afb96b2b50db9a4a8bf6fb8cb1bb3013bb3db82914ead
title: Exempt Statuses from Pending Payment Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_exempt_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_exempt_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 057bc31d3050e3319fd11f964772d99be463c85349a6f6074f33f31650e19475
description: Configure your org with custom settings to manage how pending payments in Claim Coverage Payment Detail (CCPD) records are calculated. Then, use these settings to make sure that the pending amount isn’t calculated for specific statuses. For example, you can configure a custom setting so that payment detail records in Approved for Payment status aren’t considered when calculating the pending amount.
products:
  - Insurance
release: "264"
---
# Exempt Statuses from Pending Payment Calculation

Configure your org with custom settings to manage how pending payments in Claim Coverage Payment Detail (CCPD) records are calculated. Then, use these settings to make sure that the pending amount isn’t calculated for specific statuses. For example, you can configure a custom setting so that payment detail records in Approved for Payment status aren’t considered when calculating the pending amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Insurance Industries managed package and the Insurance Industries Extension managed package.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Next to Insurance Configuration Setup, click **Manage**.
3. Next to ExcludeStatusesForPayment, click **Edit**.
4. For Setup Value, enter the payment detail statuses that are exempted from the pending amount calculation. Separate values with a comma. For example, your value can be Paid,Closed W/O Pay,Approved for Payment,Cancelled,Stopped,Voided.
    - Use the API name of the status when specifying Setup Value.
    - There are no restrictions on defining the API name if you plan to create a status other than the ones covered in this list. Use the default API names for these statuses: Paid,Closed W/O Pay,Cancelled,Stopped,Voided,Reverted,Authority Approved,Approved for Payment.
5. Confirm that Policy Term Standing entries reflect accurate calculations for Used, Pending, and Remaining amounts.
6. If a claim's Financials tab doesn't show the correct pending payment amount based on the excluded statuses, clear the session cache and reload the page.