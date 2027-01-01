---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89aca2c1a4a6b79ff6e449bb523874894e912fabdd839853190587e396ca327c
title: Usage-Based Entitlements for Connected Vehicles in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_usage_based_licensing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_usage_based_licensing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72e833eb6197409bebb035dfd77ecd750031f7dd884f2f5bc6c01660d6071ee6
description: Vehicle Connected Services in Automotive Cloud includes a set of usage-based entitlements that users can use to perform different actions for connected vehicles. Usage-based entitlements don’t limit what you can do in Salesforce; they are contractually enforced limits that vary based on the consumption of data in an org. The entitlements for connected vehicles can be used as guidance for the optimum number of calls that can be executed for specific actions. If your company’s usage exceeds the allowance, Salesforce contacts you to discuss additions to your contract.
products:
  - Automotive
release: "264"
---
# Usage-Based Entitlements for Connected Vehicles in Automotive Cloud

Vehicle Connected Services in Automotive Cloud includes a set of usage-based entitlements that users can use to perform different actions for connected vehicles. Usage-based entitlements don’t limit what you can do in Salesforce; they are contractually enforced limits that vary based on the consumption of data in an org. The entitlements for connected vehicles can be used as guidance for the optimum number of calls that can be executed for specific actions. If your company’s usage exceeds the allowance, Salesforce contacts you to discuss additions to your contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Make sure the Vehicle Connected Services Monthly Per Unit Entitlement add-on license is provisioned and Connected Vehicle Services is enabled in the org. For per-month entitlements, your contract determines the start and end of the month. You can view the start and end dates for your org’s usage-based entitlements on the Company Information page in Setup.

This table describes the allocations that are granted when you purchase the Vehicle Connected Services Monthly Per Unit Entitlement add-on license. These allocations apply to the org and not to individual users who perform the actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note These allocations are not absolute limits and are contractually enforced. To learn more, contact your Salesforce administrator.

You must also purchase the required number of Omnistudio calls, Business Rules Engine calls, Flow calls, and Business API calls for the connected services separately that compliment the allowed number of calls for each action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23314e77">Usage-Based Entitlement Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23314e80">Usage-Based Entitlement Allowance</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23314e83">What’s Counted?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage-Based Entitlement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e77 ">Active Connected Vehicle Count Limit</td>

            <td data-label="Usage-Based Entitlement Allowance" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e80 ">You can mark 1 vehicle as Connected Services Active per add-on license.</td>

            <td data-label="What’s Counted?" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e83 ">
              <p>Each Vehicle Connected Services Monthly Per Unit Entitlement add-on license gives
                access to one unit of connected vehicle. To activate more vehicles for connected services,
                you must purchase additional add-on licenses.</p>
              <p>For example, if you purchase 10,000
                units of the add-on license, you can mark 10,000 Vehicle records in your org as Connected
                Services Active.</p>
              <p style="margin-bottom:0;">If a vehicle is marked as connected after the start date of a month,
                the vehicle is considered in calculations for the entire month.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage-Based Entitlement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e77 ">Actionable Vehicle Event Orchestration Limit</td>

            <td data-label="Usage-Based Entitlement Allowance" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e80 ">300 per month (150 expression-set and 150 flow-based orchestrations)</td>

            <td data-label="What’s Counted?" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e83 ">
              <p>For each vehicle where connected services are active, you can trigger 150
                actionable event orchestrations per month per execution procedure type. You can
                trigger the Orchestration Inbound Events (POST) API triggered for each connected
                vehicle 300 times per month to trigger orchestrations for critical events that the
                telematics provider raises.</p>
              <p style="margin-bottom:0;">For example, if 10,000 connected vehicles are active in the org, the total number
                of event orchestrations allowed is 30,00,000 (10,000*300) per month distributed
                across expression-set based and flow based.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage-Based Entitlement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e77 ">Vehicle Get Status API Limit</td>

            <td data-label="Usage-Based Entitlement Allowance" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e80 ">300 per month.</td>

            <td data-label="What’s Counted?" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e83 ">
              <p>For each vehicle where connected services are active, you can trigger 300 Get Status API
                calls per month. The Get Status API retrieves the values of key vehicle metrics such as
                fuel level, odometer reading, latitude, longitude, ignition status, or any other attribute
                of your choice in real time from the telematics provider, and shows the values on a Vehicle
                record. Each time the panel is refreshed and loads with new values, 1 call is consumed for
                a vehicle.</p>
              <p style="margin-bottom:0;">For example, if 10,000 connected vehicles are active in the org, the total number of API
                calls allowed is 30,00,000 (10,000*300) per month.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage-Based Entitlement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e77 ">Vehicle Remote Notification API Limit</td>

            <td data-label="Usage-Based Entitlement Allowance" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e80 ">150 per month.</td>

            <td data-label="What’s Counted?" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e83 ">
              <p>For each vehicle where connected services are active, you can trigger 150 Vehicle Remote
                Notification API calls per month. The Vehicle Remote Actions API sends a remote
                notification to the human machine interface (HMI) of a connected vehicle to update the
                driver about subscriptions, upcoming appointments, repair estimates, or other key
                information.</p>
              <p style="margin-bottom:0;">For example, if 10,000 connected vehicles are active in the org, the total number of API
                calls allowed is 15,00,000 (10,000*150) per month.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage-Based Entitlement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e77 ">Vehicle Remote Action API Limit</td>

            <td data-label="Usage-Based Entitlement Allowance" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e80 ">150 per month.</td>

            <td data-label="What’s Counted?" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e83 ">
              <p>For each vehicle where connected services are active, you can trigger 150 Vehicle Remote
                Actions API calls per month. The Vehicle Remote Actions API gets the current status of all
                doors for a connected vehicle so users can lock or unlock one or multiple doors in real
                time.</p>
              <p style="margin-bottom:0;">For example, if 10,000 connected vehicles are active in the org, the total number of API
                calls allowed is 15,00,000 (10,000*300) per month.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage-Based Entitlement Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e77 ">Vehicle Connected Actions and Events Limit</td>

            <td data-label="Usage-Based Entitlement Allowance" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e80 ">750 per month. This is a cumulative count that includes actionable event orchestration
              inbound calls, Get Status calls, Remote Notification calls, and Remote Action calls.</td>

            <td data-label="What’s Counted?" class="slds-cell-wrap" style="vertical-align:top;" headers="d23314e83 ">
              <p>For each vehicle where connected services are active, you can trigger 750 API calls for a
                connected vehicle per month in total. The individual limits are still adhered to.</p>
              <p style="margin-bottom:0;">For example, if 10,000 connected vehicles are active in the org, the total number of API
                calls allowed is 75,00,000 per month (10,000*750).</p>
            </td>

          </tr>
        </tbody>
      </table>