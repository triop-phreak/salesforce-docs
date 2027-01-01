---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883155498b63bf5dbf5230e978f715a22414eda8711f388f761c17fc54282ddb
title: Advertising Sales Management Known Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_advertising_sales_management_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c254803894280c6af15e91e9a557032a1f10bd2afb0f3dfa8d318e2dada2b2
description: Here are some of the known issues in Advertising Sales Management in Summer '25.
products:
  - Media
release: "264"
---
# Advertising Sales Management Known Issues

Here are some of the known issues in Advertising Sales Management in Summer '25.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113159e55">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113159e58">Workaround</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d113159e55 ">After you upgrade the ExtractRadioProducts and ExtractPrintProducts integration
            procedures in your Advertising Sales Management Summer '25 org, you can't add new
            print and radio products to media plans.</td>

          <td data-label="Workaround" class="slds-cell-wrap" style="vertical-align:top;" headers="d113159e58 ">
            <p>On the GetCachedProducts element of the integration procedures, make these changes:</p>
            <ul>
              <li>Add this parameter:<ul>
                  <li>Key: <kbd>cartId</kbd></li>

                  <li>Value: <kbd>%cartId%</kbd></li>

                </ul>
              </li>

              <li>Set the Send Only Additional Input parameter to true</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d113159e55 ">Logical operators are only available for the default targeting category and isn't
            available for other targeting categories.</td>

          <td data-label="Workaround" class="slds-cell-wrap" style="vertical-align:top;" headers="d113159e58 ">
            <p>On the <var>conditionAllowedCategories</var> attribute in the
              <span class="apiname">sfiAdsTargetingDisplaySelectedSegments</span> element of the
              vplAdsTargetingChildClone Flexcard, add the codes of the targeting categories for
              which you require logical operators.
            </p>
            <p style="margin-bottom:0;">If AudCat1 and AudCat2 are that codes of the
              targeting categories for which you require logical operators, the value for the
              conditionAllowedCategories attribute must be: <kbd>[‘AudCat1’,
                ‘AudCat2’]</kbd>.</p>
          </td>

        </tr>
      </tbody>
    </table>