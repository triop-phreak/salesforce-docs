---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ab804003a55b2362e3b228ef9f6c1b10e23631da93856696fe1b01b3d91c9e
title: Transit Time in Price Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_price_protection_transit_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_price_protection_transit_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 781f0b0b59d34da3ed14c1f6311ca1e67ef7c946b24b25c11824d419318ab831
description: Transit Time tracks expected movement durations for partner inventory between locations. Price Protection calculations include in-transit inventory to ensure accurate claims and maintain financial traceability.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Transit Time in Price Protection

Transit Time tracks expected movement durations for partner inventory between locations. Price Protection calculations include in-transit inventory to ensure accurate claims and maintain financial traceability.

- In-Transit Quantity Applicability: Enable Price Protection to include in-transit inventory by selecting the In Transit Quantity Applicable checkbox in the Rebate Type record and the Is Payable checkbox in the Price Protection Term. The Eligible Quantity automatically reflects in-transit amounts.
- Price Changes During Transit: If a product price changes while inventory is in transit, a new child bucket is created during claim generation. This ensures that financial calculations are accurate and properly account for inventory shipped under previous pricing.
- Processing Steps: Clone the Ready\_to\_Use\_CalcClaimAmount expression set template, activate it, and attach it to the Program Rebate Type. After DPE execution, run the Update Product Pricing for Price Protection flow to calculate pricing differences and move the PPE/PPELI status to Ready for Claim. When the status is Ready for Claim, generate the rebate claim. The PPE status updates to Complete.
- DPE Execution Considerations: During DPE processing, in-transit inventory is stamped and included in all relevant steps, such as ledger updates and claim calculations. Ensure that Transit Time and Account Lead Time records are correctly set up before executing DPEs for Price Protection. Inventory without matching records is treated as immediately available and may not be properly included in calculations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note To ensure all in-transit inventory is correctly processed during Price Protection calculations, use Winter ’26 versions of DPEs.