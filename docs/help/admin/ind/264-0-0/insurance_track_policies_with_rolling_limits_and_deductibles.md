---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24ba4b0938e62f2ba35381f1b52c55cfedecdc811f1667a74db558106ba383b8
title: Track Policies with Rolling Limits and Deductibles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_track_policies_with_rolling_limits_and_deductibles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_track_policies_with_rolling_limits_and_deductibles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 985ec9b45561e1d2361a078ed748b7d6023e20886418475d2ded0013ccab8b4f
description: Track policies that cap a benefit over rolling time periods. For example, set a limit of two cleanings every 12 months for dental coverage. You can use rolling 12-month limits and deductibles out of the box, and configure additional rolling time periods for any number of days or months. The amount that accumulates toward a limit or deductible on a current policy rolls over into the limit or deductible on a new policy version.
products:
  - Insurance
release: "264"
---
# Track Policies with Rolling Limits and Deductibles

Track policies that cap a benefit over rolling time periods. For example, set a limit of two cleanings every 12 months for dental coverage. You can use rolling 12-month limits and deductibles out of the box, and configure additional rolling time periods for any number of days or months. The amount that accumulates toward a limit or deductible on a current policy rolls over into the limit or deductible on a new policy version.

**Where:** Available in Spring '22 and later releases.

**Why:** Limits and deductibles can accumulate beyond the strict boundaries of policy effective dates. Claims adjusters get a clearer picture of policy terms if they reflect the consumption of rolling limits and deductibles.

**How:** In Custom Metadata Types, create Insurance Term Configuration records for the rolling time periods that you use. For example, create a Rolling 24 Month or Rolling 36 Month record.

![Example of Rolling 24 Months configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_instermconfig_rolling24mos.png)

Then add the Insurance Term Configuration record values to the Vlocity Attribute object's Duration Type picklist.

Users who configure power attributes can then select the rolling time periods.