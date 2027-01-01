---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb81d8419614699366d8594626f48b933dc674d5dbf444d4cec769835538ddcc
title: System Resource Locks for B2C Commerce Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_system_resources_per_entity.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_system_resources_per_entity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79d5d1e6900db90752eefc2e96284c6406cee0070c35223d9fac89ac831a6416
description: When you create a B2C Commerce job, prevent another job from modifying system resources while your job is executing.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# System Resource Locks for B2C Commerce Jobs

When you create a B2C Commerce job, prevent another job from modifying system resources while your job is executing.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you can set system resource locks, create the job and add its flows and steps. See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.") and [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.").

Assign the system resource for each entity the job changes. For example, a job that changes customers assigns the profile resource, because customers are related to profile. While the job runs, another job can't change that resource. A lock is re-entrant, so a step in the job can lock a resource that the job already holds.

Use this table to match an entity to its system resource. If the job changes the entity, assign the resource in that row.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40174e64">Entity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40174e67">System Resource </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Content Library</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">content, folder, and library</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Customer</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">profile</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Customer List</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">customerlist</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Product List</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">productlist</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Customer Group</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">customergroup and profile</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Custom Objects</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">customobject</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Catalog</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">catalog, product, and metadata</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Price Book</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">pricebook</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Inventory List</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">inventory</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Order</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">address and order</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Tax Table</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">taxation</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Shipping Method</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">shipping</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Payment Method</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">paymentmethod</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Search Settings</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">searchindex</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Gift Certificate</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">giftcertificate</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Source Code Group</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">sourcecode</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Store</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">store</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Content Slot</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">slot</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Meta Data</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">metadata</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Job Schedules</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">schedule</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Services</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">service, servicecredential, and serviceprofile</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e64 ">Site</td>

            <td data-label="System Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d40174e67 ">
              <p>site</p>
              <p style="margin-bottom:0;">Site import also affects resources for each element of the site that is
                imported. For example, a site import that contains stores locks the store
                resource.</p>
            </td>

          </tr>
        </tbody>
      </table>

The product index Rebuild task locks only itself. The product index update task locks Product, Catalog, and Category.

#### See Also

- [Configure B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_jobs.htm&release=264.0.0&type=5 "Create B2C Commerce jobs with the new job framework. Pipeline jobs from the earlier framework remain in Business Manager.")