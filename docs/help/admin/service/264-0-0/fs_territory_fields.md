---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24c74829b27750895dcb2c0356954186a9dafaff986e67e853ab3d028e79b8a2
title: Service Territory Fields for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_territory_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_territory_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c219f969d46070da92035a745eba548ead8e2397e5fd2e81a8dac0bde51bc295
description: Service territories, service territory members, and service territory locations have these fields. Sometimes fields aren’t visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Service Territory Fields for Field Service

Service territories, service territory members, and service territory locations have these fields. Sometimes fields aren’t visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Service Territory

Service territories represent regions in which field service work can be performed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113264e78">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113264e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Active</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">Indicates whether the service territory is meant to be used. If a territory is
              inactive, you can’t add members to it or link it to work orders, work order line items, or
              service appointments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">
              <p>An address to associate with the territory. For example, you can list the address of
                the territory’s headquarters. A service territory’s primary members use its address as their
                home base unless a different address is specified on the member record. If the Field Service
                managed package is installed, the home base is used to calculate travel for the first and
                last leg of the day.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When defining an address, make sure that it’s geocoded. Entering a
                    street address can be a requirement.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Average Travel Time (in minutes)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">The average travel time for the service territory in minutes. The value is added to
              the Work Capacity Usage for each scheduled service appointment in the service territory. The
              average travel time must include both travel time and the travel time buffer, if defined.
              See <a href="https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_usage.htm&amp;release=264.0.0&amp;type=5" title="When a work capacity limit (WCL) is activated, Work Capacity Usage (WCU) records with the same criteria are created for each day that has scheduled service appointments within the WCL time range. The time consumed for each WCU aggregates the total scheduled hours of service appointments that conform to the limit criteria that belong to a specific work stream.">Work Capacity Usage (WCU)</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">The description of the territory.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">The name of the territory.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Operating Hours</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">The territory’s operating hours, which indicate when service appointments within the
              territory occur. Service resources who are members of a territory automatically inherit the
              territory’s operating hours unless different hours are specified on the service territory
              member record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Parent Territory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">The territory’s parent service territory, if it has one. For example, a Northern
              California territory can have a State of California territory as its parent.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Top-Level Territory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">(Read only) The top-level territory in a hierarchy of service territories. Depending
              on where a territory lies in the hierarchy, its top-level territory can be the same as its
              parent.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Travel Mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">The travel mode used for travel time calculations. The travel mode includes
              information about the type of transportation, such as a car or walking, whether a vehicle
              can take toll roads, and whether a vehicle is transporting hazardous materials.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e78 ">Typical In-Territory Travel Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e81 ">Estimated number of minutes needed to travel from one location to another within the
              service territory. You can use this field in Apex customization.</td>

          </tr>
        </tbody>
      </table>

## Service Territory Member

Service territory members are service resources who are available to work in the service territory.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113264e212">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113264e215">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">The member’s address. For example, you can list the related service resource’s address
              in this field.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">The date when the service resource is no longer a member of the territory. If the
              resource is scheduled to work in the territory for the foreseeable future, leave this field
              blank. This field is useful for indicating when a temporary relocation ends.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Member Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">(Read only) An auto-generated number identifying the service territory member.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Operating Hours</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">The member’s operating hours, which are inherited from the service territory.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Service Resource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">The service resource assigned to the service territory.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Service Territory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">The service territory that the service resource is assigned to.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">The date when the service resource becomes a member of the service territory.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e212 ">Territory Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113264e215 ">
              <ul>
                <li>Primary: Where the resource works most often. For example, near their home base.
                  Service resources can have only one primary territory at a given time.</li>
                <li>Secondary: Where the resource can be assigned to appointments if needed. Service
                  resources can have multiple secondary territories with overlapping dates.</li>
                <li>Relocation: Representing a temporary move. Resources with relocation territories are always
                  assigned to appointments within their relocation territories during the
                  specified relocation dates.</li>
              </ul>
              <p>For example, a service resource can have these territories.</p>
              <ul>
                <li>Primary territory: West Chicago</li>
                <li>Secondary territories:<ul>
                    <li>East Chicago</li>
                    <li>South Chicago</li>
                  </ul>
                </li>
                <li>Relocation territory: Manhattan, for a 3-month period</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Service Territory Location

Service territory locations represent locations that belong to a service territory, such as a warehouse located inside a territory.

 
| Field Name | Description |
| --- | --- |
| Location | The related location. |
| Service Territory | The related service territory. |
| Service Territory Location Number | An auto-generated number identifying the territory location. |

#### See Also

- [Create Service Territories for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_territories.htm&release=264.0.0&type=5 "Organize your field service workforce by creating service territories from Guided Setup or from the Service Territories tab. Tailor these territories to represent geographic regions—such as cities, counties, or neighborhoods—or functional areas such as field sales and field service, depending on your business needs. For utility customers, service territories can include specific business units such as Gas or Electric. The territory location is stored in the address section. If you plan to build out a hierarchy of service territories, create the highest-level territories first.")
- [Guidelines for Creating Service Territories for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_territory_guidelines.htm&release=264.0.0&type=5 "Learn how to use service territories to track where your field service team works and to organize your field workforce.")