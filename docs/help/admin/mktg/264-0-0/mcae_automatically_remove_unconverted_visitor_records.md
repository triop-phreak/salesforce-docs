---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05280441d3244e765f1235603f26fdb5dd0adb9b3e1b020fcd2282c87c33ddd7
title: Automatically Remove Unconverted Visitor Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_automatically_remove_unconverted_visitor_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_automatically_remove_unconverted_visitor_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77b3270a738a95062cdf3667e7645089211916ce4275394dd0862e3c5648579c
description: Free up system bandwidth to improve overall business unit performance and adhere to privacy regulations by automatically deleting stale unconverted visitor records. Deleting stale unconverted visitors is permanent. You can’t retrieve the records after they’re deleted.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Automatically Remove Unconverted Visitor Records

Free up system bandwidth to improve overall business unit performance and adhere to privacy regulations by automatically deleting stale unconverted visitor records. Deleting stale unconverted visitors is permanent. You can’t retrieve the records after they’re deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Before permanently deleting unconverted visitor records, keep these considerations in mind regarding reporting.

- Depending on your settings, automatically deleting stale unconverted visitors impacts B2BMA reporting. Reports that use pdVisitor can be impacted. In the Pipeline dashboard, the conversion rates can appear higher or the number of visitors can decrease.
- If you’re using B2BMA reporting, we recommend setting your deletion date to 3 years to match the B2BMA data retention rate.
- Deleted stale unconverted visitors can make conversion rates appear higher and unique clicks lower.

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Edit**, select **Visitor Importance Time Frame**, and choose the date range after which visitor records are automatically deleted.
3. Enable **Automatically delete all visitor records after the Visitor Importance Time Frame lapses which didn't convert to prospects**.
    - For business units created on or after October 16, 2023, this setting is auto-enabled with the deletion date range set to 365 days. You can adjust this duration between 6 months up to 3 years.
    - This setting is auto-enabled with a default date set to 365 days in sandbox and demo business units.