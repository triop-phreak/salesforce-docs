---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d20b918f84194d70fe090e6a2eef2a06a40792f18b6216cd8525299c1002deb
title: Flow Screen Component Customization in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_manage_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_manage_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0056423b1384ad689d844066e8f251da751de41db8e613ac9d4c3c706c2efeca
description: Customize the information that appears on flow screens. For example, preselect options, autofill values, and filter records.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component Customization in Salesforce Scheduler

Customize the information that appears on flow screens. For example, preselect options, autofill values, and filter records.

- **[Salesforce Scheduler Flows](https://help.salesforce.com/s/articleView?id=platform.ls_flows.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler includes standard flow templates that are specific to scheduling inbound and outbound customer appointments. Use the provided Salesforce Scheduler flows or customize them according to your company’s needs.
- **[Add Components to Salesforce Scheduler Flow Screens](https://help.salesforce.com/s/articleView?id=platform.ls_add_components_to_salesforce_scheduler_flow_screens.htm&release=264.0.0&type=5)**  
    Add components to flow screens to display additional information or to capture additional inputs. For example, add labels and logos for branding.
- **[Change the Fields That Appear on Service Resource Cards](https://help.salesforce.com/s/articleView?id=platform.ls_change_the_fields_that_appear_on_the_service_resource_cards.htm&release=264.0.0&type=5)**  
    Modify the compact layout to change the fields that appear on the service resource cards when users create a service appointment.
- **[Show Images on Service Resource Cards](https://help.salesforce.com/s/articleView?id=platform.ls_show_images_and_ratings_on_service_resource_cards.htm&release=264.0.0&type=5)**  
    Use formula fields to show various types of information, such as ratings and status, as images on service resource cards.
- **[Autofill Fields in the Appointment Review Screen](https://help.salesforce.com/s/articleView?id=platform.ls_autofill_fields_in_the_appointment_review_screen.htm&release=264.0.0&type=5)**  
    Autofill fields, such as phone and email, in the appointment review screen for inbound and outbound flows.
- **[Preselect an Option on the Select Service Resources Page](https://help.salesforce.com/s/articleView?id=platform.ls_preselect_resource_selection_method.htm&release=264.0.0&type=5)**  
    Save a click when scheduling an appointment by preselecting an option on the Select Service Resources page. Enter an appropriate value in the Selected Option attribute, depending on the option you want preselected on the page. Or use the selectedTriageOption variable to set the value of the attribute.
- **[Filter Work Type Groups](https://help.salesforce.com/s/articleView?id=platform.ls_filter_work_type_groups.htm&release=264.0.0&type=5)**  
    Let users schedule appointments faster and with relevant work type groups by applying work type group filters in your appointment flows. Specify a list of comma-separated work type group IDs in the Filter by Work Type Group IDs attribute on the Select Work Type Group flow page. Salesforce Scheduler shows only the work type groups that you specify in the list of work type groups. For example, a customer wants to book an appointment with a banker who has expertise in wealth management and is also fluent in the Spanish language. For this customer, you can only specify work type groups IDs that match the criteria. On the work type group selection page, work type groups appear in alphabetical order.
- **[Enable Service Resource Filtering](https://help.salesforce.com/s/articleView?id=platform.ls_enable_service_resource_filtering.htm&release=264.0.0&type=5)**  
    Let users schedule appointments faster and with the most suitable service resources by applying service resource filters in your appointment flows. Use the Filter by Resource IDs attribute on relevant flow pages to specify a comma-separated list of service resource IDs. Salesforce Scheduler limits its search to the specified list of resources when getting service resources or service territory slots for appointments. On the service resource selection page, service resources appear in the order in which you specify them in the comma-separated list.
- **[Skip the Service Territory Selection Screen](https://help.salesforce.com/s/articleView?id=platform.ls_skip_service_territory_selection_screen.htm&release=264.0.0&type=5)**  
    If you want to use virtual territories or set a default service territory, modify the flow to set a default service territory and skip the Select Service Territory screen. You can skip the service territory selection screen for the Outbound New Appointment, Inbound New Appointment, and Inbound New Guest Appointment flows and their instances. You can also show the service territory address on the review screen if necessary.
- **[Manage Time Zones for Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_manage_time_zones.htm&release=264.0.0&type=5)**  
    Preset a default time zone for appointment time slot pages or dynamically set a time zone for them. Enable the time zone dropdown list on time slot pages to let users schedule appointments in the time zones they prefer.
- **[Add Validation Rules to Service Appointment Fields](https://help.salesforce.com/s/articleView?id=platform.ls_add_validation_rules_to_service_appointment_fields.htm&release=264.0.0&type=5)**  
    Add validation rules to ensure that user inputs meet your requirements. You can also use validation rules to override the default error messages. For example, you can add a validation rule that enables users to save an appointment only after they enter a subject.
- **[Update Flows to Refresh Inputs](https://help.salesforce.com/s/articleView?id=platform.ls_refresh_inputs_on_flow_pages.htm&release=264.0.0&type=5)**  
    Configure your Salesforce Scheduler flows to ensure that when users go back to a page and make changes during appointment scheduling, the changes are reflected on the subsequent pages. Otherwise, if a user doesn't select the right value on a previous page, they must cancel the scheduling process and start over.
- **[Modify the Review Service Appointment Screen](https://help.salesforce.com/s/articleView?id=platform.ls_modify_the_review_service_appointment_screen.htm&release=264.0.0&type=5)**  
    To modify the Review Service Appointment Screen layout for users, change the Service Appointment layout assigned to the users' profile.
- **[Considerations for Creating a Custom Review Service Appointment Screen](https://help.salesforce.com/s/articleView?id=platform.ls_considerations_for_creating_a_custom_review_service_appointment_screen.htm&release=264.0.0&type=5)**  
    If you want to customize the Review Service Appointment screen beyond the inbuilt customization options, create your own screen. For example, create a custom Review Service Appointment Screen if you want to prefill values on the Review Service Appointment screen for guest flows.