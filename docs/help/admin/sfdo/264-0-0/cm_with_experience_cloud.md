---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33a41ed4b01f0f70a973e3336481a58e26561362561f1b61f515af0d7780798c
title: Case Management with Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_with_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_with_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f72c878b1e684f7ae513d74a21fce6d75fb72d056c4f673276a245b8b2faf0
description: Learn how to connect and engage directly with the people who matter most using the power of Experience Cloud.
products:
  - Nonprofit
release: "264"
---
# Case Management with Experience Cloud

Learn how to connect and engage directly with the people who matter most using the power of Experience Cloud.

- **[Build Meaningful Connections](https://help.salesforce.com/s/articleView?id=sfdo.cm_with_experience_cloud.htm&release=264.0.0&type=5)**  
    Connect and engage directly with the people who matter most—whether through a job training community, a recovery program support site, or a client portal—using the power of Experience Cloud.
- **[Learn About Experience Cloud](https://help.salesforce.com/s/articleView?id=sfdo.cm_with_experience_cloud.htm&release=264.0.0&type=5)**  
    Want to know more about creating and using an Experience Cloud site? We have a few options for you.
- **[Learn Which Components Are Available](https://help.salesforce.com/s/articleView?id=sfdo.cm_with_experience_cloud.htm&release=264.0.0&type=5)**  
    Understand the Case Management components that you can use on Experience Cloud site pages.

## Build Meaningful Connections

Connect and engage directly with the people who matter most—whether through a job training community, a recovery program support site, or a client portal—using the power of Experience Cloud.

Use Experience Cloud to create and customize a beautiful, branded home base for your users that includes relevant Salesforce data. For example, create an Experience Cloud site for clients where they can systematically engage with their Case Managers, collaboratively work on their goals, and continuously forge a path to success.

To access the Case Management objects, Experience Cloud users need both an Experience Cloud license and the Case Management Permission Set License. The Nonprofit Experience Cloud SKU grants access to both required licenses.

Ready to see Experience Cloud in action? Watch the Nonprofit Salesforce How-To Series video about [Experience Cloud demo](https://www.youtube.com/watch?v=jdovogfhsxi).

## Learn About Experience Cloud

Want to know more about creating and using an Experience Cloud site? We have a few options for you.

The [Experience Cloud Basics](https://trailhead.salesforce.com/en/content/learn/modules/community_cloud_basics) and [Customize Your Experience Cloud Site](https://trailhead.salesforce.com/en/content/learn/trails/customize-your-community) trails in Trailhead are a great place to start. For tips on setting up your site visit [Set Up an Experience Cloud Site](https://help.salesforce.com/articleview?id=experience.networks_setup_maintain_communities.htm&type=5) in Salesforce Help. When your Experience Cloud site is ready to go, give people access to it by creating partner accounts and assigning the required permission sets (Case Management Permission and Case Management: View) to their community licenses.

For more details, see [Create Partner Users](https://help.salesforce.com/articleview?id=https://help.salesforce.com/s/.htm&type=5) and [Communities User Licenses](https://help.salesforce.com/articleview?id=platform.users_license_types_communities.htm&type=5) in Salesforce Help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note When you assign permission sets, save yourself a heap of time by cloning the existing _Case Management: View_ permission set. Name the new permission set _Site Client: View._

## Learn Which Components Are Available

Understand the Case Management components that you can use on Experience Cloud site pages.

These Case Management components are available in Experience Cloud. As a Salesforce admin, you see this selection of components automatically, and can add them to pages for your Experience Cloud users. Use sharing rules to further manage which records are visible to your users. Take the [Use Sharing Rules for External Users](https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/sharing_rules?trail_id=customize-your-community) trail in Trailhead to learn more.

- [Attendance](https://help.salesforce.com/s/articleview?id=sfdo.create_svcs_and_svc_dels.htm)—add this component to the Service Session object page. Create sharing rules for the Service Participant and Contact objects or manually share Contact records so users can create Service Delivery records. (PMM component)
- [Service Schedule](https://help.salesforce.com/s/articleview?id=sfdo.pmm_service_schedules.htm)—add this component to the Service Schedule object. (PMM component)
- [Case Plan](https://help.salesforce.com/s/articleview?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm)—add this component to the Case Plan object page.
- [Client Card](https://help.salesforce.com/s/articleview?id=sfdo.cm_customize_client_card.htm)—add this component to the Contact object page.
- [Client Card Details](https://help.salesforce.com/s/articleview?id=sfdo.cm_customize_client_card.htm)—add this component to the Contact object page.
- [Client Photo](https://help.salesforce.com/s/articleview?id=sfdo.cm_customize_client_card.htm)—add this component to the Contact object page. To make the photo visible in Experience Cloud, give Read access on Age, Legal Name, and Photo File ID in the _Site Client: View_ permission set.
- [Program Engagement Snapshot](https://help.salesforce.com/s/articleview?id=sfdo.work_with_program_engagements.htm)—add this component to the Contact object. Create sharing rules for the Assessment, Client Note, Case Plan, Program, Service, Service Delivery, and Program Engagement objects.
- [CM: Case Plan](https://help.salesforce.com/s/articleview?id=sfdo.cm_create_case_plan_case_plan_wiz.htm)—add this component to a client site to give clients an overview of their case plan.
- [CM: Case Plan Progress](https://help.salesforce.com/s/articleview?id=sfdo.cm_create_case_plan_case_plan_wiz.htm)—add this component to a client site so that clients can quickly see where they are in the plan.
- [CM: Action Items](https://help.salesforce.com/s/articleview?id=sfdo.cm_create_case_plan_case_plan_wiz.htm)—add this component to a client site so clients can see what they need to do.
- [CM: Action Item Status Picker](https://help.salesforce.com/s/articleview?id=sfdo.cm_update_a_case_plan.htm)—add this component to a client site so clients can update the status of action items.
- CM: My Team—add this component to a client site to display the names of the record owners for any Case Plan and Program Engagement relating to the client. Their contact info is pulled in from their user records. Want to change who’s on the list? Simply change the owner of the records.

Want more? The [Nonprofit Experience Manager App](https://help.salesforce.com/s/articleview?id=sfdo.nonprofit_experience_manager_app.htm) comes with some components as well.