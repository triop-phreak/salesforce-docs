---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 140203d983d2051cb0bf61f0acaca8b4e4d5a1fa7c4cede8565f0ebfde17a398
title: Synchronize the Next and Last Interactions on the Account Object (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sync_interactions_on_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sync_interactions_on_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6e7080774611d3ce0e236326f1611c312fca5337eb4230f4d4dbccca38a0273
description: Schedule an Apex job to set up a batch job for next and last interaction calculations.
products:
  - Financial Services
release: "264"
---
# Synchronize the Next and Last Interactions on the Account Object (Managed Package)

Schedule an Apex job to set up a batch job for next and last interaction calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience.
              </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong>
                editions.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From **Setup** in the Quick Find box, enter apex, and then select **Apex Classes**.
2. Click **Schedule Apex**.
3. Enter a job name.
4. For Apex Class, look up and select **ContactInteractionSchedulable**.
5. Select the batch job.
6. Enter today’s date as the start and end date.
7. Choose the start time. The batch job is scheduled to run every 15 minutes.
8. Save your changes.