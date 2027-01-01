---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86be7bf52d77438ce25ca60fad88c84aa4b4cca67336ae3a559987350658d1ec
title: Convert Opportunity Rollups into Payment Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_convert_opp_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_convert_opp_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e0c8c165dee934bacd012e2802471a35572363e4aab3a5129dadb217ff41e95
description: You can easily convert Opportunity rollups into Payment rollups just by changing a few fields.
products:
  - Nonprofit
release: "264"
---
# Convert Opportunity Rollups into Payment Rollups

You can easily convert Opportunity rollups into Payment rollups just by changing a few fields.

Keep in mind that you will need to do this process for each rollup you want to convert to a Payment rollup.

1. Go to the NPSP Settings tab. If you don't see the tab in your org, you can find it from the App Launcher.
2. Click **Donations** | **Customizable Rollups**.
3. Click **Configure Customizable Rollups**.
4. In the row for the Opportunity rollup you want to convert into a Payment rollup, click the down arrow ![Down arrow indicating that there are more menu options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then click **Edit**.
5. In the Rollup Type field, select Payment > Account (Hard Credit).
6. In the Filter Group field, select the appropriate Payments filter group.
7. Click **Save**.
8. Repeat these steps for each rollup you want to update.
9. If you want to see the updated rollup calculations immediately, you can [manually recalculate them](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_recalculate_rollups.htm&release=264.0.0&type=5 "Rollups are calculated in batch jobs as part of the nightly build."). Otherwise, the values will update when the batch runs overnight.