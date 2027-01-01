---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95edae8c5307c2531d6b4dda54c99f0b90a2b6a67f17d257ec626e54dcdc49d9
title: Considerations for Metrics and Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_insurance_admin_considerations_metrics_charts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_insurance_admin_considerations_metrics_charts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75a085c83780efbaa37a32148c02e01eef895338f568040a9432c5829447b479
description: Review these points to better understand the information that appears in charts and metrics on various Lightning components and in the deployed distribution performance reports.
products:
  - Financial Services
release: "264"
---
# Considerations for Metrics and Charts

Review these points to better understand the information that appears in charts and metrics on various Lightning components and in the deployed distribution performance reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Report Charts on the Insurance Agent Reports Component

- The charts group policies and policy premiums by policy type. Policies without a policy type are grouped under a type represented by a hyphen (-).
    
    ![Sales Performance by Policy Type Chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_charts_no_policytype.png)
- By default, the MTD (Month to Date) filter is applied to the charts wherever applicable. Although MTD signifies Month to Date, it includes records for the entire month and not just from the first of the month to the current date. Similarly, QTD (Quarter to Date) and YTD (Year to Date) include data for the entire quarter and year.
    
    ![Sales Performance by Policy Type Chart with Filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_charts_filters.png)
- Filter selections don’t persist across user sessions. They are reset to MTD the next time you log in.
- The sale-related charts include all new policies irrespective of whether they are active or inactive.
- When calculating the renewal-related charts, the following conditions apply.
    - Only active policies are counted.
    - If both the DateRenewed and PreviousRenewalDate values are available, DateRenewed is used to calculate the metrics and charts.
    - Only the most recent renewal of a policy in the selected time period is counted. For example, in a quarter, if five of an agent’s six policies were renewed once and the sixth policy was renewed once every month of the quarter, the Policies Renewed metric shows six renewals for that quarter.
- When a policy is renewed, depending on how policy records are managed in your Salesforce org, perform one of these steps to ensure that the renewal-related charts are correctly calculated.
    - If a new record is created for each renewal of the policy, mark the old policy record inactive (IsActive = False).
    - If the same record is updated for every renewal of the policy, clear the DateRenewed field after the new policy comes into effect.
- A chart includes a record only when certain fields in that record are populated and they match the criteria specific to that metric or chart. For example, when drawing the Sales Performance by Policy Type chart, a policy is counted only when it meets all of these criteria:
    - The policy has a producer (ProducerId) associated with it, and the InternalUserId on the Producer object is mapped to the logged-in user.
    - The date on which the policy was sold (SaleDate) is within the selected time period (MTD, QTD, or YTD).
    - The policy is a new policy and not a renewed policy (IsRenewedPolicy = False).

Use this table to learn how charts are calculated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you select the Include policies with multiple producers option for charts, chart calculations use the Producer Policy Assignment object to fetch both single-producer and multi-producer policies. They ignore the lookup from the Insurance Policy object to the Producer object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Report Charts on the Insurance Agent Reports Component">
        <caption>Report Charts on the Insurance Agent Reports Component</caption>
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242755e135">Report Chart</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242755e138">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242755e141">Calculation (Without ProducerPolicyAssignment)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242755e144">Calculation (With ProducerPolicyAssignment)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e135 ">Sales Performance by Policy Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e138 ">The number of policies sold and the sum of the premium for those policies. The
              records are grouped by policy type.</td>

            <td data-label="Calculation (Without ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e141 ">
              <p>Number of policies sold = COUNT (Id) FROM InsurancePolicy WHERE
                Producer.InternalUserId = Current User AND IsRenewedPolicy = False AND SaleDate IN
                Selected Time Period, GROUP BY PolicyType, ORDER BY SUM (GrossWrittenPremium)</p>
              <p style="margin-bottom:0;">Total premium = SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE
                Producer.InternalUserId = Current User AND IsRenewedPolicy = False AND SaleDate IN
                Selected Time Period, GROUP BY PolicyType, ORDER BY SUM (GrossWrittenPremium)</p>
            </td>

            <td data-label="Calculation (With ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e144 ">
              <p>Number of policies sold = COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT
                InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId =
                Current User) AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period,
                GROUP BY PolicyType, ORDER BY SUM (GrossWrittenPremium)</p>
              <p style="margin-bottom:0;">Total premium = SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN
                (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE
                Producer.InternalUserId = Current User) AND IsRenewedPolicy = False AND SaleDate
                IN Selected Time Period, GROUP BY PolicyType, ORDER BY SUM
                (GrossWrittenPremium)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e135 ">Renewals Performance by Policy Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e138 ">The number of policies renewed and the sum of the premium for those policies.
              The records are grouped by policy type.</td>

            <td data-label="Calculation (Without ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e141 ">
              <p>Premium for policies renewed = SUM (GrossWrittenPremium) FROM InsurancePolicy
                WHERE Producer.InternalUserId = Current User AND (DateRenewed OR
                PreviousRenewalDate IN Selected Time Period) AND IsActive = True, GROUP BY
                PolicyType</p>
              <p style="margin-bottom:0;">Premium for policies yet to be renewed = SUM (GrossWrittenPremium) FROM
                InsurancePolicy WHERE Producer.InternalUserId = Current User AND (RenewalDate OR
                FinalRenewalDate IN Selected Time Period) AND DateRenewed = NULL AND IsActive =
                True, GROUP BY PolicyType</p>
            </td>

            <td data-label="Calculation (With ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e144 ">
              <p>Premium for policies renewed = SUM (GrossWrittenPremium) FROM InsurancePolicy
                WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE
                Producer.InternalUserId = Current User) AND (DateRenewed OR PreviousRenewalDate IN
                Selected Time Period) AND IsActive = True, GROUP BY PolicyType</p>
              <p style="margin-bottom:0;">Premium for policies yet to be renewed = SUM (GrossWrittenPremium) FROM
                InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId from
                ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND
                (RenewalDate OR FinalRenewalDate IN Selected Time Period) AND DateRenewed = NULL
                AND IsActive = True, GROUP BY PolicyType</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e135 ">Monthly Sales and Renewals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e138 ">The sum of the premium for the policies sold and policies renewed in the past
              twelve months. The records are grouped by month.</td>

            <td data-label="Calculation (Without ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e141 ">
              <p>Policies sold = SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE
                Producer.InternalUserId = Current User AND IsRenewedPolicy = False AND SaleDate IN
                Last 12 Months, GROUP BY Calendar_Year (SaleDate), Calendar_Month (SaleDate),
                ORDER BY Calendar_Year (SaleDate), Calendar_Month (SaleDate)</p>
              <p style="margin-bottom:0;">Policies renewed = SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE
                Producer.InternalUserId = Current User AND IsActive = True AND (DateRenewed OR
                PreviousRenewalDate IN Last 12 Months) AND DateRenewed = NULL, GROUP BY
                Calendar_Year (DateRenewed), Calendar_Month (DateRenewed), ORDER BY Calendar_Year
                (DateRenewed), Calendar_Month (DateRenewed)</p>
            </td>

            <td data-label="Calculation (With ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e144 ">
              <p>Policies sold = SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN
                (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE
                Producer.InternalUserId = Current User) AND IsRenewedPolicy = False AND SaleDate
                IN Last 12 Months, GROUP BY Calendar_Year (SaleDate), Calendar_Month (SaleDate),
                ORDER BY Calendar_Year (SaleDate), Calendar_Month (SaleDate)</p>
              <p style="margin-bottom:0;">Policies renewed = SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN
                (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE
                Producer.InternalUserId = Current User) AND IsActive = True AND (DateRenewed OR
                PreviousRenewalDate IN Last 12 Months) AND DateRenewed = NULL, GROUP BY
                Calendar_Year (DateRenewed), Calendar_Month (DateRenewed), ORDER BY Calendar_Year
                (DateRenewed), Calendar_Month (DateRenewed)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e135 ">Average Opportunity Closure Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e138 ">The average time the agent took to close an opportunity. The records are
              grouped by policy type.</td>

            <td data-label="Calculation (Without ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e141 ">AVG (SourceOpportunity.CloseDate - SourceOpportunity.CreatedDate) FROM
              InsurancePolicy WHERE Producer.InternalUserId = Current User AND
              SourceOpportunity.CloseDate IN Last 6 Months, GROUP BY Calendar_Month
              (SourceOpportunity.CloseDate), ORDER BY Calendar_Month
              (SourceOpportunity.CloseDate)</td>

            <td data-label="Calculation (With ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e144 ">AVG (SourceOpportunity.CloseDate - SourceOpportunity.CreatedDate) FROM
              InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment
              WHERE Producer.InternalUserId = Current User) AND SourceOpportunity.CloseDate IN
              Last 6 Months, GROUP BY Calendar_Month (SourceOpportunity.CloseDate), ORDER BY
              Calendar_Month (SourceOpportunity.CloseDate)</td>

          </tr>
          <tr class="">
            <td data-label="Report Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e135 ">Cases Closed and Average Closure Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e138 ">The number of cases closed by the service rep and the average time taken to
              close a case. The records are grouped by case type.</td>

            <td data-label="Calculation (Without ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e141 ">
              <p>Cases closed = COUNT (Id) FROM Case WHERE OwnerId = Current User AND Status =
                Closed AND ClosedDate IN Selected Time Period, ORDER BY Type</p>
              <p style="margin-bottom:0;">Average closure time = AVG (ClosedDate - CreatedDate) WHERE Status = Closed AND
                OwnerID = Current User AND ClosedDate IN Selected Time Period, ORDER BY Type</p>
            </td>

            <td data-label="Calculation (With ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e144 ">
              <p style="margin-bottom:0;">Same as Without ProducerPolicyAssignment</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e135 ">Claims Settled and Average Settlement Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e138 ">The number of claims settled by the service rep and the average time taken to
              settle a claim. The records are grouped by claim type.</td>

            <td data-label="Calculation (Without ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e141 ">
              <p>Claims settled = COUNT (Id) FROM Claim WHERE OwnerId = Current User AND IsClosed
                = True AND FinalizedDate IN Selected Time Period, ORDER BY ClaimType</p>
              <p style="margin-bottom:0;">Average settlement time = AVG (InitiationDate - FinalizedDate) WHERE OwnerId =
                Current User AND IsClosed = True AND FinalizedDate IN Selected Time Period, ORDER
                BY ClaimType</p>
            </td>

            <td data-label="Calculation (With ProducerPolicyAssignment)" class="slds-cell-wrap" style="vertical-align:top;" headers="d242755e144 ">
              <p style="margin-bottom:0;">Same as Without ProducerPolicyAssignment</p>
            </td>

          </tr>
        </tbody>
      </table>

## Metrics on the Insurance Agent Performance Metrics and Insurance Distributor Performance Metrics Components

- By default, the MTD (Month to Date) filter is applied to the metrics. Although MTD signifies Month to Date, it includes records for the entire month and not just from the first of the month to the current date. Similarly, QTD (Quarter to Date) and YTD (Year to Date) include data for the entire quarter and year.
- Filter selections don’t persist across user sessions. They are reset to MTD the next time you log in.
- In metrics, currency ISO codes are used in place of currency symbols. For example, the Premium of Policies Sold metric shows USD 2500 instead of $2500.
    
    ![Performance Metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/insurance/fsc_insurance_metric_usd.png)
- The sale-related metrics include all new policies irrespective of whether they are active or inactive.
- When calculating the renewal-related metrics, the following conditions apply.
    - Only active policies are counted.
    - If both the DateRenewed and PreviousRenewalDate values are available, DateRenewed is used to calculate the metrics and charts.
    - Only the most recent renewal of a policy in the selected time period is counted. For example, in a quarter, if five of an agent’s six policies were renewed once and the sixth policy was renewed once every month of the quarter, the Policies Renewed metric shows six renewals for that quarter.
- When a policy is renewed, depending on how policy records are managed in your Salesforce org, perform one of these steps to ensure that the renewal-related metrics are correctly calculated.
    - If a new record is created for each renewal of the policy, mark the old policy record inactive (IsActive = False).
    - If the same record is updated for every renewal of the policy, clear the DateRenewed field after the new policy comes into effect.
- A metric includes a record only when certain fields in that record are populated and they match the criteria specific to that metric or chart. For example, when calculating the Policies Sold metric, a policy is counted only when it meets all of these criteria:
    - The policy has a producer (ProducerId) associated with it, and the InternalUserId on the Producer object is mapped to the logged-in user.
    - The date on which the policy was sold (SaleDate) is within the selected time period (MTD, QTD, or YTD).
    - The policy is a new policy and not a renewed policy (IsRenewedPolicy = False).

Use this table to learn how metrics are calculated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you select the Include policies with multiple producers option for metrics, metric calculations use the Producer Policy Assignment object to fetch both single-producer and multi-producer policies. They ignore the lookup from the Insurance Policy object to the Producer object.

Insurance Agent Performance Metrics    
| Metric | Description | Calculation (Without ProducerPolicyAssignment) | Calculation (With ProducerPolicyAssignment) |
| --- | --- | --- | --- |
| Policies Sold | The number of policies sold by the insurance agent. | COUNT (Id) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period |
| Premium of Policies Sold | The sum of the premium for the policies sold by the insurance agent. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period |
| Policies Renewed | The number of policies renewed by the insurance agent. | COUNT (Id) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True |
| Premium of Policies Renewed | The sum of the premium for the policies renewed by the insurance agent. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True |
| Policy Renewal Rate | The percentage of policies that were renewed. | COUNT (InsurancePolicy.Id) WHERE Producer.InternalUserId = Current User AND DateRenewed OR PreviousRenewalDate IN Selected Time Period AND IsActive = True / (COUNT (InsurancePolicy.Id) WHERE Producer.InternalUserId = Current User AND DateRenewed OR PreviousRenewalDate IN Selected Time Period AND IsActive = True + COUNT (InsurancePolicy.Id) WHERE Producer.InternalUserId = Current User AND RenewalDate OR FinalRenewalDate IN Selected Time Period AND DateRenewed = NULL AND IsActive = True) | COUNT (InsurancePolicy.Id) WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True/COUNT (InsurancePolicy.Id) WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True+COUNT (InsurancePolicy.Id) WHERE Id IN (SELECT InsurancePolicyId from ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND RenewalDate OR FinalRenewalDate IN Selected Time Period AND DateRenewed = NULL AND IsActive = True) |
| Lead Conversion Ratio | The percentage of leads that were converted into opportunities. | % Leads WHERE OwnerId = Current User AND IsConverted = True AND CreatedDate IN Selected Time Period | Same as Without ProducerPolicyAssignment |
| Cases Closed | The number of cases closed by the service rep. | COUNT (Id) FROM Case WHERE OwnerId = Current User AND Status = Closed AND ClosedDate IN Selected Time Period | Same as Without ProducerPolicyAssignment |
| Case Closure Time | The average number of days the service rep took to close a case. | AVG (ClosedDate - CreatedDate) WHERE Status = Closed AND OwnerID = Current User AND ClosedDate IN Selected Time Period | Same as Without ProducerPolicyAssignment |
| Claims Settled | The number of claims settled by the service rep. | COUNT (Id) FROM Claim WHERE OwnerId = Current User AND IsClosed = True AND FinalizedDate IN Selected Time Period | Same as Without ProducerPolicyAssignment |
| Claim Settlement Time | The average number of days the service rep took to settle a claim. | AVG (InitiationDate - FinalizedDate) WHERE OwnerId = Current User AND IsClosed = True AND FinalizedDate IN Selected Time Period | Same as Without ProducerPolicyAssignment |

Distributor Performance Metrics on a Sales Manager’s Home Page    
| Metric | Description | Calculation (Without ProducerPolicyAssignment) | Calculation (With ProducerPolicyAssignment) |
| --- | --- | --- | --- |
| Policies Sold | The number of policies sold by all distributors that the sales manager owns. | COUNT (Id) FROM InsurancePolicy WHERE Producer.Account.OwnerId = Current User AND IsRenewedPolicy = FALSE AND SaleDate IN Selected Time Period | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.OwnerId = Current User) AND IsRenewedPolicy = FALSE AND SaleDate IN Selected Time Period |
| Premium of Policies Sold | The sum of the premium for the policies sold by all distributors that the sales manager owns. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.Account.OwnerId = Current User AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.OwnerId = Current User) AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period |
| Policies Renewed | The number of policies renewed by all distributors that the sales manager owns. | COUNT (Id) FROM InsurancePolicy WHERE Producer.Account.OwnerId = Current User AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.OwnerId = Current User) AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True |
| Premium of Policies Renewed | The sum of the premium for the policies renewed by all distributors that the sales manager owns. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.Account.OwnerId = Current User AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.OwnerId = Current User) AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True |
| Policy Renewal Rate | Ratio of policies renewed to total policies up for renewal during a specific time period. | COUNT (InsurancePolicy.Id) WHERE Producer.Account.OwnerId = Current User AND (DateRenewed IN Selected Time Period OR (PreviousRenewalDate IN Selected Time Period AND DateRenewed = NULL)) AND IsActive=True / COUNT (InsurancePolicy.Id) WHERE Producer.Account.OwnerId = Current User AND (DateRenewed IN Selected Time Period OR (PreviousRenewalDate IN Selected Time Period AND DateRenewed = NULL)) AND IsActive=True + COUNT (InsurancePolicy.Id) WHERE Producer.Account.OwnerId = Current User AND (RenewalDate IN Selected Time Period OR FinalRenewalDate IN Selected Time Period) AND IsActive=True AND DateRenewed = NULL | COUNT (InsurancePolicy.Id) WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.ownerId = Current User AND (InsurancePolicy.DateRenewed IN Selected Time Period OR (InsurancePolicy.PreviousRenewalDate = IN Selected Time Period AND InsurancePolicy.DateRenewed= null )) AND IsActive=True /COUNT (InsurancePolicy.Id) WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.ownerId = Current User AND (InsurancePolicy.DateRenewed IN Selected Time Period OR (InsurancePolicy.PreviousRenewalDate = IN Selected Time Period AND InsurancePolicy.DateRenewed= null )) AND IsActive=True + COUNT (InsurancePolicy.Id) WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.ownerId = Current User AND (InsurancePolicy.RenewalDate IN Selected Time Period OR InsurancePolicy.FinalRenewalDate IN Selected Time Period) AND InsurancePolicy.DateRenewed= null AND InsurancePolicy.IsActive=True) |
| Policies Canceled | The number of policies that were canceled. | COUNT(Id) FROM InsurancePolicy WHERE Producer.Account.OwnerId = Current User AND CancellationDate IN Selected Time Period | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.Account.OwnerId = Current User AND CancellationDate IN Selected Time Period) |

Distributor Performance Metrics on a Distributor’s (Account) Record Page    
| Metric | Description | Calculation (Without ProducerPolicyAssignment) | Calculation (With ProducerPolicyAssignment) |
| --- | --- | --- | --- |
| Policies Sold | The number of policies sold by the distributor. | COUNT (Id) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period) |
| Premium of Policies Sold | The sum of the premium for the policies sold by the distributor. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND IsRenewedPolicy = False AND SaleDate IN Selected Time Period) |
| Policies Renewed | The number of policies renewed by the distributor. | COUNT (Id) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True) |
| Premium of Policies Renewed | The sum of the premium for the policies renewed by the distributor. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND (DateRenewed OR PreviousRenewalDate IN Selected Time Period) AND IsActive = True) |
| Policy Renewal Rate | Ratio of policies renewed to total policies up for renewal during a specific time period. | COUNT (InsurancePolicy.Id) WHERE Producer.AccountId = 'This Account' AND (DateRenewed IN Selected Time Period OR (PreviousRenewalDate IN Selected Time Period AND DateRenewed = NULL)) AND IsActive=True / COUNT (InsurancePolicy.Id) WHERE Producer.AccountId = 'This Account' AND (DateRenewed IN Selected Time Period OR (PreviousRenewalDate IN Selected Time Period AND DateRenewed = NULL)) AND IsActive=True + COUNT (InsurancePolicy.Id) WHERE Producer.AccountId = 'This Account' AND (RenewalDate IN Selected Time Period OR FinalRenewalDate IN Selected Time Period) AND IsActive=True AND DateRenewed = NULL | COUNT (InsurancePolicy.Id) WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = Current User AND (InsurancePolicy.DateRenewed IN Selected Time Period OR (InsurancePolicy.PreviousRenewalDate = IN Selected Time Period AND InsurancePolicy.DateRenewed= null )) AND IsActive=True /COUNT (InsurancePolicy.Id) WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = Current User AND (InsurancePolicy.DateRenewed IN Selected Time Period OR (InsurancePolicy.PreviousRenewalDate = IN Selected Time Period AND InsurancePolicy.DateRenewed= null )) AND IsActive=True + COUNT (InsurancePolicy.Id) WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = Current User AND (InsurancePolicy.RenewalDate IN Selected Time Period OR InsurancePolicy.FinalRenewalDate IN Selected Time Period) AND InsurancePolicy.DateRenewed= null AND InsurancePolicy.IsActive=True) |
| Policies Canceled | The number of policies that were canceled. | COUNT(Id) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND CancellationDate IN Selected Time Period | COUNT(Id) FROM InsurancePolicy WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND InsurancePolicy.CancellationDate IN Selected Time Period) |
| Total Premiums of Policies Canceled | The sum of the premium for the policies that were canceled. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND CancellationDate IN Selected Time Period | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE ID IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND InsurancePolicy.CancellationDate IN Selected Time Period) |
| Average Policies Sold per Customer | The average number of policies that the distributor sold to each customer. | Count (Id) FROM InsurancePolicy WHERE Producer.AccountId = 'This Account' AND SaleDate IN Selected Time Period AND InsurancePolicy.IsRenewedPolicy = false / COUNT\_DISTINCT (NameInsuredId) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND SaleDate IN Selected Time Period AND InsurancePolicy.IsRenewedPolicy = false | Count (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND SaleDate IN Selected Time Period AND InsurancePolicy.IsRenewedPolicy = false) / COUNT\_DISTINCT (NameInsuredId) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND SaleDate IN Selected Time Period AND InsurancePolicy.IsRenewedPolicy = false) |
| Average Premium of Policies Sold | The average premium for all the policies that the distributor sold. | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND DateRenewed IN Selected Time Period OR (PreviousRenewalDate IN Selected Time Period AND DateRenewed= null ) AND IsActive=True) / Count (Id) FROM InsurancePolicy WHERE Producer.AccountId = This Account AND SaleDate IN Selected Time Period AND InsurancePolicy.IsRenewedPolicy = false | SUM (GrossWrittenPremium) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND DateRenewed IN Selected Time Period OR (PreviousRenewalDate IN Selected Time Period AND DateRenewed= null ) AND IsActive=True)) / Count (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.AccountId = This Account AND SaleDate IN Selected Time Period AND InsurancePolicy.IsRenewedPolicy = false) |

## Metrics on the Insurance Agent Action Items Component

- The policy-related metrics include only active policies.

Use this table to learn how the metrics on the Insurance Agent Action Items component are calculated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you select the Include policies with multiple producers option for metrics, metric calculations use the Producer Policy Assignment object to fetch both single-producer and multi-producer policies. They ignore the lookup from the Insurance Policy object to the Producer object.

   
| Metric | Description | Calculation (Without ProducerPolicyAssignment) | Calculation (With ProducerPolicyAssignment) |
| --- | --- | --- | --- |
| Cases Escalated | The number of escalated cases assigned to the agent. | COUNT (Id) FROM Case WHERE OwnerId = Current User AND IsEscalated = True | Same as Without ProducerPolicyAssignment |
| Open Cases | The number of open cases assigned to the agent. | COUNT (Id) FROM Case WHERE OwnerId = Current User AND IsClosed = False | Same as Without ProducerPolicyAssignment |
| Open Claims | The number of open claims assigned to the agent. | COUNT (Id) FROM Claim WHERE OwnerId = Current User AND IsClosed = False | Same as Without ProducerPolicyAssignment |
| Open Opportunities | The number of open opportunities assigned to the agent. | COUNT (Id) FROM Opportunity WHERE OwnerId = Current User AND IsClosed = False | Same as Without ProducerPolicyAssignment |
| Payment-Due Policies | The number of policies with payment due within the selected time period. | COUNT (Id) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND PaymentDueDate = Selected Time Period AND IsActive = True | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND PaymentDueDate = Selected Time Period AND IsActive = True |
| Policies About to Lapse | The number of policies with final renewal date within the selected time period. | COUNT (Id) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND FinalRenewalDate = Selected Time Period AND DateRenewed = NULL AND IsActive = True | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND FinalRenewalDate = Selected Time Period AND DateRenewed = NULL AND IsActive = True |
| Policies Up for Renewal | The number of policies with renewal date within the selected time period. | COUNT (Id) FROM InsurancePolicy WHERE Producer.InternalUserId = Current User AND (RenewalDate = Selected Time Period OR FinalRenewalDate = Selected Time Period) AND DateRenewed = NULL AND IsActive = True | COUNT (Id) FROM InsurancePolicy WHERE Id IN (SELECT InsurancePolicyId FROM ProducerPolicyAssignment WHERE Producer.InternalUserId = Current User) AND (RenewalDate = Selected Time Period OR FinalRenewalDate = Selected Time Period) AND DateRenewed = NULL AND IsActive = True |
| Unread Leads | The number of leads assigned to the agent but not yet read by the agent. | COUNT (Id) FROM Lead WHERE OwnerId = Current User AND IsUnreadByOwner = True | Same as Without ProducerPolicyAssignment |