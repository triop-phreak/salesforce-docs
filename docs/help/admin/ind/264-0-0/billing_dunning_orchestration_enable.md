---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd47f0a834cdcd0a1108760bb19e6ab32236fa158c5d217e59c676fefd0fe73
title: Set Up Orchestrated Dunning for Collections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_dunning_orchestration_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_dunning_orchestration_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a25695c1ee2ea55098c10132828d8779cd782e8e1eb20944f2bda8283c30ab92
description: Configure and integrate out-of-the-box Dynamic Revenue Orchestrator templates into Billing to automate the entire dunning lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Orchestrated Dunning for Collections

Configure and integrate out-of-the-box Dynamic Revenue Orchestrator templates into Billing to automate the entire dunning lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120701e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120701e75 ">To install and configure the Dynamic Revenue Orchestrator feature and the Dunning
              Orchestration solution by using Salesforce Go:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120701e75 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Configure the Dynamic Revenue Orchestrator feature in Salesforce Go. Skip this step if it’s already configured.
    
    1. From Setup, in the Quick Find box, enter Salesforce Go, and then select **Salesforce Go**.
    2. Go to the Features tab and filter by Revenue Cloud to view and set up Dynamic Revenue Orchestrator.
    3. Turn on Dynamic Revenue Orchestrator, and then in the Unlock Advanced Functionality section, turn on Future-Dated Steps to configure steps to execute at a future date and time.
    4. To monitor the installation status, in Setup, find and select **Jobs**, and then click **Bulk Data Load Jobs**.
    
    The setup can take a few minutes. We recommend that you wait until the configuration is complete before you proceed further.
2. In Setup, find and select **Billing Settings**, and then turn on Automate Dunning Orchestration.
    
    This action creates the BillingOrchPlanCtxMapping orchestration plan context mapping record with orchestration type as Billing. The context mapping corresponds to the BillingCollectionPlanContext context definition and maps to the CollectionPlan object.
3. Install the Dunning Orchestration solution in Salesforce Go.
    
    1. From Setup, in the Quick Find box, enter Salesforce Go, and then select **Salesforce Go**.
    2. Go to the Initial Setup tab and filter by Revenue Cloud and Data Pack category.
    3. View and install **Dunning Orchestration Solution**.
        
        This step can take a few minutes.
    
    The solution installs a dunning orchestration fulfillment workspace and three email templates.

Your Billing Operations User or Collections and Recovery Specialist is now ready to [initiate dunning orchestration](https://help.salesforce.com/s/articleView?id=ind.billing_configure_dunning_orchestration.htm&release=264.0.0&type=5 "Automate the entire dunning journey—from sending email reminders to manual recovery on payment collections—by using the out-of-the-box Dynamic Revenue Orchestrator (DRO) templates.") on your collection plans.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note After it’s installed, you can’t uninstall the Salesforce Go solutions.

#### See Also

- [Turn on Future-Dated Steps](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_future_dated_steps.htm&language=en_US)