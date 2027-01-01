---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ace09cadf6c9e97e6d82afa238b0608d2aa4c6b7aed2ac0a32d1474a85d9069
title: Design Consideration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/collect_health_verifications_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.collect_health_verifications_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc6549e8ac4574c51604d1c4a02e54c526dad6a2bea67e47a5f6e511df0f09e
description: Keep these design considerations in mind when you collect health verifications to return to work.
products:
  - Cross Cloud
release: "264"
---
# Design Consideration

Keep these design considerations in mind when you collect health verifications to return to work.

## Employee Object

This solution kit uses the Employee object in the Work.com solution to achieve the desired result. This solution kit can be modified to work with other objects in Salesforce, including, but not limited to:

- Users
- Person Accounts
- Contacts
- Custom Objects

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/images/icon_note.png)

Note This solution kit isn’t tested against External Objects.

## Health Verification Object Permissions

The Health Verification object in this solution kit is a Custom Object. Implement this solution kit with the standard Employee, User, Person Account, or Contact Objects and use the Health Verification object as a related list. Do so by setting your permissions structure so that only authorized personnel can view this sensitive employee data. Salesforce recommends that you consult with your human resources and legal counsel to determine who can access and verify this information.

## Options for Displaying the Health Verification Flow to Employees

The Health Verification Lightning Flow can be presented to employees in multiple ways. Popular display methods include:

- Community Page within the Work.com Employee Workspace
- Community Page within an Employee Community
- Lightning App Page within a Work.com org
- Custom login flow assigned to specific profiles

## Flow Security in Communities

Override the run flow permission to assign access to specific flows based on permission set or profile as a best practice. Avoid allowing access to all flows based solely on the run flow permission. When using flows, remember to keep flow limits and Apex governor limits in mind.

## Enable Field History Tracking

Field history tracking is used to monitor changes in specific field values. Companies can use Field History Tracking to understand health verification record field changes for auditing purposes.

## Agent Experience

To improve the agent review experience, companies can set up Quick Actions on the Health Verification objects to quickly update the Health Verification Status Field.

#### See Also

- [Salesforce Help: How Does Flow Security Work?](https://help.salesforce.com/articleView?id=flow_distribute_security.htm&type=0&language=en_US)
- [Salesforce Help: Track Object Field History](https://help.salesforce.com/articleView?id=xcloud.tracking_field_history_for_custom_objects.htm&type=5&language=en_US)
- [Salesforce Help: Create Object-Specific Quick Actions](https://help.salesforce.com/articleView?id=platform.creating_object_specific_actions.htm&type=5&language=en_US)
- [Salesforce Help: Employee Workspace](https://help.salesforce.com/articleView?id=service.employee_workspace.htm&type=5&language=en_US)
- [Salesforce Help: Understand the Work.com Data Model](https://help.salesforce.com/articleView?id=service.wcc_setup_understand_data_model.htm&type=5&language=en_US)
- [Salesforce Help: Lightning Page Types](https://help.salesforce.com/articleView?id=platform.lightning_page_types.htm&type=5&language=en_US)
- [Salesforce Help: Custom Login Flows](https://help.salesforce.com/articleView?id=xcloud.security_login_flow.htm&type=5&language=en_US)
- [Salesforce Help: General Flow Limits](https://help.salesforce.com/articleView?id=platform.flow_considerations_limit.htm&type=5&language=en_US)