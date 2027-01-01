---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a902ce5f84ccae5098c396e887e0680685c5276943468ac2622b65f16237a5b8
title: Set Up Home Visit Broadcasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_visit_broadcast.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_broadcast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5e93a3b1b341b30881bc8ba54b123968ba0d8c8dbe0e30a630a7dceaf31d6cc
description: Optimize the complex visit broadcasting process of your home health agency by setting up the Field Service Mobile app. Visit broadcasting helps your agency reduce no-shows, handle the ever-increasing demand for care resources, and provide timely patient care by identifying matching care resources for a visit.
products:
  - Health
release: "264"
---
# Set Up Home Visit Broadcasting

Optimize the complex visit broadcasting process of your home health agency by setting up the Field Service Mobile app. Visit broadcasting helps your agency reduce no-shows, handle the ever-increasing demand for care resources, and provide timely patient care by identifying matching care resources for a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

Your home health agency may have some unassigned visits due to a shortage of matching care resources in the service region. Broadcasting visits helps your users to notify resources across multiple regions about such visits. Home Health’s broadcast option enables your schedulers to easily broadcast up to 50 home visits to three service regions in one go. The scheduling policy and the Broadcast Home Healthcare Visit flow work together to identify and notify care resources with matching skills in those regions. Care resources view and accept the broadcasted visits using their Field Service Mobile app. If no care resource accepts the visit within the scheduled visit date, the broadcast request expires.

- **[Add the Broadcasted Visits tab to the Mobile App](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_add_broadcast_tab.htm&release=264.0.0&type=5)**  
    Enable your care resources to view a list of broadcasted visits by adding the Broadcasted Visits tab to the Field Service Mobile app. Configure the tab to show the Schedule Broadcast Appointment Resource list view. Your care resources can then easily scan through the list and identify potential visits that align with their schedule.
- **[Add the Accept Visit Button to the Mobile App](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_add_accept_visit_button.htm&release=264.0.0&type=5)**  
    Update the Schedule Broadcast Appointment object’s page layout with the Accept Visit Lightning and Mobile action. Your care resources can then accept broadcasted visits using this quick action button from their Field Service Mobile app.

#### See Also

- [_Salesforce Help_: Broadcast Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_broadcast_visits.htm&type=5&language=en_US)
- [_Salesforce Help_: Accept Broadcasted Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_accept_broadcasted_visits.htm&type=5&language=en_US)