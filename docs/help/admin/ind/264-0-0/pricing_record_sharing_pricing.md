---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7204fde89f094f8ff01da7c61ea31c851637e74c338dc1d6525d2d184d8ef0d
title: Configure Record Sharing for Salesforce Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_record_sharing_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_record_sharing_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0b31be38ea116738aaf0fe1470b2f22635ab6c8a531f2c77c29389adefb4420
description: For runtime users to access the data created by product designers or catalog admins, set up record sharing for all Salesforce Pricing objects. This configuration is crucial for the seamless execution of pricing processes within Salesforce.
products:
  - Revenue Cloud
release: "264"
---
# Configure Record Sharing for Salesforce Pricing

For runtime users to access the data created by product designers or catalog admins, set up record sharing for all Salesforce Pricing objects. This configuration is crucial for the seamless execution of pricing processes within Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140530e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140530e82 ">To create and edit sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140530e82 ">
              <p style="margin-bottom:0;">Manage Sharing</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Security, and then select **Sharing Settings**.
2. Click **Edit**.
3. Set Public Read Only as the organization-wide defaults for your users for all Pricing objects based on your security requirements.
4. Ensure that all Runtime users have Read access to these objects:
    - Price Book - **View Only**
    - Expression Set (for Pricing Procedures) - **Public Read Only**
    - Price Adjustment Schedule - **Public Read Only**
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Pricing API access is managed via permission sets, which grant read access to entities and allow execution of pricing logic. This makes sharing rules optional for API calls, though sharing rules are still needed for UI access. Run time users have Run Decision Matrices and Run Expression Sets permissions by default.

This completes the basic setup for Salesforce Pricing. To enable other features, see [Understand Advanced Pricing Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_advanced_pricing_setup.htm&language=en_US).