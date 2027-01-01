---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3183ec3a2fbdd23f3089b0ec7b1bda9a9adce793ebf0b8acc6f2152ac1af77ea
title: Set Up Field Resources, Regions, and Times for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_resource_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cbaae78df6e8aadc9800205fc7a1fcd4cdd2bf765c6b38437aa4dc9487b2156
description: Create service resource records to represent your care resources in the field and create service territory records to define the regions where your organization provides home health services. Then, use service territory member records to assign your care resources to the region they operate in. You can do all of this in the Field Service Admin app.
products:
  - Health
release: "264"
---
# Set Up Field Resources, Regions, and Times for Home Health

Create service resource records to represent your care resources in the field and create service territory records to define the regions where your organization provides home health services. Then, use service territory member records to assign your care resources to the region they operate in. You can do all of this in the Field Service Admin app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

- **[Create Service Resources for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_resource.htm&release=264.0.0&type=5)**  
    Create a service resource record for each care resource in the field. Field Service uses these records to manage visit assignments.
- **[Create Service Territories for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_territory.htm&release=264.0.0&type=5)**  
    Create service territory records to represent the regions where your organization provides home health services. Define operating hours for each service territory.
- **[Assign a Service Resource to a Service Territory for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_territory_member.htm&release=264.0.0&type=5)**  
    Assign service resources to the service territories that they operate in. Doing so creates a service territory member record that relates the resource and the territory. If necessary, change the operating hours for the service territory member if they differ from the service territory's operating hours.

#### See Also

- [_Field Service_: Set Up Service Territories, Operating Hours, and Shifts for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_set_up_territories_oh.htm&type=5&language=en_US)