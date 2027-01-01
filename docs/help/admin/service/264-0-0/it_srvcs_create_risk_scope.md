---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb24f4a8e18cf737d9618a6f0875d69d4d1a2f3e648067075e80dc1d93297aa7
title: Define and Apply Risk Scope for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_create_risk_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_risk_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 624ce647f7332a2cc3afe8d8af16489a611fe145844e697487dc3af1fd86c565
description: Define the categories of IT assets, business units, and vendors your team uses to scope risks, and then associate the right scope to each risk record so its impact is grounded in real-world context.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Define and Apply Risk Scope for IT Compliance

Define the categories of IT assets, business units, and vendors your team uses to scope risks, and then associate the right scope to each risk record so its impact is grounded in real-world context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134692e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134692e74 ">To define risk scope types and apply risk scopes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134692e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Create a Risk Scope Type

A Risk Scope Type record represents a broad category used to define what a risk applies to, such as Cloud Region, Business Unit, Configuration Item, or Vendor.

1. From App Launcher, go to the IT Compliance app and select **Risk Scope Type**.
2. Click **New** and enter a name and description that describe the category clearly.
3. Save your changes.

![Common Risk Scope Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Common Risk Scope Types

The categories most teams define for IT compliance risks include:

- Cloud Region. For risks tied to specific data centers or cloud regions, like AWS US-East-1 or Azure East US.
- Business Unit. For risks scoped to organizational units, like North America Sales or EMEA Engineering.
- Configuration Item. For risks that apply to specific servers, databases, or applications in your CMDB.
- Vendor. For risks introduced by third parties, like SaaS providers, outsourced services, or hardware suppliers.
- Physical Office. For risks tied to a particular site, like an HQ in San Francisco or a development center in Bangalore.

## Apply a Risk Scope to a Risk

When a risk scope type is applied to an individual risk, a Risk Scope record is created. the specific instance linked to an individual risk record, To maintain a consistent risk register, define your scope types upfront, and apply specific scopes to risks as they are registered.

1. Go to the risk record you want to scope.
2. On the **Related** tab, click **Add Risk Scope**.
3. Select the risk scope to apply, and then save your changes.

![Example: scoping the phishing risk to North America Sales](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: scoping the phishing risk to North America Sales

Suppose your compliance team has registered a Phishing Attack risk for the North America Sales business unit and now wants to record exactly which part of the IT environment the risk applies to. They apply two risk scopes to the risk record:

- Risk Scope Type: Business Unit. Risk Scope: North America Sales.
- Risk Scope Type: Configuration Item. Risk Scope: Salesforce Sales Cloud (the tenant used by North America Sales).

Together these tell your team exactly what this phishing risk applies to: the Sales Cloud tenant used by North America Sales, not other regions, products, or business units.