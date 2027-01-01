---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6dd3079940cef50f96e1eafd6d6a41560e2093840f64b7188a4ec0b357fd027
title: How Territory Planning Assignments Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_planning_how_assignments_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_how_assignments_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e285bd3be5b57b7ca49219fdfceb7ffc892b9378653cd196e1460ea4754340b
description: Territory assignments move through a sequence of data preparation, planning, critiera evaluation, and record creation. Understanding the sequence helps you design rules and diagnose unexpected assignments.
products:
  - Life Sciences
release: "264"
---
# How Territory Planning Assignments Work

Territory assignments move through a sequence of data preparation, planning, critiera evaluation, and record creation. Understanding the sequence helps you design rules and diagnose unexpected assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences
              Cloud, the Life Sciences Customer Engagement managed package, and these add-on licenses.</p>
            <ul>
              <li>Life Sciences Cloud for Customer Engagement</li>

              <li>AnalyticsQueryServiceForSalesPlanning</li>

              <li>SalesPlanning</li>

              <li>SonicEmbeddedStoreBase</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Planning Data

The provided Data Processing Engine (DPE) definition creates a CRM Analytics dataset from Salesforce data. Each account ID identifies one dataset row, which contain the account and healthcare provider related data required for your territory planning. Data elements with multiple values, such as multiple addresses or specialties, can be combined into a single field with delimited values on that row.

Add the dataset to Sales Planning, map the account ID and account name, and expose each field that planners use in segments or assignment rules. For a combined value, use Contains to match one value in the delimited string. Use Equals when the entire field value must match.

## Segments and Alignments

A sales plan uses the dataset to divide accounts into segments. Each Territory Planning alignment uses a segment and its live dataset. An alignment imports the active Enterprise Territory Management hierarchy as planning areas.

The processing batch uses the area name to locate the Enterprise Territory Management territory with the same name. A mismatch prevents the expected association from being created.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Do not change imported territory or area names.

## Geographic and Rule Matching

When an area has a geographic container, Salesforce first compares the account's configured geographic fields with the container. For example, an alignment can combine a country value with a three-digit postal code value to identify a container. Only accounts that match the container continue to assignment-rule evaluation. Confirm the order and delimiter that the implementation uses before you create a custom boundary key.

Salesforce evaluates rules configured directly on the area. It also evaluates a parent area's rules when Apply to Child Area is selected. If an area has a container but no assignment rules, every account that matches the container qualifies for the area. If an area has no container, its area rules determine qualification.

## Output Records

For a qualifying account and area, Salesforce creates an Object Territory 2 Association between the account and the matching Enterprise Territory Management territory. These associations are shown as manual assigned accounts in Enterprise Territory Management. Area owners and assigned users produce User Territory 2 Association records. Owners have no territory role; assigned users use the role selected in Territory Planning.

The scheduled flow runs the Data Processing Engine (DPE) and waits for the dataset refresh to finish before it starts the account-processing batch. After this process completes, run or schedule the Align Account to Territory job to reconcile Provider Account Territory Information records.