---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5291db2aa956e4137aba1df60bca17416d5085f71a145f13a2cb138476105867
title: Create an Activity Template in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_activity_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_activity_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 634efdc15d81ee3e8e845aa2fe5848219a027e5dc8dfa1377736a0e76b23f29d
description: "You can create two types of activity templates: standard and event-driven."
products:
  - Consumer Goods
release: "264"
---
# Create an Activity Template in Retail Execution (Enhanced Model)

You can create two types of activity templates: standard and event-driven.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. From the App Launcher, find and select **Activity Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14895e86">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14895e89">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d14895e86 d14895e89 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Name of an activity template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Description of an activity template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Indicates whether a template is active. You can create activities using active
                  templates only.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Owner</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Owner of a template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Sales org of an activity template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Unique numeric value that defines the sort order of an activity template.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d14895e86 d14895e89 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Description of an activity template in the languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d14895e86 d14895e89 ">Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Consider Customer </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">
                  <p>Indicates whether standard jobs are customer-specific.</p>
                  <ul>
                    <li>If this option is selected, customers or customer sets assigned to an activity are
                      considered for creating standard jobs. Standard jobs appear only in visits created for
                      customers assigned to an activity.</li>
                    <li>If this option isn’t selected, standard jobs appear in visits created for all
                      customers.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Standard Jobs </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Indicates whether an activity template contains standard activity. If this option is
                  selected, you can use this template to create standard jobs. These jobs appear in all
                  visits created using visits template assigned to the activity during the validity period
                  of the activity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Consider Listing </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">When this option is selected, the Facing and Price Target values defined in product
                  assortments sets the target value for a survey. The target value is set as the default
                  value. This field controls the presetting of the corresponding activity field.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Classification</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">
                  <p>Indicates the type of icon shown on mobile devices. The options are:</p>
                  <ul>
                    <li>Non-Standard:
                      Activities
                      used for job lists that are valid for a specific user (manager) and customer. For
                      example, a promotional offer at NTO Atlanta.</li>
                    <li>Standard: Activities independent of customers. For example, a survey to check how
                      well a product is received in the market.</li>
                    <li>Standard with Customer: Customer-specific activities. Customer can be directly
                      assigned to a customer-specific activity, or through customer sets. For example, the
                      number of facings for a particular product at NTO Atlanta.</li>
                    <li>None: Shows no activities. This is the default option.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Consider History </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Indicates whether historical products are considered for creating surveys. This
                  activity template field controls the presetting of the corresponding activity
                  field.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Default Management Type </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">
                  <p>Default management type that's considered by the automatic activity-activation
                    process to generate job lists. The options are:</p>
                  <ul>
                    <li>Sales</li>
                    <li>Service</li>
                    <li>Consultant</li>
                  </ul>
                  <p style="margin-bottom:0;">The default value is Sales. This field controls the presetting of the
                    corresponding activity field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Consider Products </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Indicates whether products that are manually added to an activity are considered
                  while creating surveys. This field controls the presetting of the corresponding activity
                  field.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">User Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">
                  <p>User policy followed by the automatic activity-activation process for determining
                    Customer Managers to whom job lists are assigned. The options are:</p>
                  <ul>
                    <li>All: Creates job lists for all users assigned to the customer.</li>
                    <li>Only Main: Creates a job list for the main manager of a customer. If multiple main
                      managers exist, the system considers the manager who's assigned the manager role for the
                      longest period.</li>
                    <li>First: Creates a job list for the main manager if one exists. If no main manager
                      exists, a job list is created for any manager assigned to the customer. If more than one
                      manager exists, the manager who's assigned the manager role for the longest period is
                      considered.</li>
                  </ul>
                  <p style="margin-bottom:0;">This option controls the presetting of the corresponding activity
                    field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Display in Cockpit </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Determines whether activities are shown on the Your Day cockpit.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e86 ">Duration</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14895e89 ">Default duration of an activity in weeks.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

#### See Also

- [Add Customer Managers](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customer_manager.htm&type=5&language=en_US)