---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60482004ee29f6581da0fcabd172163b8c7210dc6e262dde5b4f1c4fddfcec7f
title: Recommended WDC Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 817cbd0a3b763fe790ca5908be3579a3974f2cf836044f823a4e2d576ac9ca30
description: Create different permission sets for different types of WDC users.
products:
  - Sales Cloud
release: "264"
---
# Recommended WDC Permission Sets

Create different permission sets for different types of WDC users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong>WDC</strong> is available for existing WDC customers in <strong>Professional Edition</strong>,
              <strong>Enterprise Edition</strong>, <strong>Performance Edition</strong>, <strong>Unlimited Edition</strong>, and
              <strong>Developer Edition</strong>.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Starting in Spring ’22, WDC isn’t available to new Salesforce customers. For existing customers, WDC features and records from Badges, Skills, and Thanks aren’t affected and will remain available in the application beyond Spring ’22. WDC Goals, Coaching, Feedback, Performance, and Rewards features won’t appear in the application anymore, and records created previously will no longer be accessible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note On May 1, 2020, we rebranded this suite. It's now called WDC.

Create new permission sets for each type of WDC user.

Use the tables below to assign the appropriate object settings and system permissions for each permission set.

## Standard User

The Standard User permission set gives a user all the basic WDC functionality.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Standard User Object Settings">
        <caption>Standard User Object Settings</caption>
        <colgroup>
          <col style="width:23.549488054607508%">
          <col style="width:18.08873720136519%">
          <col style="width:11.177474402730377%">
          <col style="width:10.324232081911264%">
          <col style="width:10.153583617747442%">
          <col style="width:8.532423208191126%">
          <col style="width:9.385665529010241%">
          <col style="width:8.788395904436861%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e117">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e120">Tab Settings</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e123">Read</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e126">Create</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e129">Edit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e133">Delete</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e136">View All Data (VAD)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e139">Modify All Data (MAD)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e117 ">Badges (tab)</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e120 ">
              <p>Available <a name="workcom_impl_permission_sets__image_ng1_bnj_vcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="workcom_impl_permission_sets__image_ng1_bnj_vcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span></p>
              <p style="margin-bottom:0;">Visible <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span></p>
            </td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e123 ">&nbsp;</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e126 ">&nbsp;</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e129 ">&nbsp;</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e133 ">&nbsp;</td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e136 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e117 ">Documents</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e120 ">&nbsp;</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e123 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e126 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e129 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e133 ">&nbsp;</td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e136 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e117 ">Endorsements</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e120 ">&nbsp;</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e123 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e126 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e129 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e133 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e136 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e117 ">Recognition (tab)</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e120 ">
              <p>Available <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span></p>
              <p style="margin-bottom:0;">Visible
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
              </p>
            </td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e123 ">&nbsp;</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e126 ">&nbsp;</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e129 ">&nbsp;</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e133 ">&nbsp;</td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e136 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e117 ">Skills</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e120 ">
              <p>Available <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span></p>
              <p style="margin-bottom:0;">Visible
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
              </p>
            </td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e123 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e126 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e129 ">&nbsp;</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e133 ">&nbsp;</td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e136 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e117 ">Skill Users</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e120 ">&nbsp;</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e123 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e126 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e129 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e133 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e136 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e139 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Standard User System Permissions  
| System Permissions | Enabled |
| --- | --- |
| API Enabled | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |
| Edit Events | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |
| Edit Tasks | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |

## WDC Administrator

The WDC Administrator permission set gives a user full administrative access to WDC objects and features. This permission set should be assigned instead of the Standard User permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Standard User Object Settings">
        <caption>Standard User Object Settings</caption>
        <colgroup>
          <col style="width:23.549488054607508%">
          <col style="width:18.08873720136519%">
          <col style="width:11.177474402730377%">
          <col style="width:10.324232081911264%">
          <col style="width:10.153583617747442%">
          <col style="width:8.532423208191126%">
          <col style="width:9.385665529010241%">
          <col style="width:8.788395904436861%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e504">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e507">Tab Settings</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e510">Read</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e513">Create</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e516">Edit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e520">Delete</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e523">View All Data (VAD)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7627e526">Modify All Data (MAD)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e504 ">Badges (tab)</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e507 ">
              <p>Available <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span></p>
              <p style="margin-bottom:0;">Visible
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
              </p>
            </td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e510 ">&nbsp;</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e513 ">&nbsp;</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e516 ">&nbsp;</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e520 ">&nbsp;</td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e523 ">&nbsp;</td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e526 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e504 ">Documents</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e507 ">&nbsp;</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e510 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e513 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e516 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e520 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e523 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e526 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e504 ">Endorsements</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e507 ">&nbsp;</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e510 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e513 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e516 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e520 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e523 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e526 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e504 ">Skills</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e507 ">
              <p>Available <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span></p>
              <p style="margin-bottom:0;">Visible
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
              </p>
            </td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e510 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e513 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e516 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e520 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e523 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e526 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e504 ">Skill Users</td>

            <td data-label="Tab Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e507 ">&nbsp;</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e510 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e513 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e516 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e520 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="View All Data (VAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e523 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

            <td data-label="Modify All Data (MAD)" class="slds-cell-wrap" style="vertical-align:top;" headers="d7627e526 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png" alt="check icon"></span>
            </td>

          </tr>
        </tbody>
      </table>

WDC Administrator System Permissions  
| System Permissions | Enabled |
| --- | --- |
| API Enabled | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |
| Edit Events | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |
| Edit Tasks | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |
| Moderate Chatter | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |
| View Setup and Configuration | ![check icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/workcom/siteforce_avail.png) |

#### See Also

- [Assign WDC Permission Sets](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_permsets.htm&release=264.0.0&type=5 "Assign permission sets with WDC access to your users from Setup.")