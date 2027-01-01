---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a0734a44573009974d15da6513a2662a44d202fb6aa050481da9d41529d8739
title: Keep Calculated Values in Context with Local List Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pricing_keep_calculated_values_in_context_with_local_list_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_keep_calculated_values_in_context_with_local_list_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 749d84ba3e5c686486430774861f982c2fc228af20d5a094a5767129d0d516fc
description: Define local list variables directly within a pricing procedure to store and reuse calculated values across elements. Previously, storing a calculated value required creating a context tag or constant within the Pricing Procedure Builder ahead of time. Now, create, edit, and map list variables as you build your procedure, and reference them in the Price Waterfall.
products:
  - Cross Cloud
release: "264"
---
# Keep Calculated Values in Context with Local List Variables

Define local list variables directly within a pricing procedure to store and reuse calculated values across elements. Previously, storing a calculated value required creating a context tag or constant within the Pricing Procedure Builder ahead of time. Now, create, edit, and map list variables as you build your procedure, and reference them in the Price Waterfall.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** From the App Launcher, find and select **Pricing Procedures**. Edit a pricing procedure to add a list variable and map it in any pricing element, just as you map a context tag or constant.

#### See Also

- [_Salesforce Help_: Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US)