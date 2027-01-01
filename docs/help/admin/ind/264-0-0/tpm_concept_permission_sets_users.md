---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac5aef7888394749d5e3d6571e23d361a1dbd9b1e17f55948cf5292e1db85fc4
title: Permission Sets for TPM Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_permission_sets_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_permission_sets_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3e241bfec12c2f6ef2f7bed1bc274d49316c222aa1449baddffcad4161ad8e9
description: Use permissions sets to give users access to specific features and functions without altering the existing profiles of the users.
products:
  - Consumer Goods
release: "264"
---
# Permission Sets for TPM Users

Use permissions sets to give users access to specific features and functions without altering the existing profiles of the users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign your users the permission set based on the TPM features they use. The permission sets are available with the CG managed package. You don’t need to manage permission sets every time you upgrade the managed package.

Access to most user configuration settings is managed through permission sets. However, some configuration options, such as Layout Assignments and Default Record Types, are configured only at the Profile level. So, when you first install the CG managed package, we recommend that you assign the correct profiles to your users.

Because of technical limitations, some permissions aren’t part of the CG managed package and are grouped together as unmanaged permission sets. The unmanaged permission sets are available as Static Resources. Deploy these permission sets when you first install the CG managed package by importing additional metadata. See [Import Additional Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_task_deploying_adtnl_metadata_workbench.htm&type=5&language=en_US).

## Considerations for Assigning Permission Sets

The managed permission sets are configured with TPM objects, fields, and pages. If you create custom objects and fields, then maintain custom permission sets to manage the custom elements.

To easily manage multiple permission sets for users, group feature permission sets as Permission Set Groups (PSGs). See [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_faqs.htm&type=5&language=en_US).

If you use PSGs, you can mute permissions to remove specific permissions given by permission sets. See [Muting](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_mute.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note TPM permission sets don't give users the read or write access to all records by default. You need to separately give users access to the required records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

You want to give a user these permissions:

- See the Trade Calendar page.
- Create and edit promotions.
- Edit a new custom field for the Promotion object.
- Can’t see the Products tab.

Create a PSG that includes these permission sets:

- CGC Retail and Trade Promotion Management Psl: Required for TPM features
- Lightning Trade Promotion Management Psl: Required for TPM features
- TPM Trade and Account Plan User: To give access to the Trade Calendar page
- TPM Promotion Manager User: To give access to promotions
- TPM Standard User: Required as dependency for TPM features
- Custom Permission Set: To give access to custom Promotion field
- Permission Set Group Muting Permission Set: To mute the Products Tab access and prevent the user from seeing the tab

## Permission Sets for TPM Users

To enable your users to use TPM features, assign these mandatory permission sets to all your users.

 
| Permission Set | Gives permissions to |
| --- | --- |
| CGC Retail and Trade Promotion Management Psl | Use Retail Execution and TPM common features. |
| Lightning Trade Promotion Management Psl | Use TPM features. |

After you’ve assigned the mandatory permission sets to your users, assign feature-specific permission sets to give users access to specific TPM features. Also, assign the required unmanaged permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50199e213">Permission Set</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50199e216">Gives permissions to</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50199e219">Required Unmanaged Permission Sets</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Master Data Admin</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">All TPM features</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard Object Admin</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Finance User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">View funds, and manage multi-fund transactions with record types as transfer
                and drawback.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Finance Manager</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Set up and maintain funds, and create and edit multi-fund transactions.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM RBF User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">View rate-based funds and rate-based funding KPIs.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM RBF Manager</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Create and maintain rate-based funds.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Claim User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Maintain, adjust, combine, and split claims, and also link claims to tactics
                and funds.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Claim Manager</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Maintain, adjust, combine, split, and delete claims, and also link claims to
                tactics and funds.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Real-Time Reporting User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">View and filter real-time reports.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Data Analyst</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Custom objects that are required for analyzing data.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Analytics User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Trade and Account Plan User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">View Trade Planning and Account Plan View pages.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Promotion Manager User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Create, edit, delete, copy, derive, mass copy freeze, and unfreeze TPM
                Promotions.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Assortment Manager</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Create, edit, sync, and delete TPM Assortments.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">
                <p>TPM Standard User</p>
                <p style="margin-bottom:0;">TPM Standard Assortment Manager</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Account Plan User</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">View Account Plans.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">TPM Account Plan Manager</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">View, create, edit, delete, and calculate Account Plans.</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">TPM Standard User</td>

            </tr>
            <tr class="">
              <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e213 ">Use TPM Revenue Prediction Psl</td>

              <td data-label="Gives permissions to" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e216 ">Use the Promotion Uplift Prediction feature</td>

              <td data-label="Required Unmanaged Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e219 ">NA</td>

            </tr>
          </tbody>
        </table>

## Permission Sets for CG Cloud Processing Service Users

Processing Service Users are integration users used to communicate between the Salesforce platform and CG Cloud Processing Services (CGPS). All users set up for these processes require these permission sets:

 
| Permission Set | Give Permission to |
| --- | --- |
| CGC Retail and Trade Promotion Management Psl | Use Retail Execution and TPM common features. |
| Lightning Trade Promotion Management Psl | Use TPM features. |
| CGC Processing Services Register Psl | Use for CGPS processes. |

Depending on the processes that the user is assigned in the Processing Services Pairing App, the user needs certain permission sets in order to execute the process effectively:

   
| Process | Description | Permission Set | Required Unmanaged Permission Sets |
| --- | --- | --- | --- |
| Account Plan Calculation Batch | Calculate account plans. | TPM AccountPlan Calculation Worker | TPM Batch User |
| Calculation Result Export | Export calculation data. | TPM Calculation Result Export Worker | TPM Batch User |
| Fund Calculation Batch | Calculate funds and their KPIs. | TPM Funds Calculation Worker | TPM Batch User |
| Process Orchestration | Orchestrate batch processes and update their status on platform. | TPM Process Orchestration Worker | TPM Batch User |
| Claim Calculation Batch | Calculate claims for promotions. | TPM Claim Calculation Worker | TPM Batch User |
| Assortment - Account Product List Align | Access the Product Assortment Account Product List Alignment (PAAPLA) worker process. PAAPLA is the process that aligns the platform product assortments with the account product lists in processing services. | TPM Product Assortment APL Alignment Worker | TPM Batch User |
| Manage CGCloud Processing Services | Manage processing service pairing. For example, trigger emails when the processing service certificate expires. | TPM Processing Service Manager | TPM Batch User |
| Promotion Calculation Batch | Calculate promotions. | TPM Promotion Calculation Worker | TPM Batch User |
| Rate Based Funding Creation Batch | Calculate rate-based funds. | TPM RBF Calculation Worker | TPM Batch User |
| Refresh Product Information Batch | Refresh product cache. | TPM Refresh Product Info Worker | TPM Batch User |
| Reorganization Batch | Delete obsolete data. | TPM Reorganization Worker | TPM Batch User |
| Real Time Reporting | Generate real-time reports and export KPIs. | TPM Reporting Worker | TPM Batch User |
| Data synchronization from/to Salesforce | Sync data between CGPS and Salesforce. | TPM SF Data Sync Worker | TPM Batch User |
| Trade Promotion Optimization | Run Trade Promotion Optimization processes such as Uplift Prediction. | CG Analytics User and CRM Analytics Plus User | TPM Batch User |

## Migrate to Managed Package Permission Sets

Reassign managed package permission sets to your users, using the mapping table from legacy unmanaged permission sets, to simplify future package upgrades.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
          <colgroup>
            <col>
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Available in: Lightning Experience</p>
                <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                  Cloud is enabled</p>
              </td>

            </tr>
          </tbody>
        </table>

Maintain user permissions with the managed package permission sets to have seamless upgrades. If you started using the Consumer Goods Cloud Trade Promotion Management package before Spring ’25, we recommend that you reassign the managed permission sets to your users from the CG managed package.

After doing this, you won't have to manage permission sets every time you upgrade the managed package.

After you upgrade your Salesforce org to Spring ’25, deploy the additional metadata. See [Import Additional Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_task_deploying_adtnl_metadata_workbench.htm&type=5&language=en_US). When you deploy the additional metadata, these additional permission sets are deployed:

- TPM Analytics User
- TPM Batch User
- TPM Standard Assortment Manager
- TPM Standard Object Admin
- TPM Standard User

These permission sets contain object-level access for standard TPM objects. Use these permission sets in tandem with the managed permission sets. After these permission sets are available in Salesforce, start assigning the managed permission sets to your users. To maintain user configurations such as page layout assignments and default record type assignments that can't be maintained on permission sets, create user profiles.

This table provides the mapping between legacy unmanaged permission sets and their equivalent managed permission sets. Based on the unmanaged permission sets assigned to your users, reassign the managed permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50199e827">Unmanaged Permission Set</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50199e830">Managed Permission Sets</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Business Admin</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_f4q_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_f4q_ffr_pdc">
                  <li>TPM Master Data Admin</li>

                  <li>TPM Standard Object Admin</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Finance Admin</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 ">Merged into TPM Master Data Admin</td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Finance User</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_n4q_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_n4q_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM Finance User</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Finance Manager</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_q4q_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_q4q_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM Finance Manager</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud KAM</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_t4q_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_t4q_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM Standard Assortment Manager</li>

                  <li>TPM Account Plan Manager</li>

                  <li>TPM Finance Manager</li>

                  <li>TPM Claim Manager</li>

                  <li>TPM Promotion Manager User</li>

                  <li>TPM RBF Manager</li>

                  <li>TPM Trade and Account Plan User</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Claim Admin</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 ">Merged into TPM Master Data Admin</td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Claim Finance User</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_bpq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_bpq_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM Finance User</li>

                  <li>TPM Claim User</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Claim User</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_epq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_epq_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM Claim User</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud RBF Admin</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 ">Merged into TPM Master Data Admin</td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud RBF Finance User</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_hpq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_hpq_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM Finance User</li>

                  <li>TPM RBF User</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud RBF User</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_opq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_opq_ffr_pdc">
                  <li>TPM Standard User</li>

                  <li>TPM RBF User</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Real Time Reporting Admin</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 ">Merged into TPM Master Data Admin</td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Real Time Reporting</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 ">TPM Real-Time Reporting User</td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud AccountPlan Calculation Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_spq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_spq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM AccountPlan Calculation Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud SF Data Sync Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_wpq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_wpq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM SF Data Sync Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Funds Calculation Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_aqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_aqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Funds Calculation Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Claim Calculation Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_dqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_dqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Claim Calculation Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Real Time Reporting Calculation Result Export</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_iqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_iqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Calculation Result Export Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Process Orchestration Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_mqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_mqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Process Orchestration Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Product Assortment APL Alignment Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_qqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_qqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Product Assortment APL Alignment Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Promotion Calculation Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_tqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_tqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Promotion Calculation Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud RBF Calculation Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_xqq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_xqq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM RBF Calculation Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Reorganization Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_arq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_arq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Reorganization Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Reporting Worker</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_krq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_krq_ffr_pdc">
                  <li>TPM Batch User</li>

                  <li>TPM Reporting Worker</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Unmanaged Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e827 ">CGCloud Trade Promotion Management Analytics User</td>

              <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d50199e830 "><a name="tpm_permission_set_upgrade__ul_orq_ffr_pdc"><!-- --></a>
                <ul id="tpm_permission_set_upgrade__ul_orq_ffr_pdc">
                  <li>TPM Analytics User</li>

                  <li>TPM Data Analyst</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

To easily manage multiple permission sets for users, we recommend grouping feature permission sets as Permission Set Groups (PSGs). See [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_faqs.htm&type=5&language=en_US).

Here are a few scenarios where you can use PSGs:

- To add additional permissions to custom fields or other metadata. We recommend creating your own permission set with the additional access configurations and add it to the permission set group.
- To remove accesses granted by another permission set: In a permission set group, mute permissions to remove specific permissions. For example, you don’t want a user to access a tab. See [Muting](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_mute.htm&type=5&language=en_US).

You can use different tools when reassigning permission sets to ensure that users retain the same level of access before and after the reassignment.

- In Setup, view a summary for User, Permission Set, and Permission Set Group (PSG) to see the aggregated view of all permissions, object accesses, and field accesses.
- Use the User Access and Permissions Assistant tool to get a condensed view and compare permission sets and PSGs. See [User Access and Permissions Assistant tool](https://admin.salesforce.com/blog/2022/analyze-report-and-manage-permissions-with-the-user-access-and-permissions-assistant).

#### See Also

- [Analyze, Report, and Manage Permissions with the User Access and Permissions Assistant](https://admin.salesforce.com/blog/2022/analyze-report-and-manage-permissions-with-the-user-access-and-permissions-assistant)