---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35f8c572dc922e270efcfc40c392b6e4a03c8a3ba79481cb38b7f8933e0f2a16
title: Licenses for Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_licenses_for_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_licenses_for_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b538a938a8461145c5471c7663d781e2df9bafa21c9edbc98c9628c8ffbcd2d6
description: Users who book customer appointments, users who take customer appointments, and assets require different licenses.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Licenses for Salesforce Scheduler

Users who book customer appointments, users who take customer appointments, and assets require different licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Salesforce Scheduler is available for an extra cost in Lightning Experience.</p>
            <p style="margin-bottom:0;">Asset Scheduling is available for an extra cost in Lightning Experience.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td>

        </tr>
      </tbody>
    </table>

Users who book customer appointments, such as relationship managers and customer care representatives, and service resources who attend customer appointments, such as financial advisors and wealth managers, must have one of these user licenses.

- Sales Cloud
- Service Cloud
- Industry Cloud, such as Automotive Cloud, Financial Services Cloud, Health Cloud, or Public Sector Cloud
- Digital Experiences (formerly Communities):
    - Customer Community
    - Customer Community Plus
        
        Before allocating the Customer Community Plus license, confirm that the out-of-the-box object permissions for the user profiles associated with the license meet your requirements. For example, service resources with the Customer Community Plus license can’t access leads and opportunities. So when a guest user books an appointment with a service resource who has the Customer Community Plus license, the service resource can’t access the lead details associated with the guest user. See [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US).
    - Partner Community
    - Channel Account

Service resources additionally need the Platform Starter license. The license provides limited capabilities.

See [Cost-Effective Alternative for Creating Service Resources](https://help.salesforce.com/s/articleView?id=platform.ls_schedule_resources_platform_starter_license.htm&release=264.0.0&type=5 "Salesforce Scheduler is an add-on based product. It requires a base license, such as Sales Cloud, Service Cloud, Lightning CRM, or Platform Starter, to operate. If you’re looking for a cost-effective alternative to these base licenses, try the Platform Starter license, a license with limited capabilities. Assign the Lightning Platform Starter license and the Salesforce Scheduler add-on to users, such as sales associates and healthcare providers, who don’t schedule their own appointments. Users, such as customer service representatives, community users, or guest users, can create service appointments for these service resources.").

Users who manage the lobby, such as greeters, need the Salesforce Scheduler Greeter permission set license (PSL) to access the Lobby Management tab. The Greeter PSL is included at no extra cost. For each Salesforce Scheduler license, Salesforce provides 50 Greeter PSLs. For example, an org with one Salesforce Scheduler license gets 50 Greeter PSLs automatically.

Your users can also book assets, such as meeting rooms and equipment, by using Salesforce Scheduler. Asset scheduling is a usage-based entitlement. The number of assets that can be enabled for scheduling depends on the limit for your organization.

- **[Cost-Effective Alternative for Creating Service Resources](https://help.salesforce.com/s/articleView?id=platform.ls_schedule_resources_platform_starter_license.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler is an add-on based product. It requires a base license, such as Sales Cloud, Service Cloud, Lightning CRM, or Platform Starter, to operate. If you’re looking for a cost-effective alternative to these base licenses, try the Platform Starter license, a license with limited capabilities. Assign the Lightning Platform Starter license and the Salesforce Scheduler add-on to users, such as sales associates and healthcare providers, who don’t schedule their own appointments. Users, such as customer service representatives, community users, or guest users, can create service appointments for these service resources.
- **[Supported Licenses for Authenticated External Users](https://help.salesforce.com/s/articleView?id=platform.ls_supported_comm_licenses.htm&release=264.0.0&type=5)**  
    To configure inbound scheduling in your Experience Cloud site or on your website, your authenticated external users must have one of these communities licenses. Communities licenses are used with Experience Cloud sites and legacy portals. Browser support for Experience Cloud sites varies by the device on which you access the site or the template.
- **[View Maximum Schedulable Assets in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_view_max_assets.htm&release=264.0.0&type=5)**  
    Each active asset type resource is included in the schedulable asset limit for your organization. You can view your asset limits and usage counts in the Usage based entitlements report.

#### See Also

- [Supported Licenses for Authenticated External Users](https://help.salesforce.com/s/articleView?id=platform.ls_supported_comm_licenses.htm&release=264.0.0&type=5 "To configure inbound scheduling in your Experience Cloud site or on your website, your authenticated external users must have one of these communities licenses. Communities licenses are used with Experience Cloud sites and legacy portals. Browser support for Experience Cloud sites varies by the device on which you access the site or the template.")
- [_Salesforce.com_: Salesforce Scheduler](https://www.salesforce.com/products/platform/products/lightning-scheduler/)
- [View Maximum Schedulable Assets in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_view_max_assets.htm&release=264.0.0&type=5 "Each active asset type resource is included in the schedulable asset limit for your organization. You can view your asset limits and usage counts in the Usage based entitlements report.")