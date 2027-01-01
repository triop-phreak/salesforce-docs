---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ef050ab9fe413564c54a2f046e14c2cef89e19929b58710c978f578394814f
title: Partner Connect Object and Field Integration Considerations for Vendor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_prm_mapping_consideration_vendor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_mapping_consideration_vendor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9279cca5e9c88a063fe665ee7e932ce7f1e694113f367234190372adc35516ba
description: Share key details about your object and field integration with your partner admin. Sometimes you must adjust objects, fields, or customize other settings to accommodate discrepancies in how each Salesforce org stores data.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Connect Object and Field Integration Considerations for Vendor

Share key details about your object and field integration with your partner admin. Sometimes you must adjust objects, fields, or customize other settings to accommodate discrepancies in how each Salesforce org stores data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

- Verify that the vendor org has a partner account that represents the partner company.
- Verify that the vendor org has a partner user who represents the partner admin and can access the vendor’s Experience Cloud partner site. The partner user must be added as a related contact on the partner account that represents the partner company.
- Verify that the vendor org includes a partner user for each user whom the vendor wants to export records.
- Share the objects and fields you plan to integrate, along with the integration details with your partner admin. Adjust objects, fields, or settings as needed to accommodate data storage differences between Salesforce orgs.
- For the fields you share, indicate these details.
- - If not obvious, a description of how you use the field
    - Required fields
    - Field types. Not all field types are available for mapping. See [Partner Connect Limits and Limitations](https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_limits_limitations.htm&release=264.0.0&type=5 "Review limits and limitations for Partner Connect.").
    - For picklist fields, the picklist options that you provide for users to select
    - For currency fields, the type of currency
    - The fields for which you plan to send and receive updates across Salesforce orgs. You can send and receive updates on up to 10 fields per object. Vendors choose fields for update on behalf of both companies.

After sharing your plan, wait to hear back from your partner admin on how your objects and fields map to their own. Be prepared to coordinate on a plan for adjusting objects, fields, or customizing other settings to accommodate discrepancies. Don’t forget to train your users on any process changes so that your users are aware of how you plan to track data.