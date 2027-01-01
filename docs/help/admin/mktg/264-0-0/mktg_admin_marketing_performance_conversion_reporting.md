---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 654dec607e6a284008bd6489b3af8382ef8434859b436ae2bbaa820a3ace318a
title: Configure Conversion Reporting for Marketing Performance Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_marketing_performance_conversion_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance_conversion_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1297d3d8430fbdbfc05620699905f69523d1f2eac868bd7e85e94030e06ed4b0
description: Measure how your email and SMS campaigns contribute to form submissions and purchases. Conversion reporting uses first-touch and last-touch attribution with a 30-day conversion window for individual campaigns.
products:
  - Marketing
release: "264"
---
# Configure Conversion Reporting for Marketing Performance Intelligence

Measure how your email and SMS campaigns contribute to form submissions and purchases. Conversion reporting uses first-touch and last-touch attribution with a 30-day conversion window for individual campaigns.

Before you begin:

- Configure [identity resolution](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&release=264.0.0&type=5 "Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data 360 can organize related and duplicate data into unified individual records that marketers can use to target audiences.") to associate marketing engagement and conversion events with the same individual.
- To track form submissions, [configure web tracking](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_parent.htm&release=264.0.0&type=5 "Track visitor activities and engagement across your marketing landing pages and external sites. Use the data to create more targeted segments and inform your marketing strategy.").
- If you've already installed Marketing Performance Intelligence, remove the app before enabling conversion reporting.
- For each conversion event that you want to track, map your source data to the required fields in the corresponding data model objects (DMOs).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note
    
    In the default data space, the DMO and field API names include the `ssot__` prefix.
    
    **Configure Data Mappings for Form Submissions** <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:40%">
              <col style="width:60%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d97249e89">DMO API Name</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d97249e92">Required Field API Names</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="DMO API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d97249e89 "><code>WebsiteEngagement__dlm</code></td>

                <td data-label="Required Field API Names" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d97249e92 ">
                  <ul>
                    <li><code>Id__c</code></li>

                    <li><code>EngagementDateTm__c</code></li>

                    <li><code>IndividualId__c</code></li>

                    <li><code>EngagementChannelActionId__c</code></li>

                    <li><code>EngagementChannelTypeId__c</code></li>

                    <li><code>WebsitePublicationId__c</code></li>

                    <li><code>ParentWebsitePublicationId__c</code></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="DMO API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d97249e89 "><code>WebsitePublication__dlm</code></td>

                <td data-label="Required Field API Names" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d97249e92 ">
                  <ul>
                    <li><code>Id__c</code></li>

                    <li><code>CampaignId__c</code></li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
    
    Verify that the source data lake objects (DLOs) contain form submission events and that the Website Engagement DMO contains records with these field values.
    
     
    | Field API Name | Required Value |
    | --- | --- |
    | `EngagementChannelActionId__c` | `form-submit` |
    | `EngagementChannelTypeId__c` | `Web` |
    
    **Configure Data Mappings for Purchases**
    
    Map your source data to the required fields in the Product Order Engagement DMO. B2C Commerce integration isn't required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:40%">
              <col style="width:60%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d97249e228">DMO API Name</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d97249e231">Required Field API Names</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="DMO API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d97249e228 "><code>ProductOrderEngagement__dlm</code></td>

                <td data-label="Required Field API Names" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d97249e231 ">
                  <ul>
                    <li><code>Id__c</code></li>

                    <li><code>EngagementDateTm__c</code></li>

                    <li><code>IndividualId__c</code></li>

                    <li><code>SalesOrderId__c</code></li>

                    <li><code>EngagementChannelActionId__c</code></li>

                    <li><code>AdjustedTotalProductAmount__c</code></li>

                    <li><code>TotalProductAmount__c</code></li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
    
    Verify that the source DLOs contain order placement events and that the Product Order Engagement DMO contains the corresponding records.

1. From Setup, in the Quick Find box, enter Marketing Performance Intelligence, and then select **Marketing Performance Intelligence**.
2. Under **Verify Prerequisites**, find **Enable Email Conversion Reporting** and **Enable SMS Conversion Reporting**. For each channel that you want to track, turn on **Form Filled**, **Order Placed**, or both.
    
    If you can't turn on conversion reporting, verify that you've removed any existing Marketing Performance Intelligence installation and mapped all the required DMO fields.
3. Install Marketing Performance Intelligence.
    
    If conversion data doesn't appear in reports after installation, verify that the source DLOs contain the required conversion events and that identity resolution associates marketing engagement and conversion events with the same individual. The attribution engine refreshes every 24 hours.