---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d091bc261aaf72ce44a4bfedfba27959bf3216ed90d260520b44ec1d97891a
title: Understand How Revenue Schedules Work for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_manage_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_manage_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8af8521ed01d3ed83dcbd10b1e2dcf5e95dc323112698534b9098980f889edd2
description: Revenue Schedules for Media is designed to minimize the effort of sales teams in forecasting and tracking revenue for opportunities. To enable sales teams to enhance their efficiency, there are automated processes that run behind-the-scenes.
products:
  - Media
release: "264"
---
# Understand How Revenue Schedules Work for Media

Revenue Schedules for Media is designed to minimize the effort of sales teams in forecasting and tracking revenue for opportunities. To enable sales teams to enhance their efficiency, there are automated processes that run behind-the-scenes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Task Automation During Opportunity Negotiations

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108468e70">Sales Team Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108468e73">Automated Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108468e76">Automation Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108468e79">Additional Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sales Team Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e70 ">Creates an opportunity</td>

            <td data-label="Automated Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e73 ">An ad opportunity is created and related to the opportunity.</td>

            <td data-label="Automation Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e76 ">Create or Update Ad Opportunity flow</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e79 ">The flow also updates related ad opportunity records when an opportunity name
              is updated.</td>

          </tr>
          <tr class="">
            <td data-label="Sales Team Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e70 ">Adds a set of products to the opportunity</td>

            <td data-label="Automated Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e73 ">
              <p>Ad opportunity products are created for each product add to the opportunity and
                related to the opportunity's:</p>
              <ul>
                <li>Ad opportunity</li>

                <li>Opportunity product</li>

              </ul>
            </td>

            <td data-label="Automation Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e76 ">Create or Update Ad Opportunity Products flow</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e79 ">The flow also updates existing ad opportunity products if the product quantity
              is changed in the opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="Sales Team Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e70 ">Generates revenue schedules</td>

            <td data-label="Automated Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e73 ">A schedule and an opportunity line item schedule actual is created for each
              schedule that's generated for the opportunity products.</td>

            <td data-label="Automation Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e76 ">Bulk Revenue Schedule Generation business API</td>

            <td data-label="Additional Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e79 ">If an opportunity has two products and runs for two broadcast or Gregorian
              months, four schedules and opportunity line item schedule actuals are
              created.</td>

          </tr>
        </tbody>
      </table>

## Task Automation During Order Execution

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108468e165">Sales Team Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108468e168">Automated Task</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sales Team Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e165 ">Want a unified view the actual revenue for an opportunity</td>

            <td data-label="Automated Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e168 ">After the actual revenue is added to opportunity line item schedule actuals,
              the actual amounts such as booked, delivered, and billed are available on the
              Revenue Schedule component.</td>

          </tr>
          <tr class="">
            <td data-label="Sales Team Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e165 ">Want to easily find out the adjusted revenue expected from remaining
              schedules</td>

            <td data-label="Automated Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d108468e168 ">
              <p>After the actual revenue from past schedules is added to opportunity line item
                schedule actuals, the sales team can automatically generate the adjusted amount
                for the remaining schedules with a single click.</p>
              <p style="margin-bottom:0;">After the adjusted amount is calculated for each opportunity product schedule,
                the adjusted amounts are updated in the corresponding opportunity line item
                schedule actuals.</p>
            </td>

          </tr>
        </tbody>
      </table>