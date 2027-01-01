---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8967e264ae43b8b3c0f0dce7c9550eac35b1c371e22d64575ae357dd692e55b
title: Rules of Precedence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_app_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c86d4d00c23f4da29b071b4c07b151d3fb4b1e3013dc3b3850722b0a172d9439
description: When defining segmentation rules for app configs in Point of Sale, prioritize specificity and granularity to resolve conflicts. Clear precedence ensures that registers or associates are targeted accurately, enhancing app functionality and user experience.
products:
  - Commerce
release: "264"
---
# Rules of Precedence

When defining segmentation rules for app configs in Point of Sale, prioritize specificity and granularity to resolve conflicts. Clear precedence ensures that registers or associates are targeted accurately, enhancing app functionality and user experience.

## Example

To take an example, if there are four app configs–Manager mPOS, Associate mPOS, Manager Fixed, Associate Fixed–with segmentation rules as follows:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d114536e46">App Config Name</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d114536e49">Segmentation Rule</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e55">Device Type Segmentation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e58">Personnel Segmentation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e61">Location Segmentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e46 ">Fixed POS Manager</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e55 ">Device=iPad</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e58 ">Role=Manager</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e61 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e46 ">Fixes POS Associate</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e55 ">Device=iPad</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e58 ">Role=Associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e61 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e46 ">mPOS Manager</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e55 ">Device=iPhone</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e58 ">Role=Manager</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e61 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e46 ">mPOS Associate</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e55 ">Device=iPhone</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e58 ">Role=Associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e49 d114536e61 ">All</td>

          </tr>
        </tbody>
      </table>

Then, when a store user, Jane Smith, logs in on an iPad, and thier role is Manager, their register is served the Fixed POS Manager app config. Now, imagine that a fifth app config is added where the Personnel criterion of its segmentation rule targets an associate with ID equal to “Jane Smith”. In this case, when Jane logs in, the register receives the fifth app config, Jane Smith App Config.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d114536e151">App Config Name</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d114536e154">Segmentation Rule</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e160">Device Type Segmentation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e163">Personnel Segmentation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e166">Location Segmentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e151 ">Fixed POS Manager</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e160 ">Device=iPad</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e163 ">Role=Manager</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e166 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e151 ">Fixes POS Associate</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e160 ">Device=iPad</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e163 ">Role=Associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e166 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e151 ">mPOS Manager</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e160 ">Device=iPhone</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e163 ">Role=Manager</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e166 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e151 ">mPOS Associate</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e160 ">Device=iPhone</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e163 ">Role=Associate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e166 ">All</td>

          </tr>
          <tr class="">
            <td data-label="Device Type Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e151 ">Jane Smith App Config</td>

            <td data-label="Personnel Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e160 ">Device=iPad</td>

            <td data-label="Location Segmentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e163 ">Associate=Jane Smith</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e154 d114536e166 ">All</td>

          </tr>
        </tbody>
      </table>

## App Launch (Before Login)

If a token is entered, the app config with the matching token is loaded. However, If no token is entered, the default app config for the merchant is loaded.

## Associate Login (After Login)

When an associate logs in, the app config that will be served is the one with the highest-ranking (meaning most specific) segmentation rule that targets that associate and/or their register. Refer to the following table for that rank ordering.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note A segmentation rule that targets a Device Type segment, an Associate segment, and a Store segment is the highest-ranking rule possible.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d114536e294">App Config Order of Precedence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e297">Device Type</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d114536e300">Personnel</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d114536e303">Location</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e309"> iPad/iPhone</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e312">Role</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e315">Associate</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e318">Store Group</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114536e321">Store</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">1</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">✓</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">✓</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">2</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">✓</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">✓</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">3</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">✓</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">✓</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">4</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">✓</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">✓</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">5</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">✓</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">✓</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">6</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">✓</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">✓</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">7</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">✓</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">✓</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">8</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">✓</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">✓</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">9</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">✓</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">10</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">✓</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">11</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">✓</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">12</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">✓</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">13</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">✓</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">14</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">✓</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">15</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">✓</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">16</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">&nbsp;</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">✓</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="iPad/iPhone" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e294 ">17</td>

            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e297 d114536e309 ">✓</td>

            <td data-label="Associate" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e312 ">&nbsp;</td>

            <td data-label="Store Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e300 d114536e315 ">&nbsp;</td>

            <td data-label="Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e318 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114536e303 d114536e321 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>