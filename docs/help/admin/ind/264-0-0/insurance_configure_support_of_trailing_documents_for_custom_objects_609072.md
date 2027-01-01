---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec4c84549f31702dbc596eac3a868a5b414f9dabbcdaa1b2463b615a3a169a2
title: Configure Support of Trailing Documents for Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_support_of_trailing_documents_for_custom_objects_609072.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_support_of_trailing_documents_for_custom_objects_609072.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cb2102fa66afa15db7125af95f6932e77f7ed38155c0c9c9c2816ed10478c36
description: Give Vlocity and Community users the ability to upload documents associated with custom objects. In General Settings, add a custom setting corresponding to each object.
products:
  - Insurance
release: "264"
---
# Configure Support of Trailing Documents for Custom Objects

Give Vlocity and Community users the ability to upload documents associated with custom objects. In General Settings, add a custom setting corresponding to each object.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to **General Settings**, click **Manage**.
3. Click **New**.
4. Enter setting values.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>A unique identifier.</p>
                  <p>Add a custom setting for each
                    custom object that supports trailing documents.</p>
                  <p style="margin-bottom:0;">Example: To
                    support trailing documents for three different custom objects, add three
                    unique custom settings in General Settings. Name them TrailingDocSetup1,
                    TrailingDocSetup2, and TrailingDocSetup3.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Value</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <kbd>Application__c:vlocity_ins_ApplicationId__c</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Save**.