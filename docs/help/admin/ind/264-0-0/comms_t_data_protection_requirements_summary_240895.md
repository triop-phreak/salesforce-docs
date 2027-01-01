---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11038f41994129bb294ee534ff5af9ee348441db9732c8b11a3469f50dc4cd41
title: Data Protection Requirements Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_data_protection_requirements_summary_240895.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_data_protection_requirements_summary_240895.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 288001ec21f55459db00b0347217e2335da2e95242fa00ba267f848434c32d6e
description: Data protection requirements include protection of Salesforce and fulfillment system credentials, access control for object parameters, disaster recovery plans, and more.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Data Protection Requirements Summary

Data protection requirements include protection of Salesforce and fulfillment system credentials, access control for object parameters, disaster recovery plans, and more.

The following table lists the data protection requirements and their descriptions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24620e31">
              <p style="margin-bottom:0;">Requirement</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24620e36">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Protection of Salesforce credentials</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p style="margin-bottom:0;">All credentials for accessing Salesforce are maintained by the customer, including the credentials that Industries Order Management Plus&nbsp;uses to access Salesforce. Vlocity provides a mechanism to enable the customer to configure these credentials on AWS and protect the configured credentials from the rest of the application in a way that is not accessible by any Vlocity user.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Protection of fulfillment system credentials</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p style="margin-bottom:0;">All credentials for accessing the customer's fulfillment systems are maintained by the customer. Vlocity provides a mechanism to enable the customer to configure these credentials on AWS and protect the configured credentials from the rest of the application in a way that is not accessible by any Vlocity user.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Implement access control for object parameters</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p>Every access, such as create, update, delete and read, of any object in the system is logged to ELK using a distinct log pattern so that the customer can determine who accessed the data and what was accessed. The following operations are logged on the object level:</p>
              <ul>
                <li>
                  <p>Create</p>
                </li>
                <li>
                  <p>Update</p>
                </li>
                <li>
                  <p>Read</p>
                </li>
                <li>
                  <p>Delete</p>
                </li>
              </ul>
              <p style="margin-bottom:0;">For update operations, changes in attributes, such as old and new, and characteristics are also logged.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Track up-time and down-time of&nbsp;Vlocity Order Management Plus</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p style="margin-bottom:0;">The system tracks the up-time and down-time of Order Management Plus. The logs are available to the customer upon request.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Log all user accesses to production environments</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p style="margin-bottom:0;">The system logs all accesses to production environments. The logs are available to the customer upon request.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Control of PII encryption key generation</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p style="margin-bottom:0;">Order Management Plus&nbsp;provide a UI-based mechanism that enables only customer resources to control the PII encryption key generation and encryption process.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e31 ">
              <p style="margin-bottom:0;">Disaster recovery plan</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d24620e36 ">
              <p style="margin-bottom:0;">A documented disaster recovery plan can be made available to the customer.</p>
            </td>
          </tr>
        </tbody>
      </table>