---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724e8c49b9ad79784e497e0af32878fe574261a6b55f49022e0b526fa4d335b0
title: Considerations for Salesforce Reports in Quip
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_report_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_report_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adbef819da790622b1cd6cb8c523255a0bbc37fb2d56cb7edae31d921672d80e
description: As you add Salesforce reports to your documents, keep in mind these considerations.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Considerations for Salesforce Reports in Quip

As you add Salesforce reports to your documents, keep in mind these considerations.

## Row Limits

You can see up to 2,000 rows for Salesforce reports in Quip.

## Performance Recommendations

- Include no more than 20 live reports and data references in a document.
- In large documents and documents that include both Salesforce reports and data references, disable automatic refresh.
    
    For reports, you can do so from the Salesforce Report menu in the formula bar. For data references, you can do so from the More Options menu. To get an up-to-date view of your reports and data references, use the Refresh option in the same menu where you disabled automatic refresh.
- If a document contains more than 50,000 spreadsheet cells, split it into smaller documents to improve reliability and performance.
- Grant edit access to as few members of a document as possible. Document members with full access can revoke edit access as needed. Having many users with edit access causes frequent refreshes, which can negatively impact performance.

## Salesforce Report Filters

- Only custom Salesforce filters are currently supported in Quip. You can’t see your report’s standard filters in Quip.
- Filter operators (like `equals` and `greater than`) can't be modified.
- You can’t add or remove filters in Quip. You can only modify existing filters.
- You can’t change locked filters in Quip.
- After you change your report’s filter values within Quip, they won’t update with the latest Salesforce values. To use the updated Salesforce filter values, reimport the Salesforce report and configure the filters during setup.
- Customizing filters in Quip doesn’t affect your report filters in Salesforce.

## Refresh Behavior

After opening a document, report data automatically refreshes approximately every two hours for up to 36 hours. After the document is open for 36 hours, you can manually refresh the report data by clicking **Refresh Now**.