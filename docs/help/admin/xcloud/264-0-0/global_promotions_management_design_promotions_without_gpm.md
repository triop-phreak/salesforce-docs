---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a54e444119227d73deab3cf1fe8b34997c189ff2f9330a0205623fa7ec4a13b
title: Quick Promotions Without Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotions_without_gpm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotions_without_gpm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ff1cf00546bb5450666726f6f670627777fc51368dc841c07834be898425313
description: Companies can run promotions without using Global Promotions Management. However, certain capabilities are unavailable when Global Promotions Management isn't enabled. Admins must evaluate the company's requirements to decide if they require Global Promotions Management.
products:
  - Loyalty Management
release: "264"
---
# Quick Promotions Without Global Promotions Management

Companies can run promotions without using Global Promotions Management. However, certain capabilities are unavailable when Global Promotions Management isn't enabled. Admins must evaluate the company's requirements to decide if they require Global Promotions Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

Quick Promotions offers these capabilities at various stages, depending on whether Global Promotions Management is enabled or not.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59495e76">PROMOTION LIFECYCLE
              STAGE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59495e79">CAPABILITIES</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59495e82">WITHOUT GLOBAL PROMOTIONS MANAGEMENT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59495e85">WITH GLOBAL PROMOTIONS MANAGEMENT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PROMOTION LIFECYCLE STAGE" class="slds-cell-wrap" rowspan="18" style="vertical-align:top;" headers="d59495e76 ">Design Promotions</td>

            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Loyalty promotions</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Pricing promotions</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Date-based promotions</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Date- and time- based promotions</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Partner product eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Product and category eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Promotion audience eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Channel eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Member event eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Customer event eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Enrollment eligibility</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Coupons</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Preconfigured loyalty promotion templates</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Preconfigured pricing promotion templates</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Custom promotion templates</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Reward limits</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Promotion and customer limits</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Predefined email templates</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="PROMOTION LIFECYCLE STAGE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d59495e76 ">Evaluate Promotions</td>

            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Evaluation methods</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Pricing procedures</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="PROMOTION LIFECYCLE STAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e76 ">Distribute Promotions</td>

            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Personalized promotion recommendations</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="PROMOTION LIFECYCLE STAGE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d59495e76 ">Run Promotions</td>

            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Apply promotions for member events</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">Yes</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Apply promotions for customer events</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Show eligible promotions to customers</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Apply evaluted promotions for customer carts</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="CAPABILITIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e79 ">Track coupon usage</td>

            <td data-label="WITHOUT GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e82 ">No</td>

            <td data-label="WITH GLOBAL PROMOTIONS MANAGEMENT" class="slds-cell-wrap" style="vertical-align:top;" headers="d59495e85 ">Yes</td>

          </tr>
        </tbody>
      </table>