---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73455b51a2e7754facc5f3994873f5a4fdbd5ffa60ad66bb2f65bb7c60257b29
title: "Work Rule Type: Maximum Travel from Home"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_max_travel_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_max_travel_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ea4f5e0f4fa617bb6b78a0d4db2a93150f0bdaefbea07836b34b7be19f303a
description: Maximum Travel from Home is a Field Service database work rule type for setting the maximum distance or travel time between a resource’s home base and any appointment assigned to the resource. It’s a useful way to minimize mobile workers’ travel time.
products:
  - Field Service
release: "264"
---
# Work Rule Type: Maximum Travel from Home

Maximum Travel from Home is a Field Service database work rule type for setting the maximum distance or travel time between a resource’s home base and any appointment assigned to the resource. It’s a useful way to minimize mobile workers’ travel time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To calculate maximum travel time or distance, Field Service uses aerial routing (as the crow flies).

Work rules of this type are particularly useful if your service territories are functional rather than geographical.

Work rules of this type contain the following settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165048e91">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165048e94">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165048e91 ">Maximum Travel From Home Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165048e94 ">Indicates whether the work rule enforces a maximum travel time or maximum distance.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165048e91 ">Maximum Travel From Home</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165048e94 ">The maximum, which is measured in minutes for travel time and miles or kilometers
            for distance. The miles or kilometers preference is set in the Field Service Admin
            app. Configure the distance unit under <span class="menucascade"><strong class="uicontrol">Field Service Settings</strong> | <strong class="uicontrol">Scheduling</strong> | <strong class="uicontrol">Routing</strong> | <strong class="uicontrol">Travel Speed Unit</strong></span> as <strong class="uicontrol">MPH</strong> for miles, or <strong class="uicontrol">KM/h</strong>
            for kilometers.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d165048e91 ">Relevance Groups</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165048e94 ">
            <p>Available only if relevance groups are implemented. Relevance groups let you apply the
              work rule to a subset of service resources. For example, use relevance groups to enforce
              these policies:</p>
            <ul>
              <li>Don’t assign resources to maintenance appointments that are more than 20 miles from
                their home base.</li>
              <li>Don’t assign highly qualified workers to appointments that are more than 20 miles from
                their home base.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

If a service resource’s home base (address) isn’t specified, the resource isn’t a candidate for any service appointment. If a service appointment lacks geocoordinates (calculated from an address), it can be assigned to any service resource with a home base.

#### See Also

- [Set Up Routing for Travel Time Calculations](https://help.salesforce.com/s/articleView?id=service.pfs_streetlevelrouting.htm&release=264.0.0&type=5 "Salesforce Field Service routing calculates travel times to determine the best route for mobile workers traveling to service appointments. This way, your team can work efficiently and maintain service levels. Accurate routing is essential for optimal scheduling because it provides more accurate travel time predictions so that mobile workers can complete more jobs in less time. This improved accuracy reduces travel costs and improves customer satisfaction by ensuring timely arrivals.")
- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")