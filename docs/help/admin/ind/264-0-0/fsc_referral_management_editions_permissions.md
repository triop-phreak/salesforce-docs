---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0327c0a806b033dfe2f9f3b65da30a7efcdbe8f79e3ede4a970c5f946efd35cd
title: Editions and Permissions for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d7905bfc3d74b602ad4e8dee4726628d50270f01fc8c15f3d01bbad306d14a1
description: Review the supported products, editions, and permissions for Intelligent Referral Management. Then learn how your product handles permissions and how to assign them.
products:
  - Financial Services
release: "264"
---
# Editions and Permissions for Referral Management

Review the supported products, editions, and permissions for Intelligent Referral Management. Then learn how your product handles permissions and how to assign them.

## User Interface

Referral Management is available in Lightning Experience.

## Editions

Intelligent Referral Management is available in Enterprise and Unlimited editions with Financial Services Cloud. However, the Referral Creation from a Meeting Playbook capability in Intelligent Referral Management is available in Enterprise and Unlimited editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.

## Permissions

To set up and use Referral Management, Salesforce admins and users need these permission sets. Typically, a Salesforce admin assigns these permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267374e65">Permission Set Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267374e68">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e65 ">Referral Management Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e68 ">Configure the end-to-end referral process, including intake configurations and
              assignment rules.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e65 ">Referral Management User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e68 ">Create referrals using dynamic intake configuration and track their progress from
              initial intake to final conversion.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e65 ">Financial Services Cloud Extension OR FSC Foundation OR FSC Service OR FSC
              Sales</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e68 ">Access Financial Services Standard Objects</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e65 ">Context Service Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267374e68 ">
              <ul>
                <li>Turn on Context Definitions</li>

                <li>Create and customize context definitions</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>