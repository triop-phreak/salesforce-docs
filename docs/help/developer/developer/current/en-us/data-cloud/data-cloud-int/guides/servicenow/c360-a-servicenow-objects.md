---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 910f32abadd821d4f33247f208c385a3ecdf598cfa935f03e93b4c6db1ec85b9
title: ServiceNow Connector Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/servicenow/c360-a-servicenow-objects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-servicenow-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d24f6c18c7e1814de92a65cfd0f34f82cd2bf66638e8d90428ba52de91ac404c
products:
  - Data 360
---
# ServiceNow Connector Objects

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                                                          | Description                                           |
| ------------------------------------------------------------- | ----------------------------------------------------- |
| [applicationonservers](#applicationonservers)                 | The ServiceNow view application_on_servers.           |
| [appenginev1ctroleuser](#appenginev1ctroleuser)               | The ServiceNow view app_engine_v1_ct_role_user.       |
| [assocroles](#assocroles)                                     | The ServiceNow view assoc_roles.                      |
| [astcontract](#astcontract)                                   | The ServiceNow table ast_contract.                    |
| [astlicensebase](#astlicensebase)                             | The ServiceNow table ast_license_base.                |
| [changerequest](#changerequest)                               | The ServiceNow table change_request.                  |
| [changerequestmetric](#changerequestmetric)                   | The ServiceNow view change_request_metric.            |
| [changerequestsla](#changerequestsla)                         | The ServiceNow view change_request_sla.               |
| [changetaskmetric](#changetaskmetric)                         | The ServiceNow view change_task_metric.               |
| [changetasksla](#changetasksla)                               | The ServiceNow view change_task_sla.                  |
| [changetasktimeworked](#changetasktimeworked)                 | The ServiceNow view change_task_time_worked.          |
| [cmdbci](#cmdbci)                                             | The ServiceNow table cmdb_ci.                         |
| [cmdbmetric](#cmdbmetric)                                     | The ServiceNow table cmdb_metric.                     |
| [cmdbmultisourcediffqueryview](#cmdbmultisourcediffqueryview) | The ServiceNow view cmdb_multisource_diff_query_view. |
| [cmdbmultisourceview](#cmdbmultisourceview)                   | The ServiceNow view cmdb_multisource_view.            |
| [cmdbtaskchg](#cmdbtaskchg)                                   | The ServiceNow view cmdb_task_chg.                    |
| [cmnbuilding](#cmnbuilding)                                   | The ServiceNow table cmn_building.                    |
| [cmncontexthelp](#cmncontexthelp)                             | The ServiceNow table cmn_context_help.                |
| [cmncostcenter](#cmncostcenter)                               | The ServiceNow table cmn_cost_center.                 |
| [cmndepartment](#cmndepartment)                               | The ServiceNow table cmn_department.                  |
| [cmnlocation](#cmnlocation)                                   | The ServiceNow table cmn_location.                    |
| [cmnmappage](#cmnmappage)                                     | The ServiceNow table cmn_map_page.                    |
| [cmnnotifdevice](#cmnnotifdevice)                             | The ServiceNow table cmn_notif_device.                |
| [cmnnotifdevicevariable](#cmnnotifdevicevariable)             | The ServiceNow table cmn_notif_device_variable.       |
| [cmnnotifgrmember](#cmnnotifgrmember)                         | The ServiceNow table cmn_notif_grmember.              |
| [cmnnotifgroup](#cmnnotifgroup)                               | The ServiceNow table cmn_notif_group.                 |
| [cmnnotifmessage](#cmnnotifmessage)                           | The ServiceNow table cmn_notif_message.               |
| [cmnnotifserviceprovider](#cmnnotifserviceprovider)           | The ServiceNow table cmn_notif_service_provider.      |
| [cmnotherschedule](#cmnotherschedule)                         | The ServiceNow table cmn_other_schedule.              |
| [cmnrelativeduration](#cmnrelativeduration)                   | The ServiceNow table cmn_relative_duration.           |
| [cmnschedule](#cmnschedule)                                   | The ServiceNow table cmn_schedule.                    |
| [cmnscheduleblackout](#cmnscheduleblackout)                   | The ServiceNow table cmn_schedule_blackout.           |
| [cmnschedulecondition](#cmnschedulecondition)                 | The ServiceNow table cmn_schedule_condition.          |
| [cmnschedulemaintenance](#cmnschedulemaintenance)             | The ServiceNow table cmn_schedule_maintenance.        |
| [cmnschedulepage](#cmnschedulepage)                           | The ServiceNow table cmn_schedule_page.               |
| [cmnschedulespan](#cmnschedulespan)                           | The ServiceNow table cmn_schedule_span.               |
| [cmntimelinepage](#cmntimelinepage)                           | The ServiceNow table cmn_timeline_page.               |
| [cmntimelinepagestyle](#cmntimelinepagestyle)                 | The ServiceNow table cmn_timeline_page_style.         |
| [cmntimelinesubitem](#cmntimelinesubitem)                     | The ServiceNow table cmn_timeline_sub_item.           |
| [cxsrelevantdoctask](#cxsrelevantdoctask)                     | The ServiceNow view cxs_relevant_doc_task.            |
| [dashboardwpermission](#dashboardwpermission)                 | The ServiceNow view dashboard_w_permission.           |
| [diagnosticsresultview](#diagnosticsresultview)               | The ServiceNow view diagnostics_result_view.          |
| [diagrammeraction](#diagrammeraction)                         | The ServiceNow table diagrammer_action.               |
| [expertpanel](#expertpanel)                                   | The ServiceNow table expert_panel.                    |
| [flowreportchunk](#flowreportchunk)                           | The ServiceNow view flow_report_chunk.                |
| [incident](#incident)                                         | Usage information for the operation incident.rsd.     |
| [incidentmetric](#incidentmetric)                             | The ServiceNow view incident_metric.                  |
| [incidentsla](#incidentsla)                                   | The ServiceNow view incident_sla.                     |
| [incidenttimeworked](#incidenttimeworked)                     | The ServiceNow view incident_time_worked.             |
| [Items](#items)                                               | Lists all catalog items.                              |
| [itemoptionnew](#itemoptionnew)                               | The ServiceNow table item_option_new.                 |
| [kbfeedbacktaskmetric](#kbfeedbacktaskmetric)                 | The ServiceNow view kb_feedback_task_metric.          |
| [licensabletable](#licensabletable)                           | The ServiceNow view licensable_table.                 |
| [licensedappusage](#licensedappusage)                         | The ServiceNow view licensed_app_usage.               |
| [licensedetailsassocroles](#licensedetailsassocroles)         | The ServiceNow view license_details_assoc_roles.      |
| [notificationcategoryapi](#notificationcategoryapi)           | The ServiceNow view notification_category_api.        |
| [pawidgetsstats](#pawidgetsstats)                             | The ServiceNow view pa_widgets_stats.                 |
| [privcommandmidserver](#privcommandmidserver)                 | The ServiceNow view priv_command_mid_server.          |
| [problemmetric](#problemmetric)                               | The ServiceNow view problem_metric.                   |
| [problemsla](#problemsla)                                     | The ServiceNow view problem_sla.                      |
| [quarantinedfile](#quarantinedfile)                           | The ServiceNow view quarantined_file.                 |
| [querybasedservicebasicview](#querybasedservicebasicview)     | The ServiceNow view query_based_service_basic_view.   |
| [querybasedservicemapping](#querybasedservicemapping)         | The ServiceNow view query_based_service_mapping.      |
| [question](#question)                                         | The ServiceNow table question.                        |
| [releasefeaturemetric](#releasefeaturemetric)                 | The ServiceNow view release_feature_metric.           |
| [releaseprojectmetric](#releaseprojectmetric)                 | The ServiceNow view release_project_metric.           |
| [releasetaskmetric](#releasetaskmetric)                       | The ServiceNow view release_task_metric.              |
| [releasetasksla](#releasetasksla)                             | The ServiceNow view release_task_sla.                 |
| [reporthomedetails](#reporthomedetails)                       | The ServiceNow view report_home_details.              |
| [sccategory](#sccategory)                                     | The ServiceNow table sc_category.                     |
| [sccatitem](#sccatitem)                                       | The ServiceNow table sc_cat_item.                     |
| [screquestmetric](#screquestmetric)                           | The ServiceNow view sc_request_metric.                |
| [screquestsla](#screquestsla)                                 | The ServiceNow view sc_request_sla.                   |
| [screqitemmetric](#screqitemmetric)                           | The ServiceNow view sc_req_item_metric.               |
| [screqitemsla](#screqitemsla)                                 | The ServiceNow view sc_req_item_sla.                  |
| [sctaskmetric](#sctaskmetric)                                 | The ServiceNow view sc_task_metric.                   |
| [sctasksla](#sctasksla)                                       | The ServiceNow view sc_task_sla.                      |
| [securityacldetail](#securityacldetail)                       | The ServiceNow view security_acl_detail.              |
| [sla](#sla)                                                   | The ServiceNow table sla.                             |
| [snbmclientrecommendationview](#snbmclientrecommendationview) | The ServiceNow view sn_bm_client_recommendation_view. |
| [sppagewidgets](#sppagewidgets)                               | The ServiceNow view sp_page_widgets.                  |
| [subscribeduserswithrole](#subscribeduserswithrole)           | The ServiceNow view subscribed_users_with_role.       |
| [sysauto](#sysauto)                                           | The ServiceNow table sysauto.                         |
| [sysautoscript](#sysautoscript)                               | The ServiceNow table sysauto_script.                  |
| [syslog](#syslog)                                             | The ServiceNow table syslog.                          |
| [sysrule](#sysrule)                                           | The ServiceNow table sysrule.                         |
| [systemdbobject](#systemdbobject)                             | The ServiceNow table system_db_object.                |
| [systemdictionary](#systemdictionary)                         | The ServiceNow table system_dictionary.               |
| [systemdocumentation](#systemdocumentation)                   | The ServiceNow table system_documentation.            |
| [systemimportsetrow](#systemimportsetrow)                     | The ServiceNow table system_import_set_row.           |
| [systemjournalfield](#systemjournalfield)                     | The ServiceNow table system_journal_field.            |
| [systemscriptclient](#systemscriptclient)                     | The ServiceNow table system_script_client.            |
| [systemuipolicy](#systemuipolicy)                             | The ServiceNow table system_ui_policy.                |
| [systemuipolicyaction](#systemuipolicyaction)                 | The ServiceNow table system_ui_policy_action.         |
| [systemuser](#systemuser)                                     | The ServiceNow table system_user.                     |
| [task](#task)                                                 | The ServiceNow table task.                            |
| [taskassessmentdetail](#taskassessmentdetail)                 | The ServiceNow view task_assessment_detail.           |
| [upgradehistoryupdatexml](#upgradehistoryupdatexml)           | The ServiceNow view upgrade_history_update_xml.       |
| [userhaslicenserole](#userhaslicenserole)                     | The ServiceNow view user_has_license_role.            |
| [userrolelicenserole](#userrolelicenserole)                   | The ServiceNow view user_role_license_role.           |
| [ujhbdatabaseview](#ujhbdatabaseview)                         | The ServiceNow view u_jhb_database_view.              |
| [vfieldcreator](#vfieldcreator)                               | The ServiceNow table v_field_creator.                 |
| [wfactivitycontext](#wfactivitycontext)                       | The ServiceNow view wf_activity_context.              |

## applicationonservers

| Name                                | Type   | ReadOnly | References | FilterOnly | Description |
| ----------------------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| appl_discovery_source               | String | False    |            | No         |             |
| appl_name                           | String | False    |            | No         |             |
| appl_running_process_command        | String | False    |            | No         |             |
| appl_running_process_key_parameters | String | False    |            | No         |             |
| appl_sys_class_name                 | String | False    |            | No         |             |
| appl_tcp_port                       | String | False    |            | No         |             |
| hosts_child                         | String | False    |            | No         |             |
| hosts_child_link                    | String | False    |            | No         |             |
| hosts_parent                        | String | False    |            | No         |             |
| hosts_parent_link                   | String | False    |            | No         |             |
| hosts_type                          | String | False    |            | No         |             |
| hosts_type_link                     | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## appenginev1ctroleuser

| Name                          | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| aclrole_sys_security_acl      | String   | False    |            | No         |             |
| aclrole_sys_security_acl_link | String   | False    |            | No         |             |
| aclrole_sys_user_role         | String   | False    |            | No         |             |
| aclrole_sys_user_role_link    | String   | False    |            | No         |             |
| u_active                      | Bool     | False    |            | No         |             |
| u_last_login_time             | Datetime | False    |            | No         |             |
| uacti_allotment_type          | Int      | False    |            | No         |             |
| uacti_license                 | String   | False    |            | No         |             |
| uacti_license_link            | String   | False    |            | No         |             |
| uacti_table_name              | String   | False    |            | No         |             |
| uacti_table_ref               | String   | False    |            | No         |             |
| uacti_table_ref_link          | String   | False    |            | No         |             |
| uhr_role                      | String   | False    |            | No         |             |
| uhr_role_link                 | String   | False    |            | No         |             |
| uhr_user                      | String   | False    |            | No         |             |
| uhr_user_link                 | String   | False    |            | No         |             |
| acl_sys_id                    | String   | False    |            | No         |             |
| acl_active                    | Bool     | False    |            | No         |             |
| acl_name                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## assocroles

| Name                        | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| pkg_sys_id                  | String   | False    |            | No         |             |
| pkg_active                  | Bool     | False    |            | No         |             |
| pkg_enforce_license         | String   | False    |            | No         |             |
| pkg_licensable              | Bool     | False    |            | No         |             |
| pkg_license_category        | String   | False    |            | No         |             |
| pkg_license_model           | String   | False    |            | No         |             |
| pkg_name                    | String   | False    |            | No         |             |
| pkg_source                  | String   | False    |            | No         |             |
| pkg_sys_class_name          | String   | False    |            | No         |             |
| pkg_sys_created_by          | String   | False    |            | No         |             |
| pkg_sys_created_on          | Datetime | False    |            | No         |             |
| pkg_sys_mod_count           | Int      | False    |            | No         |             |
| pkg_sys_tags                | String   | False    |            | No         |             |
| pkg_sys_updated_by          | String   | False    |            | No         |             |
| pkg_sys_updated_on          | Datetime | False    |            | No         |             |
| pkg_trackable               | Bool     | False    |            | No         |             |
| pkg_version                 | String   | False    |            | No         |             |
| role_sys_id                 | String   | False    |            | No         |             |
| role_assignable_by          | String   | False    |            | No         |             |
| role_assignable_by_link     | String   | False    |            | No         |             |
| role_can_delegate           | Bool     | False    |            | No         |             |
| role_description            | String   | False    |            | No         |             |
| role_elevated_privilege     | Bool     | False    |            | No         |             |
| role_grantable              | Bool     | False    |            | No         |             |
| role_includes_roles         | String   | False    |            | No         |             |
| role_name                   | String   | False    |            | No         |             |
| role_requires_subscription  | String   | False    |            | No         |             |
| role_scoped_admin           | Bool     | False    |            | No         |             |
| role_suffix                 | String   | False    |            | No         |             |
| role_sys_class_name         | String   | False    |            | No         |             |
| role_sys_created_by         | String   | False    |            | No         |             |
| role_sys_created_on         | Datetime | False    |            | No         |             |
| role_sys_mod_count          | Int      | False    |            | No         |             |
| role_sys_name               | String   | False    |            | No         |             |
| role_sys_package            | String   | False    |            | No         |             |
| role_sys_package_link       | String   | False    |            | No         |             |
| role_sys_policy             | String   | False    |            | No         |             |
| role_sys_scope              | String   | False    |            | No         |             |
| role_sys_scope_link         | String   | False    |            | No         |             |
| role_sys_tags               | String   | False    |            | No         |             |
| role_sys_update_name        | String   | False    |            | No         |             |
| role_sys_updated_by         | String   | False    |            | No         |             |
| role_sys_updated_on         | Datetime | False    |            | No         |             |
| fmly_sys_id                 | String   | False    |            | No         |             |
| fmly_app_id                 | String   | False    |            | No         |             |
| fmly_app_name               | String   | False    |            | No         |             |
| fmly_cust_visible           | Bool     | False    |            | No         |             |
| fmly_for_fee                | Bool     | False    |            | No         |             |
| fmly_last_valid_rel         | String   | False    |            | No         |             |
| fmly_level                  | Int      | False    |            | No         |             |
| fmly_license_check_required | Bool     | False    |            | No         |             |
| fmly_lineage_id             | String   | False    |            | No         |             |
| fmly_lineage_name           | String   | False    |            | No         |             |
| fmly_lob_id                 | String   | False    |            | No         |             |
| fmly_lob_name               | String   | False    |            | No         |             |
| fmly_primary                | Bool     | False    |            | No         |             |
| fmly_scope                  | String   | False    |            | No         |             |
| fmly_skip_custom_role_eval  | Bool     | False    |            | No         |             |
| fmly_sys_created_by         | String   | False    |            | No         |             |
| fmly_sys_created_on         | Datetime | False    |            | No         |             |
| fmly_sys_mod_count          | Int      | False    |            | No         |             |
| fmly_sys_tags               | String   | False    |            | No         |             |
| fmly_sys_updated_by         | String   | False    |            | No         |             |
| fmly_sys_updated_on         | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## astcontract

| Name                       | Type     | ReadOnly | References | FilterOnly | Description                                                       |
| -------------------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------------- |
| vendor                     | String   | False    |            | No         | The vendor column for the table ast_contract.                     |
| renewable                  | String   | False    |            | No         | The renewable column for the table ast_contract.                  |
| tax_rate                   | String   | False    |            | No         | The tax_rate column for the table ast_contract.                   |
| contract_model             | String   | False    |            | No         | The contract_model column for the table ast_contract.             |
| state                      | String   | False    |            | No         | The state column for the table ast_contract.                      |
| sys_class_name             | String   | False    |            | No         | The sys_class_name column for the table ast_contract.             |
| ends                       | Datetime | False    |            | No         | The ends column for the table ast_contract.                       |
| total_cost                 | String   | False    |            | No         | The total_cost column for the table ast_contract.                 |
| contract_administrator     | String   | False    |            | No         | The contract_administrator column for the table ast_contract.     |
| cost_center                | String   | False    |            | No         | The cost_center column for the table ast_contract.                |
| expiration                 | String   | False    |            | No         | The expiration column for the table ast_contract.                 |
| description                | String   | False    |            | No         | The description column for the table ast_contract.                |
| cost_adjustment_type       | String   | False    |            | No         | The cost_adjustment_type column for the table ast_contract.       |
| payment_schedule           | String   | False    |            | No         | The payment_schedule column for the table ast_contract.           |
| renewal_options            | String   | False    |            | No         | The renewal_options column for the table ast_contract.            |
| license_type               | String   | False    |            | No         | The license_type column for the table ast_contract.               |
| vendor_account             | String   | False    |            | No         | The vendor_account column for the table ast_contract.             |
| cost_adjustment_percentage | String   | False    |            | No         | The cost_adjustment_percentage column for the table ast_contract. |
| payment_amount             | String   | False    |            | No         | The payment_amount column for the table ast_contract.             |
| renewal_end_date           | Datetime | False    |            | No         | The renewal_end_date column for the table ast_contract.           |
| process                    | String   | False    |            | No         | The process column for the table ast_contract.                    |
| ratecard                   | String   | False    |            | No         | The ratecard column for the table ast_contract.                   |
| cost_per_unit              | String   | False    |            | No         | The cost_per_unit column for the table ast_contract.              |
| monthly_cost               | String   | False    |            | No         | The monthly_cost column for the table ast_contract.               |
| sys_mod_count              | String   | False    |            | No         | The sys_mod_count column for the table ast_contract.              |
| commitment                 | String   | False    |            | No         | The commitment column for the table ast_contract.                 |
| sys_created_by             | String   | False    |            | No         | The sys_created_by column for the table ast_contract.             |
| approval_history           | String   | False    |            | No         | The approval_history column for the table ast_contract.           |
| sys_updated_by             | String   | False    |            | No         | The sys_updated_by column for the table ast_contract.             |
| number                     | String   | False    |            | No         | The number column for the table ast_contract.                     |
| active                     | String   | False    |            | No         | The active column for the table ast_contract.                     |
| sales_tax                  | String   | False    |            | No         | The sales_tax column for the table ast_contract.                  |
| renewal_contact            | String   | False    |            | No         | The renewal_contact column for the table ast_contract.            |
| license_quantity_entitled  | String   | False    |            | No         | The license_quantity_entitled column for the table ast_contract.  |
| starts                     | Datetime | False    |            | No         | The starts column for the table ast_contract.                     |
| sub_total_cost             | String   | False    |            | No         | The sub_total_cost column for the table ast_contract.             |
| location                   | String   | False    |            | No         | The location column for the table ast_contract.                   |
| po_number                  | String   | False    |            | No         | The po_number column for the table ast_contract.                  |
| sys_domain                 | String   | False    |            | No         | The sys_domain column for the table ast_contract.                 |
| short_description          | String   | False    |            | No         | The short_description column for the table ast_contract.          |
| cost_adjustment_reason     | String   | False    |            | No         | The cost_adjustment_reason column for the table ast_contract.     |
| tax_cost                   | String   | False    |            | No         | The tax_cost column for the table ast_contract.                   |
| invoice_payment_terms      | String   | False    |            | No         | The invoice_payment_terms column for the table ast_contract.      |
| terms_and_conditions       | String   | False    |            | No         | The terms_and_conditions column for the table ast_contract.       |
| vendor_contract            | String   | False    |            | No         | The vendor_contract column for the table ast_contract.            |
| cost_adjustment            | String   | False    |            | No         | The cost_adjustment column for the table ast_contract.            |
| tax_exempt                 | String   | False    |            | No         | The tax_exempt column for the table ast_contract.                 |
| renewal_date               | Datetime | False    |            | No         | The renewal_date column for the table ast_contract.               |
| substate                   | String   | False    |            | No         | The substate column for the table ast_contract.                   |
| approver                   | String   | False    |            | No         | The approver column for the table ast_contract.                   |
| lifetime_cost              | String   | False    |            | No         | The lifetime_cost column for the table ast_contract.              |
| yearly_cost                | String   | False    |            | No         | The yearly_cost column for the table ast_contract.                |
| sys_created_on             | Datetime | False    |            | No         | The sys_created_on column for the table ast_contract.             |
| discount                   | String   | False    |            | No         | The discount column for the table ast_contract.                   |
| sys_updated_on             | Datetime | False    |            | No         | The sys_updated_on column for the table ast_contract.             |
| application_model          | String   | False    |            | No         | The application_model column for the table ast_contract.          |
| sys_id [KEY]               | String   | False    |            | No         | The sys_id column for the table ast_contract.                     |
| sys_domain_path            | String   | False    |            | No         | The sys_domain_path column for the table ast_contract.            |
| ItemURL                    | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI.   |

[Return to Top](#objects-supported)

## astlicensebase

| Name              | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| ----------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| number            | String   | False    |            | No         | The number column for the table ast_license_base.               |
| vendor_account    | String   | False    |            | No         | The vendor_account column for the table ast_license_base.       |
| license_count     | String   | False    |            | No         | The license_count column for the table ast_license_base.        |
| option            | String   | False    |            | No         | The option column for the table ast_license_base.               |
| sys_created_on    | Datetime | False    |            | No         | The sys_created_on column for the table ast_license_base.       |
| vendor            | String   | False    |            | No         | The vendor column for the table ast_license_base.               |
| license_key       | String   | False    |            | No         | The license_key column for the table ast_license_base.          |
| upgraded_from     | String   | False    |            | No         | The upgraded_from column for the table ast_license_base.        |
| sys_updated_on    | Datetime | False    |            | No         | The sys_updated_on column for the table ast_license_base.       |
| sys_class_name    | String   | False    |            | No         | The sys_class_name column for the table ast_license_base.       |
| short_description | String   | False    |            | No         | The short_description column for the table ast_license_base.    |
| license_cost      | String   | False    |            | No         | The license_cost column for the table ast_license_base.         |
| sys_id [KEY]      | String   | False    |            | No         | The sys_id column for the table ast_license_base.               |
| invoice_number    | String   | False    |            | No         | The invoice_number column for the table ast_license_base.       |
| location          | String   | False    |            | No         | The location column for the table ast_license_base.             |
| percent_used      | String   | False    |            | No         | The percent_used column for the table ast_license_base.         |
| vendor_contract   | String   | False    |            | No         | The vendor_contract column for the table ast_license_base.      |
| install_count     | String   | False    |            | No         | The install_count column for the table ast_license_base.        |
| manual            | String   | False    |            | No         | The manual column for the table ast_license_base.               |
| sys_created_by    | String   | False    |            | No         | The sys_created_by column for the table ast_license_base.       |
| department        | String   | False    |            | No         | The department column for the table ast_license_base.           |
| description       | String   | False    |            | No         | The description column for the table ast_license_base.          |
| maintenance_cost  | String   | False    |            | No         | The maintenance_cost column for the table ast_license_base.     |
| sys_updated_by    | String   | False    |            | No         | The sys_updated_by column for the table ast_license_base.       |
| parent            | String   | False    |            | No         | The parent column for the table ast_license_base.               |
| purchased         | Datetime | False    |            | No         | The purchased column for the table ast_license_base.            |
| total_cost        | String   | False    |            | No         | The total_cost column for the table ast_license_base.           |
| compliance_level  | String   | False    |            | No         | The compliance_level column for the table ast_license_base.     |
| po_number         | String   | False    |            | No         | The po_number column for the table ast_license_base.            |
| license_available | String   | False    |            | No         | The license_available column for the table ast_license_base.    |
| discoverable_key  | String   | False    |            | No         | The discoverable_key column for the table ast_license_base.     |
| sys_mod_count     | String   | False    |            | No         | The sys_mod_count column for the table ast_license_base.        |
| ItemURL           | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## changerequest

| Name                         | Type     | ReadOnly | References | FilterOnly | Description                                                           |
| ---------------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------------- |
| outside_maintenance_schedule | String   | False    |            | No         | The outside_maintenance_schedule column for the table change_request. |
| on_hold_reason               | String   | False    |            | No         | The on_hold_reason column for the table change_request.               |
| start_date                   | Datetime | False    |            | No         | The start_date column for the table change_request.                   |
| cab_date                     | Datetime | False    |            | No         | The cab_date column for the table change_request.                     |
| close_code                   | String   | False    |            | No         | The close_code column for the table change_request.                   |
| requested_by                 | String   | False    |            | No         | The requested_by column for the table change_request.                 |
| backout_plan                 | String   | False    |            | No         | The backout_plan column for the table change_request.                 |
| change_plan                  | String   | False    |            | No         | The change_plan column for the table change_request.                  |
| implementation_plan          | String   | False    |            | No         | The implementation_plan column for the table change_request.          |
| sys_id [KEY]                 | String   | False    |            | No         | The sys_id column for the table change_request.                       |
| phase                        | String   | False    |            | No         | The phase column for the table change_request.                        |
| review_status                | String   | False    |            | No         | The review_status column for the table change_request.                |
| conflict_status              | String   | False    |            | No         | The conflict_status column for the table change_request.              |
| phase_state                  | String   | False    |            | No         | The phase_state column for the table change_request.                  |
| production_system            | String   | False    |            | No         | The production_system column for the table change_request.            |
| type                         | String   | False    |            | No         | The type column for the table change_request.                         |
| on_hold                      | String   | False    |            | No         | The on_hold column for the table change_request.                      |
| end_date                     | Datetime | False    |            | No         | The end_date column for the table change_request.                     |
| requested_by_date            | Datetime | False    |            | No         | The requested_by_date column for the table change_request.            |
| risk_impact_analysis         | String   | False    |            | No         | The risk_impact_analysis column for the table change_request.         |
| test_plan                    | String   | False    |            | No         | The test_plan column for the table change_request.                    |
| justification                | String   | False    |            | No         | The justification column for the table change_request.                |
| scope                        | String   | False    |            | No         | The scope column for the table change_request.                        |
| review_comments              | String   | False    |            | No         | The review_comments column for the table change_request.              |
| std_change_producer_version  | String   | False    |            | No         | The std_change_producer_version column for the table change_request.  |
| category                     | String   | False    |            | No         | The category column for the table change_request.                     |
| review_date                  | Datetime | False    |            | No         | The review_date column for the table change_request.                  |
| conflict_last_run            | Datetime | False    |            | No         | The conflict_last_run column for the table change_request.            |
| risk                         | String   | False    |            | No         | The risk column for the table change_request.                         |
| reason                       | String   | False    |            | No         | The reason column for the table change_request.                       |
| cab_recommendation           | String   | False    |            | No         | The cab_recommendation column for the table change_request.           |
| delivery_task                | String   | False    |            | No         | The delivery_task column for the table change_request.                |
| upon_approval                | String   | False    |            | No         | The upon_approval column for the table change_request.                |
| work_start                   | Datetime | False    |            | No         | The work_start column for the table change_request.                   |
| delivery_plan                | String   | False    |            | No         | The delivery_plan column for the table change_request.                |
| rejection_goto               | String   | False    |            | No         | The rejection_goto column for the table change_request.               |
| work_end                     | Datetime | False    |            | No         | The work_end column for the table change_request.                     |
| upon_reject                  | String   | False    |            | No         | The upon_reject column for the table change_request.                  |
| business_service             | String   | False    |            | No         | The business_service column for the table change_request.             |
| sys_domain                   | String   | False    |            | No         | The sys_domain column for the table change_request.                   |
| sys_created_on               | Datetime | False    |            | No         | The sys_created_on column for the table change_request.               |
| sys_updated_on               | Datetime | False    |            | No         | The sys_updated_on column for the table change_request.               |
| expected_start               | Datetime | False    |            | No         | The expected_start column for the table change_request.               |
| variables                    | String   | False    |            | No         | The variables column for the table change_request.                    |
| number                       | String   | False    |            | No         | The number column for the table change_request.                       |
| comments                     | String   | False    |            | No         | The comments column for the table change_request.                     |
| urgency                      | String   | False    |            | No         | The urgency column for the table change_request.                      |
| opened_at                    | Datetime | False    |            | No         | The opened_at column for the table change_request.                    |
| watch_list                   | String   | False    |            | No         | The watch_list column for the table change_request.                   |
| sla_due                      | Datetime | False    |            | No         | The sla_due column for the table change_request.                      |
| active                       | String   | False    |            | No         | The active column for the table change_request.                       |
| state                        | String   | False    |            | No         | The state column for the table change_request.                        |
| work_notes                   | String   | False    |            | No         | The work_notes column for the table change_request.                   |
| closed_by                    | String   | False    |            | No         | The closed_by column for the table change_request.                    |
| follow_up                    | Datetime | False    |            | No         | The follow_up column for the table change_request.                    |
| work_notes_list              | String   | False    |            | No         | The work_notes_list column for the table change_request.              |
| cmdb_ci                      | String   | False    |            | No         | The cmdb_ci column for the table change_request.                      |
| approval_history             | String   | False    |            | No         | The approval_history column for the table change_request.             |
| business_duration            | Datetime | False    |            | No         | The business_duration column for the table change_request.            |
| location                     | String   | False    |            | No         | The location column for the table change_request.                     |
| user_input                   | String   | False    |            | No         | The user_input column for the table change_request.                   |
| assigned_to                  | String   | False    |            | No         | The assigned_to column for the table change_request.                  |
| escalation                   | String   | False    |            | No         | The escalation column for the table change_request.                   |
| time_worked                  | String   | False    |            | No         | The time_worked column for the table change_request.                  |
| additional_assignee_list     | String   | False    |            | No         | The additional_assignee_list column for the table change_request.     |
| correlation_id               | String   | False    |            | No         | The correlation_id column for the table change_request.               |
| comments_and_work_notes      | String   | False    |            | No         | The comments_and_work_notes column for the table change_request.      |
| order                        | String   | False    |            | No         | The order column for the table change_request.                        |
| made_sla                     | String   | False    |            | No         | The made_sla column for the table change_request.                     |
| sys_mod_count                | String   | False    |            | No         | The sys_mod_count column for the table change_request.                |
| sys_created_by               | String   | False    |            | No         | The sys_created_by column for the table change_request.               |
| sys_updated_by               | String   | False    |            | No         | The sys_updated_by column for the table change_request.               |
| sys_domain_path              | String   | False    |            | No         | The sys_domain_path column for the table change_request.              |
| sys_class_name               | String   | False    |            | No         | The sys_class_name column for the table change_request.               |
| parent                       | String   | False    |            | No         | The parent column for the table change_request.                       |
| priority                     | String   | False    |            | No         | The priority column for the table change_request.                     |
| close_notes                  | String   | False    |            | No         | The close_notes column for the table change_request.                  |
| reassignment_count           | String   | False    |            | No         | The reassignment_count column for the table change_request.           |
| due_date                     | Datetime | False    |            | No         | The due_date column for the table change_request.                     |
| short_description            | String   | False    |            | No         | The short_description column for the table change_request.            |
| company                      | String   | False    |            | No         | The company column for the table change_request.                      |
| approval_set                 | Datetime | False    |            | No         | The approval_set column for the table change_request.                 |
| opened_by                    | String   | False    |            | No         | The opened_by column for the table change_request.                    |
| contact_type                 | String   | False    |            | No         | The contact_type column for the table change_request.                 |
| assignment_group             | String   | False    |            | No         | The assignment_group column for the table change_request.             |
| approval                     | String   | False    |            | No         | The approval column for the table change_request.                     |
| calendar_duration            | Datetime | False    |            | No         | The calendar_duration column for the table change_request.            |
| knowledge                    | String   | False    |            | No         | The knowledge column for the table change_request.                    |
| correlation_display          | String   | False    |            | No         | The correlation_display column for the table change_request.          |
| wf_activity                  | String   | False    |            | No         | The wf_activity column for the table change_request.                  |
| description                  | String   | False    |            | No         | The description column for the table change_request.                  |
| impact                       | String   | False    |            | No         | The impact column for the table change_request.                       |
| closed_at                    | Datetime | False    |            | No         | The closed_at column for the table change_request.                    |
| group_list                   | String   | False    |            | No         | The group_list column for the table change_request.                   |
| activity_due                 | Datetime | False    |            | No         | The activity_due column for the table change_request.                 |

[Return to Top](#objects-supported)

## changerequestmetric

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| md_sys_id                            | String   | False    |            | No         |             |
| md_active                            | Bool     | False    |            | No         |             |
| md_description                       | String   | False    |            | No         |             |
| md_field                             | String   | False    |            | No         |             |
| md_name                              | String   | False    |            | No         |             |
| md_number                            | String   | False    |            | No         |             |
| md_order                             | Int      | False    |            | No         |             |
| md_script                            | String   | False    |            | No         |             |
| md_sys_class_name                    | String   | False    |            | No         |             |
| md_sys_created_by                    | String   | False    |            | No         |             |
| md_sys_created_on                    | Datetime | False    |            | No         |             |
| md_sys_mod_count                     | Int      | False    |            | No         |             |
| md_sys_name                          | String   | False    |            | No         |             |
| md_sys_package                       | String   | False    |            | No         |             |
| md_sys_package_link                  | String   | False    |            | No         |             |
| md_sys_policy                        | String   | False    |            | No         |             |
| md_sys_scope                         | String   | False    |            | No         |             |
| md_sys_scope_link                    | String   | False    |            | No         |             |
| md_sys_tags                          | String   | False    |            | No         |             |
| md_sys_update_name                   | String   | False    |            | No         |             |
| md_sys_updated_by                    | String   | False    |            | No         |             |
| md_sys_updated_on                    | Datetime | False    |            | No         |             |
| md_table                             | String   | False    |            | No         |             |
| md_timeline                          | Bool     | False    |            | No         |             |
| md_type                              | String   | False    |            | No         |             |
| mi_sys_id                            | String   | False    |            | No         |             |
| mi_business_duration                 | Long     | False    |            | No         |             |
| mi_calculation_complete              | Bool     | False    |            | No         |             |
| mi_definition                        | String   | False    |            | No         |             |
| mi_definition_link                   | String   | False    |            | No         |             |
| mi_duration                          | Long     | False    |            | No         |             |
| mi_end                               | Datetime | False    |            | No         |             |
| mi_field                             | String   | False    |            | No         |             |
| mi_field_value                       | String   | False    |            | No         |             |
| mi_id                                | String   | False    |            | No         |             |
| mi_start                             | Datetime | False    |            | No         |             |
| mi_sys_created_by                    | String   | False    |            | No         |             |
| mi_sys_created_on                    | Datetime | False    |            | No         |             |
| mi_sys_mod_count                     | Int      | False    |            | No         |             |
| mi_sys_tags                          | String   | False    |            | No         |             |
| mi_sys_updated_by                    | String   | False    |            | No         |             |
| mi_sys_updated_on                    | Datetime | False    |            | No         |             |
| mi_table                             | String   | False    |            | No         |             |
| mi_value                             | String   | False    |            | No         |             |
| chg_sys_id                           | String   | False    |            | No         |             |
| chg_active                           | Bool     | False    |            | No         |             |
| chg_activity_due                     | Datetime | False    |            | No         |             |
| chg_additional_assignee_list         | String   | False    |            | No         |             |
| chg_approval                         | String   | False    |            | No         |             |
| chg_approval_history                 | String   | False    |            | No         |             |
| chg_approval_set                     | Datetime | False    |            | No         |             |
| chg_assigned_to                      | String   | False    |            | No         |             |
| chg_assigned_to_link                 | String   | False    |            | No         |             |
| chg_assignment_group                 | String   | False    |            | No         |             |
| chg_assignment_group_link            | String   | False    |            | No         |             |
| chg_backout_plan                     | String   | False    |            | No         |             |
| chg_business_duration                | Long     | False    |            | No         |             |
| chg_business_service                 | String   | False    |            | No         |             |
| chg_business_service_link            | String   | False    |            | No         |             |
| chg_cab_date                         | Date     | False    |            | No         |             |
| chg_cab_delegate                     | String   | False    |            | No         |             |
| chg_cab_delegate_link                | String   | False    |            | No         |             |
| chg_cab_recommendation               | String   | False    |            | No         |             |
| chg_cab_required                     | Bool     | False    |            | No         |             |
| chg_calendar_duration                | Long     | False    |            | No         |             |
| chg_category                         | String   | False    |            | No         |             |
| chg_change_plan                      | String   | False    |            | No         |             |
| chg_close_code                       | String   | False    |            | No         |             |
| chg_close_notes                      | String   | False    |            | No         |             |
| chg_closed_at                        | Datetime | False    |            | No         |             |
| chg_closed_by                        | String   | False    |            | No         |             |
| chg_closed_by_link                   | String   | False    |            | No         |             |
| chg_cmdb_ci                          | String   | False    |            | No         |             |
| chg_cmdb_ci_link                     | String   | False    |            | No         |             |
| chg_comments                         | String   | False    |            | No         |             |
| chg_comments_and_work_notes          | String   | False    |            | No         |             |
| chg_company                          | String   | False    |            | No         |             |
| chg_company_link                     | String   | False    |            | No         |             |
| chg_conflict_last_run                | Datetime | False    |            | No         |             |
| chg_conflict_status                  | String   | False    |            | No         |             |
| chg_contact_type                     | String   | False    |            | No         |             |
| chg_correlation_display              | String   | False    |            | No         |             |
| chg_correlation_id                   | String   | False    |            | No         |             |
| chg_delivery_plan                    | String   | False    |            | No         |             |
| chg_delivery_plan_link               | String   | False    |            | No         |             |
| chg_delivery_task                    | String   | False    |            | No         |             |
| chg_delivery_task_link               | String   | False    |            | No         |             |
| chg_description                      | String   | False    |            | No         |             |
| chg_due_date                         | Datetime | False    |            | No         |             |
| chg_end_date                         | Datetime | False    |            | No         |             |
| chg_escalation                       | Int      | False    |            | No         |             |
| chg_expected_start                   | Datetime | False    |            | No         |             |
| chg_follow_up                        | Datetime | False    |            | No         |             |
| chg_group_list                       | String   | False    |            | No         |             |
| chg_impact                           | Int      | False    |            | No         |             |
| chg_implementation_plan              | String   | False    |            | No         |             |
| chg_justification                    | String   | False    |            | No         |             |
| chg_knowledge                        | Bool     | False    |            | No         |             |
| chg_location                         | String   | False    |            | No         |             |
| chg_location_link                    | String   | False    |            | No         |             |
| chg_made_sla                         | Bool     | False    |            | No         |             |
| chg_number                           | String   | False    |            | No         |             |
| chg_on_hold                          | Bool     | False    |            | No         |             |
| chg_on_hold_reason                   | String   | False    |            | No         |             |
| chg_on_hold_task                     | String   | False    |            | No         |             |
| chg_opened_at                        | Datetime | False    |            | No         |             |
| chg_opened_by                        | String   | False    |            | No         |             |
| chg_opened_by_link                   | String   | False    |            | No         |             |
| chg_order                            | Int      | False    |            | No         |             |
| chg_outside_maintenance_schedule     | Bool     | False    |            | No         |             |
| chg_parent                           | String   | False    |            | No         |             |
| chg_parent_link                      | String   | False    |            | No         |             |
| chg_phase                            | String   | False    |            | No         |             |
| chg_phase_state                      | String   | False    |            | No         |             |
| chg_priority                         | Int      | False    |            | No         |             |
| chg_production_system                | Bool     | False    |            | No         |             |
| chg_reason                           | String   | False    |            | No         |             |
| chg_reassignment_count               | Int      | False    |            | No         |             |
| chg_rejection_goto                   | String   | False    |            | No         |             |
| chg_rejection_goto_link              | String   | False    |            | No         |             |
| chg_requested_by                     | String   | False    |            | No         |             |
| chg_requested_by_date                | Datetime | False    |            | No         |             |
| chg_requested_by_link                | String   | False    |            | No         |             |
| chg_review_comments                  | String   | False    |            | No         |             |
| chg_review_date                      | Date     | False    |            | No         |             |
| chg_review_status                    | Int      | False    |            | No         |             |
| chg_risk                             | Int      | False    |            | No         |             |
| chg_risk_impact_analysis             | String   | False    |            | No         |             |
| chg_route_reason                     | Int      | False    |            | No         |             |
| chg_scope                            | Int      | False    |            | No         |             |
| chg_service_offering                 | String   | False    |            | No         |             |
| chg_service_offering_link            | String   | False    |            | No         |             |
| chg_short_description                | String   | False    |            | No         |             |
| chg_sla_due                          | Datetime | False    |            | No         |             |
| chg_start_date                       | Datetime | False    |            | No         |             |
| chg_state                            | Int      | False    |            | No         |             |
| chg_std_change_producer_version      | String   | False    |            | No         |             |
| chg_std_change_producer_version_link | String   | False    |            | No         |             |
| chg_sys_class_name                   | String   | False    |            | No         |             |
| chg_sys_created_by                   | String   | False    |            | No         |             |
| chg_sys_created_on                   | Datetime | False    |            | No         |             |
| chg_sys_domain                       | String   | False    |            | No         |             |
| chg_sys_domain_path                  | String   | False    |            | No         |             |
| chg_sys_mod_count                    | Int      | False    |            | No         |             |
| chg_sys_tags                         | String   | False    |            | No         |             |
| chg_sys_updated_by                   | String   | False    |            | No         |             |
| chg_sys_updated_on                   | Datetime | False    |            | No         |             |
| chg_task_effective_number            | String   | False    |            | No         |             |
| chg_test_plan                        | String   | False    |            | No         |             |
| chg_time_worked                      | String   | False    |            | No         |             |
| chg_type                             | String   | False    |            | No         |             |
| chg_u_comments                       | String   | False    |            | No         |             |
| chg_u_some_test_field                | String   | False    |            | No         |             |
| chg_unauthorized                     | Bool     | False    |            | No         |             |
| chg_universal_request                | String   | False    |            | No         |             |
| chg_universal_request_link           | String   | False    |            | No         |             |
| chg_upon_approval                    | String   | False    |            | No         |             |
| chg_upon_reject                      | String   | False    |            | No         |             |
| chg_urgency                          | Int      | False    |            | No         |             |
| chg_user_input                       | String   | False    |            | No         |             |
| chg_variables                        | String   | False    |            | No         |             |
| chg_watch_list                       | String   | False    |            | No         |             |
| chg_wf_activity                      | String   | False    |            | No         |             |
| chg_wf_activity_link                 | String   | False    |            | No         |             |
| chg_work_end                         | Datetime | False    |            | No         |             |
| chg_work_notes                       | String   | False    |            | No         |             |
| chg_work_notes_list                  | String   | False    |            | No         |             |
| chg_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## changerequestsla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| chg_sys_id                           | String   | False    |            | No         |             |
| chg_active                           | Bool     | False    |            | No         |             |
| chg_activity_due                     | Datetime | False    |            | No         |             |
| chg_additional_assignee_list         | String   | False    |            | No         |             |
| chg_approval                         | String   | False    |            | No         |             |
| chg_approval_history                 | String   | False    |            | No         |             |
| chg_approval_set                     | Datetime | False    |            | No         |             |
| chg_assigned_to                      | String   | False    |            | No         |             |
| chg_assigned_to_link                 | String   | False    |            | No         |             |
| chg_assignment_group                 | String   | False    |            | No         |             |
| chg_assignment_group_link            | String   | False    |            | No         |             |
| chg_backout_plan                     | String   | False    |            | No         |             |
| chg_business_duration                | Long     | False    |            | No         |             |
| chg_business_service                 | String   | False    |            | No         |             |
| chg_business_service_link            | String   | False    |            | No         |             |
| chg_cab_date                         | Date     | False    |            | No         |             |
| chg_cab_delegate                     | String   | False    |            | No         |             |
| chg_cab_delegate_link                | String   | False    |            | No         |             |
| chg_cab_recommendation               | String   | False    |            | No         |             |
| chg_cab_required                     | Bool     | False    |            | No         |             |
| chg_calendar_duration                | Long     | False    |            | No         |             |
| chg_category                         | String   | False    |            | No         |             |
| chg_change_plan                      | String   | False    |            | No         |             |
| chg_close_code                       | String   | False    |            | No         |             |
| chg_close_notes                      | String   | False    |            | No         |             |
| chg_closed_at                        | Datetime | False    |            | No         |             |
| chg_closed_by                        | String   | False    |            | No         |             |
| chg_closed_by_link                   | String   | False    |            | No         |             |
| chg_cmdb_ci                          | String   | False    |            | No         |             |
| chg_cmdb_ci_link                     | String   | False    |            | No         |             |
| chg_comments                         | String   | False    |            | No         |             |
| chg_comments_and_work_notes          | String   | False    |            | No         |             |
| chg_company                          | String   | False    |            | No         |             |
| chg_company_link                     | String   | False    |            | No         |             |
| chg_conflict_last_run                | Datetime | False    |            | No         |             |
| chg_conflict_status                  | String   | False    |            | No         |             |
| chg_contact_type                     | String   | False    |            | No         |             |
| chg_correlation_display              | String   | False    |            | No         |             |
| chg_correlation_id                   | String   | False    |            | No         |             |
| chg_delivery_plan                    | String   | False    |            | No         |             |
| chg_delivery_plan_link               | String   | False    |            | No         |             |
| chg_delivery_task                    | String   | False    |            | No         |             |
| chg_delivery_task_link               | String   | False    |            | No         |             |
| chg_description                      | String   | False    |            | No         |             |
| chg_due_date                         | Datetime | False    |            | No         |             |
| chg_end_date                         | Datetime | False    |            | No         |             |
| chg_escalation                       | Int      | False    |            | No         |             |
| chg_expected_start                   | Datetime | False    |            | No         |             |
| chg_follow_up                        | Datetime | False    |            | No         |             |
| chg_group_list                       | String   | False    |            | No         |             |
| chg_impact                           | Int      | False    |            | No         |             |
| chg_implementation_plan              | String   | False    |            | No         |             |
| chg_justification                    | String   | False    |            | No         |             |
| chg_knowledge                        | Bool     | False    |            | No         |             |
| chg_location                         | String   | False    |            | No         |             |
| chg_location_link                    | String   | False    |            | No         |             |
| chg_made_sla                         | Bool     | False    |            | No         |             |
| chg_number                           | String   | False    |            | No         |             |
| chg_on_hold                          | Bool     | False    |            | No         |             |
| chg_on_hold_reason                   | String   | False    |            | No         |             |
| chg_on_hold_task                     | String   | False    |            | No         |             |
| chg_opened_at                        | Datetime | False    |            | No         |             |
| chg_opened_by                        | String   | False    |            | No         |             |
| chg_opened_by_link                   | String   | False    |            | No         |             |
| chg_order                            | Int      | False    |            | No         |             |
| chg_outside_maintenance_schedule     | Bool     | False    |            | No         |             |
| chg_parent                           | String   | False    |            | No         |             |
| chg_parent_link                      | String   | False    |            | No         |             |
| chg_phase                            | String   | False    |            | No         |             |
| chg_phase_state                      | String   | False    |            | No         |             |
| chg_priority                         | Int      | False    |            | No         |             |
| chg_production_system                | Bool     | False    |            | No         |             |
| chg_reason                           | String   | False    |            | No         |             |
| chg_reassignment_count               | Int      | False    |            | No         |             |
| chg_rejection_goto                   | String   | False    |            | No         |             |
| chg_rejection_goto_link              | String   | False    |            | No         |             |
| chg_requested_by                     | String   | False    |            | No         |             |
| chg_requested_by_date                | Datetime | False    |            | No         |             |
| chg_requested_by_link                | String   | False    |            | No         |             |
| chg_review_comments                  | String   | False    |            | No         |             |
| chg_review_date                      | Date     | False    |            | No         |             |
| chg_review_status                    | Int      | False    |            | No         |             |
| chg_risk                             | Int      | False    |            | No         |             |
| chg_risk_impact_analysis             | String   | False    |            | No         |             |
| chg_route_reason                     | Int      | False    |            | No         |             |
| chg_scope                            | Int      | False    |            | No         |             |
| chg_service_offering                 | String   | False    |            | No         |             |
| chg_service_offering_link            | String   | False    |            | No         |             |
| chg_short_description                | String   | False    |            | No         |             |
| chg_sla_due                          | Datetime | False    |            | No         |             |
| chg_start_date                       | Datetime | False    |            | No         |             |
| chg_state                            | Int      | False    |            | No         |             |
| chg_std_change_producer_version      | String   | False    |            | No         |             |
| chg_std_change_producer_version_link | String   | False    |            | No         |             |
| chg_sys_class_name                   | String   | False    |            | No         |             |
| chg_sys_created_by                   | String   | False    |            | No         |             |
| chg_sys_created_on                   | Datetime | False    |            | No         |             |
| chg_sys_domain                       | String   | False    |            | No         |             |
| chg_sys_domain_path                  | String   | False    |            | No         |             |
| chg_sys_mod_count                    | Int      | False    |            | No         |             |
| chg_sys_tags                         | String   | False    |            | No         |             |
| chg_sys_updated_by                   | String   | False    |            | No         |             |
| chg_sys_updated_on                   | Datetime | False    |            | No         |             |
| chg_task_effective_number            | String   | False    |            | No         |             |
| chg_test_plan                        | String   | False    |            | No         |             |
| chg_time_worked                      | String   | False    |            | No         |             |
| chg_type                             | String   | False    |            | No         |             |
| chg_u_comments                       | String   | False    |            | No         |             |
| chg_u_some_test_field                | String   | False    |            | No         |             |
| chg_unauthorized                     | Bool     | False    |            | No         |             |
| chg_universal_request                | String   | False    |            | No         |             |
| chg_universal_request_link           | String   | False    |            | No         |             |
| chg_upon_approval                    | String   | False    |            | No         |             |
| chg_upon_reject                      | String   | False    |            | No         |             |
| chg_urgency                          | Int      | False    |            | No         |             |
| chg_user_input                       | String   | False    |            | No         |             |
| chg_variables                        | String   | False    |            | No         |             |
| chg_watch_list                       | String   | False    |            | No         |             |
| chg_wf_activity                      | String   | False    |            | No         |             |
| chg_wf_activity_link                 | String   | False    |            | No         |             |
| chg_work_end                         | Datetime | False    |            | No         |             |
| chg_work_notes                       | String   | False    |            | No         |             |
| chg_work_notes_list                  | String   | False    |            | No         |             |
| chg_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## changetaskmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| cht_sys_id                   | String   | False    |            | No         |             |
| cht_active                   | Bool     | False    |            | No         |             |
| cht_activity_due             | Datetime | False    |            | No         |             |
| cht_additional_assignee_list | String   | False    |            | No         |             |
| cht_approval                 | String   | False    |            | No         |             |
| cht_approval_history         | String   | False    |            | No         |             |
| cht_approval_set             | Datetime | False    |            | No         |             |
| cht_assigned_to              | String   | False    |            | No         |             |
| cht_assigned_to_link         | String   | False    |            | No         |             |
| cht_assignment_group         | String   | False    |            | No         |             |
| cht_assignment_group_link    | String   | False    |            | No         |             |
| cht_business_duration        | Long     | False    |            | No         |             |
| cht_business_service         | String   | False    |            | No         |             |
| cht_business_service_link    | String   | False    |            | No         |             |
| cht_calendar_duration        | Long     | False    |            | No         |             |
| cht_change_request           | String   | False    |            | No         |             |
| cht_change_request_link      | String   | False    |            | No         |             |
| cht_change_task_type         | String   | False    |            | No         |             |
| cht_close_code               | String   | False    |            | No         |             |
| cht_close_notes              | String   | False    |            | No         |             |
| cht_closed_at                | Datetime | False    |            | No         |             |
| cht_closed_by                | String   | False    |            | No         |             |
| cht_closed_by_link           | String   | False    |            | No         |             |
| cht_cmdb_ci                  | String   | False    |            | No         |             |
| cht_cmdb_ci_link             | String   | False    |            | No         |             |
| cht_comments                 | String   | False    |            | No         |             |
| cht_comments_and_work_notes  | String   | False    |            | No         |             |
| cht_company                  | String   | False    |            | No         |             |
| cht_company_link             | String   | False    |            | No         |             |
| cht_contact_type             | String   | False    |            | No         |             |
| cht_correlation_display      | String   | False    |            | No         |             |
| cht_correlation_id           | String   | False    |            | No         |             |
| cht_created_from             | String   | False    |            | No         |             |
| cht_delivery_plan            | String   | False    |            | No         |             |
| cht_delivery_plan_link       | String   | False    |            | No         |             |
| cht_delivery_task            | String   | False    |            | No         |             |
| cht_delivery_task_link       | String   | False    |            | No         |             |
| cht_description              | String   | False    |            | No         |             |
| cht_due_date                 | Datetime | False    |            | No         |             |
| cht_escalation               | Int      | False    |            | No         |             |
| cht_expected_start           | Datetime | False    |            | No         |             |
| cht_follow_up                | Datetime | False    |            | No         |             |
| cht_group_list               | String   | False    |            | No         |             |
| cht_impact                   | Int      | False    |            | No         |             |
| cht_knowledge                | Bool     | False    |            | No         |             |
| cht_location                 | String   | False    |            | No         |             |
| cht_location_link            | String   | False    |            | No         |             |
| cht_made_sla                 | Bool     | False    |            | No         |             |
| cht_number                   | String   | False    |            | No         |             |
| cht_on_hold                  | Bool     | False    |            | No         |             |
| cht_on_hold_reason           | String   | False    |            | No         |             |
| cht_opened_at                | Datetime | False    |            | No         |             |
| cht_opened_by                | String   | False    |            | No         |             |
| cht_opened_by_link           | String   | False    |            | No         |             |
| cht_order                    | Int      | False    |            | No         |             |
| cht_parent                   | String   | False    |            | No         |             |
| cht_parent_link              | String   | False    |            | No         |             |
| cht_planned_end_date         | Datetime | False    |            | No         |             |
| cht_planned_start_date       | Datetime | False    |            | No         |             |
| cht_priority                 | Int      | False    |            | No         |             |
| cht_reassignment_count       | Int      | False    |            | No         |             |
| cht_rejection_goto           | String   | False    |            | No         |             |
| cht_rejection_goto_link      | String   | False    |            | No         |             |
| cht_route_reason             | Int      | False    |            | No         |             |
| cht_service_offering         | String   | False    |            | No         |             |
| cht_service_offering_link    | String   | False    |            | No         |             |
| cht_short_description        | String   | False    |            | No         |             |
| cht_sla_due                  | Datetime | False    |            | No         |             |
| cht_state                    | Int      | False    |            | No         |             |
| cht_sys_class_name           | String   | False    |            | No         |             |
| cht_sys_created_by           | String   | False    |            | No         |             |
| cht_sys_created_on           | Datetime | False    |            | No         |             |
| cht_sys_domain               | String   | False    |            | No         |             |
| cht_sys_domain_path          | String   | False    |            | No         |             |
| cht_sys_mod_count            | Int      | False    |            | No         |             |
| cht_sys_tags                 | String   | False    |            | No         |             |
| cht_sys_updated_by           | String   | False    |            | No         |             |
| cht_sys_updated_on           | Datetime | False    |            | No         |             |
| cht_task_effective_number    | String   | False    |            | No         |             |
| cht_time_worked              | String   | False    |            | No         |             |
| cht_u_comments               | String   | False    |            | No         |             |
| cht_u_some_test_field        | String   | False    |            | No         |             |
| cht_universal_request        | String   | False    |            | No         |             |
| cht_universal_request_link   | String   | False    |            | No         |             |
| cht_upon_approval            | String   | False    |            | No         |             |
| cht_upon_reject              | String   | False    |            | No         |             |
| cht_urgency                  | Int      | False    |            | No         |             |
| cht_user_input               | String   | False    |            | No         |             |
| cht_variables                | String   | False    |            | No         |             |
| cht_watch_list               | String   | False    |            | No         |             |
| cht_wf_activity              | String   | False    |            | No         |             |
| cht_wf_activity_link         | String   | False    |            | No         |             |
| cht_work_end                 | Datetime | False    |            | No         |             |
| cht_work_notes               | String   | False    |            | No         |             |
| cht_work_notes_list          | String   | False    |            | No         |             |
| cht_work_start               | Datetime | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## changetasksla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| cht_sys_id                           | String   | False    |            | No         |             |
| cht_active                           | Bool     | False    |            | No         |             |
| cht_activity_due                     | Datetime | False    |            | No         |             |
| cht_additional_assignee_list         | String   | False    |            | No         |             |
| cht_approval                         | String   | False    |            | No         |             |
| cht_approval_history                 | String   | False    |            | No         |             |
| cht_approval_set                     | Datetime | False    |            | No         |             |
| cht_assigned_to                      | String   | False    |            | No         |             |
| cht_assigned_to_link                 | String   | False    |            | No         |             |
| cht_assignment_group                 | String   | False    |            | No         |             |
| cht_assignment_group_link            | String   | False    |            | No         |             |
| cht_business_duration                | Long     | False    |            | No         |             |
| cht_business_service                 | String   | False    |            | No         |             |
| cht_business_service_link            | String   | False    |            | No         |             |
| cht_calendar_duration                | Long     | False    |            | No         |             |
| cht_change_request                   | String   | False    |            | No         |             |
| cht_change_request_link              | String   | False    |            | No         |             |
| cht_change_task_type                 | String   | False    |            | No         |             |
| cht_close_code                       | String   | False    |            | No         |             |
| cht_close_notes                      | String   | False    |            | No         |             |
| cht_closed_at                        | Datetime | False    |            | No         |             |
| cht_closed_by                        | String   | False    |            | No         |             |
| cht_closed_by_link                   | String   | False    |            | No         |             |
| cht_cmdb_ci                          | String   | False    |            | No         |             |
| cht_cmdb_ci_link                     | String   | False    |            | No         |             |
| cht_comments                         | String   | False    |            | No         |             |
| cht_comments_and_work_notes          | String   | False    |            | No         |             |
| cht_company                          | String   | False    |            | No         |             |
| cht_company_link                     | String   | False    |            | No         |             |
| cht_contact_type                     | String   | False    |            | No         |             |
| cht_correlation_display              | String   | False    |            | No         |             |
| cht_correlation_id                   | String   | False    |            | No         |             |
| cht_created_from                     | String   | False    |            | No         |             |
| cht_delivery_plan                    | String   | False    |            | No         |             |
| cht_delivery_plan_link               | String   | False    |            | No         |             |
| cht_delivery_task                    | String   | False    |            | No         |             |
| cht_delivery_task_link               | String   | False    |            | No         |             |
| cht_description                      | String   | False    |            | No         |             |
| cht_due_date                         | Datetime | False    |            | No         |             |
| cht_escalation                       | Int      | False    |            | No         |             |
| cht_expected_start                   | Datetime | False    |            | No         |             |
| cht_follow_up                        | Datetime | False    |            | No         |             |
| cht_group_list                       | String   | False    |            | No         |             |
| cht_impact                           | Int      | False    |            | No         |             |
| cht_knowledge                        | Bool     | False    |            | No         |             |
| cht_location                         | String   | False    |            | No         |             |
| cht_location_link                    | String   | False    |            | No         |             |
| cht_made_sla                         | Bool     | False    |            | No         |             |
| cht_number                           | String   | False    |            | No         |             |
| cht_on_hold                          | Bool     | False    |            | No         |             |
| cht_on_hold_reason                   | String   | False    |            | No         |             |
| cht_opened_at                        | Datetime | False    |            | No         |             |
| cht_opened_by                        | String   | False    |            | No         |             |
| cht_opened_by_link                   | String   | False    |            | No         |             |
| cht_order                            | Int      | False    |            | No         |             |
| cht_parent                           | String   | False    |            | No         |             |
| cht_parent_link                      | String   | False    |            | No         |             |
| cht_planned_end_date                 | Datetime | False    |            | No         |             |
| cht_planned_start_date               | Datetime | False    |            | No         |             |
| cht_priority                         | Int      | False    |            | No         |             |
| cht_reassignment_count               | Int      | False    |            | No         |             |
| cht_rejection_goto                   | String   | False    |            | No         |             |
| cht_rejection_goto_link              | String   | False    |            | No         |             |
| cht_route_reason                     | Int      | False    |            | No         |             |
| cht_service_offering                 | String   | False    |            | No         |             |
| cht_service_offering_link            | String   | False    |            | No         |             |
| cht_short_description                | String   | False    |            | No         |             |
| cht_sla_due                          | Datetime | False    |            | No         |             |
| cht_state                            | Int      | False    |            | No         |             |
| cht_sys_class_name                   | String   | False    |            | No         |             |
| cht_sys_created_by                   | String   | False    |            | No         |             |
| cht_sys_created_on                   | Datetime | False    |            | No         |             |
| cht_sys_domain                       | String   | False    |            | No         |             |
| cht_sys_domain_path                  | String   | False    |            | No         |             |
| cht_sys_mod_count                    | Int      | False    |            | No         |             |
| cht_sys_tags                         | String   | False    |            | No         |             |
| cht_sys_updated_by                   | String   | False    |            | No         |             |
| cht_sys_updated_on                   | Datetime | False    |            | No         |             |
| cht_task_effective_number            | String   | False    |            | No         |             |
| cht_time_worked                      | String   | False    |            | No         |             |
| cht_u_comments                       | String   | False    |            | No         |             |
| cht_u_some_test_field                | String   | False    |            | No         |             |
| cht_universal_request                | String   | False    |            | No         |             |
| cht_universal_request_link           | String   | False    |            | No         |             |
| cht_upon_approval                    | String   | False    |            | No         |             |
| cht_upon_reject                      | String   | False    |            | No         |             |
| cht_urgency                          | Int      | False    |            | No         |             |
| cht_user_input                       | String   | False    |            | No         |             |
| cht_variables                        | String   | False    |            | No         |             |
| cht_watch_list                       | String   | False    |            | No         |             |
| cht_wf_activity                      | String   | False    |            | No         |             |
| cht_wf_activity_link                 | String   | False    |            | No         |             |
| cht_work_end                         | Datetime | False    |            | No         |             |
| cht_work_notes                       | String   | False    |            | No         |             |
| cht_work_notes_list                  | String   | False    |            | No         |             |
| cht_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## changetasktimeworked

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| twtable_sys_id               | String   | False    |            | No         |             |
| twtable_comments             | String   | False    |            | No         |             |
| twtable_sys_created_by       | String   | False    |            | No         |             |
| twtable_sys_created_on       | Datetime | False    |            | No         |             |
| twtable_sys_mod_count        | Int      | False    |            | No         |             |
| twtable_sys_tags             | String   | False    |            | No         |             |
| twtable_sys_updated_by       | String   | False    |            | No         |             |
| twtable_sys_updated_on       | Datetime | False    |            | No         |             |
| twtable_task                 | String   | False    |            | No         |             |
| twtable_task_link            | String   | False    |            | No         |             |
| twtable_time_in_seconds      | Int      | False    |            | No         |             |
| twtable_time_worked          | Long     | False    |            | No         |             |
| twtable_user                 | String   | False    |            | No         |             |
| twtable_user_link            | String   | False    |            | No         |             |
| cht_sys_id                   | String   | False    |            | No         |             |
| cht_active                   | Bool     | False    |            | No         |             |
| cht_activity_due             | Datetime | False    |            | No         |             |
| cht_additional_assignee_list | String   | False    |            | No         |             |
| cht_approval                 | String   | False    |            | No         |             |
| cht_approval_history         | String   | False    |            | No         |             |
| cht_approval_set             | Datetime | False    |            | No         |             |
| cht_assigned_to              | String   | False    |            | No         |             |
| cht_assigned_to_link         | String   | False    |            | No         |             |
| cht_assignment_group         | String   | False    |            | No         |             |
| cht_assignment_group_link    | String   | False    |            | No         |             |
| cht_business_duration        | Long     | False    |            | No         |             |
| cht_business_service         | String   | False    |            | No         |             |
| cht_business_service_link    | String   | False    |            | No         |             |
| cht_calendar_duration        | Long     | False    |            | No         |             |
| cht_change_request           | String   | False    |            | No         |             |
| cht_change_request_link      | String   | False    |            | No         |             |
| cht_change_task_type         | String   | False    |            | No         |             |
| cht_close_code               | String   | False    |            | No         |             |
| cht_close_notes              | String   | False    |            | No         |             |
| cht_closed_at                | Datetime | False    |            | No         |             |
| cht_closed_by                | String   | False    |            | No         |             |
| cht_closed_by_link           | String   | False    |            | No         |             |
| cht_cmdb_ci                  | String   | False    |            | No         |             |
| cht_cmdb_ci_link             | String   | False    |            | No         |             |
| cht_comments                 | String   | False    |            | No         |             |
| cht_comments_and_work_notes  | String   | False    |            | No         |             |
| cht_company                  | String   | False    |            | No         |             |
| cht_company_link             | String   | False    |            | No         |             |
| cht_contact_type             | String   | False    |            | No         |             |
| cht_correlation_display      | String   | False    |            | No         |             |
| cht_correlation_id           | String   | False    |            | No         |             |
| cht_created_from             | String   | False    |            | No         |             |
| cht_delivery_plan            | String   | False    |            | No         |             |
| cht_delivery_plan_link       | String   | False    |            | No         |             |
| cht_delivery_task            | String   | False    |            | No         |             |
| cht_delivery_task_link       | String   | False    |            | No         |             |
| cht_description              | String   | False    |            | No         |             |
| cht_due_date                 | Datetime | False    |            | No         |             |
| cht_escalation               | Int      | False    |            | No         |             |
| cht_expected_start           | Datetime | False    |            | No         |             |
| cht_follow_up                | Datetime | False    |            | No         |             |
| cht_group_list               | String   | False    |            | No         |             |
| cht_impact                   | Int      | False    |            | No         |             |
| cht_knowledge                | Bool     | False    |            | No         |             |
| cht_location                 | String   | False    |            | No         |             |
| cht_location_link            | String   | False    |            | No         |             |
| cht_made_sla                 | Bool     | False    |            | No         |             |
| cht_number                   | String   | False    |            | No         |             |
| cht_on_hold                  | Bool     | False    |            | No         |             |
| cht_on_hold_reason           | String   | False    |            | No         |             |
| cht_opened_at                | Datetime | False    |            | No         |             |
| cht_opened_by                | String   | False    |            | No         |             |
| cht_opened_by_link           | String   | False    |            | No         |             |
| cht_order                    | Int      | False    |            | No         |             |
| cht_parent                   | String   | False    |            | No         |             |
| cht_parent_link              | String   | False    |            | No         |             |
| cht_planned_end_date         | Datetime | False    |            | No         |             |
| cht_planned_start_date       | Datetime | False    |            | No         |             |
| cht_priority                 | Int      | False    |            | No         |             |
| cht_reassignment_count       | Int      | False    |            | No         |             |
| cht_rejection_goto           | String   | False    |            | No         |             |
| cht_rejection_goto_link      | String   | False    |            | No         |             |
| cht_route_reason             | Int      | False    |            | No         |             |
| cht_service_offering         | String   | False    |            | No         |             |
| cht_service_offering_link    | String   | False    |            | No         |             |
| cht_short_description        | String   | False    |            | No         |             |
| cht_sla_due                  | Datetime | False    |            | No         |             |
| cht_state                    | Int      | False    |            | No         |             |
| cht_sys_class_name           | String   | False    |            | No         |             |
| cht_sys_created_by           | String   | False    |            | No         |             |
| cht_sys_created_on           | Datetime | False    |            | No         |             |
| cht_sys_domain               | String   | False    |            | No         |             |
| cht_sys_domain_path          | String   | False    |            | No         |             |
| cht_sys_mod_count            | Int      | False    |            | No         |             |
| cht_sys_tags                 | String   | False    |            | No         |             |
| cht_sys_updated_by           | String   | False    |            | No         |             |
| cht_sys_updated_on           | Datetime | False    |            | No         |             |
| cht_task_effective_number    | String   | False    |            | No         |             |
| cht_time_worked              | String   | False    |            | No         |             |
| cht_u_comments               | String   | False    |            | No         |             |
| cht_u_some_test_field        | String   | False    |            | No         |             |
| cht_universal_request        | String   | False    |            | No         |             |
| cht_universal_request_link   | String   | False    |            | No         |             |
| cht_upon_approval            | String   | False    |            | No         |             |
| cht_upon_reject              | String   | False    |            | No         |             |
| cht_urgency                  | Int      | False    |            | No         |             |
| cht_user_input               | String   | False    |            | No         |             |
| cht_variables                | String   | False    |            | No         |             |
| cht_watch_list               | String   | False    |            | No         |             |
| cht_wf_activity              | String   | False    |            | No         |             |
| cht_wf_activity_link         | String   | False    |            | No         |             |
| cht_work_end                 | Datetime | False    |            | No         |             |
| cht_work_notes               | String   | False    |            | No         |             |
| cht_work_notes_list          | String   | False    |            | No         |             |
| cht_work_start               | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## cmdbci

| Name                 | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| -------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| name                 | String   | False    |            | No         | The name column for the table cmdb_ci.                          |
| serial_number        | String   | False    |            | No         | The serial_number column for the table cmdb_ci.                 |
| delivery_date        | Datetime | False    |            | No         | The delivery_date column for the table cmdb_ci.                 |
| lease_id             | String   | False    |            | No         | The lease_id column for the table cmdb_ci.                      |
| checked_out          | Datetime | False    |            | No         | The checked_out column for the table cmdb_ci.                   |
| sys_domain_path      | String   | False    |            | No         | The sys_domain_path column for the table cmdb_ci.               |
| sys_created_by       | String   | False    |            | No         | The sys_created_by column for the table cmdb_ci.                |
| purchase_date        | Datetime | False    |            | No         | The purchase_date column for the table cmdb_ci.                 |
| location             | String   | False    |            | No         | The location column for the table cmdb_ci.                      |
| cost_cc              | String   | False    |            | No         | The cost_cc column for the table cmdb_ci.                       |
| managed_by           | String   | False    |            | No         | The managed_by column for the table cmdb_ci.                    |
| sys_updated_by       | String   | False    |            | No         | The sys_updated_by column for the table cmdb_ci.                |
| assignment_group     | String   | False    |            | No         | The assignment_group column for the table cmdb_ci.              |
| model_id             | String   | False    |            | No         | The model_id column for the table cmdb_ci.                      |
| gl_account           | String   | False    |            | No         | The gl_account column for the table cmdb_ci.                    |
| supported_by         | String   | False    |            | No         | The supported_by column for the table cmdb_ci.                  |
| unverified           | String   | False    |            | No         | The unverified column for the table cmdb_ci.                    |
| company              | String   | False    |            | No         | The company column for the table cmdb_ci.                       |
| manufacturer         | String   | False    |            | No         | The manufacturer column for the table cmdb_ci.                  |
| po_number            | String   | False    |            | No         | The po_number column for the table cmdb_ci.                     |
| due_in               | String   | False    |            | No         | The due_in column for the table cmdb_ci.                        |
| asset                | String   | False    |            | No         | The asset column for the table cmdb_ci.                         |
| sys_mod_count        | String   | False    |            | No         | The sys_mod_count column for the table cmdb_ci.                 |
| asset_tag            | String   | False    |            | No         | The asset_tag column for the table cmdb_ci.                     |
| sys_class_name       | String   | False    |            | No         | The sys_class_name column for the table cmdb_ci.                |
| order_date           | Datetime | False    |            | No         | The order_date column for the table cmdb_ci.                    |
| department           | String   | False    |            | No         | The department column for the table cmdb_ci.                    |
| checked_in           | Datetime | False    |            | No         | The checked_in column for the table cmdb_ci.                    |
| sys_domain           | String   | False    |            | No         | The sys_domain column for the table cmdb_ci.                    |
| sys_updated_on       | Datetime | False    |            | No         | The sys_updated_on column for the table cmdb_ci.                |
| install_status       | String   | False    |            | No         | The install_status column for the table cmdb_ci.                |
| justification        | String   | False    |            | No         | The justification column for the table cmdb_ci.                 |
| cost                 | String   | False    |            | No         | The cost column for the table cmdb_ci.                          |
| owned_by             | String   | False    |            | No         | The owned_by column for the table cmdb_ci.                      |
| assigned             | Datetime | False    |            | No         | The assigned column for the table cmdb_ci.                      |
| vendor               | String   | False    |            | No         | The vendor column for the table cmdb_ci.                        |
| invoice_number       | String   | False    |            | No         | The invoice_number column for the table cmdb_ci.                |
| support_group        | String   | False    |            | No         | The support_group column for the table cmdb_ci.                 |
| skip_sync            | String   | False    |            | No         | The skip_sync column for the table cmdb_ci.                     |
| assigned_to          | String   | False    |            | No         | The assigned_to column for the table cmdb_ci.                   |
| install_date         | Datetime | False    |            | No         | The install_date column for the table cmdb_ci.                  |
| warranty_expiration  | Datetime | False    |            | No         | The warranty_expiration column for the table cmdb_ci.           |
| due                  | Datetime | False    |            | No         | The due column for the table cmdb_ci.                           |
| cost_center          | String   | False    |            | No         | The cost_center column for the table cmdb_ci.                   |
| sys_created_on       | Datetime | False    |            | No         | The sys_created_on column for the table cmdb_ci.                |
| short_description    | String   | False    |            | No         | The short_description column for the table cmdb_ci.             |
| attributes           | String   | False    |            | No         | The attributes column for the table cmdb_ci.                    |
| fault_count          | String   | False    |            | No         | The fault_count column for the table cmdb_ci.                   |
| change_control       | String   | False    |            | No         | The change_control column for the table cmdb_ci.                |
| fqdn                 | String   | False    |            | No         | The fqdn column for the table cmdb_ci.                          |
| subcategory          | String   | False    |            | No         | The subcategory column for the table cmdb_ci.                   |
| last_discovered      | Datetime | False    |            | No         | The last_discovered column for the table cmdb_ci.               |
| correlation_id       | String   | False    |            | No         | The correlation_id column for the table cmdb_ci.                |
| discovery_source     | String   | False    |            | No         | The discovery_source column for the table cmdb_ci.              |
| mac_address          | String   | False    |            | No         | The mac_address column for the table cmdb_ci.                   |
| maintenance_schedule | String   | False    |            | No         | The maintenance_schedule column for the table cmdb_ci.          |
| model_number         | String   | False    |            | No         | The model_number column for the table cmdb_ci.                  |
| monitor              | String   | False    |            | No         | The monitor column for the table cmdb_ci.                       |
| sys_id [KEY]         | String   | False    |            | No         | The sys_id column for the table cmdb_ci.                        |
| operational_status   | String   | False    |            | No         | The operational_status column for the table cmdb_ci.            |
| start_date           | Datetime | False    |            | No         | The start_date column for the table cmdb_ci.                    |
| dns_domain           | String   | False    |            | No         | The dns_domain column for the table cmdb_ci.                    |
| category             | String   | False    |            | No         | The category column for the table cmdb_ci.                      |
| first_discovered     | Datetime | False    |            | No         | The first_discovered column for the table cmdb_ci.              |
| can_print            | String   | False    |            | No         | The can_print column for the table cmdb_ci.                     |
| comments             | String   | False    |            | No         | The comments column for the table cmdb_ci.                      |
| ip_address           | String   | False    |            | No         | The ip_address column for the table cmdb_ci.                    |
| schedule             | String   | False    |            | No         | The schedule column for the table cmdb_ci.                      |
| ItemURL              | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmdbmetric

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                          |
| -------------- | -------- | -------- | ---------- | ---------- | ---------------------------------------------------- |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmdb_metric. |
| snc_mi         | String   | False    |            | No         | The snc_mi column for the table cmdb_metric.         |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmdb_metric.  |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmdb_metric. |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmdb_metric.         |
| sys_class_name | String   | False    |            | No         | The sys_class_name column for the table cmdb_metric. |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmdb_metric. |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmdb_metric. |

[Return to Top](#objects-supported)

## cmdbmultisourcediffqueryview

| Name                     | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| msd1_sys_id              | String   | False    |            | No         |             |
| msd1_ci                  | String   | False    |            | No         |             |
| msd1_class               | String   | False    |            | No         |             |
| msd1_cmdb_reference      | String   | False    |            | No         |             |
| msd1_cmdb_reference_link | String   | False    |            | No         |             |
| msd1_col0                | String   | False    |            | No         |             |
| msd1_col1                | String   | False    |            | No         |             |
| msd1_col10               | String   | False    |            | No         |             |
| msd1_col11               | String   | False    |            | No         |             |
| msd1_col12               | String   | False    |            | No         |             |
| msd1_col13               | String   | False    |            | No         |             |
| msd1_col14               | String   | False    |            | No         |             |
| msd1_col15               | String   | False    |            | No         |             |
| msd1_col16               | String   | False    |            | No         |             |
| msd1_col17               | String   | False    |            | No         |             |
| msd1_col18               | String   | False    |            | No         |             |
| msd1_col19               | String   | False    |            | No         |             |
| msd1_col2                | String   | False    |            | No         |             |
| msd1_col20               | String   | False    |            | No         |             |
| msd1_col21               | String   | False    |            | No         |             |
| msd1_col22               | String   | False    |            | No         |             |
| msd1_col23               | String   | False    |            | No         |             |
| msd1_col24               | String   | False    |            | No         |             |
| msd1_col25               | String   | False    |            | No         |             |
| msd1_col26               | String   | False    |            | No         |             |
| msd1_col27               | String   | False    |            | No         |             |
| msd1_col28               | String   | False    |            | No         |             |
| msd1_col29               | String   | False    |            | No         |             |
| msd1_col3                | String   | False    |            | No         |             |
| msd1_col30               | Bool     | False    |            | No         |             |
| msd1_col31               | Bool     | False    |            | No         |             |
| msd1_col32               | Bool     | False    |            | No         |             |
| msd1_col33               | Bool     | False    |            | No         |             |
| msd1_col34               | Bool     | False    |            | No         |             |
| msd1_col35               | Bool     | False    |            | No         |             |
| msd1_col36               | Long     | False    |            | No         |             |
| msd1_col37               | Long     | False    |            | No         |             |
| msd1_col38               | Long     | False    |            | No         |             |
| msd1_col39               | Long     | False    |            | No         |             |
| msd1_col4                | String   | False    |            | No         |             |
| msd1_col40               | Long     | False    |            | No         |             |
| msd1_col41               | Long     | False    |            | No         |             |
| msd1_col42               | Long     | False    |            | No         |             |
| msd1_col43               | Long     | False    |            | No         |             |
| msd1_col44               | Long     | False    |            | No         |             |
| msd1_col45               | Long     | False    |            | No         |             |
| msd1_col46               | Decimal  | False    |            | No         |             |
| msd1_col47               | Decimal  | False    |            | No         |             |
| msd1_col48               | Decimal  | False    |            | No         |             |
| msd1_col49               | Decimal  | False    |            | No         |             |
| msd1_col5                | String   | False    |            | No         |             |
| msd1_col50               | Decimal  | False    |            | No         |             |
| msd1_col51               | Datetime | False    |            | No         |             |
| msd1_col52               | Datetime | False    |            | No         |             |
| msd1_col53               | Datetime | False    |            | No         |             |
| msd1_col54               | Datetime | False    |            | No         |             |
| msd1_col6                | String   | False    |            | No         |             |
| msd1_col7                | String   | False    |            | No         |             |
| msd1_col8                | String   | False    |            | No         |             |
| msd1_col9                | String   | False    |            | No         |             |
| msd1_discovery_source    | String   | False    |            | No         |             |
| msd1_json                | String   | False    |            | No         |             |
| msd1_parent              | String   | False    |            | No         |             |
| msd1_sys_created_by      | String   | False    |            | No         |             |
| msd1_sys_created_on      | Datetime | False    |            | No         |             |
| msd1_sys_domain          | String   | False    |            | No         |             |
| msd1_sys_mod_count       | Int      | False    |            | No         |             |
| msd1_sys_tags            | String   | False    |            | No         |             |
| msd1_sys_updated_by      | String   | False    |            | No         |             |
| msd1_sys_updated_on      | Datetime | False    |            | No         |             |
| msd2_sys_id              | String   | False    |            | No         |             |
| msd2_ci                  | String   | False    |            | No         |             |
| msd2_class               | String   | False    |            | No         |             |
| msd2_cmdb_reference      | String   | False    |            | No         |             |
| msd2_cmdb_reference_link | String   | False    |            | No         |             |
| msd2_col0                | String   | False    |            | No         |             |
| msd2_col1                | String   | False    |            | No         |             |
| msd2_col10               | String   | False    |            | No         |             |
| msd2_col11               | String   | False    |            | No         |             |
| msd2_col12               | String   | False    |            | No         |             |
| msd2_col13               | String   | False    |            | No         |             |
| msd2_col14               | String   | False    |            | No         |             |
| msd2_col15               | String   | False    |            | No         |             |
| msd2_col16               | String   | False    |            | No         |             |
| msd2_col17               | String   | False    |            | No         |             |
| msd2_col18               | String   | False    |            | No         |             |
| msd2_col19               | String   | False    |            | No         |             |
| msd2_col2                | String   | False    |            | No         |             |
| msd2_col20               | String   | False    |            | No         |             |
| msd2_col21               | String   | False    |            | No         |             |
| msd2_col22               | String   | False    |            | No         |             |
| msd2_col23               | String   | False    |            | No         |             |
| msd2_col24               | String   | False    |            | No         |             |
| msd2_col25               | String   | False    |            | No         |             |
| msd2_col26               | String   | False    |            | No         |             |
| msd2_col27               | String   | False    |            | No         |             |
| msd2_col28               | String   | False    |            | No         |             |
| msd2_col29               | String   | False    |            | No         |             |
| msd2_col3                | String   | False    |            | No         |             |
| msd2_col30               | Bool     | False    |            | No         |             |
| msd2_col31               | Bool     | False    |            | No         |             |
| msd2_col32               | Bool     | False    |            | No         |             |
| msd2_col33               | Bool     | False    |            | No         |             |
| msd2_col34               | Bool     | False    |            | No         |             |
| msd2_col35               | Bool     | False    |            | No         |             |
| msd2_col36               | Long     | False    |            | No         |             |
| msd2_col37               | Long     | False    |            | No         |             |
| msd2_col38               | Long     | False    |            | No         |             |
| msd2_col39               | Long     | False    |            | No         |             |
| msd2_col4                | String   | False    |            | No         |             |
| msd2_col40               | Long     | False    |            | No         |             |
| msd2_col41               | Long     | False    |            | No         |             |
| msd2_col42               | Long     | False    |            | No         |             |
| msd2_col43               | Long     | False    |            | No         |             |
| msd2_col44               | Long     | False    |            | No         |             |
| msd2_col45               | Long     | False    |            | No         |             |
| msd2_col46               | Decimal  | False    |            | No         |             |
| msd2_col47               | Decimal  | False    |            | No         |             |
| msd2_col48               | Decimal  | False    |            | No         |             |
| msd2_col49               | Decimal  | False    |            | No         |             |
| msd2_col5                | String   | False    |            | No         |             |
| msd2_col50               | Decimal  | False    |            | No         |             |
| msd2_col51               | Datetime | False    |            | No         |             |
| msd2_col52               | Datetime | False    |            | No         |             |
| msd2_col53               | Datetime | False    |            | No         |             |
| msd2_col54               | Datetime | False    |            | No         |             |
| msd2_col6                | String   | False    |            | No         |             |
| msd2_col7                | String   | False    |            | No         |             |
| msd2_col8                | String   | False    |            | No         |             |
| msd2_col9                | String   | False    |            | No         |             |
| msd2_discovery_source    | String   | False    |            | No         |             |
| msd2_json                | String   | False    |            | No         |             |
| msd2_parent              | String   | False    |            | No         |             |
| msd2_sys_created_by      | String   | False    |            | No         |             |
| msd2_sys_created_on      | Datetime | False    |            | No         |             |
| msd2_sys_domain          | String   | False    |            | No         |             |
| msd2_sys_mod_count       | Int      | False    |            | No         |             |
| msd2_sys_tags            | String   | False    |            | No         |             |
| msd2_sys_updated_by      | String   | False    |            | No         |             |
| msd2_sys_updated_on      | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## cmdbmultisourceview

| Name                    | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| msd_sys_id              | String   | False    |            | No         |             |
| msd_ci                  | String   | False    |            | No         |             |
| msd_class               | String   | False    |            | No         |             |
| msd_cmdb_reference      | String   | False    |            | No         |             |
| msd_cmdb_reference_link | String   | False    |            | No         |             |
| msd_col0                | String   | False    |            | No         |             |
| msd_col1                | String   | False    |            | No         |             |
| msd_col10               | String   | False    |            | No         |             |
| msd_col11               | String   | False    |            | No         |             |
| msd_col12               | String   | False    |            | No         |             |
| msd_col13               | String   | False    |            | No         |             |
| msd_col14               | String   | False    |            | No         |             |
| msd_col15               | String   | False    |            | No         |             |
| msd_col16               | String   | False    |            | No         |             |
| msd_col17               | String   | False    |            | No         |             |
| msd_col18               | String   | False    |            | No         |             |
| msd_col19               | String   | False    |            | No         |             |
| msd_col2                | String   | False    |            | No         |             |
| msd_col20               | String   | False    |            | No         |             |
| msd_col21               | String   | False    |            | No         |             |
| msd_col22               | String   | False    |            | No         |             |
| msd_col23               | String   | False    |            | No         |             |
| msd_col24               | String   | False    |            | No         |             |
| msd_col25               | String   | False    |            | No         |             |
| msd_col26               | String   | False    |            | No         |             |
| msd_col27               | String   | False    |            | No         |             |
| msd_col28               | String   | False    |            | No         |             |
| msd_col29               | String   | False    |            | No         |             |
| msd_col3                | String   | False    |            | No         |             |
| msd_col30               | Bool     | False    |            | No         |             |
| msd_col31               | Bool     | False    |            | No         |             |
| msd_col32               | Bool     | False    |            | No         |             |
| msd_col33               | Bool     | False    |            | No         |             |
| msd_col34               | Bool     | False    |            | No         |             |
| msd_col35               | Bool     | False    |            | No         |             |
| msd_col36               | Long     | False    |            | No         |             |
| msd_col37               | Long     | False    |            | No         |             |
| msd_col38               | Long     | False    |            | No         |             |
| msd_col39               | Long     | False    |            | No         |             |
| msd_col4                | String   | False    |            | No         |             |
| msd_col40               | Long     | False    |            | No         |             |
| msd_col41               | Long     | False    |            | No         |             |
| msd_col42               | Long     | False    |            | No         |             |
| msd_col43               | Long     | False    |            | No         |             |
| msd_col44               | Long     | False    |            | No         |             |
| msd_col45               | Long     | False    |            | No         |             |
| msd_col46               | Decimal  | False    |            | No         |             |
| msd_col47               | Decimal  | False    |            | No         |             |
| msd_col48               | Decimal  | False    |            | No         |             |
| msd_col49               | Decimal  | False    |            | No         |             |
| msd_col5                | String   | False    |            | No         |             |
| msd_col50               | Decimal  | False    |            | No         |             |
| msd_col51               | Datetime | False    |            | No         |             |
| msd_col52               | Datetime | False    |            | No         |             |
| msd_col53               | Datetime | False    |            | No         |             |
| msd_col54               | Datetime | False    |            | No         |             |
| msd_col6                | String   | False    |            | No         |             |
| msd_col7                | String   | False    |            | No         |             |
| msd_col8                | String   | False    |            | No         |             |
| msd_col9                | String   | False    |            | No         |             |
| msd_discovery_source    | String   | False    |            | No         |             |
| msd_json                | String   | False    |            | No         |             |
| msd_parent              | String   | False    |            | No         |             |
| msd_sys_created_by      | String   | False    |            | No         |             |
| msd_sys_created_on      | Datetime | False    |            | No         |             |
| msd_sys_domain          | String   | False    |            | No         |             |
| msd_sys_mod_count       | Int      | False    |            | No         |             |
| msd_sys_tags            | String   | False    |            | No         |             |
| msd_sys_updated_by      | String   | False    |            | No         |             |
| msd_sys_updated_on      | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## cmdbtaskchg

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| task_sys_id                          | String   | False    |            | No         |             |
| task_applied                         | Bool     | False    |            | No         |             |
| task_applied_date                    | Datetime | False    |            | No         |             |
| task_ci_item                         | String   | False    |            | No         |             |
| task_ci_item_link                    | String   | False    |            | No         |             |
| task_manual_proposed_change          | Bool     | False    |            | No         |             |
| task_sys_created_by                  | String   | False    |            | No         |             |
| task_sys_created_on                  | Datetime | False    |            | No         |             |
| task_sys_mod_count                   | Int      | False    |            | No         |             |
| task_sys_tags                        | String   | False    |            | No         |             |
| task_sys_updated_by                  | String   | False    |            | No         |             |
| task_sys_updated_on                  | Datetime | False    |            | No         |             |
| task_task                            | String   | False    |            | No         |             |
| task_task_link                       | String   | False    |            | No         |             |
| task_xml                             | String   | False    |            | No         |             |
| chg_sys_id                           | String   | False    |            | No         |             |
| chg_active                           | Bool     | False    |            | No         |             |
| chg_activity_due                     | Datetime | False    |            | No         |             |
| chg_additional_assignee_list         | String   | False    |            | No         |             |
| chg_approval                         | String   | False    |            | No         |             |
| chg_approval_history                 | String   | False    |            | No         |             |
| chg_approval_set                     | Datetime | False    |            | No         |             |
| chg_assigned_to                      | String   | False    |            | No         |             |
| chg_assigned_to_link                 | String   | False    |            | No         |             |
| chg_assignment_group                 | String   | False    |            | No         |             |
| chg_assignment_group_link            | String   | False    |            | No         |             |
| chg_backout_plan                     | String   | False    |            | No         |             |
| chg_business_duration                | Long     | False    |            | No         |             |
| chg_business_service                 | String   | False    |            | No         |             |
| chg_business_service_link            | String   | False    |            | No         |             |
| chg_cab_date                         | Date     | False    |            | No         |             |
| chg_cab_delegate                     | String   | False    |            | No         |             |
| chg_cab_delegate_link                | String   | False    |            | No         |             |
| chg_cab_recommendation               | String   | False    |            | No         |             |
| chg_cab_required                     | Bool     | False    |            | No         |             |
| chg_calendar_duration                | Long     | False    |            | No         |             |
| chg_category                         | String   | False    |            | No         |             |
| chg_change_plan                      | String   | False    |            | No         |             |
| chg_close_code                       | String   | False    |            | No         |             |
| chg_close_notes                      | String   | False    |            | No         |             |
| chg_closed_at                        | Datetime | False    |            | No         |             |
| chg_closed_by                        | String   | False    |            | No         |             |
| chg_closed_by_link                   | String   | False    |            | No         |             |
| chg_cmdb_ci                          | String   | False    |            | No         |             |
| chg_cmdb_ci_link                     | String   | False    |            | No         |             |
| chg_comments                         | String   | False    |            | No         |             |
| chg_comments_and_work_notes          | String   | False    |            | No         |             |
| chg_company                          | String   | False    |            | No         |             |
| chg_company_link                     | String   | False    |            | No         |             |
| chg_conflict_last_run                | Datetime | False    |            | No         |             |
| chg_conflict_status                  | String   | False    |            | No         |             |
| chg_contact_type                     | String   | False    |            | No         |             |
| chg_correlation_display              | String   | False    |            | No         |             |
| chg_correlation_id                   | String   | False    |            | No         |             |
| chg_delivery_plan                    | String   | False    |            | No         |             |
| chg_delivery_plan_link               | String   | False    |            | No         |             |
| chg_delivery_task                    | String   | False    |            | No         |             |
| chg_delivery_task_link               | String   | False    |            | No         |             |
| chg_description                      | String   | False    |            | No         |             |
| chg_due_date                         | Datetime | False    |            | No         |             |
| chg_end_date                         | Datetime | False    |            | No         |             |
| chg_escalation                       | Int      | False    |            | No         |             |
| chg_expected_start                   | Datetime | False    |            | No         |             |
| chg_follow_up                        | Datetime | False    |            | No         |             |
| chg_group_list                       | String   | False    |            | No         |             |
| chg_impact                           | Int      | False    |            | No         |             |
| chg_implementation_plan              | String   | False    |            | No         |             |
| chg_justification                    | String   | False    |            | No         |             |
| chg_knowledge                        | Bool     | False    |            | No         |             |
| chg_location                         | String   | False    |            | No         |             |
| chg_location_link                    | String   | False    |            | No         |             |
| chg_made_sla                         | Bool     | False    |            | No         |             |
| chg_number                           | String   | False    |            | No         |             |
| chg_on_hold                          | Bool     | False    |            | No         |             |
| chg_on_hold_reason                   | String   | False    |            | No         |             |
| chg_on_hold_task                     | String   | False    |            | No         |             |
| chg_opened_at                        | Datetime | False    |            | No         |             |
| chg_opened_by                        | String   | False    |            | No         |             |
| chg_opened_by_link                   | String   | False    |            | No         |             |
| chg_order                            | Int      | False    |            | No         |             |
| chg_outside_maintenance_schedule     | Bool     | False    |            | No         |             |
| chg_parent                           | String   | False    |            | No         |             |
| chg_parent_link                      | String   | False    |            | No         |             |
| chg_phase                            | String   | False    |            | No         |             |
| chg_phase_state                      | String   | False    |            | No         |             |
| chg_priority                         | Int      | False    |            | No         |             |
| chg_production_system                | Bool     | False    |            | No         |             |
| chg_reason                           | String   | False    |            | No         |             |
| chg_reassignment_count               | Int      | False    |            | No         |             |
| chg_rejection_goto                   | String   | False    |            | No         |             |
| chg_rejection_goto_link              | String   | False    |            | No         |             |
| chg_requested_by                     | String   | False    |            | No         |             |
| chg_requested_by_date                | Datetime | False    |            | No         |             |
| chg_requested_by_link                | String   | False    |            | No         |             |
| chg_review_comments                  | String   | False    |            | No         |             |
| chg_review_date                      | Date     | False    |            | No         |             |
| chg_review_status                    | Int      | False    |            | No         |             |
| chg_risk                             | Int      | False    |            | No         |             |
| chg_risk_impact_analysis             | String   | False    |            | No         |             |
| chg_route_reason                     | Int      | False    |            | No         |             |
| chg_scope                            | Int      | False    |            | No         |             |
| chg_service_offering                 | String   | False    |            | No         |             |
| chg_service_offering_link            | String   | False    |            | No         |             |
| chg_short_description                | String   | False    |            | No         |             |
| chg_sla_due                          | Datetime | False    |            | No         |             |
| chg_start_date                       | Datetime | False    |            | No         |             |
| chg_state                            | Int      | False    |            | No         |             |
| chg_std_change_producer_version      | String   | False    |            | No         |             |
| chg_std_change_producer_version_link | String   | False    |            | No         |             |
| chg_sys_class_name                   | String   | False    |            | No         |             |
| chg_sys_created_by                   | String   | False    |            | No         |             |
| chg_sys_created_on                   | Datetime | False    |            | No         |             |
| chg_sys_domain                       | String   | False    |            | No         |             |
| chg_sys_domain_path                  | String   | False    |            | No         |             |
| chg_sys_mod_count                    | Int      | False    |            | No         |             |
| chg_sys_tags                         | String   | False    |            | No         |             |
| chg_sys_updated_by                   | String   | False    |            | No         |             |
| chg_sys_updated_on                   | Datetime | False    |            | No         |             |
| chg_task_effective_number            | String   | False    |            | No         |             |
| chg_test_plan                        | String   | False    |            | No         |             |
| chg_time_worked                      | String   | False    |            | No         |             |
| chg_type                             | String   | False    |            | No         |             |
| chg_u_comments                       | String   | False    |            | No         |             |
| chg_u_some_test_field                | String   | False    |            | No         |             |
| chg_unauthorized                     | Bool     | False    |            | No         |             |
| chg_universal_request                | String   | False    |            | No         |             |
| chg_universal_request_link           | String   | False    |            | No         |             |
| chg_upon_approval                    | String   | False    |            | No         |             |
| chg_upon_reject                      | String   | False    |            | No         |             |
| chg_urgency                          | Int      | False    |            | No         |             |
| chg_user_input                       | String   | False    |            | No         |             |
| chg_variables                        | String   | False    |            | No         |             |
| chg_watch_list                       | String   | False    |            | No         |             |
| chg_wf_activity                      | String   | False    |            | No         |             |
| chg_wf_activity_link                 | String   | False    |            | No         |             |
| chg_work_end                         | Datetime | False    |            | No         |             |
| chg_work_notes                       | String   | False    |            | No         |             |
| chg_work_notes_list                  | String   | False    |            | No         |             |
| chg_work_start                       | Datetime | False    |            | No         |             |
| ci_sys_id                            | String   | False    |            | No         |             |
| ci_asset                             | String   | False    |            | No         |             |
| ci_asset_link                        | String   | False    |            | No         |             |
| ci_asset_tag                         | String   | False    |            | No         |             |
| ci_assigned                          | Datetime | False    |            | No         |             |
| ci_assigned_to                       | String   | False    |            | No         |             |
| ci_assigned_to_link                  | String   | False    |            | No         |             |
| ci_assignment_group                  | String   | False    |            | No         |             |
| ci_assignment_group_link             | String   | False    |            | No         |             |
| ci_attestation_score                 | Int      | False    |            | No         |             |
| ci_attested                          | Bool     | False    |            | No         |             |
| ci_attested_by                       | String   | False    |            | No         |             |
| ci_attested_by_link                  | String   | False    |            | No         |             |
| ci_attested_date                     | Datetime | False    |            | No         |             |
| ci_attributes                        | String   | False    |            | No         |             |
| ci_can_print                         | Bool     | False    |            | No         |             |
| ci_category                          | String   | False    |            | No         |             |
| ci_change_control                    | String   | False    |            | No         |             |
| ci_change_control_link               | String   | False    |            | No         |             |
| ci_checked_in                        | Datetime | False    |            | No         |             |
| ci_checked_out                       | Datetime | False    |            | No         |             |
| ci_comments                          | String   | False    |            | No         |             |
| ci_company                           | String   | False    |            | No         |             |
| ci_company_link                      | String   | False    |            | No         |             |
| ci_correlation_id                    | String   | False    |            | No         |             |
| ci_cost                              | Float    | False    |            | No         |             |
| ci_cost_cc                           | String   | False    |            | No         |             |
| ci_cost_center                       | String   | False    |            | No         |             |
| ci_cost_center_link                  | String   | False    |            | No         |             |
| ci_delivery_date                     | Datetime | False    |            | No         |             |
| ci_department                        | String   | False    |            | No         |             |
| ci_department_link                   | String   | False    |            | No         |             |
| ci_discovery_source                  | String   | False    |            | No         |             |
| ci_dns_domain                        | String   | False    |            | No         |             |
| ci_due                               | Datetime | False    |            | No         |             |
| ci_due_in                            | String   | False    |            | No         |             |
| ci_duplicate_of                      | String   | False    |            | No         |             |
| ci_duplicate_of_link                 | String   | False    |            | No         |             |
| ci_environment                       | String   | False    |            | No         |             |
| ci_fault_count                       | Int      | False    |            | No         |             |
| ci_first_discovered                  | Datetime | False    |            | No         |             |
| ci_fqdn                              | String   | False    |            | No         |             |
| ci_gl_account                        | String   | False    |            | No         |             |
| ci_install_date                      | Datetime | False    |            | No         |             |
| ci_install_status                    | Int      | False    |            | No         |             |
| ci_invoice_number                    | String   | False    |            | No         |             |
| ci_ip_address                        | String   | False    |            | No         |             |
| ci_justification                     | String   | False    |            | No         |             |
| ci_last_discovered                   | Datetime | False    |            | No         |             |
| ci_lease_id                          | String   | False    |            | No         |             |
| ci_life_cycle_stage                  | String   | False    |            | No         |             |
| ci_life_cycle_stage_link             | String   | False    |            | No         |             |
| ci_life_cycle_stage_status           | String   | False    |            | No         |             |
| ci_life_cycle_stage_status_link      | String   | False    |            | No         |             |
| ci_location                          | String   | False    |            | No         |             |
| ci_location_link                     | String   | False    |            | No         |             |
| ci_mac_address                       | String   | False    |            | No         |             |
| ci_maintenance_schedule              | String   | False    |            | No         |             |
| ci_maintenance_schedule_link         | String   | False    |            | No         |             |
| ci_managed_by                        | String   | False    |            | No         |             |
| ci_managed_by_group                  | String   | False    |            | No         |             |
| ci_managed_by_group_link             | String   | False    |            | No         |             |
| ci_managed_by_link                   | String   | False    |            | No         |             |
| ci_manufacturer                      | String   | False    |            | No         |             |
| ci_manufacturer_link                 | String   | False    |            | No         |             |
| ci_model_id                          | String   | False    |            | No         |             |
| ci_model_id_link                     | String   | False    |            | No         |             |
| ci_model_number                      | String   | False    |            | No         |             |
| ci_monitor                           | Bool     | False    |            | No         |             |
| ci_name                              | String   | False    |            | No         |             |
| ci_operational_status                | Int      | False    |            | No         |             |
| ci_order_date                        | Datetime | False    |            | No         |             |
| ci_owned_by                          | String   | False    |            | No         |             |
| ci_owned_by_link                     | String   | False    |            | No         |             |
| ci_po_number                         | String   | False    |            | No         |             |
| ci_purchase_date                     | Date     | False    |            | No         |             |
| ci_schedule                          | String   | False    |            | No         |             |
| ci_schedule_link                     | String   | False    |            | No         |             |
| ci_serial_number                     | String   | False    |            | No         |             |
| ci_short_description                 | String   | False    |            | No         |             |
| ci_skip_sync                         | Bool     | False    |            | No         |             |
| ci_start_date                        | Datetime | False    |            | No         |             |
| ci_subcategory                       | String   | False    |            | No         |             |
| ci_support_group                     | String   | False    |            | No         |             |
| ci_support_group_link                | String   | False    |            | No         |             |
| ci_supported_by                      | String   | False    |            | No         |             |
| ci_supported_by_link                 | String   | False    |            | No         |             |
| ci_sys_class_name                    | String   | False    |            | No         |             |
| ci_sys_class_path                    | String   | False    |            | No         |             |
| ci_sys_created_by                    | String   | False    |            | No         |             |
| ci_sys_created_on                    | Datetime | False    |            | No         |             |
| ci_sys_domain                        | String   | False    |            | No         |             |
| ci_sys_domain_path                   | String   | False    |            | No         |             |
| ci_sys_mod_count                     | Int      | False    |            | No         |             |
| ci_sys_tags                          | String   | False    |            | No         |             |
| ci_sys_updated_by                    | String   | False    |            | No         |             |
| ci_sys_updated_on                    | Datetime | False    |            | No         |             |
| ci_unverified                        | Bool     | False    |            | No         |             |
| ci_vendor                            | String   | False    |            | No         |             |
| ci_vendor_link                       | String   | False    |            | No         |             |
| ci_warranty_expiration               | Date     | False    |            | No         |             |

[Return to Top](#objects-supported)

## cmnbuilding

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                           |
| -------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------- |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmn_building.  |
| location       | String   | False    |            | No         | The location column for the table cmn_building.       |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmn_building. |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_building. |
| floors         | String   | False    |            | No         | The floors column for the table cmn_building.         |
| notes          | String   | False    |            | No         | The notes column for the table cmn_building.          |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmn_building. |
| name           | String   | False    |            | No         | The name column for the table cmn_building.           |
| contact        | String   | False    |            | No         | The contact column for the table cmn_building.        |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmn_building.         |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmn_building. |

[Return to Top](#objects-supported)

## cmncontexthelp

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                       |
| ---------------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------------- |
| document               | String   | False    |            | No         | The document column for the table cmn_context_help.               |
| plugin_id              | String   | False    |            | No         | The plugin_id column for the table cmn_context_help.              |
| language               | String   | False    |            | No         | The language column for the table cmn_context_help.               |
| type                   | String   | False    |            | No         | The type column for the table cmn_context_help.                   |
| servicenow             | String   | False    |            | No         | The servicenow column for the table cmn_context_help.             |
| url                    | String   | False    |            | No         | The url column for the table cmn_context_help.                    |
| active                 | String   | False    |            | No         | The active column for the table cmn_context_help.                 |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_context_help.                 |
| use_plugin_base_url    | String   | False    |            | No         | The use_plugin_base_url column for the table cmn_context_help.    |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_context_help.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_context_help. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_context_help.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_context_help.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_context_help.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_context_help.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_context_help.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_context_help.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_context_help.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_context_help.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_context_help.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_context_help.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_context_help.        |
| ItemURL                | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI.   |

[Return to Top](#objects-supported)

## cmncostcenter

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| -------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmn_cost_center.        |
| parent         | String   | False    |            | No         | The parent column for the table cmn_cost_center.                |
| valid_to       | Datetime | False    |            | No         | The valid_to column for the table cmn_cost_center.              |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmn_cost_center.                |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmn_cost_center.        |
| name           | String   | False    |            | No         | The name column for the table cmn_cost_center.                  |
| manager        | String   | False    |            | No         | The manager column for the table cmn_cost_center.               |
| location       | String   | False    |            | No         | The location column for the table cmn_cost_center.              |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmn_cost_center.        |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmn_cost_center.         |
| code           | String   | False    |            | No         | The code column for the table cmn_cost_center.                  |
| account_number | String   | False    |            | No         | The account_number column for the table cmn_cost_center.        |
| valid_from     | Datetime | False    |            | No         | The valid_from column for the table cmn_cost_center.            |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_cost_center.        |
| ItemURL        | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmndepartment

| Name            | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| --------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| cost_center     | String   | False    |            | No         | The cost_center column for the table cmn_department.            |
| sys_updated_on  | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_department.         |
| dept_head       | String   | False    |            | No         | The dept_head column for the table cmn_department.              |
| primary_contact | String   | False    |            | No         | The primary_contact column for the table cmn_department.        |
| head_count      | String   | False    |            | No         | The head_count column for the table cmn_department.             |
| sys_created_by  | String   | False    |            | No         | The sys_created_by column for the table cmn_department.         |
| name            | String   | False    |            | No         | The name column for the table cmn_department.                   |
| id              | String   | False    |            | No         | The id column for the table cmn_department.                     |
| description     | String   | False    |            | No         | The description column for the table cmn_department.            |
| sys_id [KEY]    | String   | False    |            | No         | The sys_id column for the table cmn_department.                 |
| sys_created_on  | Datetime | False    |            | No         | The sys_created_on column for the table cmn_department.         |
| sys_mod_count   | String   | False    |            | No         | The sys_mod_count column for the table cmn_department.          |
| company         | String   | False    |            | No         | The company column for the table cmn_department.                |
| parent          | String   | False    |            | No         | The parent column for the table cmn_department.                 |
| sys_updated_by  | String   | False    |            | No         | The sys_updated_by column for the table cmn_department.         |
| ItemURL         | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmnlocation

| Name            | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| --------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| parent          | String   | False    |            | No         | The parent column for the table cmn_location.                   |
| lat_long_error  | String   | False    |            | No         | The lat_long_error column for the table cmn_location.           |
| state           | String   | False    |            | No         | The state column for the table cmn_location.                    |
| sys_created_by  | String   | False    |            | No         | The sys_created_by column for the table cmn_location.           |
| fax_phone       | String   | False    |            | No         | The fax_phone column for the table cmn_location.                |
| phone_territory | String   | False    |            | No         | The phone_territory column for the table cmn_location.          |
| contact         | String   | False    |            | No         | The contact column for the table cmn_location.                  |
| full_name       | String   | False    |            | No         | The full_name column for the table cmn_location.                |
| name            | String   | False    |            | No         | The name column for the table cmn_location.                     |
| sys_id [KEY]    | String   | False    |            | No         | The sys_id column for the table cmn_location.                   |
| zip             | String   | False    |            | No         | The zip column for the table cmn_location.                      |
| sys_created_on  | Datetime | False    |            | No         | The sys_created_on column for the table cmn_location.           |
| country         | String   | False    |            | No         | The country column for the table cmn_location.                  |
| sys_mod_count   | String   | False    |            | No         | The sys_mod_count column for the table cmn_location.            |
| stock_room      | String   | False    |            | No         | The stock_room column for the table cmn_location.               |
| latitude        | String   | False    |            | No         | The latitude column for the table cmn_location.                 |
| street          | String   | False    |            | No         | The street column for the table cmn_location.                   |
| sys_updated_by  | String   | False    |            | No         | The sys_updated_by column for the table cmn_location.           |
| time_zone       | String   | False    |            | No         | The time_zone column for the table cmn_location.                |
| city            | String   | False    |            | No         | The city column for the table cmn_location.                     |
| sys_updated_on  | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_location.           |
| phone           | String   | False    |            | No         | The phone column for the table cmn_location.                    |
| company         | String   | False    |            | No         | The company column for the table cmn_location.                  |
| longitude       | String   | False    |            | No         | The longitude column for the table cmn_location.                |
| ItemURL         | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmnmappage

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| ---------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| name                   | String   | False    |            | No         | The name column for the table cmn_map_page.                     |
| center_latitude        | String   | False    |            | No         | The center_latitude column for the table cmn_map_page.          |
| script                 | String   | False    |            | No         | The script column for the table cmn_map_page.                   |
| type_selection         | String   | False    |            | No         | The type_selection column for the table cmn_map_page.           |
| show_device_location   | String   | False    |            | No         | The show_device_location column for the table cmn_map_page.     |
| controls_size          | String   | False    |            | No         | The controls_size column for the table cmn_map_page.            |
| initial_zoom           | String   | False    |            | No         | The initial_zoom column for the table cmn_map_page.             |
| center_address         | String   | False    |            | No         | The center_address column for the table cmn_map_page.           |
| overview               | String   | False    |            | No         | The overview column for the table cmn_map_page.                 |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_map_page.                   |
| type                   | String   | False    |            | No         | The type column for the table cmn_map_page.                     |
| refresh_on_zoom        | String   | False    |            | No         | The refresh_on_zoom column for the table cmn_map_page.          |
| suffix                 | String   | False    |            | No         | The suffix column for the table cmn_map_page.                   |
| center_longitude       | String   | False    |            | No         | The center_longitude column for the table cmn_map_page.         |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_map_page.               |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_map_page.   |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_map_page.      |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_map_page.                |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_map_page.              |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_map_page.           |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_map_page.           |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_map_page.                 |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_map_page.           |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_map_page.           |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_map_page.           |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_map_page.            |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_map_page.          |
| ItemURL                | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmnnotifdevice

| Name             | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| ---------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| email_address    | String   | False    |            | No         | The email_address column for the table cmn_notif_device.        |
| sys_created_on   | Datetime | False    |            | No         | The sys_created_on column for the table cmn_notif_device.       |
| primary_email    | String   | False    |            | No         | The primary_email column for the table cmn_notif_device.        |
| sys_updated_on   | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_notif_device.       |
| name             | String   | False    |            | No         | The name column for the table cmn_notif_device.                 |
| sys_id [KEY]     | String   | False    |            | No         | The sys_id column for the table cmn_notif_device.               |
| user             | String   | False    |            | No         | The user column for the table cmn_notif_device.                 |
| type             | String   | False    |            | No         | The type column for the table cmn_notif_device.                 |
| push_app         | String   | False    |            | No         | The push_app column for the table cmn_notif_device.             |
| phone_number     | String   | False    |            | No         | The phone_number column for the table cmn_notif_device.         |
| sys_created_by   | String   | False    |            | No         | The sys_created_by column for the table cmn_notif_device.       |
| active           | String   | False    |            | No         | The active column for the table cmn_notif_device.               |
| sys_updated_by   | String   | False    |            | No         | The sys_updated_by column for the table cmn_notif_device.       |
| order            | String   | False    |            | No         | The order column for the table cmn_notif_device.                |
| service_provider | String   | False    |            | No         | The service_provider column for the table cmn_notif_device.     |
| schedule         | String   | False    |            | No         | The schedule column for the table cmn_notif_device.             |
| sys_mod_count    | String   | False    |            | No         | The sys_mod_count column for the table cmn_notif_device.        |
| ItemURL          | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmnnotifdevicevariable

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                                        |
| -------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------ |
| name           | String   | False    |            | No         | The name column for the table cmn_notif_device_variable.           |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmn_notif_device_variable. |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_notif_device_variable. |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmn_notif_device_variable.         |
| device         | String   | False    |            | No         | The device column for the table cmn_notif_device_variable.         |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmn_notif_device_variable.  |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmn_notif_device_variable. |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmn_notif_device_variable. |
| value          | String   | False    |            | No         | The value column for the table cmn_notif_device_variable.          |
| ItemURL        | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI.    |

[Return to Top](#objects-supported)

## cmnnotifgrmember

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| -------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmn_notif_grmember.             |
| group          | String   | False    |            | No         | The group column for the table cmn_notif_grmember.              |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmn_notif_grmember.     |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_notif_grmember.     |
| user           | String   | False    |            | No         | The user column for the table cmn_notif_grmember.               |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmn_notif_grmember.      |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmn_notif_grmember.     |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmn_notif_grmember.     |
| ItemURL        | String   | True     |            | No         | URL that represents the item accessible from the ServiceNow UI. |

[Return to Top](#objects-supported)

## cmnnotifgroup

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                              |
| -------------- | -------- | -------- | ---------- | ---------- | -------------------------------------------------------- |
| name           | String   | False    |            | No         | The name column for the table cmn_notif_group.           |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmn_notif_group. |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_notif_group. |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmn_notif_group.         |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmn_notif_group.  |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmn_notif_group. |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmn_notif_group. |
| group          | String   | False    |            | No         | The group column for the table cmn_notif_group.          |

[Return to Top](#objects-supported)

## cmnnotifmessage

| Name                | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| ------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| name                | String   | False    |            | No         | The name column for the table cmn_notif_message.                |
| schedule            | String   | False    |            | No         | The schedule column for the table cmn_notif_message.            |
| sys_updated_by      | String   | False    |            | No         | The sys_updated_by column for the table cmn_notif_message.      |
| device              | String   | False    |            | No         | The device column for the table cmn_notif_message.              |
| send_sms            | String   | False    |            | No         | The send_sms column for the table cmn_notif_message.            |
| condition           | String   | False    |            | No         | The condition column for the table cmn_notif_message.           |
| group               | String   | False    |            | No         | The group column for the table cmn_notif_message.               |
| sys_mod_count       | String   | False    |            | No         | The sys_mod_count column for the table cmn_notif_message.       |
| notification        | String   | False    |            | No         | The notification column for the table cmn_notif_message.        |
| location            | String   | False    |            | No         | The location column for the table cmn_notif_message.            |
| sys_created_by      | String   | False    |            | No         | The sys_created_by column for the table cmn_notif_message.      |
| advanced            | String   | False    |            | No         | The advanced column for the table cmn_notif_message.            |
| sys_id [KEY]        | String   | False    |            | No         | The sys_id column for the table cmn_notif_message.              |
| notification_filter | String   | False    |            | No         | The notification_filter column for the table cmn_notif_message. |
| send_email          | String   | False    |            | No         | The send_email column for the table cmn_notif_message.          |
| cost_center         | String   | False    |            | No         | The cost_center column for the table cmn_notif_message.         |
| sys_created_on      | Datetime | False    |            | No         | The sys_created_on column for the table cmn_notif_message.      |
| user                | String   | False    |            | No         | The user column for the table cmn_notif_message.                |
| configuration_item  | String   | False    |            | No         | The configuration_item column for the table cmn_notif_message.  |
| sys_updated_on      | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_notif_message.      |

[Return to Top](#objects-supported)

## cmnnotifserviceprovider

| Name                    | Type     | ReadOnly | References | FilterOnly | Description                                                                  |
| ----------------------- | -------- | -------- | ---------- | ---------- | ---------------------------------------------------------------------------- |
| type                    | String   | False    |            | No         | The type column for the table cmn_notif_service_provider.                    |
| im_provider             | String   | False    |            | No         | The im_provider column for the table cmn_notif_service_provider.             |
| use_custom_script       | String   | False    |            | No         | The use_custom_script column for the table cmn_notif_service_provider.       |
| construction_script     | String   | False    |            | No         | The construction_script column for the table cmn_notif_service_provider.     |
| email_prefix            | String   | False    |            | No         | The email_prefix column for the table cmn_notif_service_provider.            |
| name                    | String   | False    |            | No         | The name column for the table cmn_notif_service_provider.                    |
| script                  | String   | False    |            | No         | The script column for the table cmn_notif_service_provider.                  |
| active                  | String   | False    |            | No         | The active column for the table cmn_notif_service_provider.                  |
| use_construction_script | String   | False    |            | No         | The use_construction_script column for the table cmn_notif_service_provider. |
| email_suffix            | String   | False    |            | No         | The email_suffix column for the table cmn_notif_service_provider.            |
| sys_id [KEY]            | String   | False    |            | No         | The sys_id column for the table cmn_notif_service_provider.                  |
| sys_policy              | String   | False    |            | No         | The sys_policy column for the table cmn_notif_service_provider.              |
| sys_replace_on_upgrade  | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_notif_service_provider.  |
| sys_customer_update     | String   | False    |            | No         | The sys_customer_update column for the table cmn_notif_service_provider.     |
| sys_scope               | String   | False    |            | No         | The sys_scope column for the table cmn_notif_service_provider.               |
| sys_package             | String   | False    |            | No         | The sys_package column for the table cmn_notif_service_provider.             |
| sys_updated_on          | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_notif_service_provider.          |
| sys_created_on          | Datetime | False    |            | No         | The sys_created_on column for the table cmn_notif_service_provider.          |
| sys_name                | String   | False    |            | No         | The sys_name column for the table cmn_notif_service_provider.                |
| sys_updated_by          | String   | False    |            | No         | The sys_updated_by column for the table cmn_notif_service_provider.          |
| sys_created_by          | String   | False    |            | No         | The sys_created_by column for the table cmn_notif_service_provider.          |
| sys_class_name          | String   | False    |            | No         | The sys_class_name column for the table cmn_notif_service_provider.          |
| sys_mod_count           | String   | False    |            | No         | The sys_mod_count column for the table cmn_notif_service_provider.           |
| sys_update_name         | String   | False    |            | No         | The sys_update_name column for the table cmn_notif_service_provider.         |

[Return to Top](#objects-supported)

## cmnotherschedule

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                                 |
| -------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------- |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table cmn_other_schedule. |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table cmn_other_schedule. |
| type           | String   | False    |            | No         | The type column for the table cmn_other_schedule.           |
| child_schedule | String   | False    |            | No         | The child_schedule column for the table cmn_other_schedule. |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table cmn_other_schedule.  |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_other_schedule. |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table cmn_other_schedule.         |
| time_zone      | String   | False    |            | No         | The time_zone column for the table cmn_other_schedule.      |
| schedule       | String   | False    |            | No         | The schedule column for the table cmn_other_schedule.       |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table cmn_other_schedule. |

[Return to Top](#objects-supported)

## cmnrelativeduration

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                            |
| ---------------------- | -------- | -------- | ---------- | ---------- | ---------------------------------------------------------------------- |
| name                   | String   | False    |            | No         | The name column for the table cmn_relative_duration.                   |
| active                 | String   | False    |            | No         | The active column for the table cmn_relative_duration.                 |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_relative_duration.                 |
| script                 | String   | False    |            | No         | The script column for the table cmn_relative_duration.                 |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_relative_duration.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_relative_duration. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_relative_duration.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_relative_duration.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_relative_duration.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_relative_duration.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_relative_duration.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_relative_duration.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_relative_duration.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_relative_duration.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_relative_duration.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_relative_duration.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_relative_duration.        |

[Return to Top](#objects-supported)

## cmnschedule

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                   |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------- |
| parent                 | String   | False    |            | No         | The parent column for the table cmn_schedule.                 |
| document_key           | String   | False    |            | No         | The document_key column for the table cmn_schedule.           |
| type                   | String   | False    |            | No         | The type column for the table cmn_schedule.                   |
| description            | String   | False    |            | No         | The description column for the table cmn_schedule.            |
| read_only              | String   | False    |            | No         | The read_only column for the table cmn_schedule.              |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_schedule.                 |
| document               | String   | False    |            | No         | The document column for the table cmn_schedule.               |
| time_zone              | String   | False    |            | No         | The time_zone column for the table cmn_schedule.              |
| name                   | String   | False    |            | No         | The name column for the table cmn_schedule.                   |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_schedule.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_schedule. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_schedule.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_schedule.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_schedule.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_schedule.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_schedule.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_schedule.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_schedule.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_schedule.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_schedule.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_schedule.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_schedule.        |

[Return to Top](#objects-supported)

## cmnscheduleblackout

| Name         | Type   | ReadOnly | References | FilterOnly | Description                                               |
| ------------ | ------ | -------- | ---------- | ---------- | --------------------------------------------------------- |
| sys_id [KEY] | String | False    |            | No         | The sys_id column for the table cmn_schedule_blackout.    |
| condition    | String | False    |            | No         | The condition column for the table cmn_schedule_blackout. |

[Return to Top](#objects-supported)

## cmnschedulecondition

| Name         | Type   | ReadOnly | References | FilterOnly | Description                                                   |
| ------------ | ------ | -------- | ---------- | ---------- | ------------------------------------------------------------- |
| parent       | String | False    |            | No         | The parent column for the table cmn_schedule_condition.       |
| document_key | String | False    |            | No         | The document_key column for the table cmn_schedule_condition. |
| type         | String | False    |            | No         | The type column for the table cmn_schedule_condition.         |
| description  | String | False    |            | No         | The description column for the table cmn_schedule_condition.  |
| read_only    | String | False    |            | No         | The read_only column for the table cmn_schedule_condition.    |
| document     | String | False    |            | No         | The document column for the table cmn_schedule_condition.     |
| time_zone    | String | False    |            | No         | The time_zone column for the table cmn_schedule_condition.    |
| name         | String | False    |            | No         | The name column for the table cmn_schedule_condition.         |
| sys_id [KEY] | String | False    |            | No         | The sys_id column for the table cmn_schedule_condition.       |
| condition    | String | False    |            | No         | The condition column for the table cmn_schedule_condition.    |

[Return to Top](#objects-supported)

## cmnschedulemaintenance

| Name         | Type   | ReadOnly | References | FilterOnly | Description                                                  |
| ------------ | ------ | -------- | ---------- | ---------- | ------------------------------------------------------------ |
| condition    | String | False    |            | No         | The condition column for the table cmn_schedule_maintenance. |
| sys_id [KEY] | String | False    |            | No         | The sys_id column for the table cmn_schedule_maintenance.    |

[Return to Top](#objects-supported)

## cmnschedulepage

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                        |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------ |
| init_function          | String   | False    |            | No         | The init_function column for the table cmn_schedule_page.          |
| client_script          | String   | False    |            | No         | The client_script column for the table cmn_schedule_page.          |
| description            | String   | False    |            | No         | The description column for the table cmn_schedule_page.            |
| name                   | String   | False    |            | No         | The name column for the table cmn_schedule_page.                   |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_schedule_page.                 |
| header_html            | String   | False    |            | No         | The header_html column for the table cmn_schedule_page.            |
| view_type              | String   | False    |            | No         | The view_type column for the table cmn_schedule_page.              |
| type                   | String   | False    |            | No         | The type column for the table cmn_schedule_page.                   |
| server_script          | String   | False    |            | No         | The server_script column for the table cmn_schedule_page.          |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_schedule_page.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_schedule_page. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_schedule_page.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_schedule_page.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_schedule_page.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_schedule_page.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_schedule_page.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_schedule_page.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_schedule_page.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_schedule_page.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_schedule_page.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_schedule_page.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_schedule_page.        |

[Return to Top](#objects-supported)

## cmnschedulespan

| Name                | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| ------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| start_date_time     | String   | False    |            | No         | The start_date_time column for the table cmn_schedule_span.     |
| yearly_type         | String   | False    |            | No         | The yearly_type column for the table cmn_schedule_span.         |
| sys_updated_on      | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_schedule_span.      |
| show_as             | String   | False    |            | No         | The show_as column for the table cmn_schedule_span.             |
| days_of_week        | String   | False    |            | No         | The days_of_week column for the table cmn_schedule_span.        |
| sys_id [KEY]        | String   | False    |            | No         | The sys_id column for the table cmn_schedule_span.              |
| notes               | String   | False    |            | No         | The notes column for the table cmn_schedule_span.               |
| repeat_type         | String   | False    |            | No         | The repeat_type column for the table cmn_schedule_span.         |
| parent              | String   | False    |            | No         | The parent column for the table cmn_schedule_span.              |
| schedule            | String   | False    |            | No         | The schedule column for the table cmn_schedule_span.            |
| all_day             | String   | False    |            | No         | The all_day column for the table cmn_schedule_span.             |
| float_week          | String   | False    |            | No         | The float_week column for the table cmn_schedule_span.          |
| sys_created_on      | Datetime | False    |            | No         | The sys_created_on column for the table cmn_schedule_span.      |
| type                | String   | False    |            | No         | The type column for the table cmn_schedule_span.                |
| monthly_type        | String   | False    |            | No         | The monthly_type column for the table cmn_schedule_span.        |
| sys_updated_by      | String   | False    |            | No         | The sys_updated_by column for the table cmn_schedule_span.      |
| sys_class_name      | String   | False    |            | No         | The sys_class_name column for the table cmn_schedule_span.      |
| repeat_count        | String   | False    |            | No         | The repeat_count column for the table cmn_schedule_span.        |
| override_start_date | String   | False    |            | No         | The override_start_date column for the table cmn_schedule_span. |
| name                | String   | False    |            | No         | The name column for the table cmn_schedule_span.                |
| repeat_until        | String   | False    |            | No         | The repeat_until column for the table cmn_schedule_span.        |
| float_day           | String   | False    |            | No         | The float_day column for the table cmn_schedule_span.           |
| sys_mod_count       | String   | False    |            | No         | The sys_mod_count column for the table cmn_schedule_span.       |
| end_date_time       | String   | False    |            | No         | The end_date_time column for the table cmn_schedule_span.       |
| month               | String   | False    |            | No         | The month column for the table cmn_schedule_span.               |
| sys_created_by      | String   | False    |            | No         | The sys_created_by column for the table cmn_schedule_span.      |

[Return to Top](#objects-supported)

## cmntimelinepage

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                        |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------ |
| show_span_text         | String   | False    |            | No         | The show_span_text column for the table cmn_timeline_page.         |
| allow_dragging         | String   | False    |            | No         | The allow_dragging column for the table cmn_timeline_page.         |
| name                   | String   | False    |            | No         | The name column for the table cmn_timeline_page.                   |
| auto_refresh           | String   | False    |            | No         | The auto_refresh column for the table cmn_timeline_page.           |
| perform_custom_sort    | String   | False    |            | No         | The perform_custom_sort column for the table cmn_timeline_page.    |
| show_summary_pane      | String   | False    |            | No         | The show_summary_pane column for the table cmn_timeline_page.      |
| condition              | String   | False    |            | No         | The condition column for the table cmn_timeline_page.              |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_timeline_page.                 |
| end_date_field         | String   | False    |            | No         | The end_date_field column for the table cmn_timeline_page.         |
| show_tooltips          | String   | False    |            | No         | The show_tooltips column for the table cmn_timeline_page.          |
| allow_drag_right       | String   | False    |            | No         | The allow_drag_right column for the table cmn_timeline_page.       |
| suffix                 | String   | False    |            | No         | The suffix column for the table cmn_timeline_page.                 |
| css_span_color         | String   | False    |            | No         | The css_span_color column for the table cmn_timeline_page.         |
| sort_by_order          | String   | False    |            | No         | The sort_by_order column for the table cmn_timeline_page.          |
| show_left_pane         | String   | False    |            | No         | The show_left_pane column for the table cmn_timeline_page.         |
| sort_by                | String   | False    |            | No         | The sort_by column for the table cmn_timeline_page.                |
| show_grid_lines        | String   | False    |            | No         | The show_grid_lines column for the table cmn_timeline_page.        |
| tooltip_label          | String   | False    |            | No         | The tooltip_label column for the table cmn_timeline_page.          |
| range_calculator       | String   | False    |            | No         | The range_calculator column for the table cmn_timeline_page.       |
| start_date_field       | String   | False    |            | No         | The start_date_field column for the table cmn_timeline_page.       |
| labels                 | String   | False    |            | No         | The labels column for the table cmn_timeline_page.                 |
| allow_drag_left        | String   | False    |            | No         | The allow_drag_left column for the table cmn_timeline_page.        |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_timeline_page.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_timeline_page. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_timeline_page.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_timeline_page.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_timeline_page.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_timeline_page.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_timeline_page.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_timeline_page.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_timeline_page.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_timeline_page.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_timeline_page.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_timeline_page.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_timeline_page.        |

[Return to Top](#objects-supported)

## cmntimelinepagestyle

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                              |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------------ |
| label_color            | String   | False    |            | No         | The label_color column for the table cmn_timeline_page_style.            |
| condition              | String   | False    |            | No         | The condition column for the table cmn_timeline_page_style.              |
| order                  | String   | False    |            | No         | The order column for the table cmn_timeline_page_style.                  |
| span_color             | String   | False    |            | No         | The span_color column for the table cmn_timeline_page_style.             |
| timeline_page          | String   | False    |            | No         | The timeline_page column for the table cmn_timeline_page_style.          |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table cmn_timeline_page_style.                 |
| label_decoration       | String   | False    |            | No         | The label_decoration column for the table cmn_timeline_page_style.       |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table cmn_timeline_page_style.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table cmn_timeline_page_style. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table cmn_timeline_page_style.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table cmn_timeline_page_style.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table cmn_timeline_page_style.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table cmn_timeline_page_style.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table cmn_timeline_page_style.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table cmn_timeline_page_style.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table cmn_timeline_page_style.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table cmn_timeline_page_style.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table cmn_timeline_page_style.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table cmn_timeline_page_style.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table cmn_timeline_page_style.        |

[Return to Top](#objects-supported)

## cmntimelinesubitem

| Name                | Type   | ReadOnly | References | FilterOnly | Description                                                         |
| ------------------- | ------ | -------- | ---------- | ---------- | ------------------------------------------------------------------- |
| show_span_text      | String | False    |            | No         | The show_span_text column for the table cmn_timeline_sub_item.      |
| allow_dragging      | String | False    |            | No         | The allow_dragging column for the table cmn_timeline_sub_item.      |
| name                | String | False    |            | No         | The name column for the table cmn_timeline_sub_item.                |
| auto_refresh        | String | False    |            | No         | The auto_refresh column for the table cmn_timeline_sub_item.        |
| perform_custom_sort | String | False    |            | No         | The perform_custom_sort column for the table cmn_timeline_sub_item. |
| show_summary_pane   | String | False    |            | No         | The show_summary_pane column for the table cmn_timeline_sub_item.   |
| condition           | String | False    |            | No         | The condition column for the table cmn_timeline_sub_item.           |
| end_date_field      | String | False    |            | No         | The end_date_field column for the table cmn_timeline_sub_item.      |
| show_tooltips       | String | False    |            | No         | The show_tooltips column for the table cmn_timeline_sub_item.       |
| allow_drag_right    | String | False    |            | No         | The allow_drag_right column for the table cmn_timeline_sub_item.    |
| suffix              | String | False    |            | No         | The suffix column for the table cmn_timeline_sub_item.              |
| css_span_color      | String | False    |            | No         | The css_span_color column for the table cmn_timeline_sub_item.      |
| sort_by_order       | String | False    |            | No         | The sort_by_order column for the table cmn_timeline_sub_item.       |
| show_left_pane      | String | False    |            | No         | The show_left_pane column for the table cmn_timeline_sub_item.      |
| sort_by             | String | False    |            | No         | The sort_by column for the table cmn_timeline_sub_item.             |
| show_grid_lines     | String | False    |            | No         | The show_grid_lines column for the table cmn_timeline_sub_item.     |
| tooltip_label       | String | False    |            | No         | The tooltip_label column for the table cmn_timeline_sub_item.       |
| range_calculator    | String | False    |            | No         | The range_calculator column for the table cmn_timeline_sub_item.    |
| start_date_field    | String | False    |            | No         | The start_date_field column for the table cmn_timeline_sub_item.    |
| labels              | String | False    |            | No         | The labels column for the table cmn_timeline_sub_item.              |
| allow_drag_left     | String | False    |            | No         | The allow_drag_left column for the table cmn_timeline_sub_item.     |
| parent              | String | False    |            | No         | The parent column for the table cmn_timeline_sub_item.              |
| restriction         | String | False    |            | No         | The restriction column for the table cmn_timeline_sub_item.         |
| sys_id [KEY]        | String | False    |            | No         | The sys_id column for the table cmn_timeline_sub_item.              |
| parent_col          | String | False    |            | No         | The parent_col column for the table cmn_timeline_sub_item.          |

[Return to Top](#objects-supported)

## cxsrelevantdoctask

| Name                              | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| doc_sys_id                        | String   | False    |            | No         |             |
| doc_displayed_on                  | String   | False    |            | No         |             |
| doc_session_id                    | String   | False    |            | No         |             |
| doc_source_doc                    | String   | False    |            | No         |             |
| doc_source_doc_table              | String   | False    |            | No         |             |
| doc_source_doc_url                | String   | False    |            | No         |             |
| doc_sys_created_by                | String   | False    |            | No         |             |
| doc_sys_created_on                | Datetime | False    |            | No         |             |
| doc_sys_domain                    | String   | False    |            | No         |             |
| doc_sys_domain_path               | String   | False    |            | No         |             |
| doc_sys_mod_count                 | Int      | False    |            | No         |             |
| doc_sys_tags                      | String   | False    |            | No         |             |
| doc_sys_updated_by                | String   | False    |            | No         |             |
| doc_sys_updated_on                | Datetime | False    |            | No         |             |
| doc_sys_user                      | String   | False    |            | No         |             |
| doc_sys_user_link                 | String   | False    |            | No         |             |
| task_number                       | String   | False    |            | No         |             |
| task_short_description            | String   | False    |            | No         |             |
| task_state                        | Int      | False    |            | No         |             |
| detail_sys_id                     | String   | False    |            | No         |             |
| detail_cxs_relevant_doc           | String   | False    |            | No         |             |
| detail_cxs_relevant_doc_link      | String   | False    |            | No         |             |
| detail_cxs_search_res_config      | String   | False    |            | No         |             |
| detail_cxs_search_res_config_link | String   | False    |            | No         |             |
| detail_original_search_terms      | String   | False    |            | No         |             |
| detail_position                   | Int      | False    |            | No         |             |
| detail_relevance                  | String   | False    |            | No         |             |
| detail_relevant_doc               | String   | False    |            | No         |             |
| detail_relevant_doc_table         | String   | False    |            | No         |             |
| detail_relevant_doc_url           | String   | False    |            | No         |             |
| detail_score                      | Decimal  | False    |            | No         |             |
| detail_search_request             | String   | False    |            | No         |             |
| detail_search_term                | String   | False    |            | No         |             |
| detail_sys_created_by             | String   | False    |            | No         |             |
| detail_sys_created_on             | Datetime | False    |            | No         |             |
| detail_sys_domain                 | String   | False    |            | No         |             |
| detail_sys_domain_path            | String   | False    |            | No         |             |
| detail_sys_mod_count              | Int      | False    |            | No         |             |
| detail_sys_tags                   | String   | False    |            | No         |             |
| detail_sys_updated_by             | String   | False    |            | No         |             |
| detail_sys_updated_on             | Datetime | False    |            | No         |             |
| kb_number                         | String   | False    |            | No         |             |
| kb_short_description              | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## dashboardwpermission

| Name                  | Type   | ReadOnly | References | FilterOnly | Description |
| --------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| dsh_sys_id            | String | False    |            | No         |             |
| dsh_active            | Bool   | False    |            | No         |             |
| dsh_group             | String | False    |            | No         |             |
| dsh_group_link        | String | False    |            | No         |             |
| dsh_name              | String | False    |            | No         |             |
| dsh_order             | Int    | False    |            | No         |             |
| dsh_owner             | String | False    |            | No         |             |
| dsh_owner_link        | String | False    |            | No         |             |
| dsh_restrict_to_roles | String | False    |            | No         |             |
| dsh_sys_domain        | String | False    |            | No         |             |
| dsh_sys_scope         | String | False    |            | No         |             |
| dsh_sys_scope_link    | String | False    |            | No         |             |
| prm_sys_id            | String | False    |            | No         |             |
| prm_dashboard         | String | False    |            | No         |             |
| prm_dashboard_link    | String | False    |            | No         |             |
| prm_identity          | String | False    |            | No         |             |
| prm_read              | Bool   | False    |            | No         |             |
| prm_type              | Int    | False    |            | No         |             |
| prm_write             | Bool   | False    |            | No         |             |

[Return to Top](#objects-supported)

## diagnosticsresultview

| Name                           | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| cat_sys_id                     | String   | False    |            | No         |             |
| cat_access_type                | String   | False    |            | No         |             |
| cat_active                     | Bool     | False    |            | No         |             |
| cat_availability               | String   | False    |            | No         |             |
| cat_billable                   | Bool     | False    |            | No         |             |
| cat_category                   | String   | False    |            | No         |             |
| cat_category_link              | String   | False    |            | No         |             |
| cat_cost                       | Decimal  | False    |            | No         |             |
| cat_custom_cart                | String   | False    |            | No         |             |
| cat_custom_cart_link           | String   | False    |            | No         |             |
| cat_delivery_plan              | String   | False    |            | No         |             |
| cat_delivery_plan_link         | String   | False    |            | No         |             |
| cat_delivery_plan_script       | String   | False    |            | No         |             |
| cat_delivery_time              | Long     | False    |            | No         |             |
| cat_description                | String   | False    |            | No         |             |
| cat_display_price_property     | String   | False    |            | No         |             |
| cat_entitlement_script         | String   | False    |            | No         |             |
| cat_flow_designer_flow         | String   | False    |            | No         |             |
| cat_flow_designer_flow_link    | String   | False    |            | No         |             |
| cat_group                      | String   | False    |            | No         |             |
| cat_group_link                 | String   | False    |            | No         |             |
| cat_hide_sp                    | Bool     | False    |            | No         |             |
| cat_icon                       | String   | False    |            | No         |             |
| cat_ignore_price               | Bool     | False    |            | No         |             |
| cat_image                      | String   | False    |            | No         |             |
| cat_list_price                 | Decimal  | False    |            | No         |             |
| cat_location                   | String   | False    |            | No         |             |
| cat_location_link              | String   | False    |            | No         |             |
| cat_mandatory_attachment       | Bool     | False    |            | No         |             |
| cat_meta                       | String   | False    |            | No         |             |
| cat_mobile_hide_price          | Bool     | False    |            | No         |             |
| cat_mobile_picture             | String   | False    |            | No         |             |
| cat_mobile_picture_type        | String   | False    |            | No         |             |
| cat_model                      | String   | False    |            | No         |             |
| cat_model_link                 | String   | False    |            | No         |             |
| cat_name                       | String   | False    |            | No         |             |
| cat_no_attachment_v2           | Bool     | False    |            | No         |             |
| cat_no_cart                    | Bool     | False    |            | No         |             |
| cat_no_cart_v2                 | Bool     | False    |            | No         |             |
| cat_no_delivery_time_v2        | Bool     | False    |            | No         |             |
| cat_no_order                   | Bool     | False    |            | No         |             |
| cat_no_order_now               | Bool     | False    |            | No         |             |
| cat_no_proceed_checkout        | Bool     | False    |            | No         |             |
| cat_no_quantity                | Bool     | False    |            | No         |             |
| cat_no_quantity_v2             | Bool     | False    |            | No         |             |
| cat_no_search                  | Bool     | False    |            | No         |             |
| cat_no_wishlist_v2             | Bool     | False    |            | No         |             |
| cat_omit_price                 | Bool     | False    |            | No         |             |
| cat_order                      | Int      | False    |            | No         |             |
| cat_ordered_item_link          | String   | False    |            | No         |             |
| cat_ordered_item_link_link     | String   | False    |            | No         |             |
| cat_picture                    | String   | False    |            | No         |             |
| cat_preview                    | String   | False    |            | No         |             |
| cat_price                      | Decimal  | False    |            | No         |             |
| cat_recurring_frequency        | String   | False    |            | No         |             |
| cat_recurring_price            | Decimal  | False    |            | No         |             |
| cat_request_method             | String   | False    |            | No         |             |
| cat_roles                      | String   | False    |            | No         |             |
| cat_sc_catalogs                | String   | False    |            | No         |             |
| cat_sc_ic_item_staging         | String   | False    |            | No         |             |
| cat_sc_ic_item_staging_link    | String   | False    |            | No         |             |
| cat_sc_ic_version              | Int      | False    |            | No         |             |
| cat_short_description          | String   | False    |            | No         |             |
| cat_show_variable_help_on_load | Bool     | False    |            | No         |             |
| cat_start_closed               | Bool     | False    |            | No         |             |
| cat_sys_class_name             | String   | False    |            | No         |             |
| cat_sys_created_by             | String   | False    |            | No         |             |
| cat_sys_created_on             | Datetime | False    |            | No         |             |
| cat_sys_mod_count              | Int      | False    |            | No         |             |
| cat_sys_name                   | String   | False    |            | No         |             |
| cat_sys_package                | String   | False    |            | No         |             |
| cat_sys_package_link           | String   | False    |            | No         |             |
| cat_sys_policy                 | String   | False    |            | No         |             |
| cat_sys_scope                  | String   | False    |            | No         |             |
| cat_sys_scope_link             | String   | False    |            | No         |             |
| cat_sys_tags                   | String   | False    |            | No         |             |
| cat_sys_update_name            | String   | False    |            | No         |             |
| cat_sys_updated_by             | String   | False    |            | No         |             |
| cat_sys_updated_on             | Datetime | False    |            | No         |             |
| cat_template                   | String   | False    |            | No         |             |
| cat_template_link              | String   | False    |            | No         |             |
| cat_type                       | String   | False    |            | No         |             |
| cat_use_sc_layout              | Bool     | False    |            | No         |             |
| cat_vendor                     | String   | False    |            | No         |             |
| cat_vendor_link                | String   | False    |            | No         |             |
| cat_visible_bundle             | Bool     | False    |            | No         |             |
| cat_visible_guide              | Bool     | False    |            | No         |             |
| cat_visible_standalone         | Bool     | False    |            | No         |             |
| cat_workflow                   | String   | False    |            | No         |             |
| cat_workflow_link              | String   | False    |            | No         |             |
| dir_sys_id                     | String   | False    |            | No         |             |
| dir_application                | String   | False    |            | No         |             |
| dir_application_link           | String   | False    |            | No         |             |
| dir_item                       | String   | False    |            | No         |             |
| dir_score                      | Int      | False    |            | No         |             |
| dir_sys_created_by             | String   | False    |            | No         |             |
| dir_sys_created_on             | Datetime | False    |            | No         |             |
| dir_sys_mod_count              | Int      | False    |            | No         |             |
| dir_sys_tags                   | String   | False    |            | No         |             |
| dir_sys_updated_by             | String   | False    |            | No         |             |
| dir_sys_updated_on             | Datetime | False    |            | No         |             |
| dir_table_name                 | String   | False    |            | No         |             |
| dir_timestamp                  | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## diagrammeraction

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                        |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------ |
| name                   | String   | False    |            | No         | The name column for the table diagrammer_action.                   |
| active                 | String   | False    |            | No         | The active column for the table diagrammer_action.                 |
| script                 | String   | False    |            | No         | The script column for the table diagrammer_action.                 |
| icon                   | String   | False    |            | No         | The icon column for the table diagrammer_action.                   |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table diagrammer_action.                 |
| order                  | String   | False    |            | No         | The order column for the table diagrammer_action.                  |
| condition              | String   | False    |            | No         | The condition column for the table diagrammer_action.              |
| type                   | String   | False    |            | No         | The type column for the table diagrammer_action.                   |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table diagrammer_action.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table diagrammer_action. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table diagrammer_action.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table diagrammer_action.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table diagrammer_action.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table diagrammer_action.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table diagrammer_action.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table diagrammer_action.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table diagrammer_action.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table diagrammer_action.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table diagrammer_action.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table diagrammer_action.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table diagrammer_action.        |

[Return to Top](#objects-supported)

## expertpanel

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                   |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------- |
| description            | String   | False    |            | No         | The description column for the table expert_panel.            |
| expert                 | String   | False    |            | No         | The expert column for the table expert_panel.                 |
| name                   | String   | False    |            | No         | The name column for the table expert_panel.                   |
| order                  | String   | False    |            | No         | The order column for the table expert_panel.                  |
| previous_message       | String   | False    |            | No         | The previous_message column for the table expert_panel.       |
| title                  | String   | False    |            | No         | The title column for the table expert_panel.                  |
| banner_step            | String   | False    |            | No         | The banner_step column for the table expert_panel.            |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table expert_panel.                 |
| complete_message       | String   | False    |            | No         | The complete_message column for the table expert_panel.       |
| next_message           | String   | False    |            | No         | The next_message column for the table expert_panel.           |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table expert_panel.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table expert_panel. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table expert_panel.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table expert_panel.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table expert_panel.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table expert_panel.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table expert_panel.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table expert_panel.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table expert_panel.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table expert_panel.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table expert_panel.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table expert_panel.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table expert_panel.        |

[Return to Top](#objects-supported)

## flowreportchunk

| Name               | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| jc_sys_id          | String   | False    |            | No         |             |
| jc_data            | String   | False    |            | No         |             |
| jc_document_id     | String   | False    |            | No         |             |
| jc_field           | String   | False    |            | No         |             |
| jc_length          | Int      | False    |            | No         |             |
| jc_position        | Int      | False    |            | No         |             |
| jc_source_table    | String   | False    |            | No         |             |
| jc_sys_created_by  | String   | False    |            | No         |             |
| jc_sys_created_on  | Datetime | False    |            | No         |             |
| jc_sys_tags        | String   | False    |            | No         |             |
| frd_sys_id         | String   | False    |            | No         |             |
| frd_context        | String   | False    |            | No         |             |
| frd_context_link   | String   | False    |            | No         |             |
| frd_sys_created_by | String   | False    |            | No         |             |
| frd_sys_created_on | Datetime | False    |            | No         |             |
| frd_sys_tags       | String   | False    |            | No         |             |
| frd_type           | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## incident

| Name                     | Type     | ReadOnly | References | FilterOnly | Description                                           |
| ------------------------ | -------- | -------- | ---------- | ---------- | ----------------------------------------------------- |
| sys_id [KEY]             | String   | False    |            | No         | The sys_id column for the incident.                   |
| active                   | Bool     | False    |            | No         | The active column for the incident.                   |
| activity_due             | Datetime | False    |            | No         | The activity_due column for the incident.             |
| additional_assignee_list | String   | False    |            | No         | The additional_assignee_list column for the incident. |
| approval                 | String   | False    |            | No         | The approval column for the incident.                 |
| approval_history         | String   | True     |            | No         | The approval_history column for the incident.         |
| approval_set             | Datetime | False    |            | No         | The approval_set column for the incident.             |
| assigned_to              | String   | False    |            | No         | The assigned_to column for the incident.              |
| assigned_to_link         | String   | False    |            | No         | The assigned_to_link column for the incident.         |
| assignment_group         | String   | False    |            | No         | The assignment_group column for the incident.         |
| assignment_group_link    | String   | False    |            | No         | The assignment_group_link column for the incident.    |
| business_duration        | Long     | False    |            | No         | The business_duration column for the incident.        |
| business_impact          | String   | False    |            | No         | The business_impact column for the incident.          |
| business_service         | String   | False    |            | No         | The business_service column for the incident.         |
| business_service_link    | String   | False    |            | No         | The business_service_link column for the incident.    |
| business_stc             | Int      | False    |            | No         | The business_stc column for the incident.             |
| calendar_duration        | Long     | False    |            | No         | The calendar_duration column for the incident.        |
| calendar_stc             | Int      | False    |            | No         | The calendar_stc column for the incident.             |
| caller_id                | String   | False    |            | No         | The caller_id column for the incident.                |
| caller_id_link           | String   | False    |            | No         | The caller_id_link column for the incident.           |
| category                 | String   | False    |            | No         | The category column for the incident.                 |
| cause                    | String   | False    |            | No         | The cause column for the incident.                    |
| caused_by                | String   | False    |            | No         | The caused_by column for the incident.                |
| caused_by_link           | String   | False    |            | No         | The caused_by_link column for the incident.           |
| child_incidents          | Int      | False    |            | No         | The child_incidents column for the incident.          |
| closed_at                | Datetime | False    |            | No         | The closed_at column for the incident.                |
| closed_by                | String   | False    |            | No         | The closed_by column for the incident.                |
| closed_by_link           | String   | False    |            | No         | The closed_by_link column for the incident.           |
| close_code               | String   | False    |            | No         | The close_code column for the incident.               |
| close_notes              | String   | False    |            | No         | The close_notes column for the incident.              |
| cmdb_ci                  | String   | False    |            | No         | The cmdb_ci column for the incident.                  |
| cmdb_ci_link             | String   | False    |            | No         | The cmdb_ci_link column for the incident.             |
| comments                 | String   | True     |            | No         | The comments column for the incident.                 |
| comments_and_work_notes  | String   | True     |            | No         | The comments_and_work_notes column for the incident.  |
| company                  | String   | False    |            | No         | The company column for the incident.                  |
| company_link             | String   | False    |            | No         | The company_link column for the incident.             |
| contact_type             | String   | False    |            | No         | The contact_type column for the incident.             |
| contract                 | String   | False    |            | No         | The contract column for the incident.                 |
| contract_link            | String   | False    |            | No         | The contract_link column for the incident.            |
| correlation_display      | String   | False    |            | No         | The correlation_display column for the incident.      |
| correlation_id           | String   | False    |            | No         | The correlation_id column for the incident.           |
| delivery_plan            | String   | False    |            | No         | The delivery_plan column for the incident.            |
| delivery_plan_link       | String   | False    |            | No         | The delivery_plan_link column for the incident.       |
| delivery_task            | String   | False    |            | No         | The delivery_task column for the incident.            |
| delivery_task_link       | String   | False    |            | No         | The delivery_task_link column for the incident.       |
| description              | String   | False    |            | No         | The description column for the incident.              |
| due_date                 | Datetime | False    |            | No         | The due_date column for the incident.                 |
| escalation               | Int      | False    |            | No         | The escalation column for the incident.               |
| expected_start           | Datetime | False    |            | No         | The expected_start column for the incident.           |
| follow_up                | Datetime | False    |            | No         | The follow_up column for the incident.                |
| group_list               | String   | False    |            | No         | The group_list column for the incident.               |
| hold_reason              | Int      | False    |            | No         | The hold_reason column for the incident.              |
| impact                   | Int      | False    |            | No         | The impact column for the incident.                   |
| incident_state           | Int      | False    |            | No         | The incident_state column for the incident.           |
| knowledge                | Bool     | False    |            | No         | The knowledge column for the incident.                |
| location                 | String   | False    |            | No         | The location column for the incident.                 |
| location_link            | String   | False    |            | No         | The location_link column for the incident.            |
| made_sla                 | Bool     | False    |            | No         | The made_sla column for the incident.                 |
| notify                   | Int      | False    |            | No         | The notify column for the incident.                   |
| number                   | String   | False    |            | No         | The number column for the incident.                   |
| opened_at                | Datetime | False    |            | No         | The opened_at column for the incident.                |
| opened_by                | String   | False    |            | No         | The opened_by column for the incident.                |
| opened_by_link           | String   | False    |            | No         | The opened_by_link column for the incident.           |
| order                    | Int      | False    |            | No         | The order column for the incident.                    |
| origin_id                | String   | False    |            | No         | The origin_id column for the incident.                |
| origin_table             | String   | False    |            | No         | The origin_table column for the incident.             |
| parent                   | String   | False    |            | No         | The parent column for the incident.                   |
| parent_incident          | String   | False    |            | No         | The parent_incident column for the incident.          |
| parent_incident_link     | String   | False    |            | No         | The parent_incident_link column for the incident.     |
| parent_link              | String   | False    |            | No         | The parent_link column for the incident.              |
| priority                 | Int      | False    |            | No         | The priority column for the incident.                 |
| problem_id               | String   | False    |            | No         | The problem_id column for the incident.               |
| problem_id_link          | String   | False    |            | No         | The problem_id_link column for the incident.          |
| reassignment_count       | Int      | False    |            | No         | The reassignment_count column for the incident.       |
| rejection_goto           | String   | False    |            | No         | The rejection_goto column for the incident.           |
| rejection_goto_link      | String   | False    |            | No         | The rejection_goto_link column for the incident.      |
| reopened_by              | String   | False    |            | No         | The reopened_by column for the incident.              |
| reopened_by_link         | String   | False    |            | No         | The reopened_by_link column for the incident.         |
| reopened_time            | Datetime | False    |            | No         | The reopened_time column for the incident.            |
| reopen_count             | Int      | False    |            | No         | The reopen_count column for the incident.             |
| resolved_at              | Datetime | False    |            | No         | The resolved_at column for the incident.              |
| resolved_by              | String   | False    |            | No         | The resolved_by column for the incident.              |
| resolved_by_link         | String   | False    |            | No         | The resolved_by_link column for the incident.         |
| rfc                      | String   | False    |            | No         | The rfc column for the incident.                      |
| rfc_link                 | String   | False    |            | No         | The rfc_link column for the incident.                 |
| route_reason             | Int      | False    |            | No         | The route_reason column for the incident.             |
| service_offering         | String   | False    |            | No         | The service_offering column for the incident.         |
| service_offering_link    | String   | False    |            | No         | The service_offering_link column for the incident.    |
| severity                 | Int      | False    |            | No         | The severity column for the incident.                 |
| short_description        | String   | False    |            | No         | The short_description column for the incident.        |
| skills                   | String   | False    |            | No         | The skills column for the incident.                   |
| sla_due                  | Datetime | False    |            | No         | The sla_due column for the incident.                  |
| state                    | Int      | False    |            | No         | The state column for the incident.                    |
| subcategory              | String   | False    |            | No         | The subcategory column for the incident.              |
| sys_class_name           | String   | False    |            | No         | The sys_class_name column for the incident.           |
| sys_created_by           | String   | False    |            | No         | The sys_created_by column for the incident.           |
| sys_created_on           | Datetime | False    |            | No         | The sys_created_on column for the incident.           |
| sys_domain               | String   | False    |            | No         | The sys_domain column for the incident.               |
| sys_domain_path          | String   | False    |            | No         | The sys_domain_path column for the incident.          |
| sys_mod_count            | Int      | False    |            | No         | The sys_mod_count column for the incident.            |
| sys_tags                 | String   | False    |            | No         | The sys_tags column for the incident.                 |
| sys_updated_by           | String   | False    |            | No         | The sys_updated_by column for the incident.           |
| sys_updated_on           | Datetime | False    |            | No         | The sys_updated_on column for the incident.           |
| task_effective_number    | String   | False    |            | No         | The task_effective_number column for the incident.    |
| time_worked              | String   | False    |            | No         | The time_worked column for the incident.              |
| universal_request        | String   | False    |            | No         | The universal_request column for the incident.        |
| universal_request_link   | String   | False    |            | No         | The universal_request_link column for the incident.   |
| upon_approval            | String   | False    |            | No         | The upon_approval column for the incident.            |
| upon_reject              | String   | False    |            | No         | The upon_reject column for the incident.              |
| urgency                  | Int      | False    |            | No         | The urgency column for the incident.                  |
| user_input               | String   | False    |            | No         | The user_input column for the incident.               |
| u_comments               | String   | False    |            | No         | The u_comments column for the incident.               |
| u_some_test_field        | String   | False    |            | No         | The u_some_test_field column for the incident.        |
| u_test_custom_field      | String   | False    |            | No         | The u_test_custom_field column for the incident.      |
| variables                | String   | False    |            | No         | The variables column for the incident.                |
| watch_list               | String   | False    |            | No         | The watch_list column for the incident.               |
| wf_activity              | String   | False    |            | No         | The wf_activity column for the incident.              |
| wf_activity_link         | String   | False    |            | No         | The wf_activity_link column for the incident.         |
| work_end                 | Datetime | False    |            | No         | The work_end column for the incident.                 |
| work_notes               | String   | True     |            | No         | The work_notes column for the incident.               |
| work_notes_list          | String   | False    |            | No         | The work_notes_list column for the incident.          |
| work_start               | Datetime | False    |            | No         | The work_start column for the incident.               |

[Return to Top](#objects-supported)

## incidentmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| inc_sys_id                   | String   | False    |            | No         |             |
| inc_active                   | Bool     | False    |            | No         |             |
| inc_activity_due             | Datetime | False    |            | No         |             |
| inc_additional_assignee_list | String   | False    |            | No         |             |
| inc_approval                 | String   | False    |            | No         |             |
| inc_approval_history         | String   | False    |            | No         |             |
| inc_approval_set             | Datetime | False    |            | No         |             |
| inc_assigned_to              | String   | False    |            | No         |             |
| inc_assigned_to_link         | String   | False    |            | No         |             |
| inc_assignment_group         | String   | False    |            | No         |             |
| inc_assignment_group_link    | String   | False    |            | No         |             |
| inc_business_duration        | Long     | False    |            | No         |             |
| inc_business_service         | String   | False    |            | No         |             |
| inc_business_service_link    | String   | False    |            | No         |             |
| inc_business_stc             | Int      | False    |            | No         |             |
| inc_calendar_duration        | Long     | False    |            | No         |             |
| inc_calendar_stc             | Int      | False    |            | No         |             |
| inc_caller_id                | String   | False    |            | No         |             |
| inc_caller_id_link           | String   | False    |            | No         |             |
| inc_category                 | String   | False    |            | No         |             |
| inc_caused_by                | String   | False    |            | No         |             |
| inc_caused_by_link           | String   | False    |            | No         |             |
| inc_child_incidents          | Int      | False    |            | No         |             |
| inc_close_code               | String   | False    |            | No         |             |
| inc_close_notes              | String   | False    |            | No         |             |
| inc_closed_at                | Datetime | False    |            | No         |             |
| inc_closed_by                | String   | False    |            | No         |             |
| inc_closed_by_link           | String   | False    |            | No         |             |
| inc_cmdb_ci                  | String   | False    |            | No         |             |
| inc_cmdb_ci_link             | String   | False    |            | No         |             |
| inc_comments                 | String   | False    |            | No         |             |
| inc_comments_and_work_notes  | String   | False    |            | No         |             |
| inc_company                  | String   | False    |            | No         |             |
| inc_company_link             | String   | False    |            | No         |             |
| inc_contact_type             | String   | False    |            | No         |             |
| inc_correlation_display      | String   | False    |            | No         |             |
| inc_correlation_id           | String   | False    |            | No         |             |
| inc_delivery_plan            | String   | False    |            | No         |             |
| inc_delivery_plan_link       | String   | False    |            | No         |             |
| inc_delivery_task            | String   | False    |            | No         |             |
| inc_delivery_task_link       | String   | False    |            | No         |             |
| inc_description              | String   | False    |            | No         |             |
| inc_due_date                 | Datetime | False    |            | No         |             |
| inc_escalation               | Int      | False    |            | No         |             |
| inc_expected_start           | Datetime | False    |            | No         |             |
| inc_follow_up                | Datetime | False    |            | No         |             |
| inc_group_list               | String   | False    |            | No         |             |
| inc_hold_reason              | Int      | False    |            | No         |             |
| inc_impact                   | Int      | False    |            | No         |             |
| inc_incident_state           | Int      | False    |            | No         |             |
| inc_knowledge                | Bool     | False    |            | No         |             |
| inc_location                 | String   | False    |            | No         |             |
| inc_location_link            | String   | False    |            | No         |             |
| inc_made_sla                 | Bool     | False    |            | No         |             |
| inc_notify                   | Int      | False    |            | No         |             |
| inc_number                   | String   | False    |            | No         |             |
| inc_opened_at                | Datetime | False    |            | No         |             |
| inc_opened_by                | String   | False    |            | No         |             |
| inc_opened_by_link           | String   | False    |            | No         |             |
| inc_order                    | Int      | False    |            | No         |             |
| inc_parent                   | String   | False    |            | No         |             |
| inc_parent_incident          | String   | False    |            | No         |             |
| inc_parent_incident_link     | String   | False    |            | No         |             |
| inc_parent_link              | String   | False    |            | No         |             |
| inc_priority                 | Int      | False    |            | No         |             |
| inc_problem_id               | String   | False    |            | No         |             |
| inc_problem_id_link          | String   | False    |            | No         |             |
| inc_reassignment_count       | Int      | False    |            | No         |             |
| inc_rejection_goto           | String   | False    |            | No         |             |
| inc_rejection_goto_link      | String   | False    |            | No         |             |
| inc_reopen_count             | Int      | False    |            | No         |             |
| inc_reopened_by              | String   | False    |            | No         |             |
| inc_reopened_by_link         | String   | False    |            | No         |             |
| inc_reopened_time            | Datetime | False    |            | No         |             |
| inc_resolved_at              | Datetime | False    |            | No         |             |
| inc_resolved_by              | String   | False    |            | No         |             |
| inc_resolved_by_link         | String   | False    |            | No         |             |
| inc_rfc                      | String   | False    |            | No         |             |
| inc_rfc_link                 | String   | False    |            | No         |             |
| inc_route_reason             | Int      | False    |            | No         |             |
| inc_service_offering         | String   | False    |            | No         |             |
| inc_service_offering_link    | String   | False    |            | No         |             |
| inc_severity                 | Int      | False    |            | No         |             |
| inc_short_description        | String   | False    |            | No         |             |
| inc_sla_due                  | Datetime | False    |            | No         |             |
| inc_state                    | Int      | False    |            | No         |             |
| inc_subcategory              | String   | False    |            | No         |             |
| inc_sys_class_name           | String   | False    |            | No         |             |
| inc_sys_created_by           | String   | False    |            | No         |             |
| inc_sys_created_on           | Datetime | False    |            | No         |             |
| inc_sys_domain               | String   | False    |            | No         |             |
| inc_sys_domain_path          | String   | False    |            | No         |             |
| inc_sys_mod_count            | Int      | False    |            | No         |             |
| inc_sys_tags                 | String   | False    |            | No         |             |
| inc_sys_updated_by           | String   | False    |            | No         |             |
| inc_sys_updated_on           | Datetime | False    |            | No         |             |
| inc_task_effective_number    | String   | False    |            | No         |             |
| inc_time_worked              | String   | False    |            | No         |             |
| inc_u_comments               | String   | False    |            | No         |             |
| inc_u_some_test_field        | String   | False    |            | No         |             |
| inc_u_test_custom_field      | String   | False    |            | No         |             |
| inc_universal_request        | String   | False    |            | No         |             |
| inc_universal_request_link   | String   | False    |            | No         |             |
| inc_upon_approval            | String   | False    |            | No         |             |
| inc_upon_reject              | String   | False    |            | No         |             |
| inc_urgency                  | Int      | False    |            | No         |             |
| inc_user_input               | String   | False    |            | No         |             |
| inc_variables                | String   | False    |            | No         |             |
| inc_watch_list               | String   | False    |            | No         |             |
| inc_wf_activity              | String   | False    |            | No         |             |
| inc_wf_activity_link         | String   | False    |            | No         |             |
| inc_work_end                 | Datetime | False    |            | No         |             |
| inc_work_notes               | String   | False    |            | No         |             |
| inc_work_notes_list          | String   | False    |            | No         |             |
| inc_work_start               | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## incidentsla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| inc_sys_id                           | String   | False    |            | No         |             |
| inc_active                           | Bool     | False    |            | No         |             |
| inc_activity_due                     | Datetime | False    |            | No         |             |
| inc_additional_assignee_list         | String   | False    |            | No         |             |
| inc_approval                         | String   | False    |            | No         |             |
| inc_approval_history                 | String   | False    |            | No         |             |
| inc_approval_set                     | Datetime | False    |            | No         |             |
| inc_assigned_to                      | String   | False    |            | No         |             |
| inc_assigned_to_link                 | String   | False    |            | No         |             |
| inc_assignment_group                 | String   | False    |            | No         |             |
| inc_assignment_group_link            | String   | False    |            | No         |             |
| inc_business_duration                | Long     | False    |            | No         |             |
| inc_business_service                 | String   | False    |            | No         |             |
| inc_business_service_link            | String   | False    |            | No         |             |
| inc_business_stc                     | Int      | False    |            | No         |             |
| inc_calendar_duration                | Long     | False    |            | No         |             |
| inc_calendar_stc                     | Int      | False    |            | No         |             |
| inc_caller_id                        | String   | False    |            | No         |             |
| inc_caller_id_link                   | String   | False    |            | No         |             |
| inc_category                         | String   | False    |            | No         |             |
| inc_caused_by                        | String   | False    |            | No         |             |
| inc_caused_by_link                   | String   | False    |            | No         |             |
| inc_child_incidents                  | Int      | False    |            | No         |             |
| inc_close_code                       | String   | False    |            | No         |             |
| inc_close_notes                      | String   | False    |            | No         |             |
| inc_closed_at                        | Datetime | False    |            | No         |             |
| inc_closed_by                        | String   | False    |            | No         |             |
| inc_closed_by_link                   | String   | False    |            | No         |             |
| inc_cmdb_ci                          | String   | False    |            | No         |             |
| inc_cmdb_ci_link                     | String   | False    |            | No         |             |
| inc_comments                         | String   | False    |            | No         |             |
| inc_comments_and_work_notes          | String   | False    |            | No         |             |
| inc_company                          | String   | False    |            | No         |             |
| inc_company_link                     | String   | False    |            | No         |             |
| inc_contact_type                     | String   | False    |            | No         |             |
| inc_correlation_display              | String   | False    |            | No         |             |
| inc_correlation_id                   | String   | False    |            | No         |             |
| inc_delivery_plan                    | String   | False    |            | No         |             |
| inc_delivery_plan_link               | String   | False    |            | No         |             |
| inc_delivery_task                    | String   | False    |            | No         |             |
| inc_delivery_task_link               | String   | False    |            | No         |             |
| inc_description                      | String   | False    |            | No         |             |
| inc_due_date                         | Datetime | False    |            | No         |             |
| inc_escalation                       | Int      | False    |            | No         |             |
| inc_expected_start                   | Datetime | False    |            | No         |             |
| inc_follow_up                        | Datetime | False    |            | No         |             |
| inc_group_list                       | String   | False    |            | No         |             |
| inc_hold_reason                      | Int      | False    |            | No         |             |
| inc_impact                           | Int      | False    |            | No         |             |
| inc_incident_state                   | Int      | False    |            | No         |             |
| inc_knowledge                        | Bool     | False    |            | No         |             |
| inc_location                         | String   | False    |            | No         |             |
| inc_location_link                    | String   | False    |            | No         |             |
| inc_made_sla                         | Bool     | False    |            | No         |             |
| inc_notify                           | Int      | False    |            | No         |             |
| inc_number                           | String   | False    |            | No         |             |
| inc_opened_at                        | Datetime | False    |            | No         |             |
| inc_opened_by                        | String   | False    |            | No         |             |
| inc_opened_by_link                   | String   | False    |            | No         |             |
| inc_order                            | Int      | False    |            | No         |             |
| inc_parent                           | String   | False    |            | No         |             |
| inc_parent_incident                  | String   | False    |            | No         |             |
| inc_parent_incident_link             | String   | False    |            | No         |             |
| inc_parent_link                      | String   | False    |            | No         |             |
| inc_priority                         | Int      | False    |            | No         |             |
| inc_problem_id                       | String   | False    |            | No         |             |
| inc_problem_id_link                  | String   | False    |            | No         |             |
| inc_reassignment_count               | Int      | False    |            | No         |             |
| inc_rejection_goto                   | String   | False    |            | No         |             |
| inc_rejection_goto_link              | String   | False    |            | No         |             |
| inc_reopen_count                     | Int      | False    |            | No         |             |
| inc_reopened_by                      | String   | False    |            | No         |             |
| inc_reopened_by_link                 | String   | False    |            | No         |             |
| inc_reopened_time                    | Datetime | False    |            | No         |             |
| inc_resolved_at                      | Datetime | False    |            | No         |             |
| inc_resolved_by                      | String   | False    |            | No         |             |
| inc_resolved_by_link                 | String   | False    |            | No         |             |
| inc_rfc                              | String   | False    |            | No         |             |
| inc_rfc_link                         | String   | False    |            | No         |             |
| inc_route_reason                     | Int      | False    |            | No         |             |
| inc_service_offering                 | String   | False    |            | No         |             |
| inc_service_offering_link            | String   | False    |            | No         |             |
| inc_severity                         | Int      | False    |            | No         |             |
| inc_short_description                | String   | False    |            | No         |             |
| inc_sla_due                          | Datetime | False    |            | No         |             |
| inc_state                            | Int      | False    |            | No         |             |
| inc_subcategory                      | String   | False    |            | No         |             |
| inc_sys_class_name                   | String   | False    |            | No         |             |
| inc_sys_created_by                   | String   | False    |            | No         |             |
| inc_sys_created_on                   | Datetime | False    |            | No         |             |
| inc_sys_domain                       | String   | False    |            | No         |             |
| inc_sys_domain_path                  | String   | False    |            | No         |             |
| inc_sys_mod_count                    | Int      | False    |            | No         |             |
| inc_sys_tags                         | String   | False    |            | No         |             |
| inc_sys_updated_by                   | String   | False    |            | No         |             |
| inc_sys_updated_on                   | Datetime | False    |            | No         |             |
| inc_task_effective_number            | String   | False    |            | No         |             |
| inc_time_worked                      | String   | False    |            | No         |             |
| inc_u_comments                       | String   | False    |            | No         |             |
| inc_u_some_test_field                | String   | False    |            | No         |             |
| inc_u_test_custom_field              | String   | False    |            | No         |             |
| inc_universal_request                | String   | False    |            | No         |             |
| inc_universal_request_link           | String   | False    |            | No         |             |
| inc_upon_approval                    | String   | False    |            | No         |             |
| inc_upon_reject                      | String   | False    |            | No         |             |
| inc_urgency                          | Int      | False    |            | No         |             |
| inc_user_input                       | String   | False    |            | No         |             |
| inc_variables                        | String   | False    |            | No         |             |
| inc_watch_list                       | String   | False    |            | No         |             |
| inc_wf_activity                      | String   | False    |            | No         |             |
| inc_wf_activity_link                 | String   | False    |            | No         |             |
| inc_work_end                         | Datetime | False    |            | No         |             |
| inc_work_notes                       | String   | False    |            | No         |             |
| inc_work_notes_list                  | String   | False    |            | No         |             |
| inc_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## incidenttimeworked

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| twtable_sys_id               | String   | False    |            | No         |             |
| twtable_comments             | String   | False    |            | No         |             |
| twtable_sys_created_on       | Datetime | False    |            | No         |             |
| twtable_time_worked          | Long     | False    |            | No         |             |
| inc_active                   | Bool     | False    |            | No         |             |
| inc_activity_due             | Datetime | False    |            | No         |             |
| inc_additional_assignee_list | String   | False    |            | No         |             |
| inc_approval                 | String   | False    |            | No         |             |
| inc_approval_history         | String   | False    |            | No         |             |
| inc_category                 | String   | False    |            | No         |             |
| inc_comments                 | String   | False    |            | No         |             |
| inc_u_test_custom_field      | String   | False    |            | No         |             |
| inc_variables                | String   | False    |            | No         |             |
| inc_work_end                 | Datetime | False    |            | No         |             |
| inc_work_start               | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## Items

| Name                    | Type    | ReadOnly | References | FilterOnly | Description                                                                              |
| ----------------------- | ------- | -------- | ---------- | ---------- | ---------------------------------------------------------------------------------------- |
| ID [KEY]                | String  | False    |            | No         | Unique identifier of the item.                                                           |
| Name                    | String  | False    |            | No         | Name of the item.                                                                        |
| ShortDescription        | String  | False    |            | No         | Brief description of the item.                                                           |
| Price                   | String  | False    |            | No         | Price of item expressed in the currency defined by PriceCurrency                         |
| PriceCurrency           | String  | False    |            | No         | Country currency code for which the item price is expressed.                             |
| Type                    | String  | False    |            | No         | Type of the item.                                                                        |
| Description             | String  | False    |            | No         | Detailed description of the item.                                                        |
| Icon                    | String  | False    |            | No         | Source of the small icon displayed beside the item name.                                 |
| URL                     | String  | False    |            | No         | The URL of this item.                                                                    |
| Picture                 | String  | False    |            | No         | Path to the image to display for the item.                                               |
| KBArticle               | String  | False    |            | No         | Knowledge based article associated with the item.                                        |
| MandatoryAttachment     | Boolean | False    |            | No         | The number of the comment local to the bug. The Description is 0, comments start with 1. |
| RequestMethod           | String  | False    |            | No         | The login name of the comment's author.                                                  |
| VisibleStandalone       | Boolean | False    |            | No         | A flag indicating whether this item is visible as standalone or not.                     |
| LocalCurrency           | String  | False    |            | No         | Country currency code for the local currency.                                            |
| SystemClassName         | String  | False    |            | No         | Table to which the record belongs, such as sc_cat_item_producer.                         |
| Order                   | Int     | False    |            | No         | Pre-defined order to which the item belongs.                                             |
| RecurringPrice          | Decimal | False    |            | No         | Amount of the recurring fee associated with the item.                                    |
| RecurringPriceCurrency  | String  | False    |            | No         | Country currency code for which the recurring fees are expressed.                        |
| LocalizedPrice          | Decimal | False    |            | No         | Price of the item expressed in the currency defined by LocalCurrency.                    |
| LocalizedRecurringPrice | Decimal | False    |            | No         | Price of the recurring fee expressed in the currency defined by local_currency.          |
| Category                | String  | False    |            | No         | Array of categories that contain this item.                                              |
| Catalogs                | String  | False    |            | No         | Array of the catalogs that contain this item.                                            |

[Return to Top](#objects-supported)

## itemoptionnew

| Name                     | Type   | ReadOnly | References | FilterOnly | Description                                                        |
| ------------------------ | ------ | -------- | ---------- | ---------- | ------------------------------------------------------------------ |
| cat_item                 | String | False    |            | No         | The cat_item column for the table item_option_new.                 |
| description              | String | False    |            | No         | The description column for the table item_option_new.              |
| category                 | String | False    |            | No         | The category column for the table item_option_new.                 |
| visible_bundle           | String | False    |            | No         | The visible_bundle column for the table item_option_new.           |
| visible_guide            | String | False    |            | No         | The visible_guide column for the table item_option_new.            |
| global                   | String | False    |            | No         | The global column for the table item_option_new.                   |
| variable_set             | String | False    |            | No         | The variable_set column for the table item_option_new.             |
| delivery_plan            | String | False    |            | No         | The delivery_plan column for the table item_option_new.            |
| visibility               | String | False    |            | No         | The visibility column for the table item_option_new.               |
| visible_standalone       | String | False    |            | No         | The visible_standalone column for the table item_option_new.       |
| visible_summary          | String | False    |            | No         | The visible_summary column for the table item_option_new.          |
| sys_id [KEY]             | String | False    |            | No         | The sys_id column for the table item_option_new.                   |
| dynamic_ref_qual         | String | False    |            | No         | The dynamic_ref_qual column for the table item_option_new.         |
| dynamic_default_value    | String | False    |            | No         | The dynamic_default_value column for the table item_option_new.    |
| use_reference_qualifier  | String | False    |            | No         | The use_reference_qualifier column for the table item_option_new.  |
| pricing_implications     | String | False    |            | No         | The pricing_implications column for the table item_option_new.     |
| variable_name            | String | False    |            | No         | The variable_name column for the table item_option_new.            |
| lookup_label             | String | False    |            | No         | The lookup_label column for the table item_option_new.             |
| mandatory                | String | False    |            | No         | The mandatory column for the table item_option_new.                |
| mask_use_encryption      | String | False    |            | No         | The mask_use_encryption column for the table item_option_new.      |
| default_html_value       | String | False    |            | No         | The default_html_value column for the table item_option_new.       |
| choice_direction         | String | False    |            | No         | The choice_direction column for the table item_option_new.         |
| lookup_price             | String | False    |            | No         | The lookup_price column for the table item_option_new.             |
| use_dynamic_default      | String | False    |            | No         | The use_dynamic_default column for the table item_option_new.      |
| layout                   | String | False    |            | No         | The layout column for the table item_option_new.                   |
| mask_use_confirmation    | String | False    |            | No         | The mask_use_confirmation column for the table item_option_new.    |
| ui_page                  | String | False    |            | No         | The ui_page column for the table item_option_new.                  |
| active                   | String | False    |            | No         | The active column for the table item_option_new.                   |
| field                    | String | False    |            | No         | The field column for the table item_option_new.                    |
| lookup_value             | String | False    |            | No         | The lookup_value column for the table item_option_new.             |
| help_text                | String | False    |            | No         | The help_text column for the table item_option_new.                |
| record_producer_table    | String | False    |            | No         | The record_producer_table column for the table item_option_new.    |
| price_if_checked         | String | False    |            | No         | The price_if_checked column for the table item_option_new.         |
| scale_min                | String | False    |            | No         | The scale_min column for the table item_option_new.                |
| reference_qual           | String | False    |            | No         | The reference_qual column for the table item_option_new.           |
| show_help                | String | False    |            | No         | The show_help column for the table item_option_new.                |
| delete_roles             | String | False    |            | No         | The delete_roles column for the table item_option_new.             |
| map_to_field             | String | False    |            | No         | The map_to_field column for the table item_option_new.             |
| name                     | String | False    |            | No         | The name column for the table item_option_new.                     |
| rec_price_if_checked     | String | False    |            | No         | The rec_price_if_checked column for the table item_option_new.     |
| macro                    | String | False    |            | No         | The macro column for the table item_option_new.                    |
| reference_qual_condition | String | False    |            | No         | The reference_qual_condition column for the table item_option_new. |
| attributes               | String | False    |            | No         | The attributes column for the table item_option_new.               |
| question_text            | String | False    |            | No         | The question_text column for the table item_option_new.            |
| scale_max                | String | False    |            | No         | The scale_max column for the table item_option_new.                |
| choice_field             | String | False    |            | No         | The choice_field column for the table item_option_new.             |
| display_title            | String | False    |            | No         | The display_title column for the table item_option_new.            |
| read_roles               | String | False    |            | No         | The read_roles column for the table item_option_new.               |
| create_roles             | String | False    |            | No         | The create_roles column for the table item_option_new.             |
| tooltip                  | String | False    |            | No         | The tooltip column for the table item_option_new.                  |
| record                   | String | False    |            | No         | The record column for the table item_option_new.                   |
| type                     | String | False    |            | No         | The type column for the table item_option_new.                     |
| default_value            | String | False    |            | No         | The default_value column for the table item_option_new.            |
| order                    | String | False    |            | No         | The order column for the table item_option_new.                    |
| rec_lookup_price         | String | False    |            | No         | The rec_lookup_price column for the table item_option_new.         |
| include_none             | String | False    |            | No         | The include_none column for the table item_option_new.             |
| lookup_unique            | String | False    |            | No         | The lookup_unique column for the table item_option_new.            |
| write_roles              | String | False    |            | No         | The write_roles column for the table item_option_new.              |
| help_tag                 | String | False    |            | No         | The help_tag column for the table item_option_new.                 |
| do_not_select_first      | String | False    |            | No         | The do_not_select_first column for the table item_option_new.      |
| summary_macro            | String | False    |            | No         | The summary_macro column for the table item_option_new.            |

[Return to Top](#objects-supported)

## kbfeedbacktaskmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| kft_sys_id                   | String   | False    |            | No         |             |
| kft_active                   | Bool     | False    |            | No         |             |
| kft_activity_due             | Datetime | False    |            | No         |             |
| kft_additional_assignee_list | String   | False    |            | No         |             |
| kft_approval                 | String   | False    |            | No         |             |
| kft_approval_history         | String   | False    |            | No         |             |
| kft_approval_set             | Datetime | False    |            | No         |             |
| kft_assigned_to              | String   | False    |            | No         |             |
| kft_assigned_to_link         | String   | False    |            | No         |             |
| kft_assignment_group         | String   | False    |            | No         |             |
| kft_assignment_group_link    | String   | False    |            | No         |             |
| kft_business_duration        | Long     | False    |            | No         |             |
| kft_business_service         | String   | False    |            | No         |             |
| kft_business_service_link    | String   | False    |            | No         |             |
| kft_calendar_duration        | Long     | False    |            | No         |             |
| kft_close_notes              | String   | False    |            | No         |             |
| kft_closed_at                | Datetime | False    |            | No         |             |
| kft_closed_by                | String   | False    |            | No         |             |
| kft_closed_by_link           | String   | False    |            | No         |             |
| kft_cmdb_ci                  | String   | False    |            | No         |             |
| kft_cmdb_ci_link             | String   | False    |            | No         |             |
| kft_comments                 | String   | False    |            | No         |             |
| kft_comments_and_work_notes  | String   | False    |            | No         |             |
| kft_company                  | String   | False    |            | No         |             |
| kft_company_link             | String   | False    |            | No         |             |
| kft_contact_type             | String   | False    |            | No         |             |
| kft_correlation_display      | String   | False    |            | No         |             |
| kft_correlation_id           | String   | False    |            | No         |             |
| kft_delivery_plan            | String   | False    |            | No         |             |
| kft_delivery_plan_link       | String   | False    |            | No         |             |
| kft_delivery_task            | String   | False    |            | No         |             |
| kft_delivery_task_link       | String   | False    |            | No         |             |
| kft_description              | String   | False    |            | No         |             |
| kft_due_date                 | Datetime | False    |            | No         |             |
| kft_escalation               | Int      | False    |            | No         |             |
| kft_expected_start           | Datetime | False    |            | No         |             |
| kft_feedback                 | String   | False    |            | No         |             |
| kft_feedback_link            | String   | False    |            | No         |             |
| kft_feedback_task_type       | String   | False    |            | No         |             |
| kft_follow_up                | Datetime | False    |            | No         |             |
| kft_group_list               | String   | False    |            | No         |             |
| kft_impact                   | Int      | False    |            | No         |             |
| kft_knowledge                | Bool     | False    |            | No         |             |
| kft_location                 | String   | False    |            | No         |             |
| kft_location_link            | String   | False    |            | No         |             |
| kft_made_sla                 | Bool     | False    |            | No         |             |
| kft_number                   | String   | False    |            | No         |             |
| kft_opened_at                | Datetime | False    |            | No         |             |
| kft_opened_by                | String   | False    |            | No         |             |
| kft_opened_by_link           | String   | False    |            | No         |             |
| kft_order                    | Int      | False    |            | No         |             |
| kft_outcome                  | String   | False    |            | No         |             |
| kft_outcome_link             | String   | False    |            | No         |             |
| kft_parent                   | String   | False    |            | No         |             |
| kft_parent_link              | String   | False    |            | No         |             |
| kft_priority                 | Int      | False    |            | No         |             |
| kft_reassignment_count       | Int      | False    |            | No         |             |
| kft_rejection_goto           | String   | False    |            | No         |             |
| kft_rejection_goto_link      | String   | False    |            | No         |             |
| kft_resolution_code          | String   | False    |            | No         |             |
| kft_route_reason             | Int      | False    |            | No         |             |
| kft_service_offering         | String   | False    |            | No         |             |
| kft_service_offering_link    | String   | False    |            | No         |             |
| kft_short_description        | String   | False    |            | No         |             |
| kft_sla_due                  | Datetime | False    |            | No         |             |
| kft_state                    | Int      | False    |            | No         |             |
| kft_sys_class_name           | String   | False    |            | No         |             |
| kft_sys_created_by           | String   | False    |            | No         |             |
| kft_sys_created_on           | Datetime | False    |            | No         |             |
| kft_sys_domain               | String   | False    |            | No         |             |
| kft_sys_domain_path          | String   | False    |            | No         |             |
| kft_sys_mod_count            | Int      | False    |            | No         |             |
| kft_sys_tags                 | String   | False    |            | No         |             |
| kft_sys_updated_by           | String   | False    |            | No         |             |
| kft_sys_updated_on           | Datetime | False    |            | No         |             |
| kft_task_effective_number    | String   | False    |            | No         |             |
| kft_time_worked              | String   | False    |            | No         |             |
| kft_u_comments               | String   | False    |            | No         |             |
| kft_u_some_test_field        | String   | False    |            | No         |             |
| kft_universal_request        | String   | False    |            | No         |             |
| kft_universal_request_link   | String   | False    |            | No         |             |
| kft_upon_approval            | String   | False    |            | No         |             |
| kft_upon_reject              | String   | False    |            | No         |             |
| kft_urgency                  | Int      | False    |            | No         |             |
| kft_user_input               | String   | False    |            | No         |             |
| kft_variables                | String   | False    |            | No         |             |
| kft_watch_list               | String   | False    |            | No         |             |
| kft_wf_activity              | String   | False    |            | No         |             |
| kft_wf_activity_link         | String   | False    |            | No         |             |
| kft_work_end                 | Datetime | False    |            | No         |             |
| kft_work_notes               | String   | False    |            | No         |             |
| kft_work_notes_list          | String   | False    |            | No         |             |
| kft_work_start               | Datetime | False    |            | No         |             |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## licensabletable

| Name                     | Type   | ReadOnly | References | FilterOnly | Description |
| ------------------------ | ------ | -------- | ---------- | ---------- | ----------- |
| sp_source                | String | False    |            | No         |             |
| af_app_id                | String | False    |            | No         |             |
| af_app_name              | String | False    |            | No         |             |
| af_skip_custom_role_eval | Bool   | False    |            | No         |             |
| la_app_id                | String | False    |            | No         |             |
| sm_sys_package           | String | False    |            | No         |             |
| sm_sys_package_link      | String | False    |            | No         |             |
| dbo_name                 | String | False    |            | No         |             |
| ld_license_weight        | Int    | False    |            | No         |             |
| ha_app                   | String | False    |            | No         |             |
| ha_app_link              | String | False    |            | No         |             |
| ha_license               | String | False    |            | No         |             |
| ha_license_link          | String | False    |            | No         |             |
| lc_license_model         | String | False    |            | No         |             |
| lc_name                  | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## licensedappusage

| Name                    | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| app_sys_id              | String   | False    |            | No         |             |
| app_app_family_id       | String   | False    |            | No         |             |
| app_app_family_id_link  | String   | False    |            | No         |             |
| app_app_id              | String   | False    |            | No         |             |
| app_app_name            | String   | False    |            | No         |             |
| app_sys_created_by      | String   | False    |            | No         |             |
| app_sys_created_on      | Datetime | False    |            | No         |             |
| app_sys_mod_count       | Int      | False    |            | No         |             |
| app_sys_tags            | String   | False    |            | No         |             |
| app_sys_updated_by      | String   | False    |            | No         |             |
| app_sys_updated_on      | Datetime | False    |            | No         |             |
| usag_sys_id             | String   | False    |            | No         |             |
| usag_access_count       | Int      | False    |            | No         |             |
| usag_app_id             | String   | False    |            | No         |             |
| usag_app_name           | String   | False    |            | No         |             |
| usag_app_type           | String   | False    |            | No         |             |
| usag_delete_count       | Int      | False    |            | No         |             |
| usag_delete_other_count | Int      | False    |            | No         |             |
| usag_delete_own_count   | Int      | False    |            | No         |             |
| usag_fulfill_count      | Int      | False    |            | No         |             |
| usag_insert_count       | Int      | False    |            | No         |             |
| usag_insert_other_count | Int      | False    |            | No         |             |
| usag_insert_own_count   | Int      | False    |            | No         |             |
| usag_license_ids        | String   | False    |            | No         |             |
| usag_lineage_id         | String   | False    |            | No         |             |
| usag_page_names         | String   | False    |            | No         |             |
| usag_produce_count      | Int      | False    |            | No         |             |
| usag_scopes             | String   | False    |            | No         |             |
| usag_status             | Int      | False    |            | No         |             |
| usag_sys_created_by     | String   | False    |            | No         |             |
| usag_sys_created_on     | Datetime | False    |            | No         |             |
| usag_sys_mod_count      | Int      | False    |            | No         |             |
| usag_sys_tags           | String   | False    |            | No         |             |
| usag_sys_updated_by     | String   | False    |            | No         |             |
| usag_sys_updated_on     | Datetime | False    |            | No         |             |
| usag_table_names        | String   | False    |            | No         |             |
| usag_time_stamp         | String   | False    |            | No         |             |
| usag_update_count       | Int      | False    |            | No         |             |
| usag_update_other_count | Int      | False    |            | No         |             |
| usag_update_own_count   | Int      | False    |            | No         |             |
| usag_user               | String   | False    |            | No         |             |
| usag_user_link          | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## licensedetailsassocroles

| Name                              | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| cti_sys_id                        | String   | False    |            | No         |             |
| cti_allotment_type                | Int      | False    |            | No         |             |
| cti_app_name                      | String   | False    |            | No         |             |
| cti_app_scope                     | String   | False    |            | No         |             |
| cti_is_platform_runtime           | Bool     | False    |            | No         |             |
| cti_license                       | String   | False    |            | No         |             |
| cti_license_link                  | String   | False    |            | No         |             |
| cti_sys_created_by                | String   | False    |            | No         |             |
| cti_sys_created_on                | Datetime | False    |            | No         |             |
| cti_sys_mod_count                 | Int      | False    |            | No         |             |
| cti_sys_tags                      | String   | False    |            | No         |             |
| cti_sys_updated_by                | String   | False    |            | No         |             |
| cti_sys_updated_on                | Datetime | False    |            | No         |             |
| cti_table_created_on              | Datetime | False    |            | No         |             |
| cti_table_name                    | String   | False    |            | No         |             |
| cti_table_ref                     | String   | False    |            | No         |             |
| cti_table_ref_id                  | String   | False    |            | No         |             |
| cti_table_ref_link                | String   | False    |            | No         |             |
| lr_sys_id                         | String   | False    |            | No         |             |
| lr_active                         | Bool     | False    |            | No         |             |
| lr_application                    | String   | False    |            | No         |             |
| lr_application_link               | String   | False    |            | No         |             |
| lr_category                       | Int      | False    |            | No         |             |
| lr_external_note                  | String   | False    |            | No         |             |
| lr_license_role_type              | String   | False    |            | No         |             |
| lr_license_role_type_link         | String   | False    |            | No         |             |
| lr_name                           | String   | False    |            | No         |             |
| lr_overridden                     | Bool     | False    |            | No         |             |
| lr_sys_created_by                 | String   | False    |            | No         |             |
| lr_sys_created_on                 | Datetime | False    |            | No         |             |
| lr_sys_mod_count                  | Int      | False    |            | No         |             |
| lr_sys_tags                       | String   | False    |            | No         |             |
| lr_sys_updated_by                 | String   | False    |            | No         |             |
| lr_sys_updated_on                 | Datetime | False    |            | No         |             |
| lr_sys_user_role                  | String   | False    |            | No         |             |
| lr_sys_user_role_link             | String   | False    |            | No         |             |
| lf_sys_id                         | String   | False    |            | No         |             |
| lf_family_id                      | String   | False    |            | No         |             |
| lf_family_name                    | String   | False    |            | No         |             |
| lf_sys_created_by                 | String   | False    |            | No         |             |
| lf_sys_created_on                 | Datetime | False    |            | No         |             |
| lf_sys_mod_count                  | Int      | False    |            | No         |             |
| lf_sys_tags                       | String   | False    |            | No         |             |
| lf_sys_updated_by                 | String   | False    |            | No         |             |
| lf_sys_updated_on                 | Datetime | False    |            | No         |             |
| lhf_sys_id                        | String   | False    |            | No         |             |
| lhf_license                       | String   | False    |            | No         |             |
| lhf_license_details_item          | String   | False    |            | No         |             |
| lhf_license_details_item_ref      | String   | False    |            | No         |             |
| lhf_license_details_item_ref_link | String   | False    |            | No         |             |
| lhf_license_family                | String   | False    |            | No         |             |
| lhf_license_family_link           | String   | False    |            | No         |             |
| lhf_license_link                  | String   | False    |            | No         |             |
| lhf_sys_created_by                | String   | False    |            | No         |             |
| lhf_sys_created_on                | Datetime | False    |            | No         |             |
| lhf_sys_mod_count                 | Int      | False    |            | No         |             |
| lhf_sys_tags                      | String   | False    |            | No         |             |
| lhf_sys_updated_by                | String   | False    |            | No         |             |
| lhf_sys_updated_on                | Datetime | False    |            | No         |             |
| lhf_type_id                       | String   | False    |            | No         |             |
| lhf_type_name                     | String   | False    |            | No         |             |
| ract_sys_id                       | String   | False    |            | No         |             |
| ract_active                       | Bool     | False    |            | No         |             |
| ract_license_role_type            | String   | False    |            | No         |             |
| ract_license_role_type_link       | String   | False    |            | No         |             |
| ract_role_name                    | String   | False    |            | No         |             |
| ract_sys_created_by               | String   | False    |            | No         |             |
| ract_sys_created_on               | Datetime | False    |            | No         |             |
| ract_sys_mod_count                | Int      | False    |            | No         |             |
| ract_sys_tags                     | String   | False    |            | No         |             |
| ract_sys_updated_by               | String   | False    |            | No         |             |
| ract_sys_updated_on               | Datetime | False    |            | No         |             |
| ract_sys_user_role                | String   | False    |            | No         |             |
| ract_sys_user_role_link           | String   | False    |            | No         |             |
| ract_table_name                   | String   | False    |            | No         |             |
| ract_table_ref                    | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## notificationcategoryapi

| Name                          | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| cat_sys_id                    | String   | False    |            | No         |             |
| cat_name                      | String   | False    |            | No         |             |
| cat_short_description         | String   | False    |            | No         |             |
| cat_sys_class_name            | String   | False    |            | No         |             |
| cat_sys_created_by            | String   | False    |            | No         |             |
| cat_sys_created_on            | Datetime | False    |            | No         |             |
| cat_sys_mod_count             | Int      | False    |            | No         |             |
| cat_sys_name                  | String   | False    |            | No         |             |
| cat_sys_package               | String   | False    |            | No         |             |
| cat_sys_package_link          | String   | False    |            | No         |             |
| cat_sys_policy                | String   | False    |            | No         |             |
| cat_sys_scope                 | String   | False    |            | No         |             |
| cat_sys_scope_link            | String   | False    |            | No         |             |
| cat_sys_tags                  | String   | False    |            | No         |             |
| cat_sys_update_name           | String   | False    |            | No         |             |
| cat_sys_updated_by            | String   | False    |            | No         |             |
| cat_sys_updated_on            | Datetime | False    |            | No         |             |
| notif_sys_id                  | String   | False    |            | No         |             |
| notif_action_insert           | Bool     | False    |            | No         |             |
| notif_action_update           | Bool     | False    |            | No         |             |
| notif_active                  | Bool     | False    |            | No         |             |
| notif_advanced_condition      | String   | False    |            | No         |             |
| notif_affected_field_on_event | String   | False    |            | No         |             |
| notif_category                | String   | False    |            | No         |             |
| notif_category_link           | String   | False    |            | No         |             |
| notif_collection              | String   | False    |            | No         |             |
| notif_condition               | String   | False    |            | No         |             |
| notif_content_type            | String   | False    |            | No         |             |
| notif_default_interval        | String   | False    |            | No         |             |
| notif_default_interval_link   | String   | False    |            | No         |             |
| notif_description             | String   | False    |            | No         |             |
| notif_digest_from             | String   | False    |            | No         |             |
| notif_digest_html             | String   | False    |            | No         |             |
| notif_digest_reply_to         | String   | False    |            | No         |             |
| notif_digest_separator_html   | String   | False    |            | No         |             |
| notif_digest_separator_text   | String   | False    |            | No         |             |
| notif_digest_subject          | String   | False    |            | No         |             |
| notif_digest_template         | String   | False    |            | No         |             |
| notif_digest_template_link    | String   | False    |            | No         |             |
| notif_digest_text             | String   | False    |            | No         |             |
| notif_digestable              | Bool     | False    |            | No         |             |
| notif_event_name              | String   | False    |            | No         |             |
| notif_event_parm_1            | Bool     | False    |            | No         |             |
| notif_event_parm_2            | Bool     | False    |            | No         |             |
| notif_exclude_delegates       | Bool     | False    |            | No         |             |
| notif_force_delivery          | Bool     | False    |            | No         |             |
| notif_from                    | String   | False    |            | No         |             |
| notif_generation_type         | String   | False    |            | No         |             |
| notif_importance              | String   | False    |            | No         |             |
| notif_include_attachments     | Bool     | False    |            | No         |             |
| notif_item                    | String   | False    |            | No         |             |
| notif_item_table              | String   | False    |            | No         |             |
| notif_mandatory               | Bool     | False    |            | No         |             |
| notif_message                 | String   | False    |            | No         |             |
| notif_message_html            | String   | False    |            | No         |             |
| notif_message_list            | String   | False    |            | No         |             |
| notif_message_text            | String   | False    |            | No         |             |
| notif_name                    | String   | False    |            | No         |             |
| notif_omit_watermark          | Bool     | False    |            | No         |             |
| notif_order                   | Int      | False    |            | No         |             |
| notif_push_message_only       | Bool     | False    |            | No         |             |
| notif_recipient_fields        | String   | False    |            | No         |             |
| notif_recipient_groups        | String   | False    |            | No         |             |
| notif_recipient_users         | String   | False    |            | No         |             |
| notif_reply_to                | String   | False    |            | No         |             |
| notif_send_self               | Bool     | False    |            | No         |             |
| notif_sms_alternate           | String   | False    |            | No         |             |
| notif_style                   | String   | False    |            | No         |             |
| notif_style_link              | String   | False    |            | No         |             |
| notif_subject                 | String   | False    |            | No         |             |
| notif_subscribable            | Bool     | False    |            | No         |             |
| notif_sys_class_name          | String   | False    |            | No         |             |
| notif_sys_created_by          | String   | False    |            | No         |             |
| notif_sys_created_on          | Datetime | False    |            | No         |             |
| notif_sys_domain              | String   | False    |            | No         |             |
| notif_sys_domain_path         | String   | False    |            | No         |             |
| notif_sys_mod_count           | Int      | False    |            | No         |             |
| notif_sys_name                | String   | False    |            | No         |             |
| notif_sys_overrides           | String   | False    |            | No         |             |
| notif_sys_overrides_link      | String   | False    |            | No         |             |
| notif_sys_package             | String   | False    |            | No         |             |
| notif_sys_package_link        | String   | False    |            | No         |             |
| notif_sys_policy              | String   | False    |            | No         |             |
| notif_sys_scope               | String   | False    |            | No         |             |
| notif_sys_scope_link          | String   | False    |            | No         |             |
| notif_sys_tags                | String   | False    |            | No         |             |
| notif_sys_update_name         | String   | False    |            | No         |             |
| notif_sys_updated_by          | String   | False    |            | No         |             |
| notif_sys_updated_on          | Datetime | False    |            | No         |             |
| notif_sys_version             | String   | False    |            | No         |             |
| notif_template                | String   | False    |            | No         |             |
| notif_template_link           | String   | False    |            | No         |             |
| notif_type                    | String   | False    |            | No         |             |
| notif_weight                  | Int      | False    |            | No         |             |

[Return to Top](#objects-supported)

## pawidgetsstats

| Name                                 | Type   | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | ------ | -------- | ---------- | ---------- | ----------- |
| paw_sys_id                           | String | False    |            | No         |             |
| paw_lookup_name                      | String | False    |            | No         |             |
| paw_name                             | String | False    |            | No         |             |
| paw_type                             | String | False    |            | No         |             |
| rstats_recent_avg_execution_duration | Int    | False    |            | No         |             |
| rstats_widget_sys_id                 | String | False    |            | No         |             |
| rstats_widget_sys_id_link            | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## privcommandmidserver

| Name                  | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| priv_sys_id           | String   | False    |            | No         |             |
| priv_command          | String   | False    |            | No         |             |
| priv_password_prompt  | String   | False    |            | No         |             |
| priv_sys_class_name   | String   | False    |            | No         |             |
| priv_sys_created_by   | String   | False    |            | No         |             |
| priv_sys_created_on   | Datetime | False    |            | No         |             |
| priv_sys_mod_count    | Int      | False    |            | No         |             |
| priv_sys_name         | String   | False    |            | No         |             |
| priv_sys_package      | String   | False    |            | No         |             |
| priv_sys_package_link | String   | False    |            | No         |             |
| priv_sys_policy       | String   | False    |            | No         |             |
| priv_sys_scope        | String   | False    |            | No         |             |
| priv_sys_scope_link   | String   | False    |            | No         |             |
| priv_sys_tags         | String   | False    |            | No         |             |
| priv_sys_update_name  | String   | False    |            | No         |             |
| priv_sys_updated_by   | String   | False    |            | No         |             |
| priv_sys_updated_on   | Datetime | False    |            | No         |             |
| m2m_sys_id            | String   | False    |            | No         |             |
| m2m_active            | Bool     | False    |            | No         |             |
| m2m_mid               | String   | False    |            | No         |             |
| m2m_mid_link          | String   | False    |            | No         |             |
| m2m_order             | Int      | False    |            | No         |             |
| m2m_priv_command      | String   | False    |            | No         |             |
| m2m_priv_command_link | String   | False    |            | No         |             |
| m2m_sys_created_by    | String   | False    |            | No         |             |
| m2m_sys_created_on    | Datetime | False    |            | No         |             |
| m2m_sys_mod_count     | Int      | False    |            | No         |             |
| m2m_sys_tags          | String   | False    |            | No         |             |
| m2m_sys_updated_by    | String   | False    |            | No         |             |
| m2m_sys_updated_on    | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## problemmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| prb_sys_id                   | String   | False    |            | No         |             |
| prb_active                   | Bool     | False    |            | No         |             |
| prb_activity_due             | Datetime | False    |            | No         |             |
| prb_additional_assignee_list | String   | False    |            | No         |             |
| prb_approval                 | String   | False    |            | No         |             |
| prb_approval_history         | String   | False    |            | No         |             |
| prb_approval_set             | Datetime | False    |            | No         |             |
| prb_assigned_to              | String   | False    |            | No         |             |
| prb_assigned_to_link         | String   | False    |            | No         |             |
| prb_assignment_group         | String   | False    |            | No         |             |
| prb_assignment_group_link    | String   | False    |            | No         |             |
| prb_business_duration        | Long     | False    |            | No         |             |
| prb_business_service         | String   | False    |            | No         |             |
| prb_business_service_link    | String   | False    |            | No         |             |
| prb_calendar_duration        | Long     | False    |            | No         |             |
| prb_close_notes              | String   | False    |            | No         |             |
| prb_closed_at                | Datetime | False    |            | No         |             |
| prb_closed_by                | String   | False    |            | No         |             |
| prb_closed_by_link           | String   | False    |            | No         |             |
| prb_cmdb_ci                  | String   | False    |            | No         |             |
| prb_cmdb_ci_link             | String   | False    |            | No         |             |
| prb_comments                 | String   | False    |            | No         |             |
| prb_comments_and_work_notes  | String   | False    |            | No         |             |
| prb_company                  | String   | False    |            | No         |             |
| prb_company_link             | String   | False    |            | No         |             |
| prb_contact_type             | String   | False    |            | No         |             |
| prb_correlation_display      | String   | False    |            | No         |             |
| prb_correlation_id           | String   | False    |            | No         |             |
| prb_delivery_plan            | String   | False    |            | No         |             |
| prb_delivery_plan_link       | String   | False    |            | No         |             |
| prb_delivery_task            | String   | False    |            | No         |             |
| prb_delivery_task_link       | String   | False    |            | No         |             |
| prb_description              | String   | False    |            | No         |             |
| prb_due_date                 | Datetime | False    |            | No         |             |
| prb_escalation               | Int      | False    |            | No         |             |
| prb_expected_start           | Datetime | False    |            | No         |             |
| prb_follow_up                | Datetime | False    |            | No         |             |
| prb_group_list               | String   | False    |            | No         |             |
| prb_impact                   | Int      | False    |            | No         |             |
| prb_knowledge                | Bool     | False    |            | No         |             |
| prb_known_error              | Bool     | False    |            | No         |             |
| prb_location                 | String   | False    |            | No         |             |
| prb_location_link            | String   | False    |            | No         |             |
| prb_made_sla                 | Bool     | False    |            | No         |             |
| prb_major_problem            | Bool     | False    |            | No         |             |
| prb_number                   | String   | False    |            | No         |             |
| prb_opened_at                | Datetime | False    |            | No         |             |
| prb_opened_by                | String   | False    |            | No         |             |
| prb_opened_by_link           | String   | False    |            | No         |             |
| prb_order                    | Int      | False    |            | No         |             |
| prb_parent                   | String   | False    |            | No         |             |
| prb_parent_link              | String   | False    |            | No         |             |
| prb_priority                 | Int      | False    |            | No         |             |
| prb_problem_state            | Int      | False    |            | No         |             |
| prb_reassignment_count       | Int      | False    |            | No         |             |
| prb_rejection_goto           | String   | False    |            | No         |             |
| prb_rejection_goto_link      | String   | False    |            | No         |             |
| prb_related_incidents        | Int      | False    |            | No         |             |
| prb_review_outcome           | String   | False    |            | No         |             |
| prb_rfc                      | String   | False    |            | No         |             |
| prb_rfc_link                 | String   | False    |            | No         |             |
| prb_route_reason             | Int      | False    |            | No         |             |
| prb_service_offering         | String   | False    |            | No         |             |
| prb_service_offering_link    | String   | False    |            | No         |             |
| prb_short_description        | String   | False    |            | No         |             |
| prb_sla_due                  | Datetime | False    |            | No         |             |
| prb_state                    | Int      | False    |            | No         |             |
| prb_sys_class_name           | String   | False    |            | No         |             |
| prb_sys_created_by           | String   | False    |            | No         |             |
| prb_sys_created_on           | Datetime | False    |            | No         |             |
| prb_sys_domain               | String   | False    |            | No         |             |
| prb_sys_domain_path          | String   | False    |            | No         |             |
| prb_sys_mod_count            | Int      | False    |            | No         |             |
| prb_sys_tags                 | String   | False    |            | No         |             |
| prb_sys_updated_by           | String   | False    |            | No         |             |
| prb_sys_updated_on           | Datetime | False    |            | No         |             |
| prb_task_effective_number    | String   | False    |            | No         |             |
| prb_time_worked              | String   | False    |            | No         |             |
| prb_u_comments               | String   | False    |            | No         |             |
| prb_u_some_test_field        | String   | False    |            | No         |             |
| prb_universal_request        | String   | False    |            | No         |             |
| prb_universal_request_link   | String   | False    |            | No         |             |
| prb_upon_approval            | String   | False    |            | No         |             |
| prb_upon_reject              | String   | False    |            | No         |             |
| prb_urgency                  | Int      | False    |            | No         |             |
| prb_user_input               | String   | False    |            | No         |             |
| prb_variables                | String   | False    |            | No         |             |
| prb_watch_list               | String   | False    |            | No         |             |
| prb_wf_activity              | String   | False    |            | No         |             |
| prb_wf_activity_link         | String   | False    |            | No         |             |
| prb_work_around              | String   | False    |            | No         |             |
| prb_work_end                 | Datetime | False    |            | No         |             |
| prb_work_notes               | String   | False    |            | No         |             |
| prb_work_notes_list          | String   | False    |            | No         |             |
| prb_work_start               | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## problemsla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| prb_sys_id                           | String   | False    |            | No         |             |
| prb_active                           | Bool     | False    |            | No         |             |
| prb_activity_due                     | Datetime | False    |            | No         |             |
| prb_additional_assignee_list         | String   | False    |            | No         |             |
| prb_approval                         | String   | False    |            | No         |             |
| prb_approval_history                 | String   | False    |            | No         |             |
| prb_approval_set                     | Datetime | False    |            | No         |             |
| prb_assigned_to                      | String   | False    |            | No         |             |
| prb_assigned_to_link                 | String   | False    |            | No         |             |
| prb_assignment_group                 | String   | False    |            | No         |             |
| prb_assignment_group_link            | String   | False    |            | No         |             |
| prb_business_duration                | Long     | False    |            | No         |             |
| prb_business_service                 | String   | False    |            | No         |             |
| prb_business_service_link            | String   | False    |            | No         |             |
| prb_calendar_duration                | Long     | False    |            | No         |             |
| prb_close_notes                      | String   | False    |            | No         |             |
| prb_closed_at                        | Datetime | False    |            | No         |             |
| prb_closed_by                        | String   | False    |            | No         |             |
| prb_closed_by_link                   | String   | False    |            | No         |             |
| prb_cmdb_ci                          | String   | False    |            | No         |             |
| prb_cmdb_ci_link                     | String   | False    |            | No         |             |
| prb_comments                         | String   | False    |            | No         |             |
| prb_comments_and_work_notes          | String   | False    |            | No         |             |
| prb_company                          | String   | False    |            | No         |             |
| prb_company_link                     | String   | False    |            | No         |             |
| prb_contact_type                     | String   | False    |            | No         |             |
| prb_correlation_display              | String   | False    |            | No         |             |
| prb_correlation_id                   | String   | False    |            | No         |             |
| prb_delivery_plan                    | String   | False    |            | No         |             |
| prb_delivery_plan_link               | String   | False    |            | No         |             |
| prb_delivery_task                    | String   | False    |            | No         |             |
| prb_delivery_task_link               | String   | False    |            | No         |             |
| prb_description                      | String   | False    |            | No         |             |
| prb_due_date                         | Datetime | False    |            | No         |             |
| prb_escalation                       | Int      | False    |            | No         |             |
| prb_expected_start                   | Datetime | False    |            | No         |             |
| prb_follow_up                        | Datetime | False    |            | No         |             |
| prb_group_list                       | String   | False    |            | No         |             |
| prb_impact                           | Int      | False    |            | No         |             |
| prb_knowledge                        | Bool     | False    |            | No         |             |
| prb_known_error                      | Bool     | False    |            | No         |             |
| prb_location                         | String   | False    |            | No         |             |
| prb_location_link                    | String   | False    |            | No         |             |
| prb_made_sla                         | Bool     | False    |            | No         |             |
| prb_major_problem                    | Bool     | False    |            | No         |             |
| prb_number                           | String   | False    |            | No         |             |
| prb_opened_at                        | Datetime | False    |            | No         |             |
| prb_opened_by                        | String   | False    |            | No         |             |
| prb_opened_by_link                   | String   | False    |            | No         |             |
| prb_order                            | Int      | False    |            | No         |             |
| prb_parent                           | String   | False    |            | No         |             |
| prb_parent_link                      | String   | False    |            | No         |             |
| prb_priority                         | Int      | False    |            | No         |             |
| prb_problem_state                    | Int      | False    |            | No         |             |
| prb_reassignment_count               | Int      | False    |            | No         |             |
| prb_rejection_goto                   | String   | False    |            | No         |             |
| prb_rejection_goto_link              | String   | False    |            | No         |             |
| prb_related_incidents                | Int      | False    |            | No         |             |
| prb_review_outcome                   | String   | False    |            | No         |             |
| prb_rfc                              | String   | False    |            | No         |             |
| prb_rfc_link                         | String   | False    |            | No         |             |
| prb_route_reason                     | Int      | False    |            | No         |             |
| prb_service_offering                 | String   | False    |            | No         |             |
| prb_service_offering_link            | String   | False    |            | No         |             |
| prb_short_description                | String   | False    |            | No         |             |
| prb_sla_due                          | Datetime | False    |            | No         |             |
| prb_state                            | Int      | False    |            | No         |             |
| prb_sys_class_name                   | String   | False    |            | No         |             |
| prb_sys_created_by                   | String   | False    |            | No         |             |
| prb_sys_created_on                   | Datetime | False    |            | No         |             |
| prb_sys_domain                       | String   | False    |            | No         |             |
| prb_sys_domain_path                  | String   | False    |            | No         |             |
| prb_sys_mod_count                    | Int      | False    |            | No         |             |
| prb_sys_tags                         | String   | False    |            | No         |             |
| prb_sys_updated_by                   | String   | False    |            | No         |             |
| prb_sys_updated_on                   | Datetime | False    |            | No         |             |
| prb_task_effective_number            | String   | False    |            | No         |             |
| prb_time_worked                      | String   | False    |            | No         |             |
| prb_u_comments                       | String   | False    |            | No         |             |
| prb_u_some_test_field                | String   | False    |            | No         |             |
| prb_universal_request                | String   | False    |            | No         |             |
| prb_universal_request_link           | String   | False    |            | No         |             |
| prb_upon_approval                    | String   | False    |            | No         |             |
| prb_upon_reject                      | String   | False    |            | No         |             |
| prb_urgency                          | Int      | False    |            | No         |             |
| prb_user_input                       | String   | False    |            | No         |             |
| prb_variables                        | String   | False    |            | No         |             |
| prb_watch_list                       | String   | False    |            | No         |             |
| prb_wf_activity                      | String   | False    |            | No         |             |
| prb_wf_activity_link                 | String   | False    |            | No         |             |
| prb_work_around                      | String   | False    |            | No         |             |
| prb_work_end                         | Datetime | False    |            | No         |             |
| prb_work_notes                       | String   | False    |            | No         |             |
| prb_work_notes_list                  | String   | False    |            | No         |             |
| prb_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## quarantinedfile

| Name                  | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| ash_attachment_sys_id | String   | False    |            | No         |             |
| ash_scan_date         | Datetime | False    |            | No         |             |
| ash_status            | String   | False    |            | No         |             |
| ash_virus             | String   | False    |            | No         |             |
| sa_content_type       | String   | False    |            | No         |             |
| sa_file_name          | String   | False    |            | No         |             |
| sa_state              | String   | False    |            | No         |             |
| sa_sys_created_by     | String   | False    |            | No         |             |
| sa_sys_created_on     | Datetime | False    |            | No         |             |
| sa_table_name         | String   | False    |            | No         |             |
| sa_table_sys_id       | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## querybasedservicebasicview

| Name                 | Type   | ReadOnly | References | FilterOnly | Description |
| -------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| virtrel_child        | String | False    |            | No         |             |
| virtrel_child_link   | String | False    |            | No         |             |
| virtrel_parent       | String | False    |            | No         |             |
| virtrel_parent_link  | String | False    |            | No         |             |
| virtrel_type         | String | False    |            | No         |             |
| virtrel_type_link    | String | False    |            | No         |             |
| hostrel_child        | String | False    |            | No         |             |
| hostrel_child_link   | String | False    |            | No         |             |
| hostrel_parent       | String | False    |            | No         |             |
| hostrel_parent_link  | String | False    |            | No         |             |
| hostrel_type         | String | False    |            | No         |             |
| hostrel_type_link    | String | False    |            | No         |             |
| host_sys_id          | String | False    |            | No         |             |
| host_ip_address      | String | False    |            | No         |             |
| host_name            | String | False    |            | No         |             |
| host_os              | String | False    |            | No         |             |
| host_os_version      | String | False    |            | No         |             |
| host_sys_class_name  | String | False    |            | No         |             |
| hyper_sys_id         | String | False    |            | No         |             |
| hyper_name           | String | False    |            | No         |             |
| hyper_sys_class_name | String | False    |            | No         |             |
| ci_sys_id            | String | False    |            | No         |             |
| ci_name              | String | False    |            | No         |             |
| ci_sys_class_name    | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## querybasedservicemapping

| Name                    | Type   | ReadOnly | References | FilterOnly | Description |
| ----------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| comp_sys_id             | String | False    |            | No         |             |
| comp_ip_address         | String | False    |            | No         |             |
| comp_name               | String | False    |            | No         |             |
| comp_os                 | String | False    |            | No         |             |
| comp_os_version         | String | False    |            | No         |             |
| comp_sys_class_name     | String | False    |            | No         |             |
| ciassoc_ci_id           | String | False    |            | No         |             |
| ciassoc_ci_id_link      | String | False    |            | No         |             |
| ciassoc_service_id      | String | False    |            | No         |             |
| ciassoc_service_id_link | String | False    |            | No         |             |
| compvirt_sys_id         | String | False    |            | No         |             |
| compvirt_name           | String | False    |            | No         |             |
| compvirt_sys_class_name | String | False    |            | No         |             |
| rel_child               | String | False    |            | No         |             |
| rel_child_link          | String | False    |            | No         |             |
| rel_parent              | String | False    |            | No         |             |
| rel_parent_link         | String | False    |            | No         |             |
| rel_type                | String | False    |            | No         |             |
| rel_type_link           | String | False    |            | No         |             |
| relvirt_child           | String | False    |            | No         |             |
| relvirt_child_link      | String | False    |            | No         |             |
| relvirt_parent          | String | False    |            | No         |             |
| relvirt_parent_link     | String | False    |            | No         |             |
| relvirt_type            | String | False    |            | No         |             |
| relvirt_type_link       | String | False    |            | No         |             |
| ci_sys_id               | String | False    |            | No         |             |
| ci_name                 | String | False    |            | No         |             |
| ci_sys_class_name       | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## question

| Name                     | Type     | ReadOnly | References | FilterOnly | Description                                                 |
| ------------------------ | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------- |
| dynamic_ref_qual         | String   | False    |            | No         | The dynamic_ref_qual column for the table question.         |
| dynamic_default_value    | String   | False    |            | No         | The dynamic_default_value column for the table question.    |
| sys_id [KEY]             | String   | False    |            | No         | The sys_id column for the table question.                   |
| use_reference_qualifier  | String   | False    |            | No         | The use_reference_qualifier column for the table question.  |
| pricing_implications     | String   | False    |            | No         | The pricing_implications column for the table question.     |
| variable_name            | String   | False    |            | No         | The variable_name column for the table question.            |
| lookup_label             | String   | False    |            | No         | The lookup_label column for the table question.             |
| mandatory                | String   | False    |            | No         | The mandatory column for the table question.                |
| mask_use_encryption      | String   | False    |            | No         | The mask_use_encryption column for the table question.      |
| default_html_value       | String   | False    |            | No         | The default_html_value column for the table question.       |
| choice_direction         | String   | False    |            | No         | The choice_direction column for the table question.         |
| lookup_price             | String   | False    |            | No         | The lookup_price column for the table question.             |
| use_dynamic_default      | String   | False    |            | No         | The use_dynamic_default column for the table question.      |
| layout                   | String   | False    |            | No         | The layout column for the table question.                   |
| mask_use_confirmation    | String   | False    |            | No         | The mask_use_confirmation column for the table question.    |
| ui_page                  | String   | False    |            | No         | The ui_page column for the table question.                  |
| active                   | String   | False    |            | No         | The active column for the table question.                   |
| field                    | String   | False    |            | No         | The field column for the table question.                    |
| lookup_value             | String   | False    |            | No         | The lookup_value column for the table question.             |
| help_text                | String   | False    |            | No         | The help_text column for the table question.                |
| record_producer_table    | String   | False    |            | No         | The record_producer_table column for the table question.    |
| price_if_checked         | String   | False    |            | No         | The price_if_checked column for the table question.         |
| scale_min                | String   | False    |            | No         | The scale_min column for the table question.                |
| reference_qual           | String   | False    |            | No         | The reference_qual column for the table question.           |
| show_help                | String   | False    |            | No         | The show_help column for the table question.                |
| delete_roles             | String   | False    |            | No         | The delete_roles column for the table question.             |
| map_to_field             | String   | False    |            | No         | The map_to_field column for the table question.             |
| name                     | String   | False    |            | No         | The name column for the table question.                     |
| rec_price_if_checked     | String   | False    |            | No         | The rec_price_if_checked column for the table question.     |
| macro                    | String   | False    |            | No         | The macro column for the table question.                    |
| reference_qual_condition | String   | False    |            | No         | The reference_qual_condition column for the table question. |
| attributes               | String   | False    |            | No         | The attributes column for the table question.               |
| question_text            | String   | False    |            | No         | The question_text column for the table question.            |
| scale_max                | String   | False    |            | No         | The scale_max column for the table question.                |
| choice_field             | String   | False    |            | No         | The choice_field column for the table question.             |
| display_title            | String   | False    |            | No         | The display_title column for the table question.            |
| read_roles               | String   | False    |            | No         | The read_roles column for the table question.               |
| create_roles             | String   | False    |            | No         | The create_roles column for the table question.             |
| tooltip                  | String   | False    |            | No         | The tooltip column for the table question.                  |
| record                   | String   | False    |            | No         | The record column for the table question.                   |
| type                     | String   | False    |            | No         | The type column for the table question.                     |
| default_value            | String   | False    |            | No         | The default_value column for the table question.            |
| order                    | String   | False    |            | No         | The order column for the table question.                    |
| rec_lookup_price         | String   | False    |            | No         | The rec_lookup_price column for the table question.         |
| include_none             | String   | False    |            | No         | The include_none column for the table question.             |
| lookup_unique            | String   | False    |            | No         | The lookup_unique column for the table question.            |
| write_roles              | String   | False    |            | No         | The write_roles column for the table question.              |
| help_tag                 | String   | False    |            | No         | The help_tag column for the table question.                 |
| do_not_select_first      | String   | False    |            | No         | The do_not_select_first column for the table question.      |
| summary_macro            | String   | False    |            | No         | The summary_macro column for the table question.            |
| sys_policy               | String   | False    |            | No         | The sys_policy column for the table question.               |
| sys_replace_on_upgrade   | String   | False    |            | No         | The sys_replace_on_upgrade column for the table question.   |
| sys_customer_update      | String   | False    |            | No         | The sys_customer_update column for the table question.      |
| sys_scope                | String   | False    |            | No         | The sys_scope column for the table question.                |
| sys_package              | String   | False    |            | No         | The sys_package column for the table question.              |
| sys_updated_on           | Datetime | False    |            | No         | The sys_updated_on column for the table question.           |
| sys_created_on           | Datetime | False    |            | No         | The sys_created_on column for the table question.           |
| sys_name                 | String   | False    |            | No         | The sys_name column for the table question.                 |
| sys_updated_by           | String   | False    |            | No         | The sys_updated_by column for the table question.           |
| sys_created_by           | String   | False    |            | No         | The sys_created_by column for the table question.           |
| sys_class_name           | String   | False    |            | No         | The sys_class_name column for the table question.           |
| sys_mod_count            | String   | False    |            | No         | The sys_mod_count column for the table question.            |
| sys_update_name          | String   | False    |            | No         | The sys_update_name column for the table question.          |

[Return to Top](#objects-supported)

## releasefeaturemetric

| Name                    | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| ref_sys_id              | String   | False    |            | No         |             |
| ref_active              | Bool     | False    |            | No         |             |
| ref_actual_end_date     | Date     | False    |            | No         |             |
| ref_actual_start_date   | Date     | False    |            | No         |             |
| ref_assigned_to         | String   | False    |            | No         |             |
| ref_assigned_to_link    | String   | False    |            | No         |             |
| ref_documentation       | String   | False    |            | No         |             |
| ref_due_date            | Date     | False    |            | No         |             |
| ref_name                | String   | False    |            | No         |             |
| ref_notes               | String   | False    |            | No         |             |
| ref_number              | String   | False    |            | No         |             |
| ref_percent_complete    | Decimal  | False    |            | No         |             |
| ref_planned_end_date    | Date     | False    |            | No         |             |
| ref_planned_start_date  | Date     | False    |            | No         |             |
| ref_priority            | String   | False    |            | No         |             |
| ref_product             | String   | False    |            | No         |             |
| ref_product_link        | String   | False    |            | No         |             |
| ref_release             | String   | False    |            | No         |             |
| ref_release_link        | String   | False    |            | No         |             |
| ref_requested_by        | String   | False    |            | No         |             |
| ref_requested_by_link   | String   | False    |            | No         |             |
| ref_requested_date      | Date     | False    |            | No         |             |
| ref_rfc                 | String   | False    |            | No         |             |
| ref_rfc_link            | String   | False    |            | No         |             |
| ref_risk                | String   | False    |            | No         |             |
| ref_short_description   | String   | False    |            | No         |             |
| ref_sys_created_by      | String   | False    |            | No         |             |
| ref_sys_created_on      | Datetime | False    |            | No         |             |
| ref_sys_mod_count       | Int      | False    |            | No         |             |
| ref_sys_tags            | String   | False    |            | No         |             |
| ref_sys_updated_by      | String   | False    |            | No         |             |
| ref_sys_updated_on      | Datetime | False    |            | No         |             |
| ref_type                | String   | False    |            | No         |             |
| ref_workflow_state      | String   | False    |            | No         |             |
| mi_sys_id               | String   | False    |            | No         |             |
| mi_business_duration    | Long     | False    |            | No         |             |
| mi_calculation_complete | Bool     | False    |            | No         |             |
| mi_definition           | String   | False    |            | No         |             |
| mi_definition_link      | String   | False    |            | No         |             |
| mi_duration             | Long     | False    |            | No         |             |
| mi_end                  | Datetime | False    |            | No         |             |
| mi_field                | String   | False    |            | No         |             |
| mi_field_value          | String   | False    |            | No         |             |
| mi_id                   | String   | False    |            | No         |             |
| mi_start                | Datetime | False    |            | No         |             |
| mi_sys_created_by       | String   | False    |            | No         |             |
| mi_sys_created_on       | Datetime | False    |            | No         |             |
| mi_sys_mod_count        | Int      | False    |            | No         |             |
| mi_sys_tags             | String   | False    |            | No         |             |
| mi_sys_updated_by       | String   | False    |            | No         |             |
| mi_sys_updated_on       | Datetime | False    |            | No         |             |
| mi_table                | String   | False    |            | No         |             |
| mi_value                | String   | False    |            | No         |             |
| md_sys_id               | String   | False    |            | No         |             |
| md_active               | Bool     | False    |            | No         |             |
| md_description          | String   | False    |            | No         |             |
| md_field                | String   | False    |            | No         |             |
| md_name                 | String   | False    |            | No         |             |
| md_number               | String   | False    |            | No         |             |
| md_order                | Int      | False    |            | No         |             |
| md_script               | String   | False    |            | No         |             |
| md_sys_class_name       | String   | False    |            | No         |             |
| md_sys_created_by       | String   | False    |            | No         |             |
| md_sys_created_on       | Datetime | False    |            | No         |             |
| md_sys_mod_count        | Int      | False    |            | No         |             |
| md_sys_name             | String   | False    |            | No         |             |
| md_sys_package          | String   | False    |            | No         |             |
| md_sys_package_link     | String   | False    |            | No         |             |
| md_sys_policy           | String   | False    |            | No         |             |
| md_sys_scope            | String   | False    |            | No         |             |
| md_sys_scope_link       | String   | False    |            | No         |             |
| md_sys_tags             | String   | False    |            | No         |             |
| md_sys_update_name      | String   | False    |            | No         |             |
| md_sys_updated_by       | String   | False    |            | No         |             |
| md_sys_updated_on       | Datetime | False    |            | No         |             |
| md_table                | String   | False    |            | No         |             |
| md_timeline             | Bool     | False    |            | No         |             |
| md_type                 | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## releaseprojectmetric

| Name                    | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| rel_sys_id              | String   | False    |            | No         |             |
| rel_active              | Bool     | False    |            | No         |             |
| rel_actual_end_date     | Date     | False    |            | No         |             |
| rel_actual_start_date   | Date     | False    |            | No         |             |
| rel_description         | String   | False    |            | No         |             |
| rel_due_date            | Date     | False    |            | No         |             |
| rel_manager             | String   | False    |            | No         |             |
| rel_manager_link        | String   | False    |            | No         |             |
| rel_name                | String   | False    |            | No         |             |
| rel_notes               | String   | False    |            | No         |             |
| rel_number              | String   | False    |            | No         |             |
| rel_parent              | String   | False    |            | No         |             |
| rel_parent_link         | String   | False    |            | No         |             |
| rel_phases              | String   | False    |            | No         |             |
| rel_phases_wanted       | Bool     | False    |            | No         |             |
| rel_planned_end_date    | Date     | False    |            | No         |             |
| rel_planned_start_date  | Date     | False    |            | No         |             |
| rel_priority            | String   | False    |            | No         |             |
| rel_product             | String   | False    |            | No         |             |
| rel_product_link        | String   | False    |            | No         |             |
| rel_release_history     | String   | False    |            | No         |             |
| rel_requested_by        | String   | False    |            | No         |             |
| rel_requested_by_link   | String   | False    |            | No         |             |
| rel_requested_date      | Date     | False    |            | No         |             |
| rel_risk                | String   | False    |            | No         |             |
| rel_short_description   | String   | False    |            | No         |             |
| rel_sys_created_by      | String   | False    |            | No         |             |
| rel_sys_created_on      | Datetime | False    |            | No         |             |
| rel_sys_mod_count       | Int      | False    |            | No         |             |
| rel_sys_tags            | String   | False    |            | No         |             |
| rel_sys_updated_by      | String   | False    |            | No         |             |
| rel_sys_updated_on      | Datetime | False    |            | No         |             |
| rel_type                | String   | False    |            | No         |             |
| rel_workflow_state      | String   | False    |            | No         |             |
| mi_sys_id               | String   | False    |            | No         |             |
| mi_business_duration    | Long     | False    |            | No         |             |
| mi_calculation_complete | Bool     | False    |            | No         |             |
| mi_definition           | String   | False    |            | No         |             |
| mi_definition_link      | String   | False    |            | No         |             |
| mi_duration             | Long     | False    |            | No         |             |
| mi_end                  | Datetime | False    |            | No         |             |
| mi_field                | String   | False    |            | No         |             |
| mi_field_value          | String   | False    |            | No         |             |
| mi_id                   | String   | False    |            | No         |             |
| mi_start                | Datetime | False    |            | No         |             |
| mi_sys_created_by       | String   | False    |            | No         |             |
| mi_sys_created_on       | Datetime | False    |            | No         |             |
| mi_sys_mod_count        | Int      | False    |            | No         |             |
| mi_sys_tags             | String   | False    |            | No         |             |
| mi_sys_updated_by       | String   | False    |            | No         |             |
| mi_sys_updated_on       | Datetime | False    |            | No         |             |
| mi_table                | String   | False    |            | No         |             |
| mi_value                | String   | False    |            | No         |             |
| md_sys_id               | String   | False    |            | No         |             |
| md_active               | Bool     | False    |            | No         |             |
| md_description          | String   | False    |            | No         |             |
| md_field                | String   | False    |            | No         |             |
| md_name                 | String   | False    |            | No         |             |
| md_number               | String   | False    |            | No         |             |
| md_order                | Int      | False    |            | No         |             |
| md_script               | String   | False    |            | No         |             |
| md_sys_class_name       | String   | False    |            | No         |             |
| md_sys_created_by       | String   | False    |            | No         |             |
| md_sys_created_on       | Datetime | False    |            | No         |             |
| md_sys_mod_count        | Int      | False    |            | No         |             |
| md_sys_name             | String   | False    |            | No         |             |
| md_sys_package          | String   | False    |            | No         |             |
| md_sys_package_link     | String   | False    |            | No         |             |
| md_sys_policy           | String   | False    |            | No         |             |
| md_sys_scope            | String   | False    |            | No         |             |
| md_sys_scope_link       | String   | False    |            | No         |             |
| md_sys_tags             | String   | False    |            | No         |             |
| md_sys_update_name      | String   | False    |            | No         |             |
| md_sys_updated_by       | String   | False    |            | No         |             |
| md_sys_updated_on       | Datetime | False    |            | No         |             |
| md_table                | String   | False    |            | No         |             |
| md_timeline             | Bool     | False    |            | No         |             |
| md_type                 | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## releasetaskmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| ret_sys_id                   | String   | False    |            | No         |             |
| ret_active                   | Bool     | False    |            | No         |             |
| ret_activity_due             | Datetime | False    |            | No         |             |
| ret_actual_end_date          | Date     | False    |            | No         |             |
| ret_actual_start_date        | Date     | False    |            | No         |             |
| ret_additional_assignee_list | String   | False    |            | No         |             |
| ret_approval                 | String   | False    |            | No         |             |
| ret_approval_history         | String   | False    |            | No         |             |
| ret_approval_set             | Datetime | False    |            | No         |             |
| ret_assigned_to              | String   | False    |            | No         |             |
| ret_assigned_to_link         | String   | False    |            | No         |             |
| ret_assignment_group         | String   | False    |            | No         |             |
| ret_assignment_group_link    | String   | False    |            | No         |             |
| ret_business_duration        | Long     | False    |            | No         |             |
| ret_business_service         | String   | False    |            | No         |             |
| ret_business_service_link    | String   | False    |            | No         |             |
| ret_calendar_duration        | Long     | False    |            | No         |             |
| ret_close_notes              | String   | False    |            | No         |             |
| ret_closed_at                | Datetime | False    |            | No         |             |
| ret_closed_by                | String   | False    |            | No         |             |
| ret_closed_by_link           | String   | False    |            | No         |             |
| ret_cmdb_ci                  | String   | False    |            | No         |             |
| ret_cmdb_ci_link             | String   | False    |            | No         |             |
| ret_comments                 | String   | False    |            | No         |             |
| ret_comments_and_work_notes  | String   | False    |            | No         |             |
| ret_company                  | String   | False    |            | No         |             |
| ret_company_link             | String   | False    |            | No         |             |
| ret_contact_type             | String   | False    |            | No         |             |
| ret_correlation_display      | String   | False    |            | No         |             |
| ret_correlation_id           | String   | False    |            | No         |             |
| ret_delivery_plan            | String   | False    |            | No         |             |
| ret_delivery_plan_link       | String   | False    |            | No         |             |
| ret_delivery_task            | String   | False    |            | No         |             |
| ret_delivery_task_link       | String   | False    |            | No         |             |
| ret_description              | String   | False    |            | No         |             |
| ret_documentation            | String   | False    |            | No         |             |
| ret_due_date                 | Datetime | False    |            | No         |             |
| ret_escalation               | Int      | False    |            | No         |             |
| ret_expected_start           | Datetime | False    |            | No         |             |
| ret_feature                  | String   | False    |            | No         |             |
| ret_feature_link             | String   | False    |            | No         |             |
| ret_follow_up                | Datetime | False    |            | No         |             |
| ret_group_list               | String   | False    |            | No         |             |
| ret_impact                   | Int      | False    |            | No         |             |
| ret_knowledge                | Bool     | False    |            | No         |             |
| ret_location                 | String   | False    |            | No         |             |
| ret_location_link            | String   | False    |            | No         |             |
| ret_made_sla                 | Bool     | False    |            | No         |             |
| ret_notes                    | String   | False    |            | No         |             |
| ret_number                   | String   | False    |            | No         |             |
| ret_opened_at                | Datetime | False    |            | No         |             |
| ret_opened_by                | String   | False    |            | No         |             |
| ret_opened_by_link           | String   | False    |            | No         |             |
| ret_order                    | Int      | False    |            | No         |             |
| ret_parent                   | String   | False    |            | No         |             |
| ret_parent_link              | String   | False    |            | No         |             |
| ret_percent_complete         | Decimal  | False    |            | No         |             |
| ret_planned_end_date         | Date     | False    |            | No         |             |
| ret_planned_start_date       | Date     | False    |            | No         |             |
| ret_priority                 | Int      | False    |            | No         |             |
| ret_reassignment_count       | Int      | False    |            | No         |             |
| ret_rejection_goto           | String   | False    |            | No         |             |
| ret_rejection_goto_link      | String   | False    |            | No         |             |
| ret_route_reason             | Int      | False    |            | No         |             |
| ret_service_offering         | String   | False    |            | No         |             |
| ret_service_offering_link    | String   | False    |            | No         |             |
| ret_short_description        | String   | False    |            | No         |             |
| ret_sla_due                  | Datetime | False    |            | No         |             |
| ret_state                    | Int      | False    |            | No         |             |
| ret_sys_class_name           | String   | False    |            | No         |             |
| ret_sys_created_by           | String   | False    |            | No         |             |
| ret_sys_created_on           | Datetime | False    |            | No         |             |
| ret_sys_domain               | String   | False    |            | No         |             |
| ret_sys_domain_path          | String   | False    |            | No         |             |
| ret_sys_mod_count            | Int      | False    |            | No         |             |
| ret_sys_tags                 | String   | False    |            | No         |             |
| ret_sys_updated_by           | String   | False    |            | No         |             |
| ret_sys_updated_on           | Datetime | False    |            | No         |             |
| ret_task_effective_number    | String   | False    |            | No         |             |
| ret_time_worked              | String   | False    |            | No         |             |
| ret_type                     | String   | False    |            | No         |             |
| ret_u_comments               | String   | False    |            | No         |             |
| ret_u_some_test_field        | String   | False    |            | No         |             |
| ret_universal_request        | String   | False    |            | No         |             |
| ret_universal_request_link   | String   | False    |            | No         |             |
| ret_upon_approval            | String   | False    |            | No         |             |
| ret_upon_reject              | String   | False    |            | No         |             |
| ret_urgency                  | Int      | False    |            | No         |             |
| ret_user_input               | String   | False    |            | No         |             |
| ret_variables                | String   | False    |            | No         |             |
| ret_watch_list               | String   | False    |            | No         |             |
| ret_wf_activity              | String   | False    |            | No         |             |
| ret_wf_activity_link         | String   | False    |            | No         |             |
| ret_work_end                 | Datetime | False    |            | No         |             |
| ret_work_notes               | String   | False    |            | No         |             |
| ret_work_notes_list          | String   | False    |            | No         |             |
| ret_work_start               | Datetime | False    |            | No         |             |
| ret_workflow_state           | String   | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## releasetasksla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| ret_sys_id                           | String   | False    |            | No         |             |
| ret_active                           | Bool     | False    |            | No         |             |
| ret_activity_due                     | Datetime | False    |            | No         |             |
| ret_actual_end_date                  | Date     | False    |            | No         |             |
| ret_actual_start_date                | Date     | False    |            | No         |             |
| ret_additional_assignee_list         | String   | False    |            | No         |             |
| ret_approval                         | String   | False    |            | No         |             |
| ret_approval_history                 | String   | False    |            | No         |             |
| ret_approval_set                     | Datetime | False    |            | No         |             |
| ret_assigned_to                      | String   | False    |            | No         |             |
| ret_assigned_to_link                 | String   | False    |            | No         |             |
| ret_assignment_group                 | String   | False    |            | No         |             |
| ret_assignment_group_link            | String   | False    |            | No         |             |
| ret_business_duration                | Long     | False    |            | No         |             |
| ret_business_service                 | String   | False    |            | No         |             |
| ret_business_service_link            | String   | False    |            | No         |             |
| ret_calendar_duration                | Long     | False    |            | No         |             |
| ret_close_notes                      | String   | False    |            | No         |             |
| ret_closed_at                        | Datetime | False    |            | No         |             |
| ret_closed_by                        | String   | False    |            | No         |             |
| ret_closed_by_link                   | String   | False    |            | No         |             |
| ret_cmdb_ci                          | String   | False    |            | No         |             |
| ret_cmdb_ci_link                     | String   | False    |            | No         |             |
| ret_comments                         | String   | False    |            | No         |             |
| ret_comments_and_work_notes          | String   | False    |            | No         |             |
| ret_company                          | String   | False    |            | No         |             |
| ret_company_link                     | String   | False    |            | No         |             |
| ret_contact_type                     | String   | False    |            | No         |             |
| ret_correlation_display              | String   | False    |            | No         |             |
| ret_correlation_id                   | String   | False    |            | No         |             |
| ret_delivery_plan                    | String   | False    |            | No         |             |
| ret_delivery_plan_link               | String   | False    |            | No         |             |
| ret_delivery_task                    | String   | False    |            | No         |             |
| ret_delivery_task_link               | String   | False    |            | No         |             |
| ret_description                      | String   | False    |            | No         |             |
| ret_documentation                    | String   | False    |            | No         |             |
| ret_due_date                         | Datetime | False    |            | No         |             |
| ret_escalation                       | Int      | False    |            | No         |             |
| ret_expected_start                   | Datetime | False    |            | No         |             |
| ret_feature                          | String   | False    |            | No         |             |
| ret_feature_link                     | String   | False    |            | No         |             |
| ret_follow_up                        | Datetime | False    |            | No         |             |
| ret_group_list                       | String   | False    |            | No         |             |
| ret_impact                           | Int      | False    |            | No         |             |
| ret_knowledge                        | Bool     | False    |            | No         |             |
| ret_location                         | String   | False    |            | No         |             |
| ret_location_link                    | String   | False    |            | No         |             |
| ret_made_sla                         | Bool     | False    |            | No         |             |
| ret_notes                            | String   | False    |            | No         |             |
| ret_number                           | String   | False    |            | No         |             |
| ret_opened_at                        | Datetime | False    |            | No         |             |
| ret_opened_by                        | String   | False    |            | No         |             |
| ret_opened_by_link                   | String   | False    |            | No         |             |
| ret_order                            | Int      | False    |            | No         |             |
| ret_parent                           | String   | False    |            | No         |             |
| ret_parent_link                      | String   | False    |            | No         |             |
| ret_percent_complete                 | Decimal  | False    |            | No         |             |
| ret_planned_end_date                 | Date     | False    |            | No         |             |
| ret_planned_start_date               | Date     | False    |            | No         |             |
| ret_priority                         | Int      | False    |            | No         |             |
| ret_reassignment_count               | Int      | False    |            | No         |             |
| ret_rejection_goto                   | String   | False    |            | No         |             |
| ret_rejection_goto_link              | String   | False    |            | No         |             |
| ret_route_reason                     | Int      | False    |            | No         |             |
| ret_service_offering                 | String   | False    |            | No         |             |
| ret_service_offering_link            | String   | False    |            | No         |             |
| ret_short_description                | String   | False    |            | No         |             |
| ret_sla_due                          | Datetime | False    |            | No         |             |
| ret_state                            | Int      | False    |            | No         |             |
| ret_sys_class_name                   | String   | False    |            | No         |             |
| ret_sys_created_by                   | String   | False    |            | No         |             |
| ret_sys_created_on                   | Datetime | False    |            | No         |             |
| ret_sys_domain                       | String   | False    |            | No         |             |
| ret_sys_domain_path                  | String   | False    |            | No         |             |
| ret_sys_mod_count                    | Int      | False    |            | No         |             |
| ret_sys_tags                         | String   | False    |            | No         |             |
| ret_sys_updated_by                   | String   | False    |            | No         |             |
| ret_sys_updated_on                   | Datetime | False    |            | No         |             |
| ret_task_effective_number            | String   | False    |            | No         |             |
| ret_time_worked                      | String   | False    |            | No         |             |
| ret_type                             | String   | False    |            | No         |             |
| ret_u_comments                       | String   | False    |            | No         |             |
| ret_u_some_test_field                | String   | False    |            | No         |             |
| ret_universal_request                | String   | False    |            | No         |             |
| ret_universal_request_link           | String   | False    |            | No         |             |
| ret_upon_approval                    | String   | False    |            | No         |             |
| ret_upon_reject                      | String   | False    |            | No         |             |
| ret_urgency                          | Int      | False    |            | No         |             |
| ret_user_input                       | String   | False    |            | No         |             |
| ret_variables                        | String   | False    |            | No         |             |
| ret_watch_list                       | String   | False    |            | No         |             |
| ret_wf_activity                      | String   | False    |            | No         |             |
| ret_wf_activity_link                 | String   | False    |            | No         |             |
| ret_work_end                         | Datetime | False    |            | No         |             |
| ret_work_notes                       | String   | False    |            | No         |             |
| ret_work_notes_list                  | String   | False    |            | No         |             |
| ret_work_start                       | Datetime | False    |            | No         |             |
| ret_workflow_state                   | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## reporthomedetails

| Name                                | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| rep_sys_id                          | String   | False    |            | No         |             |
| rep_additional_groupby              | String   | False    |            | No         |             |
| rep_aggregate                       | String   | False    |            | No         |             |
| rep_aggregation_source              | String   | False    |            | No         |             |
| rep_allow_data_label_overlap        | Bool     | False    |            | No         |             |
| rep_apply_alias                     | Bool     | False    |            | No         |             |
| rep_axis_max_color                  | String   | False    |            | No         |             |
| rep_axis_max_color_link             | String   | False    |            | No         |             |
| rep_axis_min_color                  | String   | False    |            | No         |             |
| rep_axis_min_color_link             | String   | False    |            | No         |             |
| rep_bar_unstack                     | Bool     | False    |            | No         |             |
| rep_chart_background_color          | String   | False    |            | No         |             |
| rep_chart_background_color_link     | String   | False    |            | No         |             |
| rep_chart_border_color              | String   | False    |            | No         |             |
| rep_chart_border_color_link         | String   | False    |            | No         |             |
| rep_chart_border_radius             | Int      | False    |            | No         |             |
| rep_chart_border_width              | Int      | False    |            | No         |             |
| rep_chart_height                    | Int      | False    |            | No         |             |
| rep_chart_size                      | String   | False    |            | No         |             |
| rep_chart_subtitle                  | String   | False    |            | No         |             |
| rep_chart_subtitle_color            | String   | False    |            | No         |             |
| rep_chart_subtitle_color_link       | String   | False    |            | No         |             |
| rep_chart_subtitle_size             | Int      | False    |            | No         |             |
| rep_chart_subtitle_style            | String   | False    |            | No         |             |
| rep_chart_title                     | String   | False    |            | No         |             |
| rep_chart_title_color               | String   | False    |            | No         |             |
| rep_chart_title_color_link          | String   | False    |            | No         |             |
| rep_chart_title_size                | Int      | False    |            | No         |             |
| rep_chart_title_style               | String   | False    |            | No         |             |
| rep_chart_title_x_position          | Int      | False    |            | No         |             |
| rep_chart_title_y_position          | Int      | False    |            | No         |             |
| rep_chart_width                     | Int      | False    |            | No         |             |
| rep_color                           | String   | False    |            | No         |             |
| rep_color_link                      | String   | False    |            | No         |             |
| rep_color_palette                   | String   | False    |            | No         |             |
| rep_color_palette_link              | String   | False    |            | No         |             |
| rep_colors                          | String   | False    |            | No         |             |
| rep_column                          | String   | False    |            | No         |             |
| rep_compute_percent                 | String   | False    |            | No         |             |
| rep_content                         | String   | False    |            | No         |             |
| rep_created_by_user                 | String   | False    |            | No         |             |
| rep_created_by_user_link            | String   | False    |            | No         |             |
| rep_custom_chart_size               | Bool     | False    |            | No         |             |
| rep_custom_chart_title_position     | Bool     | False    |            | No         |             |
| rep_custom_config                   | String   | False    |            | No         |             |
| rep_decimal_precision               | Int      | False    |            | No         |             |
| rep_description                     | String   | False    |            | No         |             |
| rep_direction                       | String   | False    |            | No         |             |
| rep_display_column_lines            | Bool     | False    |            | No         |             |
| rep_display_grid                    | Bool     | False    |            | No         |             |
| rep_display_row_lines               | Bool     | False    |            | No         |             |
| rep_donut_width_percent             | Int      | False    |            | No         |             |
| rep_end_time                        | String   | False    |            | No         |             |
| rep_exp_report_attrs                | Bool     | False    |            | No         |             |
| rep_field                           | String   | False    |            | No         |             |
| rep_field_list                      | String   | False    |            | No         |             |
| rep_filter                          | String   | False    |            | No         |             |
| rep_from                            | Int      | False    |            | No         |             |
| rep_funnel_neck_percent             | Int      | False    |            | No         |             |
| rep_gauge_autoscale                 | Bool     | False    |            | No         |             |
| rep_group                           | String   | False    |            | No         |             |
| rep_group_link                      | String   | False    |            | No         |             |
| rep_import_table                    | String   | False    |            | No         |             |
| rep_import_table_link               | String   | False    |            | No         |             |
| rep_interval                        | String   | False    |            | No         |             |
| rep_is_published                    | Bool     | False    |            | No         |             |
| rep_is_real_time                    | Bool     | False    |            | No         |             |
| rep_is_scheduled                    | Bool     | False    |            | No         |             |
| rep_legend_align_columns            | Bool     | False    |            | No         |             |
| rep_legend_background_color         | String   | False    |            | No         |             |
| rep_legend_background_color_link    | String   | False    |            | No         |             |
| rep_legend_border_color             | String   | False    |            | No         |             |
| rep_legend_border_color_link        | String   | False    |            | No         |             |
| rep_legend_border_radius            | Int      | False    |            | No         |             |
| rep_legend_border_width             | Int      | False    |            | No         |             |
| rep_legend_horizontal_alignment     | String   | False    |            | No         |             |
| rep_legend_items_left_align         | Bool     | False    |            | No         |             |
| rep_legend_vertical_alignment       | String   | False    |            | No         |             |
| rep_list_ui_view                    | String   | False    |            | No         |             |
| rep_list_ui_view_link               | String   | False    |            | No         |             |
| rep_location_field                  | String   | False    |            | No         |             |
| rep_lower_limit                     | Int      | False    |            | No         |             |
| rep_map                             | String   | False    |            | No         |             |
| rep_map_link                        | String   | False    |            | No         |             |
| rep_map_source                      | String   | False    |            | No         |             |
| rep_map_source_link                 | String   | False    |            | No         |             |
| rep_orderby_list                    | String   | False    |            | No         |             |
| rep_other_threshold                 | Int      | False    |            | No         |             |
| rep_others                          | String   | False    |            | No         |             |
| rep_page_hdrftr                     | String   | False    |            | No         |             |
| rep_page_hdrftr_link                | String   | False    |            | No         |             |
| rep_pivot_expanded                  | Bool     | False    |            | No         |             |
| rep_report_drilldown                | String   | False    |            | No         |             |
| rep_report_drilldown_link           | String   | False    |            | No         |             |
| rep_report_source                   | String   | False    |            | No         |             |
| rep_report_source_link              | String   | False    |            | No         |             |
| rep_roles                           | String   | False    |            | No         |             |
| rep_row                             | String   | False    |            | No         |             |
| rep_sc_groupby_item_id              | String   | False    |            | No         |             |
| rep_sc_groupby_variable_id          | String   | False    |            | No         |             |
| rep_sc_stackby_item_id              | String   | False    |            | No         |             |
| rep_sc_stackby_variable_id          | String   | False    |            | No         |             |
| rep_score_color                     | String   | False    |            | No         |             |
| rep_score_color_link                | String   | False    |            | No         |             |
| rep_series_name_text                | String   | False    |            | No         |             |
| rep_set_color                       | String   | False    |            | No         |             |
| rep_show_chart_border               | Bool     | False    |            | No         |             |
| rep_show_chart_data_label           | Bool     | False    |            | No         |             |
| rep_show_chart_title                | String   | False    |            | No         |             |
| rep_show_chart_total                | Bool     | False    |            | No         |             |
| rep_show_data_label_position_middle | Bool     | False    |            | No         |             |
| rep_show_empty                      | Bool     | False    |            | No         |             |
| rep_show_geographical_label         | Bool     | False    |            | No         |             |
| rep_show_legend                     | Bool     | False    |            | No         |             |
| rep_show_legend_border              | Bool     | False    |            | No         |             |
| rep_show_marker                     | Bool     | False    |            | No         |             |
| rep_show_zero                       | Bool     | False    |            | No         |             |
| rep_source_type                     | String   | False    |            | No         |             |
| rep_start_time                      | String   | False    |            | No         |             |
| rep_style_config                    | String   | False    |            | No         |             |
| rep_sumfield                        | String   | False    |            | No         |             |
| rep_sys_class_name                  | String   | False    |            | No         |             |
| rep_sys_created_by                  | String   | False    |            | No         |             |
| rep_sys_created_on                  | Datetime | False    |            | No         |             |
| rep_sys_mod_count                   | Int      | False    |            | No         |             |
| rep_sys_name                        | String   | False    |            | No         |             |
| rep_sys_package                     | String   | False    |            | No         |             |
| rep_sys_package_link                | String   | False    |            | No         |             |
| rep_sys_policy                      | String   | False    |            | No         |             |
| rep_sys_scope                       | String   | False    |            | No         |             |
| rep_sys_scope_link                  | String   | False    |            | No         |             |
| rep_sys_tags                        | String   | False    |            | No         |             |
| rep_sys_update_name                 | String   | False    |            | No         |             |
| rep_sys_updated_by                  | String   | False    |            | No         |             |
| rep_sys_updated_on                  | Datetime | False    |            | No         |             |
| rep_table                           | String   | False    |            | No         |             |
| rep_title                           | String   | False    |            | No         |             |
| rep_title_horizontal_alignment      | String   | False    |            | No         |             |
| rep_title_vertical_alignment        | String   | False    |            | No         |             |
| rep_to                              | Int      | False    |            | No         |             |
| rep_trend_field                     | String   | False    |            | No         |             |
| rep_type                            | String   | False    |            | No         |             |
| rep_upper_limit                     | Int      | False    |            | No         |             |
| rep_use_color_heatmap               | Bool     | False    |            | No         |             |
| rep_use_null_in_trend               | Bool     | False    |            | No         |             |
| rep_user                            | String   | False    |            | No         |             |
| rep_x_axis_allow_decimals           | Bool     | False    |            | No         |             |
| rep_x_axis_display_grid             | Bool     | False    |            | No         |             |
| rep_x_axis_grid_color               | String   | False    |            | No         |             |
| rep_x_axis_grid_color_link          | String   | False    |            | No         |             |
| rep_x_axis_grid_dotted              | Bool     | False    |            | No         |             |
| rep_x_axis_grid_width               | Int      | False    |            | No         |             |
| rep_x_axis_label_bold               | Bool     | False    |            | No         |             |
| rep_x_axis_label_color              | String   | False    |            | No         |             |
| rep_x_axis_label_color_link         | String   | False    |            | No         |             |
| rep_x_axis_label_size               | Int      | False    |            | No         |             |
| rep_x_axis_label_tilt               | String   | False    |            | No         |             |
| rep_x_axis_opposite                 | Bool     | False    |            | No         |             |
| rep_x_axis_title                    | String   | False    |            | No         |             |
| rep_x_axis_title_bold               | Bool     | False    |            | No         |             |
| rep_x_axis_title_color              | String   | False    |            | No         |             |
| rep_x_axis_title_color_link         | String   | False    |            | No         |             |
| rep_x_axis_title_size               | Int      | False    |            | No         |             |
| rep_y_axis_allow_decimals           | Bool     | False    |            | No         |             |
| rep_y_axis_display_grid             | Bool     | False    |            | No         |             |
| rep_y_axis_from                     | Int      | False    |            | No         |             |
| rep_y_axis_grid_color               | String   | False    |            | No         |             |
| rep_y_axis_grid_color_link          | String   | False    |            | No         |             |
| rep_y_axis_grid_dotted              | Bool     | False    |            | No         |             |
| rep_y_axis_grid_width               | Int      | False    |            | No         |             |
| rep_y_axis_label_bold               | Bool     | False    |            | No         |             |
| rep_y_axis_label_color              | String   | False    |            | No         |             |
| rep_y_axis_label_color_link         | String   | False    |            | No         |             |
| rep_y_axis_label_size               | Int      | False    |            | No         |             |
| rep_y_axis_label_tilt               | String   | False    |            | No         |             |
| rep_y_axis_opposite                 | Bool     | False    |            | No         |             |
| rep_y_axis_title                    | String   | False    |            | No         |             |
| rep_y_axis_title_bold               | Bool     | False    |            | No         |             |
| rep_y_axis_title_color              | String   | False    |            | No         |             |
| rep_y_axis_title_color_link         | String   | False    |            | No         |             |
| rep_y_axis_title_size               | Int      | False    |            | No         |             |
| rep_y_axis_to                       | Int      | False    |            | No         |             |
| meta_sys_id                         | String   | False    |            | No         |             |
| meta_sys_class_name                 | String   | False    |            | No         |             |
| meta_sys_created_by                 | String   | False    |            | No         |             |
| meta_sys_created_on                 | Datetime | False    |            | No         |             |
| meta_sys_mod_count                  | Int      | False    |            | No         |             |
| meta_sys_name                       | String   | False    |            | No         |             |
| meta_sys_package                    | String   | False    |            | No         |             |
| meta_sys_package_link               | String   | False    |            | No         |             |
| meta_sys_policy                     | String   | False    |            | No         |             |
| meta_sys_scope                      | String   | False    |            | No         |             |
| meta_sys_scope_link                 | String   | False    |            | No         |             |
| meta_sys_tags                       | String   | False    |            | No         |             |
| meta_sys_update_name                | String   | False    |            | No         |             |
| meta_sys_updated_by                 | String   | False    |            | No         |             |
| meta_sys_updated_on                 | Datetime | False    |            | No         |             |
| stat_sys_id                         | String   | False    |            | No         |             |
| stat_average_execution_duration     | Int      | False    |            | No         |             |
| stat_number_executions_homepage     | Int      | False    |            | No         |             |
| stat_number_executions_schedule     | Int      | False    |            | No         |             |
| stat_number_executions_total        | Int      | False    |            | No         |             |
| stat_recent_avg_execution_duration  | Int      | False    |            | No         |             |
| stat_recent_number_executions       | Int      | False    |            | No         |             |
| stat_report_sys_id                  | String   | False    |            | No         |             |
| stat_report_sys_id_link             | String   | False    |            | No         |             |
| stat_sys_created_by                 | String   | False    |            | No         |             |
| stat_sys_created_on                 | Datetime | False    |            | No         |             |
| stat_sys_mod_count                  | Int      | False    |            | No         |             |
| stat_sys_tags                       | String   | False    |            | No         |             |
| stat_sys_updated_by                 | String   | False    |            | No         |             |
| stat_sys_updated_on                 | Datetime | False    |            | No         |             |
| stat_total_executions_duration      | Int      | False    |            | No         |             |
| stat_widget_sys_id                  | String   | False    |            | No         |             |
| stat_widget_sys_id_link             | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## sccategory

| Name                           | Type     | ReadOnly | References | FilterOnly | Description                                                          |
| ------------------------------ | -------- | -------- | ---------- | ---------- | -------------------------------------------------------------------- |
| show_in_cms                    | String   | False    |            | No         | The show_in_cms column for the table sc_category.                    |
| header_icon                    | String   | False    |            | No         | The header_icon column for the table sc_category.                    |
| module                         | String   | False    |            | No         | The module column for the table sc_category.                         |
| roles                          | String   | False    |            | No         | The roles column for the table sc_category.                          |
| mobile_subcategory_render_type | String   | False    |            | No         | The mobile_subcategory_render_type column for the table sc_category. |
| mobile_picture                 | String   | False    |            | No         | The mobile_picture column for the table sc_category.                 |
| order                          | String   | False    |            | No         | The order column for the table sc_category.                          |
| description                    | String   | False    |            | No         | The description column for the table sc_category.                    |
| image                          | String   | False    |            | No         | The image column for the table sc_category.                          |
| parent                         | String   | False    |            | No         | The parent column for the table sc_category.                         |
| icon                           | String   | False    |            | No         | The icon column for the table sc_category.                           |
| homepage_renderer              | String   | False    |            | No         | The homepage_renderer column for the table sc_category.              |
| active                         | String   | False    |            | No         | The active column for the table sc_category.                         |
| mobile_hide_description        | String   | False    |            | No         | The mobile_hide_description column for the table sc_category.        |
| homepage_image                 | String   | False    |            | No         | The homepage_image column for the table sc_category.                 |
| entitlement_script             | String   | False    |            | No         | The entitlement_script column for the table sc_category.             |
| sys_id [KEY]                   | String   | False    |            | No         | The sys_id column for the table sc_category.                         |
| title                          | String   | False    |            | No         | The title column for the table sc_category.                          |
| sc_catalog                     | String   | False    |            | No         | The sc_catalog column for the table sc_category.                     |
| location                       | String   | False    |            | No         | The location column for the table sc_category.                       |
| sys_policy                     | String   | False    |            | No         | The sys_policy column for the table sc_category.                     |
| sys_replace_on_upgrade         | String   | False    |            | No         | The sys_replace_on_upgrade column for the table sc_category.         |
| sys_customer_update            | String   | False    |            | No         | The sys_customer_update column for the table sc_category.            |
| sys_scope                      | String   | False    |            | No         | The sys_scope column for the table sc_category.                      |
| sys_package                    | String   | False    |            | No         | The sys_package column for the table sc_category.                    |
| sys_updated_on                 | Datetime | False    |            | No         | The sys_updated_on column for the table sc_category.                 |
| sys_created_on                 | Datetime | False    |            | No         | The sys_created_on column for the table sc_category.                 |
| sys_name                       | String   | False    |            | No         | The sys_name column for the table sc_category.                       |
| sys_updated_by                 | String   | False    |            | No         | The sys_updated_by column for the table sc_category.                 |
| sys_created_by                 | String   | False    |            | No         | The sys_created_by column for the table sc_category.                 |
| sys_class_name                 | String   | False    |            | No         | The sys_class_name column for the table sc_category.                 |
| sys_mod_count                  | String   | False    |            | No         | The sys_mod_count column for the table sc_category.                  |
| sys_update_name                | String   | False    |            | No         | The sys_update_name column for the table sc_category.                |

[Return to Top](#objects-supported)

## sccatitem

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                  |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------ |
| category               | String   | False    |            | No         | The category column for the table sc_cat_item.               |
| model                  | String   | False    |            | No         | The model column for the table sc_cat_item.                  |
| mobile_picture_type    | String   | False    |            | No         | The mobile_picture_type column for the table sc_cat_item.    |
| no_search              | String   | False    |            | No         | The no_search column for the table sc_cat_item.              |
| billable               | String   | False    |            | No         | The billable column for the table sc_cat_item.               |
| group                  | String   | False    |            | No         | The group column for the table sc_cat_item.                  |
| picture                | String   | False    |            | No         | The picture column for the table sc_cat_item.                |
| no_order_now           | String   | False    |            | No         | The no_order_now column for the table sc_cat_item.           |
| price                  | String   | False    |            | No         | The price column for the table sc_cat_item.                  |
| meta                   | String   | False    |            | No         | The meta column for the table sc_cat_item.                   |
| roles                  | String   | False    |            | No         | The roles column for the table sc_cat_item.                  |
| start_closed           | String   | False    |            | No         | The start_closed column for the table sc_cat_item.           |
| short_description      | String   | False    |            | No         | The short_description column for the table sc_cat_item.      |
| template               | String   | False    |            | No         | The template column for the table sc_cat_item.               |
| icon                   | String   | False    |            | No         | The icon column for the table sc_cat_item.                   |
| use_sc_layout          | String   | False    |            | No         | The use_sc_layout column for the table sc_cat_item.          |
| omit_price             | String   | False    |            | No         | The omit_price column for the table sc_cat_item.             |
| vendor                 | String   | False    |            | No         | The vendor column for the table sc_cat_item.                 |
| list_price             | String   | False    |            | No         | The list_price column for the table sc_cat_item.             |
| visible_standalone     | String   | False    |            | No         | The visible_standalone column for the table sc_cat_item.     |
| recurring_frequency    | String   | False    |            | No         | The recurring_frequency column for the table sc_cat_item.    |
| entitlement_script     | String   | False    |            | No         | The entitlement_script column for the table sc_cat_item.     |
| cost                   | String   | False    |            | No         | The cost column for the table sc_cat_item.                   |
| workflow               | String   | False    |            | No         | The workflow column for the table sc_cat_item.               |
| custom_cart            | String   | False    |            | No         | The custom_cart column for the table sc_cat_item.            |
| sc_ic_item_staging     | String   | False    |            | No         | The sc_ic_item_staging column for the table sc_cat_item.     |
| image                  | String   | False    |            | No         | The image column for the table sc_cat_item.                  |
| delivery_time          | Datetime | False    |            | No         | The delivery_time column for the table sc_cat_item.          |
| mobile_picture         | String   | False    |            | No         | The mobile_picture column for the table sc_cat_item.         |
| no_order               | String   | False    |            | No         | The no_order column for the table sc_cat_item.               |
| ignore_price           | String   | False    |            | No         | The ignore_price column for the table sc_cat_item.           |
| location               | String   | False    |            | No         | The location column for the table sc_cat_item.               |
| delivery_plan          | String   | False    |            | No         | The delivery_plan column for the table sc_cat_item.          |
| no_proceed_checkout    | String   | False    |            | No         | The no_proceed_checkout column for the table sc_cat_item.    |
| name                   | String   | False    |            | No         | The name column for the table sc_cat_item.                   |
| description            | String   | False    |            | No         | The description column for the table sc_cat_item.            |
| active                 | String   | False    |            | No         | The active column for the table sc_cat_item.                 |
| order                  | String   | False    |            | No         | The order column for the table sc_cat_item.                  |
| sc_catalogs            | String   | False    |            | No         | The sc_catalogs column for the table sc_cat_item.            |
| type                   | String   | False    |            | No         | The type column for the table sc_cat_item.                   |
| mobile_hide_price      | String   | False    |            | No         | The mobile_hide_price column for the table sc_cat_item.      |
| no_cart                | String   | False    |            | No         | The no_cart column for the table sc_cat_item.                |
| visible_guide          | String   | False    |            | No         | The visible_guide column for the table sc_cat_item.          |
| ordered_item_link      | String   | False    |            | No         | The ordered_item_link column for the table sc_cat_item.      |
| visible_bundle         | String   | False    |            | No         | The visible_bundle column for the table sc_cat_item.         |
| recurring_price        | String   | False    |            | No         | The recurring_price column for the table sc_cat_item.        |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table sc_cat_item.                 |
| delivery_plan_script   | String   | False    |            | No         | The delivery_plan_script column for the table sc_cat_item.   |
| preview                | String   | False    |            | No         | The preview column for the table sc_cat_item.                |
| sc_ic_version          | String   | False    |            | No         | The sc_ic_version column for the table sc_cat_item.          |
| no_quantity            | String   | False    |            | No         | The no_quantity column for the table sc_cat_item.            |
| availability           | String   | False    |            | No         | The availability column for the table sc_cat_item.           |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table sc_cat_item.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table sc_cat_item. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table sc_cat_item.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table sc_cat_item.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table sc_cat_item.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table sc_cat_item.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table sc_cat_item.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table sc_cat_item.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table sc_cat_item.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table sc_cat_item.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table sc_cat_item.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table sc_cat_item.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table sc_cat_item.        |

[Return to Top](#objects-supported)

## screquestmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| scr_sys_id                   | String   | False    |            | No         |             |
| scr_active                   | Bool     | False    |            | No         |             |
| scr_activity_due             | Datetime | False    |            | No         |             |
| scr_additional_assignee_list | String   | False    |            | No         |             |
| scr_approval                 | String   | False    |            | No         |             |
| scr_approval_history         | String   | False    |            | No         |             |
| scr_approval_set             | Datetime | False    |            | No         |             |
| scr_assigned_to              | String   | False    |            | No         |             |
| scr_assigned_to_link         | String   | False    |            | No         |             |
| scr_assignment_group         | String   | False    |            | No         |             |
| scr_assignment_group_link    | String   | False    |            | No         |             |
| scr_business_duration        | Long     | False    |            | No         |             |
| scr_business_service         | String   | False    |            | No         |             |
| scr_business_service_link    | String   | False    |            | No         |             |
| scr_calendar_duration        | Long     | False    |            | No         |             |
| scr_calendar_stc             | Int      | False    |            | No         |             |
| scr_close_notes              | String   | False    |            | No         |             |
| scr_closed_at                | Datetime | False    |            | No         |             |
| scr_closed_by                | String   | False    |            | No         |             |
| scr_closed_by_link           | String   | False    |            | No         |             |
| scr_cmdb_ci                  | String   | False    |            | No         |             |
| scr_cmdb_ci_link             | String   | False    |            | No         |             |
| scr_comments                 | String   | False    |            | No         |             |
| scr_comments_and_work_notes  | String   | False    |            | No         |             |
| scr_company                  | String   | False    |            | No         |             |
| scr_company_link             | String   | False    |            | No         |             |
| scr_contact_type             | String   | False    |            | No         |             |
| scr_correlation_display      | String   | False    |            | No         |             |
| scr_correlation_id           | String   | False    |            | No         |             |
| scr_delivery_address         | String   | False    |            | No         |             |
| scr_delivery_plan            | String   | False    |            | No         |             |
| scr_delivery_plan_link       | String   | False    |            | No         |             |
| scr_delivery_task            | String   | False    |            | No         |             |
| scr_delivery_task_link       | String   | False    |            | No         |             |
| scr_description              | String   | False    |            | No         |             |
| scr_due_date                 | Datetime | False    |            | No         |             |
| scr_escalation               | Int      | False    |            | No         |             |
| scr_expected_start           | Datetime | False    |            | No         |             |
| scr_follow_up                | Datetime | False    |            | No         |             |
| scr_group_list               | String   | False    |            | No         |             |
| scr_impact                   | Int      | False    |            | No         |             |
| scr_knowledge                | Bool     | False    |            | No         |             |
| scr_location                 | String   | False    |            | No         |             |
| scr_location_link            | String   | False    |            | No         |             |
| scr_made_sla                 | Bool     | False    |            | No         |             |
| scr_number                   | String   | False    |            | No         |             |
| scr_opened_at                | Datetime | False    |            | No         |             |
| scr_opened_by                | String   | False    |            | No         |             |
| scr_opened_by_link           | String   | False    |            | No         |             |
| scr_order                    | Int      | False    |            | No         |             |
| scr_parent                   | String   | False    |            | No         |             |
| scr_parent_interaction       | String   | False    |            | No         |             |
| scr_parent_interaction_link  | String   | False    |            | No         |             |
| scr_parent_link              | String   | False    |            | No         |             |
| scr_price                    | Decimal  | False    |            | No         |             |
| scr_priority                 | Int      | False    |            | No         |             |
| scr_reassignment_count       | Int      | False    |            | No         |             |
| scr_rejection_goto           | String   | False    |            | No         |             |
| scr_rejection_goto_link      | String   | False    |            | No         |             |
| scr_request_state            | String   | False    |            | No         |             |
| scr_requested_date           | Date     | False    |            | No         |             |
| scr_requested_for            | String   | False    |            | No         |             |
| scr_requested_for_link       | String   | False    |            | No         |             |
| scr_route_reason             | Int      | False    |            | No         |             |
| scr_service_offering         | String   | False    |            | No         |             |
| scr_service_offering_link    | String   | False    |            | No         |             |
| scr_short_description        | String   | False    |            | No         |             |
| scr_sla_due                  | Datetime | False    |            | No         |             |
| scr_special_instructions     | String   | False    |            | No         |             |
| scr_stage                    | String   | False    |            | No         |             |
| scr_state                    | Int      | False    |            | No         |             |
| scr_sys_class_name           | String   | False    |            | No         |             |
| scr_sys_created_by           | String   | False    |            | No         |             |
| scr_sys_created_on           | Datetime | False    |            | No         |             |
| scr_sys_domain               | String   | False    |            | No         |             |
| scr_sys_domain_path          | String   | False    |            | No         |             |
| scr_sys_mod_count            | Int      | False    |            | No         |             |
| scr_sys_tags                 | String   | False    |            | No         |             |
| scr_sys_updated_by           | String   | False    |            | No         |             |
| scr_sys_updated_on           | Datetime | False    |            | No         |             |
| scr_task_effective_number    | String   | False    |            | No         |             |
| scr_time_worked              | String   | False    |            | No         |             |
| scr_u_comments               | String   | False    |            | No         |             |
| scr_u_some_test_field        | String   | False    |            | No         |             |
| scr_universal_request        | String   | False    |            | No         |             |
| scr_universal_request_link   | String   | False    |            | No         |             |
| scr_upon_approval            | String   | False    |            | No         |             |
| scr_upon_reject              | String   | False    |            | No         |             |
| scr_urgency                  | Int      | False    |            | No         |             |
| scr_user_input               | String   | False    |            | No         |             |
| scr_variables                | String   | False    |            | No         |             |
| scr_watch_list               | String   | False    |            | No         |             |
| scr_wf_activity              | String   | False    |            | No         |             |
| scr_wf_activity_link         | String   | False    |            | No         |             |
| scr_work_end                 | Datetime | False    |            | No         |             |
| scr_work_notes               | String   | False    |            | No         |             |
| scr_work_notes_list          | String   | False    |            | No         |             |
| scr_work_start               | Datetime | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## screquestsla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| scr_sys_id                           | String   | False    |            | No         |             |
| scr_active                           | Bool     | False    |            | No         |             |
| scr_activity_due                     | Datetime | False    |            | No         |             |
| scr_additional_assignee_list         | String   | False    |            | No         |             |
| scr_approval                         | String   | False    |            | No         |             |
| scr_approval_history                 | String   | False    |            | No         |             |
| scr_approval_set                     | Datetime | False    |            | No         |             |
| scr_assigned_to                      | String   | False    |            | No         |             |
| scr_assigned_to_link                 | String   | False    |            | No         |             |
| scr_assignment_group                 | String   | False    |            | No         |             |
| scr_assignment_group_link            | String   | False    |            | No         |             |
| scr_business_duration                | Long     | False    |            | No         |             |
| scr_business_service                 | String   | False    |            | No         |             |
| scr_business_service_link            | String   | False    |            | No         |             |
| scr_calendar_duration                | Long     | False    |            | No         |             |
| scr_calendar_stc                     | Int      | False    |            | No         |             |
| scr_close_notes                      | String   | False    |            | No         |             |
| scr_closed_at                        | Datetime | False    |            | No         |             |
| scr_closed_by                        | String   | False    |            | No         |             |
| scr_closed_by_link                   | String   | False    |            | No         |             |
| scr_cmdb_ci                          | String   | False    |            | No         |             |
| scr_cmdb_ci_link                     | String   | False    |            | No         |             |
| scr_comments                         | String   | False    |            | No         |             |
| scr_comments_and_work_notes          | String   | False    |            | No         |             |
| scr_company                          | String   | False    |            | No         |             |
| scr_company_link                     | String   | False    |            | No         |             |
| scr_contact_type                     | String   | False    |            | No         |             |
| scr_correlation_display              | String   | False    |            | No         |             |
| scr_correlation_id                   | String   | False    |            | No         |             |
| scr_delivery_address                 | String   | False    |            | No         |             |
| scr_delivery_plan                    | String   | False    |            | No         |             |
| scr_delivery_plan_link               | String   | False    |            | No         |             |
| scr_delivery_task                    | String   | False    |            | No         |             |
| scr_delivery_task_link               | String   | False    |            | No         |             |
| scr_description                      | String   | False    |            | No         |             |
| scr_due_date                         | Datetime | False    |            | No         |             |
| scr_escalation                       | Int      | False    |            | No         |             |
| scr_expected_start                   | Datetime | False    |            | No         |             |
| scr_follow_up                        | Datetime | False    |            | No         |             |
| scr_group_list                       | String   | False    |            | No         |             |
| scr_impact                           | Int      | False    |            | No         |             |
| scr_knowledge                        | Bool     | False    |            | No         |             |
| scr_location                         | String   | False    |            | No         |             |
| scr_location_link                    | String   | False    |            | No         |             |
| scr_made_sla                         | Bool     | False    |            | No         |             |
| scr_number                           | String   | False    |            | No         |             |
| scr_opened_at                        | Datetime | False    |            | No         |             |
| scr_opened_by                        | String   | False    |            | No         |             |
| scr_opened_by_link                   | String   | False    |            | No         |             |
| scr_order                            | Int      | False    |            | No         |             |
| scr_parent                           | String   | False    |            | No         |             |
| scr_parent_interaction               | String   | False    |            | No         |             |
| scr_parent_interaction_link          | String   | False    |            | No         |             |
| scr_parent_link                      | String   | False    |            | No         |             |
| scr_price                            | Decimal  | False    |            | No         |             |
| scr_priority                         | Int      | False    |            | No         |             |
| scr_reassignment_count               | Int      | False    |            | No         |             |
| scr_rejection_goto                   | String   | False    |            | No         |             |
| scr_rejection_goto_link              | String   | False    |            | No         |             |
| scr_request_state                    | String   | False    |            | No         |             |
| scr_requested_date                   | Date     | False    |            | No         |             |
| scr_requested_for                    | String   | False    |            | No         |             |
| scr_requested_for_link               | String   | False    |            | No         |             |
| scr_route_reason                     | Int      | False    |            | No         |             |
| scr_service_offering                 | String   | False    |            | No         |             |
| scr_service_offering_link            | String   | False    |            | No         |             |
| scr_short_description                | String   | False    |            | No         |             |
| scr_sla_due                          | Datetime | False    |            | No         |             |
| scr_special_instructions             | String   | False    |            | No         |             |
| scr_stage                            | String   | False    |            | No         |             |
| scr_state                            | Int      | False    |            | No         |             |
| scr_sys_class_name                   | String   | False    |            | No         |             |
| scr_sys_created_by                   | String   | False    |            | No         |             |
| scr_sys_created_on                   | Datetime | False    |            | No         |             |
| scr_sys_domain                       | String   | False    |            | No         |             |
| scr_sys_domain_path                  | String   | False    |            | No         |             |
| scr_sys_mod_count                    | Int      | False    |            | No         |             |
| scr_sys_tags                         | String   | False    |            | No         |             |
| scr_sys_updated_by                   | String   | False    |            | No         |             |
| scr_sys_updated_on                   | Datetime | False    |            | No         |             |
| scr_task_effective_number            | String   | False    |            | No         |             |
| scr_time_worked                      | String   | False    |            | No         |             |
| scr_u_comments                       | String   | False    |            | No         |             |
| scr_u_some_test_field                | String   | False    |            | No         |             |
| scr_universal_request                | String   | False    |            | No         |             |
| scr_universal_request_link           | String   | False    |            | No         |             |
| scr_upon_approval                    | String   | False    |            | No         |             |
| scr_upon_reject                      | String   | False    |            | No         |             |
| scr_urgency                          | Int      | False    |            | No         |             |
| scr_user_input                       | String   | False    |            | No         |             |
| scr_variables                        | String   | False    |            | No         |             |
| scr_watch_list                       | String   | False    |            | No         |             |
| scr_wf_activity                      | String   | False    |            | No         |             |
| scr_wf_activity_link                 | String   | False    |            | No         |             |
| scr_work_end                         | Datetime | False    |            | No         |             |
| scr_work_notes                       | String   | False    |            | No         |             |
| scr_work_notes_list                  | String   | False    |            | No         |             |
| scr_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## screqitemmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| sci_sys_id                   | String   | False    |            | No         |             |
| sci_active                   | Bool     | False    |            | No         |             |
| sci_activity_due             | Datetime | False    |            | No         |             |
| sci_additional_assignee_list | String   | False    |            | No         |             |
| sci_approval                 | String   | False    |            | No         |             |
| sci_approval_history         | String   | False    |            | No         |             |
| sci_approval_set             | Datetime | False    |            | No         |             |
| sci_assigned_to              | String   | False    |            | No         |             |
| sci_assigned_to_link         | String   | False    |            | No         |             |
| sci_assignment_group         | String   | False    |            | No         |             |
| sci_assignment_group_link    | String   | False    |            | No         |             |
| sci_backordered              | Bool     | False    |            | No         |             |
| sci_billable                 | Bool     | False    |            | No         |             |
| sci_business_duration        | Long     | False    |            | No         |             |
| sci_business_service         | String   | False    |            | No         |             |
| sci_business_service_link    | String   | False    |            | No         |             |
| sci_calendar_duration        | Long     | False    |            | No         |             |
| sci_cat_item                 | String   | False    |            | No         |             |
| sci_cat_item_link            | String   | False    |            | No         |             |
| sci_close_notes              | String   | False    |            | No         |             |
| sci_closed_at                | Datetime | False    |            | No         |             |
| sci_closed_by                | String   | False    |            | No         |             |
| sci_closed_by_link           | String   | False    |            | No         |             |
| sci_cmdb_ci                  | String   | False    |            | No         |             |
| sci_cmdb_ci_link             | String   | False    |            | No         |             |
| sci_comments                 | String   | False    |            | No         |             |
| sci_comments_and_work_notes  | String   | False    |            | No         |             |
| sci_company                  | String   | False    |            | No         |             |
| sci_company_link             | String   | False    |            | No         |             |
| sci_configuration_item       | String   | False    |            | No         |             |
| sci_configuration_item_link  | String   | False    |            | No         |             |
| sci_contact_type             | String   | False    |            | No         |             |
| sci_context                  | String   | False    |            | No         |             |
| sci_context_link             | String   | False    |            | No         |             |
| sci_correlation_display      | String   | False    |            | No         |             |
| sci_correlation_id           | String   | False    |            | No         |             |
| sci_delivery_plan            | String   | False    |            | No         |             |
| sci_delivery_plan_link       | String   | False    |            | No         |             |
| sci_delivery_task            | String   | False    |            | No         |             |
| sci_delivery_task_link       | String   | False    |            | No         |             |
| sci_description              | String   | False    |            | No         |             |
| sci_due_date                 | Datetime | False    |            | No         |             |
| sci_escalation               | Int      | False    |            | No         |             |
| sci_estimated_delivery       | Datetime | False    |            | No         |             |
| sci_expected_start           | Datetime | False    |            | No         |             |
| sci_flow_context             | String   | False    |            | No         |             |
| sci_flow_context_link        | String   | False    |            | No         |             |
| sci_follow_up                | Datetime | False    |            | No         |             |
| sci_group_list               | String   | False    |            | No         |             |
| sci_impact                   | Int      | False    |            | No         |             |
| sci_knowledge                | Bool     | False    |            | No         |             |
| sci_location                 | String   | False    |            | No         |             |
| sci_location_link            | String   | False    |            | No         |             |
| sci_made_sla                 | Bool     | False    |            | No         |             |
| sci_number                   | String   | False    |            | No         |             |
| sci_opened_at                | Datetime | False    |            | No         |             |
| sci_opened_by                | String   | False    |            | No         |             |
| sci_opened_by_link           | String   | False    |            | No         |             |
| sci_order                    | Int      | False    |            | No         |             |
| sci_order_guide              | String   | False    |            | No         |             |
| sci_order_guide_link         | String   | False    |            | No         |             |
| sci_parent                   | String   | False    |            | No         |             |
| sci_parent_link              | String   | False    |            | No         |             |
| sci_price                    | Decimal  | False    |            | No         |             |
| sci_priority                 | Int      | False    |            | No         |             |
| sci_quantity                 | Int      | False    |            | No         |             |
| sci_reassignment_count       | Int      | False    |            | No         |             |
| sci_recurring_frequency      | String   | False    |            | No         |             |
| sci_recurring_price          | Decimal  | False    |            | No         |             |
| sci_rejection_goto           | String   | False    |            | No         |             |
| sci_rejection_goto_link      | String   | False    |            | No         |             |
| sci_request                  | String   | False    |            | No         |             |
| sci_request_link             | String   | False    |            | No         |             |
| sci_requested_for            | String   | False    |            | No         |             |
| sci_requested_for_link       | String   | False    |            | No         |             |
| sci_route_reason             | Int      | False    |            | No         |             |
| sci_sc_catalog               | String   | False    |            | No         |             |
| sci_sc_catalog_link          | String   | False    |            | No         |             |
| sci_service_offering         | String   | False    |            | No         |             |
| sci_service_offering_link    | String   | False    |            | No         |             |
| sci_short_description        | String   | False    |            | No         |             |
| sci_sla_due                  | Datetime | False    |            | No         |             |
| sci_stage                    | String   | False    |            | No         |             |
| sci_state                    | Int      | False    |            | No         |             |
| sci_sys_class_name           | String   | False    |            | No         |             |
| sci_sys_created_by           | String   | False    |            | No         |             |
| sci_sys_created_on           | Datetime | False    |            | No         |             |
| sci_sys_domain               | String   | False    |            | No         |             |
| sci_sys_domain_path          | String   | False    |            | No         |             |
| sci_sys_mod_count            | Int      | False    |            | No         |             |
| sci_sys_tags                 | String   | False    |            | No         |             |
| sci_sys_updated_by           | String   | False    |            | No         |             |
| sci_sys_updated_on           | Datetime | False    |            | No         |             |
| sci_task_effective_number    | String   | False    |            | No         |             |
| sci_time_worked              | String   | False    |            | No         |             |
| sci_u_comments               | String   | False    |            | No         |             |
| sci_u_some_test_field        | String   | False    |            | No         |             |
| sci_universal_request        | String   | False    |            | No         |             |
| sci_universal_request_link   | String   | False    |            | No         |             |
| sci_upon_approval            | String   | False    |            | No         |             |
| sci_upon_reject              | String   | False    |            | No         |             |
| sci_urgency                  | Int      | False    |            | No         |             |
| sci_user_input               | String   | False    |            | No         |             |
| sci_variables                | String   | False    |            | No         |             |
| sci_watch_list               | String   | False    |            | No         |             |
| sci_wf_activity              | String   | False    |            | No         |             |
| sci_wf_activity_link         | String   | False    |            | No         |             |
| sci_work_end                 | Datetime | False    |            | No         |             |
| sci_work_notes               | String   | False    |            | No         |             |
| sci_work_notes_list          | String   | False    |            | No         |             |
| sci_work_start               | Datetime | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## screqitemsla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| sci_sys_id                           | String   | False    |            | No         |             |
| sci_active                           | Bool     | False    |            | No         |             |
| sci_activity_due                     | Datetime | False    |            | No         |             |
| sci_additional_assignee_list         | String   | False    |            | No         |             |
| sci_approval                         | String   | False    |            | No         |             |
| sci_approval_history                 | String   | False    |            | No         |             |
| sci_approval_set                     | Datetime | False    |            | No         |             |
| sci_assigned_to                      | String   | False    |            | No         |             |
| sci_assigned_to_link                 | String   | False    |            | No         |             |
| sci_assignment_group                 | String   | False    |            | No         |             |
| sci_assignment_group_link            | String   | False    |            | No         |             |
| sci_backordered                      | Bool     | False    |            | No         |             |
| sci_billable                         | Bool     | False    |            | No         |             |
| sci_business_duration                | Long     | False    |            | No         |             |
| sci_business_service                 | String   | False    |            | No         |             |
| sci_business_service_link            | String   | False    |            | No         |             |
| sci_calendar_duration                | Long     | False    |            | No         |             |
| sci_cat_item                         | String   | False    |            | No         |             |
| sci_cat_item_link                    | String   | False    |            | No         |             |
| sci_close_notes                      | String   | False    |            | No         |             |
| sci_closed_at                        | Datetime | False    |            | No         |             |
| sci_closed_by                        | String   | False    |            | No         |             |
| sci_closed_by_link                   | String   | False    |            | No         |             |
| sci_cmdb_ci                          | String   | False    |            | No         |             |
| sci_cmdb_ci_link                     | String   | False    |            | No         |             |
| sci_comments                         | String   | False    |            | No         |             |
| sci_comments_and_work_notes          | String   | False    |            | No         |             |
| sci_company                          | String   | False    |            | No         |             |
| sci_company_link                     | String   | False    |            | No         |             |
| sci_configuration_item               | String   | False    |            | No         |             |
| sci_configuration_item_link          | String   | False    |            | No         |             |
| sci_contact_type                     | String   | False    |            | No         |             |
| sci_context                          | String   | False    |            | No         |             |
| sci_context_link                     | String   | False    |            | No         |             |
| sci_correlation_display              | String   | False    |            | No         |             |
| sci_correlation_id                   | String   | False    |            | No         |             |
| sci_delivery_plan                    | String   | False    |            | No         |             |
| sci_delivery_plan_link               | String   | False    |            | No         |             |
| sci_delivery_task                    | String   | False    |            | No         |             |
| sci_delivery_task_link               | String   | False    |            | No         |             |
| sci_description                      | String   | False    |            | No         |             |
| sci_due_date                         | Datetime | False    |            | No         |             |
| sci_escalation                       | Int      | False    |            | No         |             |
| sci_estimated_delivery               | Datetime | False    |            | No         |             |
| sci_expected_start                   | Datetime | False    |            | No         |             |
| sci_flow_context                     | String   | False    |            | No         |             |
| sci_flow_context_link                | String   | False    |            | No         |             |
| sci_follow_up                        | Datetime | False    |            | No         |             |
| sci_group_list                       | String   | False    |            | No         |             |
| sci_impact                           | Int      | False    |            | No         |             |
| sci_knowledge                        | Bool     | False    |            | No         |             |
| sci_location                         | String   | False    |            | No         |             |
| sci_location_link                    | String   | False    |            | No         |             |
| sci_made_sla                         | Bool     | False    |            | No         |             |
| sci_number                           | String   | False    |            | No         |             |
| sci_opened_at                        | Datetime | False    |            | No         |             |
| sci_opened_by                        | String   | False    |            | No         |             |
| sci_opened_by_link                   | String   | False    |            | No         |             |
| sci_order                            | Int      | False    |            | No         |             |
| sci_order_guide                      | String   | False    |            | No         |             |
| sci_order_guide_link                 | String   | False    |            | No         |             |
| sci_parent                           | String   | False    |            | No         |             |
| sci_parent_link                      | String   | False    |            | No         |             |
| sci_price                            | Decimal  | False    |            | No         |             |
| sci_priority                         | Int      | False    |            | No         |             |
| sci_quantity                         | Int      | False    |            | No         |             |
| sci_reassignment_count               | Int      | False    |            | No         |             |
| sci_recurring_frequency              | String   | False    |            | No         |             |
| sci_recurring_price                  | Decimal  | False    |            | No         |             |
| sci_rejection_goto                   | String   | False    |            | No         |             |
| sci_rejection_goto_link              | String   | False    |            | No         |             |
| sci_request                          | String   | False    |            | No         |             |
| sci_request_link                     | String   | False    |            | No         |             |
| sci_requested_for                    | String   | False    |            | No         |             |
| sci_requested_for_link               | String   | False    |            | No         |             |
| sci_route_reason                     | Int      | False    |            | No         |             |
| sci_sc_catalog                       | String   | False    |            | No         |             |
| sci_sc_catalog_link                  | String   | False    |            | No         |             |
| sci_service_offering                 | String   | False    |            | No         |             |
| sci_service_offering_link            | String   | False    |            | No         |             |
| sci_short_description                | String   | False    |            | No         |             |
| sci_sla_due                          | Datetime | False    |            | No         |             |
| sci_stage                            | String   | False    |            | No         |             |
| sci_state                            | Int      | False    |            | No         |             |
| sci_sys_class_name                   | String   | False    |            | No         |             |
| sci_sys_created_by                   | String   | False    |            | No         |             |
| sci_sys_created_on                   | Datetime | False    |            | No         |             |
| sci_sys_domain                       | String   | False    |            | No         |             |
| sci_sys_domain_path                  | String   | False    |            | No         |             |
| sci_sys_mod_count                    | Int      | False    |            | No         |             |
| sci_sys_tags                         | String   | False    |            | No         |             |
| sci_sys_updated_by                   | String   | False    |            | No         |             |
| sci_sys_updated_on                   | Datetime | False    |            | No         |             |
| sci_task_effective_number            | String   | False    |            | No         |             |
| sci_time_worked                      | String   | False    |            | No         |             |
| sci_u_comments                       | String   | False    |            | No         |             |
| sci_u_some_test_field                | String   | False    |            | No         |             |
| sci_universal_request                | String   | False    |            | No         |             |
| sci_universal_request_link           | String   | False    |            | No         |             |
| sci_upon_approval                    | String   | False    |            | No         |             |
| sci_upon_reject                      | String   | False    |            | No         |             |
| sci_urgency                          | Int      | False    |            | No         |             |
| sci_user_input                       | String   | False    |            | No         |             |
| sci_variables                        | String   | False    |            | No         |             |
| sci_watch_list                       | String   | False    |            | No         |             |
| sci_wf_activity                      | String   | False    |            | No         |             |
| sci_wf_activity_link                 | String   | False    |            | No         |             |
| sci_work_end                         | Datetime | False    |            | No         |             |
| sci_work_notes                       | String   | False    |            | No         |             |
| sci_work_notes_list                  | String   | False    |            | No         |             |
| sci_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## sctaskmetric

| Name                         | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| sct_sys_id                   | String   | False    |            | No         |             |
| sct_active                   | Bool     | False    |            | No         |             |
| sct_activity_due             | Datetime | False    |            | No         |             |
| sct_additional_assignee_list | String   | False    |            | No         |             |
| sct_approval                 | String   | False    |            | No         |             |
| sct_approval_history         | String   | False    |            | No         |             |
| sct_approval_set             | Datetime | False    |            | No         |             |
| sct_assigned_to              | String   | False    |            | No         |             |
| sct_assigned_to_link         | String   | False    |            | No         |             |
| sct_assignment_group         | String   | False    |            | No         |             |
| sct_assignment_group_link    | String   | False    |            | No         |             |
| sct_business_duration        | Long     | False    |            | No         |             |
| sct_business_service         | String   | False    |            | No         |             |
| sct_business_service_link    | String   | False    |            | No         |             |
| sct_calendar_duration        | Long     | False    |            | No         |             |
| sct_calendar_stc             | Int      | False    |            | No         |             |
| sct_close_notes              | String   | False    |            | No         |             |
| sct_closed_at                | Datetime | False    |            | No         |             |
| sct_closed_by                | String   | False    |            | No         |             |
| sct_closed_by_link           | String   | False    |            | No         |             |
| sct_cmdb_ci                  | String   | False    |            | No         |             |
| sct_cmdb_ci_link             | String   | False    |            | No         |             |
| sct_comments                 | String   | False    |            | No         |             |
| sct_comments_and_work_notes  | String   | False    |            | No         |             |
| sct_company                  | String   | False    |            | No         |             |
| sct_company_link             | String   | False    |            | No         |             |
| sct_contact_type             | String   | False    |            | No         |             |
| sct_correlation_display      | String   | False    |            | No         |             |
| sct_correlation_id           | String   | False    |            | No         |             |
| sct_delivery_plan            | String   | False    |            | No         |             |
| sct_delivery_plan_link       | String   | False    |            | No         |             |
| sct_delivery_task            | String   | False    |            | No         |             |
| sct_delivery_task_link       | String   | False    |            | No         |             |
| sct_description              | String   | False    |            | No         |             |
| sct_due_date                 | Datetime | False    |            | No         |             |
| sct_escalation               | Int      | False    |            | No         |             |
| sct_expected_start           | Datetime | False    |            | No         |             |
| sct_follow_up                | Datetime | False    |            | No         |             |
| sct_group_list               | String   | False    |            | No         |             |
| sct_impact                   | Int      | False    |            | No         |             |
| sct_knowledge                | Bool     | False    |            | No         |             |
| sct_location                 | String   | False    |            | No         |             |
| sct_location_link            | String   | False    |            | No         |             |
| sct_made_sla                 | Bool     | False    |            | No         |             |
| sct_number                   | String   | False    |            | No         |             |
| sct_opened_at                | Datetime | False    |            | No         |             |
| sct_opened_by                | String   | False    |            | No         |             |
| sct_opened_by_link           | String   | False    |            | No         |             |
| sct_order                    | Int      | False    |            | No         |             |
| sct_parent                   | String   | False    |            | No         |             |
| sct_parent_link              | String   | False    |            | No         |             |
| sct_priority                 | Int      | False    |            | No         |             |
| sct_reassignment_count       | Int      | False    |            | No         |             |
| sct_rejection_goto           | String   | False    |            | No         |             |
| sct_rejection_goto_link      | String   | False    |            | No         |             |
| sct_request                  | String   | False    |            | No         |             |
| sct_request_item             | String   | False    |            | No         |             |
| sct_request_item_link        | String   | False    |            | No         |             |
| sct_request_link             | String   | False    |            | No         |             |
| sct_route_reason             | Int      | False    |            | No         |             |
| sct_sc_catalog               | String   | False    |            | No         |             |
| sct_sc_catalog_link          | String   | False    |            | No         |             |
| sct_service_offering         | String   | False    |            | No         |             |
| sct_service_offering_link    | String   | False    |            | No         |             |
| sct_short_description        | String   | False    |            | No         |             |
| sct_sla_due                  | Datetime | False    |            | No         |             |
| sct_state                    | Int      | False    |            | No         |             |
| sct_sys_class_name           | String   | False    |            | No         |             |
| sct_sys_created_by           | String   | False    |            | No         |             |
| sct_sys_created_on           | Datetime | False    |            | No         |             |
| sct_sys_domain               | String   | False    |            | No         |             |
| sct_sys_domain_path          | String   | False    |            | No         |             |
| sct_sys_mod_count            | Int      | False    |            | No         |             |
| sct_sys_tags                 | String   | False    |            | No         |             |
| sct_sys_updated_by           | String   | False    |            | No         |             |
| sct_sys_updated_on           | Datetime | False    |            | No         |             |
| sct_task_effective_number    | String   | False    |            | No         |             |
| sct_time_worked              | String   | False    |            | No         |             |
| sct_u_comments               | String   | False    |            | No         |             |
| sct_u_some_test_field        | String   | False    |            | No         |             |
| sct_universal_request        | String   | False    |            | No         |             |
| sct_universal_request_link   | String   | False    |            | No         |             |
| sct_upon_approval            | String   | False    |            | No         |             |
| sct_upon_reject              | String   | False    |            | No         |             |
| sct_urgency                  | Int      | False    |            | No         |             |
| sct_user_input               | String   | False    |            | No         |             |
| sct_variables                | String   | False    |            | No         |             |
| sct_watch_list               | String   | False    |            | No         |             |
| sct_wf_activity              | String   | False    |            | No         |             |
| sct_wf_activity_link         | String   | False    |            | No         |             |
| sct_work_end                 | Datetime | False    |            | No         |             |
| sct_work_notes               | String   | False    |            | No         |             |
| sct_work_notes_list          | String   | False    |            | No         |             |
| sct_work_start               | Datetime | False    |            | No         |             |
| mi_sys_id                    | String   | False    |            | No         |             |
| mi_business_duration         | Long     | False    |            | No         |             |
| mi_calculation_complete      | Bool     | False    |            | No         |             |
| mi_definition                | String   | False    |            | No         |             |
| mi_definition_link           | String   | False    |            | No         |             |
| mi_duration                  | Long     | False    |            | No         |             |
| mi_end                       | Datetime | False    |            | No         |             |
| mi_field                     | String   | False    |            | No         |             |
| mi_field_value               | String   | False    |            | No         |             |
| mi_id                        | String   | False    |            | No         |             |
| mi_start                     | Datetime | False    |            | No         |             |
| mi_sys_created_by            | String   | False    |            | No         |             |
| mi_sys_created_on            | Datetime | False    |            | No         |             |
| mi_sys_mod_count             | Int      | False    |            | No         |             |
| mi_sys_tags                  | String   | False    |            | No         |             |
| mi_sys_updated_by            | String   | False    |            | No         |             |
| mi_sys_updated_on            | Datetime | False    |            | No         |             |
| mi_table                     | String   | False    |            | No         |             |
| mi_value                     | String   | False    |            | No         |             |
| md_sys_id                    | String   | False    |            | No         |             |
| md_active                    | Bool     | False    |            | No         |             |
| md_description               | String   | False    |            | No         |             |
| md_field                     | String   | False    |            | No         |             |
| md_name                      | String   | False    |            | No         |             |
| md_number                    | String   | False    |            | No         |             |
| md_order                     | Int      | False    |            | No         |             |
| md_script                    | String   | False    |            | No         |             |
| md_sys_class_name            | String   | False    |            | No         |             |
| md_sys_created_by            | String   | False    |            | No         |             |
| md_sys_created_on            | Datetime | False    |            | No         |             |
| md_sys_mod_count             | Int      | False    |            | No         |             |
| md_sys_name                  | String   | False    |            | No         |             |
| md_sys_package               | String   | False    |            | No         |             |
| md_sys_package_link          | String   | False    |            | No         |             |
| md_sys_policy                | String   | False    |            | No         |             |
| md_sys_scope                 | String   | False    |            | No         |             |
| md_sys_scope_link            | String   | False    |            | No         |             |
| md_sys_tags                  | String   | False    |            | No         |             |
| md_sys_update_name           | String   | False    |            | No         |             |
| md_sys_updated_by            | String   | False    |            | No         |             |
| md_sys_updated_on            | Datetime | False    |            | No         |             |
| md_table                     | String   | False    |            | No         |             |
| md_timeline                  | Bool     | False    |            | No         |             |
| md_type                      | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## sctasksla

| Name                                 | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------------ | -------- | -------- | ---------- | ---------- | ----------- |
| taskslatable_sys_id                  | String   | False    |            | No         |             |
| taskslatable_active                  | Bool     | False    |            | No         |             |
| taskslatable_business_duration       | Long     | False    |            | No         |             |
| taskslatable_business_pause_duration | Long     | False    |            | No         |             |
| taskslatable_business_percentage     | Decimal  | False    |            | No         |             |
| taskslatable_business_time_left      | Long     | False    |            | No         |             |
| taskslatable_duration                | Long     | False    |            | No         |             |
| taskslatable_end_time                | Datetime | False    |            | No         |             |
| taskslatable_has_breached            | Bool     | False    |            | No         |             |
| taskslatable_original_breach_time    | Datetime | False    |            | No         |             |
| taskslatable_pause_duration          | Long     | False    |            | No         |             |
| taskslatable_pause_time              | Datetime | False    |            | No         |             |
| taskslatable_percentage              | Decimal  | False    |            | No         |             |
| taskslatable_planned_end_time        | Datetime | False    |            | No         |             |
| taskslatable_schedule                | String   | False    |            | No         |             |
| taskslatable_schedule_link           | String   | False    |            | No         |             |
| taskslatable_sla                     | String   | False    |            | No         |             |
| taskslatable_sla_link                | String   | False    |            | No         |             |
| taskslatable_stage                   | String   | False    |            | No         |             |
| taskslatable_start_time              | Datetime | False    |            | No         |             |
| taskslatable_sys_created_by          | String   | False    |            | No         |             |
| taskslatable_sys_created_on          | Datetime | False    |            | No         |             |
| taskslatable_sys_mod_count           | Int      | False    |            | No         |             |
| taskslatable_sys_tags                | String   | False    |            | No         |             |
| taskslatable_sys_updated_by          | String   | False    |            | No         |             |
| taskslatable_sys_updated_on          | Datetime | False    |            | No         |             |
| taskslatable_task                    | String   | False    |            | No         |             |
| taskslatable_task_link               | String   | False    |            | No         |             |
| taskslatable_time_left               | Long     | False    |            | No         |             |
| taskslatable_timezone                | String   | False    |            | No         |             |
| sct_sys_id                           | String   | False    |            | No         |             |
| sct_active                           | Bool     | False    |            | No         |             |
| sct_activity_due                     | Datetime | False    |            | No         |             |
| sct_additional_assignee_list         | String   | False    |            | No         |             |
| sct_approval                         | String   | False    |            | No         |             |
| sct_approval_history                 | String   | False    |            | No         |             |
| sct_approval_set                     | Datetime | False    |            | No         |             |
| sct_assigned_to                      | String   | False    |            | No         |             |
| sct_assigned_to_link                 | String   | False    |            | No         |             |
| sct_assignment_group                 | String   | False    |            | No         |             |
| sct_assignment_group_link            | String   | False    |            | No         |             |
| sct_business_duration                | Long     | False    |            | No         |             |
| sct_business_service                 | String   | False    |            | No         |             |
| sct_business_service_link            | String   | False    |            | No         |             |
| sct_calendar_duration                | Long     | False    |            | No         |             |
| sct_calendar_stc                     | Int      | False    |            | No         |             |
| sct_close_notes                      | String   | False    |            | No         |             |
| sct_closed_at                        | Datetime | False    |            | No         |             |
| sct_closed_by                        | String   | False    |            | No         |             |
| sct_closed_by_link                   | String   | False    |            | No         |             |
| sct_cmdb_ci                          | String   | False    |            | No         |             |
| sct_cmdb_ci_link                     | String   | False    |            | No         |             |
| sct_comments                         | String   | False    |            | No         |             |
| sct_comments_and_work_notes          | String   | False    |            | No         |             |
| sct_company                          | String   | False    |            | No         |             |
| sct_company_link                     | String   | False    |            | No         |             |
| sct_contact_type                     | String   | False    |            | No         |             |
| sct_correlation_display              | String   | False    |            | No         |             |
| sct_correlation_id                   | String   | False    |            | No         |             |
| sct_delivery_plan                    | String   | False    |            | No         |             |
| sct_delivery_plan_link               | String   | False    |            | No         |             |
| sct_delivery_task                    | String   | False    |            | No         |             |
| sct_delivery_task_link               | String   | False    |            | No         |             |
| sct_description                      | String   | False    |            | No         |             |
| sct_due_date                         | Datetime | False    |            | No         |             |
| sct_escalation                       | Int      | False    |            | No         |             |
| sct_expected_start                   | Datetime | False    |            | No         |             |
| sct_follow_up                        | Datetime | False    |            | No         |             |
| sct_group_list                       | String   | False    |            | No         |             |
| sct_impact                           | Int      | False    |            | No         |             |
| sct_knowledge                        | Bool     | False    |            | No         |             |
| sct_location                         | String   | False    |            | No         |             |
| sct_location_link                    | String   | False    |            | No         |             |
| sct_made_sla                         | Bool     | False    |            | No         |             |
| sct_number                           | String   | False    |            | No         |             |
| sct_opened_at                        | Datetime | False    |            | No         |             |
| sct_opened_by                        | String   | False    |            | No         |             |
| sct_opened_by_link                   | String   | False    |            | No         |             |
| sct_order                            | Int      | False    |            | No         |             |
| sct_parent                           | String   | False    |            | No         |             |
| sct_parent_link                      | String   | False    |            | No         |             |
| sct_priority                         | Int      | False    |            | No         |             |
| sct_reassignment_count               | Int      | False    |            | No         |             |
| sct_rejection_goto                   | String   | False    |            | No         |             |
| sct_rejection_goto_link              | String   | False    |            | No         |             |
| sct_request                          | String   | False    |            | No         |             |
| sct_request_item                     | String   | False    |            | No         |             |
| sct_request_item_link                | String   | False    |            | No         |             |
| sct_request_link                     | String   | False    |            | No         |             |
| sct_route_reason                     | Int      | False    |            | No         |             |
| sct_sc_catalog                       | String   | False    |            | No         |             |
| sct_sc_catalog_link                  | String   | False    |            | No         |             |
| sct_service_offering                 | String   | False    |            | No         |             |
| sct_service_offering_link            | String   | False    |            | No         |             |
| sct_short_description                | String   | False    |            | No         |             |
| sct_sla_due                          | Datetime | False    |            | No         |             |
| sct_state                            | Int      | False    |            | No         |             |
| sct_sys_class_name                   | String   | False    |            | No         |             |
| sct_sys_created_by                   | String   | False    |            | No         |             |
| sct_sys_created_on                   | Datetime | False    |            | No         |             |
| sct_sys_domain                       | String   | False    |            | No         |             |
| sct_sys_domain_path                  | String   | False    |            | No         |             |
| sct_sys_mod_count                    | Int      | False    |            | No         |             |
| sct_sys_tags                         | String   | False    |            | No         |             |
| sct_sys_updated_by                   | String   | False    |            | No         |             |
| sct_sys_updated_on                   | Datetime | False    |            | No         |             |
| sct_task_effective_number            | String   | False    |            | No         |             |
| sct_time_worked                      | String   | False    |            | No         |             |
| sct_u_comments                       | String   | False    |            | No         |             |
| sct_u_some_test_field                | String   | False    |            | No         |             |
| sct_universal_request                | String   | False    |            | No         |             |
| sct_universal_request_link           | String   | False    |            | No         |             |
| sct_upon_approval                    | String   | False    |            | No         |             |
| sct_upon_reject                      | String   | False    |            | No         |             |
| sct_urgency                          | Int      | False    |            | No         |             |
| sct_user_input                       | String   | False    |            | No         |             |
| sct_variables                        | String   | False    |            | No         |             |
| sct_watch_list                       | String   | False    |            | No         |             |
| sct_wf_activity                      | String   | False    |            | No         |             |
| sct_wf_activity_link                 | String   | False    |            | No         |             |
| sct_work_end                         | Datetime | False    |            | No         |             |
| sct_work_notes                       | String   | False    |            | No         |             |
| sct_work_notes_list                  | String   | False    |            | No         |             |
| sct_work_start                       | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## securityacldetail

| Name                          | Type     | ReadOnly | References | FilterOnly | Description |
| ----------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| acl_sys_id                    | String   | False    |            | No         |             |
| acl_active                    | Bool     | False    |            | No         |             |
| acl_admin_overrides           | Bool     | False    |            | No         |             |
| acl_advanced                  | Bool     | False    |            | No         |             |
| acl_condition                 | String   | False    |            | No         |             |
| acl_description               | String   | False    |            | No         |             |
| acl_name                      | String   | False    |            | No         |             |
| acl_operation                 | String   | False    |            | No         |             |
| acl_operation_link            | String   | False    |            | No         |             |
| acl_script                    | String   | False    |            | No         |             |
| acl_sys_class_name            | String   | False    |            | No         |             |
| acl_sys_created_by            | String   | False    |            | No         |             |
| acl_sys_created_on            | Datetime | False    |            | No         |             |
| acl_sys_mod_count             | Int      | False    |            | No         |             |
| acl_sys_name                  | String   | False    |            | No         |             |
| acl_sys_package               | String   | False    |            | No         |             |
| acl_sys_package_link          | String   | False    |            | No         |             |
| acl_sys_policy                | String   | False    |            | No         |             |
| acl_sys_scope                 | String   | False    |            | No         |             |
| acl_sys_scope_link            | String   | False    |            | No         |             |
| acl_sys_tags                  | String   | False    |            | No         |             |
| acl_sys_update_name           | String   | False    |            | No         |             |
| acl_sys_updated_by            | String   | False    |            | No         |             |
| acl_sys_updated_on            | Datetime | False    |            | No         |             |
| acl_type                      | String   | False    |            | No         |             |
| acl_type_link                 | String   | False    |            | No         |             |
| aclrole_sys_id                | String   | False    |            | No         |             |
| aclrole_sys_class_name        | String   | False    |            | No         |             |
| aclrole_sys_created_by        | String   | False    |            | No         |             |
| aclrole_sys_created_on        | Datetime | False    |            | No         |             |
| aclrole_sys_mod_count         | Int      | False    |            | No         |             |
| aclrole_sys_name              | String   | False    |            | No         |             |
| aclrole_sys_package           | String   | False    |            | No         |             |
| aclrole_sys_package_link      | String   | False    |            | No         |             |
| aclrole_sys_policy            | String   | False    |            | No         |             |
| aclrole_sys_scope             | String   | False    |            | No         |             |
| aclrole_sys_scope_link        | String   | False    |            | No         |             |
| aclrole_sys_security_acl      | String   | False    |            | No         |             |
| aclrole_sys_security_acl_link | String   | False    |            | No         |             |
| aclrole_sys_tags              | String   | False    |            | No         |             |
| aclrole_sys_update_name       | String   | False    |            | No         |             |
| aclrole_sys_updated_by        | String   | False    |            | No         |             |
| aclrole_sys_updated_on        | Datetime | False    |            | No         |             |
| aclrole_sys_user_role         | String   | False    |            | No         |             |
| aclrole_sys_user_role_link    | String   | False    |            | No         |             |
| aclrole_transaction_id        | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## sla

| Name                | Type     | ReadOnly | References | FilterOnly | Description                                       |
| ------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------- |
| sys_mod_count       | String   | False    |            | No         | The sys_mod_count column for the table sla.       |
| sys_created_by      | String   | False    |            | No         | The sys_created_by column for the table sla.      |
| sys_updated_by      | String   | False    |            | No         | The sys_updated_by column for the table sla.      |
| ends                | Datetime | False    |            | No         | The ends column for the table sla.                |
| department          | String   | False    |            | No         | The department column for the table sla.          |
| business_lead       | String   | False    |            | No         | The business_lead column for the table sla.       |
| change_procedures   | String   | False    |            | No         | The change_procedures column for the table sla.   |
| notes               | String   | False    |            | No         | The notes column for the table sla.               |
| contract            | String   | False    |            | No         | The contract column for the table sla.            |
| users               | String   | False    |            | No         | The users column for the table sla.               |
| service_goals       | String   | False    |            | No         | The service_goals column for the table sla.       |
| name                | String   | False    |            | No         | The name column for the table sla.                |
| transaction_load    | String   | False    |            | No         | The transaction_load column for the table sla.    |
| security_notes      | String   | False    |            | No         | The security_notes column for the table sla.      |
| consultant_user     | String   | False    |            | No         | The consultant_user column for the table sla.     |
| number              | String   | False    |            | No         | The number column for the table sla.              |
| avail_pct           | String   | False    |            | No         | The avail_pct column for the table sla.           |
| functional_area     | String   | False    |            | No         | The functional_area column for the table sla.     |
| accountable_user    | String   | False    |            | No         | The accountable_user column for the table sla.    |
| signatures          | String   | False    |            | No         | The signatures column for the table sla.          |
| sys_created_on      | Datetime | False    |            | No         | The sys_created_on column for the table sla.      |
| sys_updated_on      | Datetime | False    |            | No         | The sys_updated_on column for the table sla.      |
| begins              | Datetime | False    |            | No         | The begins column for the table sla.              |
| short_description   | String   | False    |            | No         | The short_description column for the table sla.   |
| maintenance         | String   | False    |            | No         | The maintenance column for the table sla.         |
| reponsibilities     | String   | False    |            | No         | The reponsibilities column for the table sla.     |
| description         | String   | False    |            | No         | The description column for the table sla.         |
| calendar            | String   | False    |            | No         | The calendar column for the table sla.            |
| next_review         | Datetime | False    |            | No         | The next_review column for the table sla.         |
| informed_user       | String   | False    |            | No         | The informed_user column for the table sla.       |
| sys_class_name      | String   | False    |            | No         | The sys_class_name column for the table sla.      |
| response_time       | String   | False    |            | No         | The response_time column for the table sla.       |
| disaster_recovery   | String   | False    |            | No         | The disaster_recovery column for the table sla.   |
| responsible_user    | String   | False    |            | No         | The responsible_user column for the table sla.    |
| sys_id [KEY]        | String   | False    |            | No         | The sys_id column for the table sla.              |
| active              | String   | False    |            | No         | The active column for the table sla.              |
| business_unit       | String   | False    |            | No         | The business_unit column for the table sla.       |
| technical_lead      | String   | False    |            | No         | The technical_lead column for the table sla.      |
| incident_procedures | String   | False    |            | No         | The incident_procedures column for the table sla. |

[Return to Top](#objects-supported)

## snbmclientrecommendationview

| Name                   | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| re_sys_id              | String   | False    |            | No         |             |
| re_date                | Date     | False    |            | No         |             |
| re_evaluation          | Bool     | False    |            | No         |             |
| re_recommendation      | String   | False    |            | No         |             |
| re_recommendation_link | String   | False    |            | No         |             |
| re_result              | Bool     | False    |            | No         |             |
| re_score               | Decimal  | False    |            | No         |             |
| re_sys_created_by      | String   | False    |            | No         |             |
| re_sys_created_on      | Datetime | False    |            | No         |             |
| re_sys_mod_count       | Int      | False    |            | No         |             |
| re_sys_tags            | String   | False    |            | No         |             |
| re_sys_updated_by      | String   | False    |            | No         |             |
| re_sys_updated_on      | Datetime | False    |            | No         |             |
| ri_sys_id              | String   | False    |            | No         |             |
| ri_active              | Bool     | False    |            | No         |             |
| ri_check_global        | Bool     | False    |            | No         |             |
| ri_indicator           | String   | False    |            | No         |             |
| ri_indicator_link      | String   | False    |            | No         |             |
| ri_recommendation      | String   | False    |            | No         |             |
| ri_recommendation_link | String   | False    |            | No         |             |
| ri_sys_class_name      | String   | False    |            | No         |             |
| ri_sys_created_by      | String   | False    |            | No         |             |
| ri_sys_created_on      | Datetime | False    |            | No         |             |
| ri_sys_mod_count       | Int      | False    |            | No         |             |
| ri_sys_name            | String   | False    |            | No         |             |
| ri_sys_package         | String   | False    |            | No         |             |
| ri_sys_package_link    | String   | False    |            | No         |             |
| ri_sys_policy          | String   | False    |            | No         |             |
| ri_sys_scope           | String   | False    |            | No         |             |
| ri_sys_scope_link      | String   | False    |            | No         |             |
| ri_sys_tags            | String   | False    |            | No         |             |
| ri_sys_update_name     | String   | False    |            | No         |             |
| ri_sys_updated_by      | String   | False    |            | No         |             |
| ri_sys_updated_on      | Datetime | False    |            | No         |             |
| ri_weight              | Decimal  | False    |            | No         |             |
| ra_sys_id              | String   | False    |            | No         |             |
| ra_action_date         | Datetime | False    |            | No         |             |
| ra_implementation_date | Datetime | False    |            | No         |             |
| ra_recommendation      | String   | False    |            | No         |             |
| ra_recommendation_link | String   | False    |            | No         |             |
| ra_state               | String   | False    |            | No         |             |
| ra_sys_created_by      | String   | False    |            | No         |             |
| ra_sys_created_on      | Datetime | False    |            | No         |             |
| ra_sys_mod_count       | Int      | False    |            | No         |             |
| ra_sys_tags            | String   | False    |            | No         |             |
| ra_sys_updated_by      | String   | False    |            | No         |             |
| ra_sys_updated_on      | Datetime | False    |            | No         |             |

[Return to Top](#objects-supported)

## sppagewidgets

| Name                       | Type     | ReadOnly | References | FilterOnly | Description |
| -------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| pg_sys_id                  | String   | False    |            | No         |             |
| pg_category                | String   | False    |            | No         |             |
| pg_css                     | String   | False    |            | No         |             |
| pg_draft                   | Bool     | False    |            | No         |             |
| pg_dynamic_title_structure | String   | False    |            | No         |             |
| pg_id                      | String   | False    |            | No         |             |
| pg_internal                | Bool     | False    |            | No         |             |
| pg_omit_watcher            | Bool     | False    |            | No         |             |
| pg_public                  | Bool     | False    |            | No         |             |
| pg_roles                   | String   | False    |            | No         |             |
| pg_seo_script              | String   | False    |            | No         |             |
| pg_seo_script_link         | String   | False    |            | No         |             |
| pg_short_description       | String   | False    |            | No         |             |
| pg_sys_class_name          | String   | False    |            | No         |             |
| pg_sys_created_by          | String   | False    |            | No         |             |
| pg_sys_created_on          | Datetime | False    |            | No         |             |
| pg_sys_mod_count           | Int      | False    |            | No         |             |
| pg_sys_name                | String   | False    |            | No         |             |
| pg_sys_package             | String   | False    |            | No         |             |
| pg_sys_package_link        | String   | False    |            | No         |             |
| pg_sys_policy              | String   | False    |            | No         |             |
| pg_sys_scope               | String   | False    |            | No         |             |
| pg_sys_scope_link          | String   | False    |            | No         |             |
| pg_sys_tags                | String   | False    |            | No         |             |
| pg_sys_update_name         | String   | False    |            | No         |             |
| pg_sys_updated_by          | String   | False    |            | No         |             |
| pg_sys_updated_on          | Datetime | False    |            | No         |             |
| pg_title                   | String   | False    |            | No         |             |
| pg_use_seo_script          | Bool     | False    |            | No         |             |
| row_sys_id                 | String   | False    |            | No         |             |
| row_class_name             | String   | False    |            | No         |             |
| row_order                  | Int      | False    |            | No         |             |
| row_sp_column              | String   | False    |            | No         |             |
| row_sp_column_link         | String   | False    |            | No         |             |
| row_sp_container           | String   | False    |            | No         |             |
| row_sp_container_link      | String   | False    |            | No         |             |
| row_sys_class_name         | String   | False    |            | No         |             |
| row_sys_created_by         | String   | False    |            | No         |             |
| row_sys_created_on         | Datetime | False    |            | No         |             |
| row_sys_mod_count          | Int      | False    |            | No         |             |
| row_sys_name               | String   | False    |            | No         |             |
| row_sys_package            | String   | False    |            | No         |             |
| row_sys_package_link       | String   | False    |            | No         |             |
| row_sys_policy             | String   | False    |            | No         |             |
| row_sys_scope              | String   | False    |            | No         |             |
| row_sys_scope_link         | String   | False    |            | No         |             |
| row_sys_tags               | String   | False    |            | No         |             |
| row_sys_update_name        | String   | False    |            | No         |             |
| row_sys_updated_by         | String   | False    |            | No         |             |
| row_sys_updated_on         | Datetime | False    |            | No         |             |
| con_sys_id                 | String   | False    |            | No         |             |
| con_background_color       | String   | False    |            | No         |             |
| con_background_image       | String   | False    |            | No         |             |
| con_background_style       | String   | False    |            | No         |             |
| con_bootstrap_alt          | Bool     | False    |            | No         |             |
| con_class_name             | String   | False    |            | No         |             |
| con_container_class_name   | String   | False    |            | No         |             |
| con_name                   | String   | False    |            | No         |             |
| con_order                  | Int      | False    |            | No         |             |
| con_sp_page                | String   | False    |            | No         |             |
| con_sp_page_link           | String   | False    |            | No         |             |
| con_subheader              | Bool     | False    |            | No         |             |
| con_sys_class_name         | String   | False    |            | No         |             |
| con_sys_created_by         | String   | False    |            | No         |             |
| con_sys_created_on         | Datetime | False    |            | No         |             |
| con_sys_mod_count          | Int      | False    |            | No         |             |
| con_sys_name               | String   | False    |            | No         |             |
| con_sys_package            | String   | False    |            | No         |             |
| con_sys_package_link       | String   | False    |            | No         |             |
| con_sys_policy             | String   | False    |            | No         |             |
| con_sys_scope              | String   | False    |            | No         |             |
| con_sys_scope_link         | String   | False    |            | No         |             |
| con_sys_tags               | String   | False    |            | No         |             |
| con_sys_update_name        | String   | False    |            | No         |             |
| con_sys_updated_by         | String   | False    |            | No         |             |
| con_sys_updated_on         | Datetime | False    |            | No         |             |
| con_title                  | String   | False    |            | No         |             |
| con_width                  | String   | False    |            | No         |             |
| col_sys_id                 | String   | False    |            | No         |             |
| col_class_name             | String   | False    |            | No         |             |
| col_order                  | Int      | False    |            | No         |             |
| col_size                   | Int      | False    |            | No         |             |
| col_size_lg                | Int      | False    |            | No         |             |
| col_size_sm                | Int      | False    |            | No         |             |
| col_size_xs                | Int      | False    |            | No         |             |
| col_sp_row                 | String   | False    |            | No         |             |
| col_sp_row_link            | String   | False    |            | No         |             |
| col_sys_class_name         | String   | False    |            | No         |             |
| col_sys_created_by         | String   | False    |            | No         |             |
| col_sys_created_on         | Datetime | False    |            | No         |             |
| col_sys_mod_count          | Int      | False    |            | No         |             |
| col_sys_name               | String   | False    |            | No         |             |
| col_sys_package            | String   | False    |            | No         |             |
| col_sys_package_link       | String   | False    |            | No         |             |
| col_sys_policy             | String   | False    |            | No         |             |
| col_sys_scope              | String   | False    |            | No         |             |
| col_sys_scope_link         | String   | False    |            | No         |             |
| col_sys_tags               | String   | False    |            | No         |             |
| col_sys_update_name        | String   | False    |            | No         |             |
| col_sys_updated_by         | String   | False    |            | No         |             |
| col_sys_updated_on         | Datetime | False    |            | No         |             |
| inst_sys_id                | String   | False    |            | No         |             |
| inst_active                | Bool     | False    |            | No         |             |
| inst_class_name            | String   | False    |            | No         |             |
| inst_color                 | String   | False    |            | No         |             |
| inst_css                   | String   | False    |            | No         |             |
| inst_glyph                 | String   | False    |            | No         |             |
| inst_id                    | String   | False    |            | No         |             |
| inst_order                 | Int      | False    |            | No         |             |
| inst_roles                 | String   | False    |            | No         |             |
| inst_short_description     | String   | False    |            | No         |             |
| inst_size                  | String   | False    |            | No         |             |
| inst_sp_column             | String   | False    |            | No         |             |
| inst_sp_column_link        | String   | False    |            | No         |             |
| inst_sp_widget             | String   | False    |            | No         |             |
| inst_sp_widget_link        | String   | False    |            | No         |             |
| inst_sys_class_name        | String   | False    |            | No         |             |
| inst_sys_created_by        | String   | False    |            | No         |             |
| inst_sys_created_on        | Datetime | False    |            | No         |             |
| inst_sys_mod_count         | Int      | False    |            | No         |             |
| inst_sys_name              | String   | False    |            | No         |             |
| inst_sys_package           | String   | False    |            | No         |             |
| inst_sys_package_link      | String   | False    |            | No         |             |
| inst_sys_policy            | String   | False    |            | No         |             |
| inst_sys_scope             | String   | False    |            | No         |             |
| inst_sys_scope_link        | String   | False    |            | No         |             |
| inst_sys_tags              | String   | False    |            | No         |             |
| inst_sys_update_name       | String   | False    |            | No         |             |
| inst_sys_updated_by        | String   | False    |            | No         |             |
| inst_sys_updated_on        | Datetime | False    |            | No         |             |
| inst_title                 | String   | False    |            | No         |             |
| inst_url                   | String   | False    |            | No         |             |
| inst_widget_parameters     | String   | False    |            | No         |             |
| wid_sys_id                 | String   | False    |            | No         |             |
| wid_category               | String   | False    |            | No         |             |
| wid_client_script          | String   | False    |            | No         |             |
| wid_controller_as          | String   | False    |            | No         |             |
| wid_css                    | String   | False    |            | No         |             |
| wid_data_table             | String   | False    |            | No         |             |
| wid_demo_data              | String   | False    |            | No         |             |
| wid_description            | String   | False    |            | No         |             |
| wid_docs                   | String   | False    |            | No         |             |
| wid_docs_link              | String   | False    |            | No         |             |
| wid_field_list             | String   | False    |            | No         |             |
| wid_has_preview            | Bool     | False    |            | No         |             |
| wid_id                     | String   | False    |            | No         |             |
| wid_internal               | Bool     | False    |            | No         |             |
| wid_link                   | String   | False    |            | No         |             |
| wid_name                   | String   | False    |            | No         |             |
| wid_option_schema          | String   | False    |            | No         |             |
| wid_public                 | Bool     | False    |            | No         |             |
| wid_roles                  | String   | False    |            | No         |             |
| wid_script                 | String   | False    |            | No         |             |
| wid_servicenow             | Bool     | False    |            | No         |             |
| wid_sys_class_name         | String   | False    |            | No         |             |
| wid_sys_created_by         | String   | False    |            | No         |             |
| wid_sys_created_on         | Datetime | False    |            | No         |             |
| wid_sys_mod_count          | Int      | False    |            | No         |             |
| wid_sys_name               | String   | False    |            | No         |             |
| wid_sys_package            | String   | False    |            | No         |             |
| wid_sys_package_link       | String   | False    |            | No         |             |
| wid_sys_policy             | String   | False    |            | No         |             |
| wid_sys_scope              | String   | False    |            | No         |             |
| wid_sys_scope_link         | String   | False    |            | No         |             |
| wid_sys_tags               | String   | False    |            | No         |             |
| wid_sys_update_name        | String   | False    |            | No         |             |
| wid_sys_updated_by         | String   | False    |            | No         |             |
| wid_sys_updated_on         | Datetime | False    |            | No         |             |
| wid_template               | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## subscribeduserswithrole

| Name                      | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| userrolect_sys_id         | String   | False    |            | No         |             |
| userrolect_role_name      | String   | False    |            | No         |             |
| userrolect_role_ref       | String   | False    |            | No         |             |
| userrolect_role_ref_link  | String   | False    |            | No         |             |
| userrolect_sys_created_by | String   | False    |            | No         |             |
| userrolect_sys_created_on | Datetime | False    |            | No         |             |
| userrolect_sys_mod_count  | Int      | False    |            | No         |             |
| userrolect_sys_tags       | String   | False    |            | No         |             |
| userrolect_sys_updated_by | String   | False    |            | No         |             |
| userrolect_sys_updated_on | Datetime | False    |            | No         |             |
| userrolect_table_name     | String   | False    |            | No         |             |
| userrolect_table_ref      | String   | False    |            | No         |             |
| userrolect_table_ref_link | String   | False    |            | No         |             |
| userrolect_user           | String   | False    |            | No         |             |
| userrolect_user_link      | String   | False    |            | No         |             |
| userct_sys_id             | String   | False    |            | No         |             |
| userct_count              | Int      | False    |            | No         |             |
| userct_end_month          | String   | False    |            | No         |             |
| userct_roles              | String   | False    |            | No         |             |
| userct_start_month        | String   | False    |            | No         |             |
| userct_sys_created_by     | String   | False    |            | No         |             |
| userct_sys_created_on     | Datetime | False    |            | No         |             |
| userct_sys_mod_count      | Int      | False    |            | No         |             |
| userct_sys_tags           | String   | False    |            | No         |             |
| userct_sys_updated_by     | String   | False    |            | No         |             |
| userct_sys_updated_on     | Datetime | False    |            | No         |             |
| userct_user               | String   | False    |            | No         |             |
| userct_user_link          | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## sysauto

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                              |
| ---------------------- | -------- | -------- | ---------- | ---------- | -------------------------------------------------------- |
| condition              | String   | False    |            | No         | The condition column for the table sysauto.              |
| run_start              | Datetime | False    |            | No         | The run_start column for the table sysauto.              |
| active                 | String   | False    |            | No         | The active column for the table sysauto.                 |
| run_time               | Datetime | False    |            | No         | The run_time column for the table sysauto.               |
| run_dayofweek          | String   | False    |            | No         | The run_dayofweek column for the table sysauto.          |
| run_as_tz              | String   | False    |            | No         | The run_as_tz column for the table sysauto.              |
| upgrade_safe           | String   | False    |            | No         | The upgrade_safe column for the table sysauto.           |
| conditional            | String   | False    |            | No         | The conditional column for the table sysauto.            |
| run_period             | Datetime | False    |            | No         | The run_period column for the table sysauto.             |
| name                   | String   | False    |            | No         | The name column for the table sysauto.                   |
| run_dayofmonth         | String   | False    |            | No         | The run_dayofmonth column for the table sysauto.         |
| run_type               | String   | False    |            | No         | The run_type column for the table sysauto.               |
| run_as                 | String   | False    |            | No         | The run_as column for the table sysauto.                 |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table sysauto.                 |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table sysauto.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table sysauto. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table sysauto.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table sysauto.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table sysauto.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table sysauto.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table sysauto.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table sysauto.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table sysauto.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table sysauto.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table sysauto.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table sysauto.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table sysauto.        |

[Return to Top](#objects-supported)

## sysautoscript

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                             |
| -------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------- |
| condition      | String   | False    |            | No         | The condition column for the table sysauto_script.      |
| run_start      | Datetime | False    |            | No         | The run_start column for the table sysauto_script.      |
| active         | String   | False    |            | No         | The active column for the table sysauto_script.         |
| run_time       | Datetime | False    |            | No         | The run_time column for the table sysauto_script.       |
| run_dayofweek  | String   | False    |            | No         | The run_dayofweek column for the table sysauto_script.  |
| run_as_tz      | String   | False    |            | No         | The run_as_tz column for the table sysauto_script.      |
| upgrade_safe   | String   | False    |            | No         | The upgrade_safe column for the table sysauto_script.   |
| conditional    | String   | False    |            | No         | The conditional column for the table sysauto_script.    |
| run_period     | Datetime | False    |            | No         | The run_period column for the table sysauto_script.     |
| name           | String   | False    |            | No         | The name column for the table sysauto_script.           |
| run_dayofmonth | String   | False    |            | No         | The run_dayofmonth column for the table sysauto_script. |
| run_type       | String   | False    |            | No         | The run_type column for the table sysauto_script.       |
| run_as         | String   | False    |            | No         | The run_as column for the table sysauto_script.         |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table sysauto_script.         |
| script         | String   | False    |            | No         | The script column for the table sysauto_script.         |

[Return to Top](#objects-supported)

## syslog

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                     |
| -------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------- |
| level          | String   | False    |            | No         | The level column for the table syslog.          |
| sys_class_name | String   | False    |            | No         | The sys_class_name column for the table syslog. |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table syslog.         |
| source         | String   | False    |            | No         | The source column for the table syslog.         |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table syslog. |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table syslog. |
| message        | String   | False    |            | No         | The message column for the table syslog.        |

[Return to Top](#objects-supported)

## sysrule

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                              |
| ---------------------- | -------- | -------- | ---------- | ---------- | -------------------------------------------------------- |
| sys_overrides          | String   | False    |            | No         | The sys_overrides column for the table sysrule.          |
| order                  | String   | False    |            | No         | The order column for the table sysrule.                  |
| name                   | String   | False    |            | No         | The name column for the table sysrule.                   |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table sysrule.                 |
| sys_domain_path        | String   | False    |            | No         | The sys_domain_path column for the table sysrule.        |
| sys_domain             | String   | False    |            | No         | The sys_domain column for the table sysrule.             |
| description            | String   | False    |            | No         | The description column for the table sysrule.            |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table sysrule.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table sysrule. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table sysrule.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table sysrule.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table sysrule.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table sysrule.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table sysrule.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table sysrule.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table sysrule.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table sysrule.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table sysrule.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table sysrule.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table sysrule.        |

[Return to Top](#objects-supported)

## systemdbobject

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                       |
| ---------------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------------- |
| is_extendable          | String   | False    |            | No         | The is_extendable column for the table system_db_object.          |
| client_scripts_access  | String   | False    |            | No         | The client_scripts_access column for the table system_db_object.  |
| delete_access          | String   | False    |            | No         | The delete_access column for the table system_db_object.          |
| live_feed_enabled      | String   | False    |            | No         | The live_feed_enabled column for the table system_db_object.      |
| actions_access         | String   | False    |            | No         | The actions_access column for the table system_db_object.         |
| update_access          | String   | False    |            | No         | The update_access column for the table system_db_object.          |
| number_ref             | String   | False    |            | No         | The number_ref column for the table system_db_object.             |
| provider_class         | String   | False    |            | No         | The provider_class column for the table system_db_object.         |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table system_db_object.                 |
| create_access          | String   | False    |            | No         | The create_access column for the table system_db_object.          |
| label                  | String   | False    |            | No         | The label column for the table system_db_object.                  |
| super_class            | String   | False    |            | No         | The super_class column for the table system_db_object.            |
| access                 | String   | False    |            | No         | The access column for the table system_db_object.                 |
| alter_access           | String   | False    |            | No         | The alter_access column for the table system_db_object.           |
| user_role              | String   | False    |            | No         | The user_role column for the table system_db_object.              |
| create_access_controls | String   | False    |            | No         | The create_access_controls column for the table system_db_object. |
| extension_model        | String   | False    |            | No         | The extension_model column for the table system_db_object.        |
| name                   | String   | False    |            | No         | The name column for the table system_db_object.                   |
| configuration_access   | String   | False    |            | No         | The configuration_access column for the table system_db_object.   |
| ws_access              | String   | False    |            | No         | The ws_access column for the table system_db_object.              |
| read_access            | String   | False    |            | No         | The read_access column for the table system_db_object.            |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table system_db_object.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table system_db_object. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table system_db_object.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table system_db_object.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table system_db_object.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table system_db_object.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table system_db_object.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table system_db_object.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table system_db_object.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table system_db_object.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table system_db_object.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table system_db_object.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table system_db_object.        |

[Return to Top](#objects-supported)

## systemdictionary

| Name                     | Type     | ReadOnly | References | FilterOnly | Description                                                          |
| ------------------------ | -------- | -------- | ---------- | ---------- | -------------------------------------------------------------------- |
| create_roles             | String   | False    |            | No         | The create_roles column for the table system_dictionary.             |
| sizeclass                | String   | False    |            | No         | The sizeclass column for the table system_dictionary.                |
| array                    | String   | False    |            | No         | The array column for the table system_dictionary.                    |
| active                   | String   | False    |            | No         | The active column for the table system_dictionary.                   |
| foreign_database         | String   | False    |            | No         | The foreign_database column for the table system_dictionary.         |
| dependent_on_field       | String   | False    |            | No         | The dependent_on_field column for the table system_dictionary.       |
| reference_cascade_rule   | String   | False    |            | No         | The reference_cascade_rule column for the table system_dictionary.   |
| reference                | String   | False    |            | No         | The reference column for the table system_dictionary.                |
| choice                   | String   | False    |            | No         | The choice column for the table system_dictionary.                   |
| default_value            | String   | False    |            | No         | The default_value column for the table system_dictionary.            |
| defaultsort              | String   | False    |            | No         | The defaultsort column for the table system_dictionary.              |
| sys_id [KEY]             | String   | False    |            | No         | The sys_id column for the table system_dictionary.                   |
| attributes               | String   | False    |            | No         | The attributes column for the table system_dictionary.               |
| xml_view                 | String   | False    |            | No         | The xml_view column for the table system_dictionary.                 |
| delete_roles             | String   | False    |            | No         | The delete_roles column for the table system_dictionary.             |
| reference_qual           | String   | False    |            | No         | The reference_qual column for the table system_dictionary.           |
| reference_key            | String   | False    |            | No         | The reference_key column for the table system_dictionary.            |
| dynamic_creation_script  | String   | False    |            | No         | The dynamic_creation_script column for the table system_dictionary.  |
| max_length               | String   | False    |            | No         | The max_length column for the table system_dictionary.               |
| column_label             | String   | False    |            | No         | The column_label column for the table system_dictionary.             |
| read_only                | String   | False    |            | No         | The read_only column for the table system_dictionary.                |
| dependent                | String   | False    |            | No         | The dependent column for the table system_dictionary.                |
| unique                   | String   | False    |            | No         | The unique column for the table system_dictionary.                   |
| spell_check              | String   | False    |            | No         | The spell_check column for the table system_dictionary.              |
| write_roles              | String   | False    |            | No         | The write_roles column for the table system_dictionary.              |
| audit                    | String   | False    |            | No         | The audit column for the table system_dictionary.                    |
| staged                   | String   | False    |            | No         | The staged column for the table system_dictionary.                   |
| dynamic_ref_qual         | String   | False    |            | No         | The dynamic_ref_qual column for the table system_dictionary.         |
| use_dynamic_default      | String   | False    |            | No         | The use_dynamic_default column for the table system_dictionary.      |
| dynamic_default_value    | String   | False    |            | No         | The dynamic_default_value column for the table system_dictionary.    |
| use_dependent_field      | String   | False    |            | No         | The use_dependent_field column for the table system_dictionary.      |
| use_reference_qualifier  | String   | False    |            | No         | The use_reference_qualifier column for the table system_dictionary.  |
| reference_qual_condition | String   | False    |            | No         | The reference_qual_condition column for the table system_dictionary. |
| choice_field             | String   | False    |            | No         | The choice_field column for the table system_dictionary.             |
| dynamic_creation         | String   | False    |            | No         | The dynamic_creation column for the table system_dictionary.         |
| calculation              | String   | False    |            | No         | The calculation column for the table system_dictionary.              |
| next_element             | String   | False    |            | No         | The next_element column for the table system_dictionary.             |
| display                  | String   | False    |            | No         | The display column for the table system_dictionary.                  |
| reference_floats         | String   | False    |            | No         | The reference_floats column for the table system_dictionary.         |
| element_reference        | String   | False    |            | No         | The element_reference column for the table system_dictionary.        |
| mandatory                | String   | False    |            | No         | The mandatory column for the table system_dictionary.                |
| read_roles               | String   | False    |            | No         | The read_roles column for the table system_dictionary.               |
| text_index               | String   | False    |            | No         | The text_index column for the table system_dictionary.               |
| comments                 | String   | False    |            | No         | The comments column for the table system_dictionary.                 |
| primary                  | String   | False    |            | No         | The primary column for the table system_dictionary.                  |
| element                  | String   | False    |            | No         | The element column for the table system_dictionary.                  |
| widget                   | String   | False    |            | No         | The widget column for the table system_dictionary.                   |
| reference_type           | String   | False    |            | No         | The reference_type column for the table system_dictionary.           |
| table_reference          | String   | False    |            | No         | The table_reference column for the table system_dictionary.          |
| internal_type            | String   | False    |            | No         | The internal_type column for the table system_dictionary.            |
| virtual                  | String   | False    |            | No         | The virtual column for the table system_dictionary.                  |
| sys_policy               | String   | False    |            | No         | The sys_policy column for the table system_dictionary.               |
| sys_replace_on_upgrade   | String   | False    |            | No         | The sys_replace_on_upgrade column for the table system_dictionary.   |
| sys_customer_update      | String   | False    |            | No         | The sys_customer_update column for the table system_dictionary.      |
| sys_scope                | String   | False    |            | No         | The sys_scope column for the table system_dictionary.                |
| sys_package              | String   | False    |            | No         | The sys_package column for the table system_dictionary.              |
| sys_updated_on           | Datetime | False    |            | No         | The sys_updated_on column for the table system_dictionary.           |
| sys_created_on           | Datetime | False    |            | No         | The sys_created_on column for the table system_dictionary.           |
| sys_name                 | String   | False    |            | No         | The sys_name column for the table system_dictionary.                 |
| sys_updated_by           | String   | False    |            | No         | The sys_updated_by column for the table system_dictionary.           |
| sys_created_by           | String   | False    |            | No         | The sys_created_by column for the table system_dictionary.           |
| sys_class_name           | String   | False    |            | No         | The sys_class_name column for the table system_dictionary.           |
| sys_mod_count            | String   | False    |            | No         | The sys_mod_count column for the table system_dictionary.            |
| sys_update_name          | String   | False    |            | No         | The sys_update_name column for the table system_dictionary.          |

[Return to Top](#objects-supported)

## systemdocumentation

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                           |
| ---------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------------- |
| label                  | String   | False    |            | No         | The label column for the table system_documentation.                  |
| url                    | String   | False    |            | No         | The url column for the table system_documentation.                    |
| help                   | String   | False    |            | No         | The help column for the table system_documentation.                   |
| language               | String   | False    |            | No         | The language column for the table system_documentation.               |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table system_documentation.                 |
| hint                   | String   | False    |            | No         | The hint column for the table system_documentation.                   |
| element                | String   | False    |            | No         | The element column for the table system_documentation.                |
| plural                 | String   | False    |            | No         | The plural column for the table system_documentation.                 |
| url_target             | String   | False    |            | No         | The url_target column for the table system_documentation.             |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table system_documentation.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table system_documentation. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table system_documentation.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table system_documentation.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table system_documentation.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table system_documentation.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table system_documentation.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table system_documentation.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table system_documentation.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table system_documentation.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table system_documentation.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table system_documentation.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table system_documentation.        |

[Return to Top](#objects-supported)

## systemimportsetrow

| Name                     | Type     | ReadOnly | References | FilterOnly | Description                                                              |
| ------------------------ | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------------ |
| sys_import_state         | String   | False    |            | No         | The sys_import_state column for the table system_import_set_row.         |
| sys_id [KEY]             | String   | False    |            | No         | The sys_id column for the table system_import_set_row.                   |
| sys_import_set           | String   | False    |            | No         | The sys_import_set column for the table system_import_set_row.           |
| template_import_log      | String   | False    |            | No         | The template_import_log column for the table system_import_set_row.      |
| sys_row_error            | String   | False    |            | No         | The sys_row_error column for the table system_import_set_row.            |
| sys_created_on           | Datetime | False    |            | No         | The sys_created_on column for the table system_import_set_row.           |
| sys_updated_on           | Datetime | False    |            | No         | The sys_updated_on column for the table system_import_set_row.           |
| sys_import_row           | String   | False    |            | No         | The sys_import_row column for the table system_import_set_row.           |
| import_set_run           | String   | False    |            | No         | The import_set_run column for the table system_import_set_row.           |
| sys_class_name           | String   | False    |            | No         | The sys_class_name column for the table system_import_set_row.           |
| sys_transform_map        | String   | False    |            | No         | The sys_transform_map column for the table system_import_set_row.        |
| sys_mod_count            | String   | False    |            | No         | The sys_mod_count column for the table system_import_set_row.            |
| sys_target_sys_id        | String   | False    |            | No         | The sys_target_sys_id column for the table system_import_set_row.        |
| sys_created_by           | String   | False    |            | No         | The sys_created_by column for the table system_import_set_row.           |
| sys_import_state_comment | String   | False    |            | No         | The sys_import_state_comment column for the table system_import_set_row. |
| sys_updated_by           | String   | False    |            | No         | The sys_updated_by column for the table system_import_set_row.           |

[Return to Top](#objects-supported)

## systemjournalfield

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                                                                                          |
| -------------- | -------- | -------- | ---------- | ---------- | -------------------------------------------------------------------------------------------------------------------- |
| sys_id [KEY]   | String   | False    |            | No         | The unique identifier for each journal entry.                                                                        |
| element        | String   | False    |            | No         | The field name of the record that was changed (for example, comments, work_notes).                                   |
| element_id     | String   | False    |            | No         | The sys_id of the record that the journal entry is associated with (for example, the sys_id of the incident record). |
| name           | String   | False    |            | No         | The table name that the journal entry is associated with (for example, incident, task).                              |
| sys_created_by | String   | False    |            | No         | The user who created the journal entry.                                                                              |
| sys_created_on | Datetime | False    |            | No         | The date and time when the journal entry was created.                                                                |
| sys_tags       | String   | False    |            | No         | The sys_tags column for the table system_journal_field.                                                              |
| value          | String   | False    |            | No         | The text content of the journal entry.                                                                               |

[Return to Top](#objects-supported)

## systemscriptclient

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                           |
| ---------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------------- |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table system_script_client.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table system_script_client. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table system_script_client.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table system_script_client.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table system_script_client.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table system_script_client.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table system_script_client.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table system_script_client.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table system_script_client.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table system_script_client.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table system_script_client.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table system_script_client.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table system_script_client.        |
| sys_domain             | String   | False    |            | No         | The sys_domain column for the table system_script_client.             |
| global                 | String   | False    |            | No         | The global column for the table system_script_client.                 |
| condition              | String   | False    |            | No         | The condition column for the table system_script_client.              |
| description            | String   | False    |            | No         | The description column for the table system_script_client.            |
| sys_overrides          | String   | False    |            | No         | The sys_overrides column for the table system_script_client.          |
| field                  | String   | False    |            | No         | The field column for the table system_script_client.                  |
| applies_extended       | String   | False    |            | No         | The applies_extended column for the table system_script_client.       |
| sys_domain_path        | String   | False    |            | No         | The sys_domain_path column for the table system_script_client.        |
| type                   | String   | False    |            | No         | The type column for the table system_script_client.                   |
| messages               | String   | False    |            | No         | The messages column for the table system_script_client.               |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table system_script_client.                 |
| active                 | String   | False    |            | No         | The active column for the table system_script_client.                 |
| view                   | String   | False    |            | No         | The view column for the table system_script_client.                   |
| order                  | String   | False    |            | No         | The order column for the table system_script_client.                  |
| script                 | String   | False    |            | No         | The script column for the table system_script_client.                 |
| name                   | String   | False    |            | No         | The name column for the table system_script_client.                   |
| ui_type                | String   | False    |            | No         | The ui_type column for the table system_script_client.                |

[Return to Top](#objects-supported)

## systemuipolicy

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                       |
| ---------------------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------------- |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table system_ui_policy.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table system_ui_policy. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table system_ui_policy.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table system_ui_policy.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table system_ui_policy.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table system_ui_policy.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table system_ui_policy.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table system_ui_policy.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table system_ui_policy.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table system_ui_policy.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table system_ui_policy.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table system_ui_policy.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table system_ui_policy.        |
| inherit                | String   | False    |            | No         | The inherit column for the table system_ui_policy.                |
| model_id               | String   | False    |            | No         | The model_id column for the table system_ui_policy.               |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table system_ui_policy.                 |
| reverse_if_false       | String   | False    |            | No         | The reverse_if_false column for the table system_ui_policy.       |
| script_false           | String   | False    |            | No         | The script_false column for the table system_ui_policy.           |
| set_values             | String   | False    |            | No         | The set_values column for the table system_ui_policy.             |
| active                 | String   | False    |            | No         | The active column for the table system_ui_policy.                 |
| short_description      | String   | False    |            | No         | The short_description column for the table system_ui_policy.      |
| run_scripts            | String   | False    |            | No         | The run_scripts column for the table system_ui_policy.            |
| sys_domain_path        | String   | False    |            | No         | The sys_domain_path column for the table system_ui_policy.        |
| ui_type                | String   | False    |            | No         | The ui_type column for the table system_ui_policy.                |
| order                  | String   | False    |            | No         | The order column for the table system_ui_policy.                  |
| sys_domain             | String   | False    |            | No         | The sys_domain column for the table system_ui_policy.             |
| description            | String   | False    |            | No         | The description column for the table system_ui_policy.            |
| view                   | String   | False    |            | No         | The view column for the table system_ui_policy.                   |
| conditions             | String   | False    |            | No         | The conditions column for the table system_ui_policy.             |
| on_load                | String   | False    |            | No         | The on_load column for the table system_ui_policy.                |
| script_true            | String   | False    |            | No         | The script_true column for the table system_ui_policy.            |
| sys_overrides          | String   | False    |            | No         | The sys_overrides column for the table system_ui_policy.          |
| global                 | String   | False    |            | No         | The global column for the table system_ui_policy.                 |

[Return to Top](#objects-supported)

## systemuipolicyaction

| Name                   | Type     | ReadOnly | References | FilterOnly | Description                                                              |
| ---------------------- | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------------ |
| sys_policy             | String   | False    |            | No         | The sys_policy column for the table system_ui_policy_action.             |
| sys_replace_on_upgrade | String   | False    |            | No         | The sys_replace_on_upgrade column for the table system_ui_policy_action. |
| sys_customer_update    | String   | False    |            | No         | The sys_customer_update column for the table system_ui_policy_action.    |
| sys_scope              | String   | False    |            | No         | The sys_scope column for the table system_ui_policy_action.              |
| sys_package            | String   | False    |            | No         | The sys_package column for the table system_ui_policy_action.            |
| sys_updated_on         | Datetime | False    |            | No         | The sys_updated_on column for the table system_ui_policy_action.         |
| sys_created_on         | Datetime | False    |            | No         | The sys_created_on column for the table system_ui_policy_action.         |
| sys_name               | String   | False    |            | No         | The sys_name column for the table system_ui_policy_action.               |
| sys_updated_by         | String   | False    |            | No         | The sys_updated_by column for the table system_ui_policy_action.         |
| sys_created_by         | String   | False    |            | No         | The sys_created_by column for the table system_ui_policy_action.         |
| sys_class_name         | String   | False    |            | No         | The sys_class_name column for the table system_ui_policy_action.         |
| sys_mod_count          | String   | False    |            | No         | The sys_mod_count column for the table system_ui_policy_action.          |
| sys_update_name        | String   | False    |            | No         | The sys_update_name column for the table system_ui_policy_action.        |
| visible                | String   | False    |            | No         | The visible column for the table system_ui_policy_action.                |
| ui_policy              | String   | False    |            | No         | The ui_policy column for the table system_ui_policy_action.              |
| mandatory              | String   | False    |            | No         | The mandatory column for the table system_ui_policy_action.              |
| disabled               | String   | False    |            | No         | The disabled column for the table system_ui_policy_action.               |
| sys_id [KEY]           | String   | False    |            | No         | The sys_id column for the table system_ui_policy_action.                 |
| field                  | String   | False    |            | No         | The field column for the table system_ui_policy_action.                  |

[Return to Top](#objects-supported)

## systemuser

| Name                    | Type     | ReadOnly | References | FilterOnly | Description                                                     |
| ----------------------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------------- |
| SysId [KEY]             | String   | False    |            | No         | The sys_id column for the table system_user.                    |
| AccumulatedRoles        | String   | False    |            | No         | The accumulated_roles column for the table system_user.         |
| Active                  | Bool     | False    |            | No         | The active column for the table system_user.                    |
| AgentStatus             | String   | False    |            | No         | The agent_status column for the table system_user.              |
| Avatar                  | String   | False    |            | No         | The avatar column for the table system_user.                    |
| Building                | String   | False    |            | No         | The building column for the table system_user.                  |
| BuildingLink            | String   | False    |            | No         | The building_link column for the table system_user.             |
| BusinessCriticality     | Int      | False    |            | No         | The business_criticality column for the table system_user.      |
| CalendarIntegration     | Int      | False    |            | No         | The calendar_integration column for the table system_user.      |
| City                    | String   | False    |            | No         | The city column for the table system_user.                      |
| Company                 | String   | False    |            | No         | The company column for the table system_user.                   |
| CompanyLink             | String   | False    |            | No         | The company_link column for the table system_user.              |
| CostCenter              | String   | False    |            | No         | The cost_center column for the table system_user.               |
| CostCenterLink          | String   | False    |            | No         | The cost_center_link column for the table system_user.          |
| Country                 | String   | False    |            | No         | The country column for the table system_user.                   |
| DateFormat              | String   | False    |            | No         | The date_format column for the table system_user.               |
| DefaultPerspective      | String   | False    |            | No         | The default_perspective column for the table system_user.       |
| DefaultPerspectiveLink  | String   | False    |            | No         | The default_perspective_link column for the table system_user.  |
| Department              | String   | False    |            | No         | The department column for the table system_user.                |
| DepartmentLink          | String   | False    |            | No         | The department_link column for the table system_user.           |
| EduStatus               | String   | False    |            | No         | The edu_status column for the table system_user.                |
| Email                   | String   | False    |            | No         | The email column for the table system_user.                     |
| EmployeeNumber          | String   | False    |            | No         | The employee_number column for the table system_user.           |
| EnableMultifactorAuthn  | Bool     | False    |            | No         | The enable_multifactor_authn column for the table system_user.  |
| FailedAttempts          | Int      | False    |            | No         | The failed_attempts column for the table system_user.           |
| FederatedId             | String   | False    |            | No         | The federated_id column for the table system_user.              |
| FirstName               | String   | False    |            | No         | The first_name column for the table system_user.                |
| Gender                  | String   | False    |            | No         | The gender column for the table system_user.                    |
| GeolocationTracked      | Bool     | False    |            | No         | The geolocation_tracked column for the table system_user.       |
| HashedUserId            | String   | False    |            | No         | The hashed_user_id column for the table system_user.            |
| HomePhone               | String   | False    |            | No         | The home_phone column for the table system_user.                |
| InternalIntegrationUser | Bool     | False    |            | No         | The internal_integration_user column for the table system_user. |
| Introduction            | String   | False    |            | No         | The introduction column for the table system_user.              |
| LastLogin               | Date     | False    |            | No         | The last_login column for the table system_user.                |
| LastLoginDevice         | String   | False    |            | No         | The last_login_device column for the table system_user.         |
| LastLoginTime           | Datetime | False    |            | No         | The last_login_time column for the table system_user.           |
| LastName                | String   | False    |            | No         | The last_name column for the table system_user.                 |
| LastPassword            | String   | False    |            | No         | The last_password column for the table system_user.             |
| LastPositionUpdate      | Datetime | False    |            | No         | The last_position_update column for the table system_user.      |
| Latitude                | Float    | False    |            | No         | The latitude column for the table system_user.                  |
| LdapServer              | String   | False    |            | No         | The ldap_server column for the table system_user.               |
| LdapServerLink          | String   | False    |            | No         | The ldap_server_link column for the table system_user.          |
| Location                | String   | False    |            | No         | The location column for the table system_user.                  |
| LocationLink            | String   | False    |            | No         | The location_link column for the table system_user.             |
| LockedOut               | Bool     | False    |            | No         | The locked_out column for the table system_user.                |
| Longitude               | Float    | False    |            | No         | The longitude column for the table system_user.                 |
| Manager                 | String   | False    |            | No         | The manager column for the table system_user.                   |
| ManagerLink             | String   | False    |            | No         | The manager_link column for the table system_user.              |
| MiddleName              | String   | False    |            | No         | The middle_name column for the table system_user.               |
| MobilePhone             | String   | False    |            | No         | The mobile_phone column for the table system_user.              |
| Name                    | String   | False    |            | No         | The name column for the table system_user.                      |
| Notification            | Int      | False    |            | No         | The notification column for the table system_user.              |
| OnSchedule              | String   | False    |            | No         | The on_schedule column for the table system_user.               |
| PasswordNeedsReset      | Bool     | False    |            | No         | The password_needs_reset column for the table system_user.      |
| Phone                   | String   | False    |            | No         | The phone column for the table system_user.                     |
| Photo                   | String   | False    |            | No         | The photo column for the table system_user.                     |
| PreferredLanguage       | String   | False    |            | No         | The preferred_language column for the table system_user.        |
| Roles                   | String   | False    |            | No         | The roles column for the table system_user.                     |
| Schedule                | String   | False    |            | No         | The schedule column for the table system_user.                  |
| ScheduleLink            | String   | False    |            | No         | The schedule_link column for the table system_user.             |
| Source                  | String   | False    |            | No         | The source column for the table system_user.                    |
| State                   | String   | False    |            | No         | The state column for the table system_user.                     |
| Street                  | String   | False    |            | No         | The street column for the table system_user.                    |
| SysClassName            | String   | False    |            | No         | The sys_class_name column for the table system_user.            |
| SysCreatedBy            | String   | False    |            | No         | The sys_created_by column for the table system_user.            |
| SysCreatedOn            | Datetime | False    |            | No         | The sys_created_on column for the table system_user.            |
| SysDomain               | String   | False    |            | No         | The sys_domain column for the table system_user.                |
| SysDomainPath           | String   | False    |            | No         | The sys_domain_path column for the table system_user.           |
| SysModCount             | Int      | False    |            | No         | The sys_mod_count column for the table system_user.             |
| SysTags                 | String   | False    |            | No         | The sys_tags column for the table system_user.                  |
| SysUpdatedBy            | String   | False    |            | No         | The sys_updated_by column for the table system_user.            |
| SysUpdatedOn            | Datetime | False    |            | No         | The sys_updated_on column for the table system_user.            |
| TimeFormat              | String   | False    |            | No         | The time_format column for the table system_user.               |
| TimeZone                | String   | False    |            | No         | The time_zone column for the table system_user.                 |
| Title                   | String   | False    |            | No         | The title column for the table system_user.                     |
| UserName                | String   | False    |            | No         | The user_name column for the table system_user.                 |
| UserPassword            | String   | False    |            | No         | The user_password column for the table system_user.             |
| Vip                     | Bool     | False    |            | No         | The vip column for the table system_user.                       |
| WebServiceAccessOnly    | Bool     | False    |            | No         | The web_service_access_only column for the table system_user.   |
| Zip                     | String   | False    |            | No         | The zip column for the table system_user.                       |

[Return to Top](#objects-supported)

## task

| Name                     | Type     | ReadOnly | References | FilterOnly | Description                                             |
| ------------------------ | -------- | -------- | ---------- | ---------- | ------------------------------------------------------- |
| delivery_task            | String   | False    |            | No         | The delivery_task column for the table task.            |
| upon_approval            | String   | False    |            | No         | The upon_approval column for the table task.            |
| work_start               | Datetime | False    |            | No         | The work_start column for the table task.               |
| delivery_plan            | String   | False    |            | No         | The delivery_plan column for the table task.            |
| rejection_goto           | String   | False    |            | No         | The rejection_goto column for the table task.           |
| work_end                 | Datetime | False    |            | No         | The work_end column for the table task.                 |
| upon_reject              | String   | False    |            | No         | The upon_reject column for the table task.              |
| business_service         | String   | False    |            | No         | The business_service column for the table task.         |
| sys_id [KEY]             | String   | False    |            | No         | The sys_id column for the table task.                   |
| sys_domain               | String   | False    |            | No         | The sys_domain column for the table task.               |
| sys_created_on           | Datetime | False    |            | No         | The sys_created_on column for the table task.           |
| sys_updated_on           | Datetime | False    |            | No         | The sys_updated_on column for the table task.           |
| expected_start           | Datetime | False    |            | No         | The expected_start column for the table task.           |
| variables                | String   | False    |            | No         | The variables column for the table task.                |
| number                   | String   | False    |            | No         | The number column for the table task.                   |
| comments                 | String   | False    |            | No         | The comments column for the table task.                 |
| urgency                  | String   | False    |            | No         | The urgency column for the table task.                  |
| opened_at                | Datetime | False    |            | No         | The opened_at column for the table task.                |
| watch_list               | String   | False    |            | No         | The watch_list column for the table task.               |
| sla_due                  | Datetime | False    |            | No         | The sla_due column for the table task.                  |
| active                   | String   | False    |            | No         | The active column for the table task.                   |
| state                    | String   | False    |            | No         | The state column for the table task.                    |
| work_notes               | String   | False    |            | No         | The work_notes column for the table task.               |
| closed_by                | String   | False    |            | No         | The closed_by column for the table task.                |
| follow_up                | Datetime | False    |            | No         | The follow_up column for the table task.                |
| work_notes_list          | String   | False    |            | No         | The work_notes_list column for the table task.          |
| cmdb_ci                  | String   | False    |            | No         | The cmdb_ci column for the table task.                  |
| approval_history         | String   | False    |            | No         | The approval_history column for the table task.         |
| business_duration        | Datetime | False    |            | No         | The business_duration column for the table task.        |
| location                 | String   | False    |            | No         | The location column for the table task.                 |
| user_input               | String   | False    |            | No         | The user_input column for the table task.               |
| assigned_to              | String   | False    |            | No         | The assigned_to column for the table task.              |
| escalation               | String   | False    |            | No         | The escalation column for the table task.               |
| time_worked              | String   | False    |            | No         | The time_worked column for the table task.              |
| additional_assignee_list | String   | False    |            | No         | The additional_assignee_list column for the table task. |
| correlation_id           | String   | False    |            | No         | The correlation_id column for the table task.           |
| comments_and_work_notes  | String   | False    |            | No         | The comments_and_work_notes column for the table task.  |
| order                    | String   | False    |            | No         | The order column for the table task.                    |
| made_sla                 | String   | False    |            | No         | The made_sla column for the table task.                 |
| sys_mod_count            | String   | False    |            | No         | The sys_mod_count column for the table task.            |
| sys_created_by           | String   | False    |            | No         | The sys_created_by column for the table task.           |
| sys_updated_by           | String   | False    |            | No         | The sys_updated_by column for the table task.           |
| sys_domain_path          | String   | False    |            | No         | The sys_domain_path column for the table task.          |
| sys_class_name           | String   | False    |            | No         | The sys_class_name column for the table task.           |
| parent                   | String   | False    |            | No         | The parent column for the table task.                   |
| priority                 | String   | False    |            | No         | The priority column for the table task.                 |
| close_notes              | String   | False    |            | No         | The close_notes column for the table task.              |
| reassignment_count       | String   | False    |            | No         | The reassignment_count column for the table task.       |
| due_date                 | Datetime | False    |            | No         | The due_date column for the table task.                 |
| short_description        | String   | False    |            | No         | The short_description column for the table task.        |
| company                  | String   | False    |            | No         | The company column for the table task.                  |
| approval_set             | Datetime | False    |            | No         | The approval_set column for the table task.             |
| opened_by                | String   | False    |            | No         | The opened_by column for the table task.                |
| contact_type             | String   | False    |            | No         | The contact_type column for the table task.             |
| assignment_group         | String   | False    |            | No         | The assignment_group column for the table task.         |
| approval                 | String   | False    |            | No         | The approval column for the table task.                 |
| calendar_duration        | Datetime | False    |            | No         | The calendar_duration column for the table task.        |
| knowledge                | String   | False    |            | No         | The knowledge column for the table task.                |
| correlation_display      | String   | False    |            | No         | The correlation_display column for the table task.      |
| wf_activity              | String   | False    |            | No         | The wf_activity column for the table task.              |
| description              | String   | False    |            | No         | The description column for the table task.              |
| impact                   | String   | False    |            | No         | The impact column for the table task.                   |
| closed_at                | Datetime | False    |            | No         | The closed_at column for the table task.                |
| group_list               | String   | False    |            | No         | The group_list column for the table task.               |
| activity_due             | Datetime | False    |            | No         | The activity_due column for the table task.             |

[Return to Top](#objects-supported)

## taskassessmentdetail

| Name                               | Type     | ReadOnly | References | FilterOnly | Description |
| ---------------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| asmtins_sys_id                     | String   | False    |            | No         |             |
| asmtins_assessment_group           | String   | False    |            | No         |             |
| asmtins_assessment_group_link      | String   | False    |            | No         |             |
| asmtins_due_date                   | Date     | False    |            | No         |             |
| asmtins_expiration_date            | Date     | False    |            | No         |             |
| asmtins_metric_type                | String   | False    |            | No         |             |
| asmtins_metric_type_link           | String   | False    |            | No         |             |
| asmtins_number                     | String   | False    |            | No         |             |
| asmtins_percent_answered           | Decimal  | False    |            | No         |             |
| asmtins_preview                    | Bool     | False    |            | No         |             |
| asmtins_related_id_1               | String   | False    |            | No         |             |
| asmtins_related_id_2               | String   | False    |            | No         |             |
| asmtins_related_id_3               | String   | False    |            | No         |             |
| asmtins_related_id_4               | String   | False    |            | No         |             |
| asmtins_related_table_1            | String   | False    |            | No         |             |
| asmtins_related_table_2            | String   | False    |            | No         |             |
| asmtins_related_table_3            | String   | False    |            | No         |             |
| asmtins_related_table_4            | String   | False    |            | No         |             |
| asmtins_signature                  | String   | False    |            | No         |             |
| asmtins_signature_link             | String   | False    |            | No         |             |
| asmtins_signature_result           | String   | False    |            | No         |             |
| asmtins_state                      | String   | False    |            | No         |             |
| asmtins_sys_created_by             | String   | False    |            | No         |             |
| asmtins_sys_created_on             | Datetime | False    |            | No         |             |
| asmtins_sys_domain                 | String   | False    |            | No         |             |
| asmtins_sys_domain_path            | String   | False    |            | No         |             |
| asmtins_sys_mod_count              | Int      | False    |            | No         |             |
| asmtins_sys_tags                   | String   | False    |            | No         |             |
| asmtins_sys_updated_by             | String   | False    |            | No         |             |
| asmtins_sys_updated_on             | Datetime | False    |            | No         |             |
| asmtins_taken_on                   | Datetime | False    |            | No         |             |
| asmtins_task_id                    | String   | False    |            | No         |             |
| asmtins_task_id_link               | String   | False    |            | No         |             |
| asmtins_trigger_condition          | String   | False    |            | No         |             |
| asmtins_trigger_condition_link     | String   | False    |            | No         |             |
| asmtins_trigger_id                 | String   | False    |            | No         |             |
| asmtins_trigger_table              | String   | False    |            | No         |             |
| asmtins_user                       | String   | False    |            | No         |             |
| asmtins_user_link                  | String   | False    |            | No         |             |
| asmttype_sys_id                    | String   | False    |            | No         |             |
| asmttype_active                    | Bool     | False    |            | No         |             |
| asmttype_allow_public              | Bool     | False    |            | No         |             |
| asmttype_allow_retake              | Bool     | False    |            | No         |             |
| asmttype_anonymize                 | Bool     | False    |            | No         |             |
| asmttype_business_rule             | String   | False    |            | No         |             |
| asmttype_business_rule_link        | String   | False    |            | No         |             |
| asmttype_condition                 | String   | False    |            | No         |             |
| asmttype_default_filter            | String   | False    |            | No         |             |
| asmttype_delete_business_rule      | String   | False    |            | No         |             |
| asmttype_delete_business_rule_link | String   | False    |            | No         |             |
| asmttype_description               | String   | False    |            | No         |             |
| asmttype_disable_ui_action         | String   | False    |            | No         |             |
| asmttype_disable_ui_action_link    | String   | False    |            | No         |             |
| asmttype_display_all_filters       | Bool     | False    |            | No         |             |
| asmttype_display_field             | String   | False    |            | No         |             |
| asmttype_duration                  | Long     | False    |            | No         |             |
| asmttype_enable_ui_action          | String   | False    |            | No         |             |
| asmttype_enable_ui_action_link     | String   | False    |            | No         |             |
| asmttype_end_note                  | String   | False    |            | No         |             |
| asmttype_enforce_condition         | Bool     | False    |            | No         |             |
| asmttype_evaluation_method         | String   | False    |            | No         |             |
| asmttype_filter_condition          | String   | False    |            | No         |             |
| asmttype_filter_table              | String   | False    |            | No         |             |
| asmttype_introduction              | String   | False    |            | No         |             |
| asmttype_job                       | String   | False    |            | No         |             |
| asmttype_job_link                  | String   | False    |            | No         |             |
| asmttype_live_feed                 | Bool     | False    |            | No         |             |
| asmttype_name                      | String   | False    |            | No         |             |
| asmttype_not_show_intro_note       | Bool     | False    |            | No         |             |
| asmttype_notify_if_overdue         | Bool     | False    |            | No         |             |
| asmttype_notify_user               | Bool     | False    |            | No         |             |
| asmttype_one_click_survey          | Bool     | False    |            | No         |             |
| asmttype_overdue_notify_user       | String   | False    |            | No         |             |
| asmttype_overdue_notify_user_link  | String   | False    |            | No         |             |
| asmttype_portal_pagination         | String   | False    |            | No         |             |
| asmttype_publish_state             | String   | False    |            | No         |             |
| asmttype_roles                     | String   | False    |            | No         |             |
| asmttype_sample_metric             | String   | False    |            | No         |             |
| asmttype_sample_metric_link        | String   | False    |            | No         |             |
| asmttype_scale_factor              | Int      | False    |            | No         |             |
| asmttype_schedule_period           | String   | False    |            | No         |             |
| asmttype_schedule_type             | String   | False    |            | No         |             |
| asmttype_scoring_type              | String   | False    |            | No         |             |
| asmttype_signature                 | String   | False    |            | No         |             |
| asmttype_signature_link            | String   | False    |            | No         |             |
| asmttype_source_table              | String   | False    |            | No         |             |
| asmttype_survey_owners             | String   | False    |            | No         |             |
| asmttype_sys_class_name            | String   | False    |            | No         |             |
| asmttype_sys_created_by            | String   | False    |            | No         |             |
| asmttype_sys_created_on            | Datetime | False    |            | No         |             |
| asmttype_sys_domain                | String   | False    |            | No         |             |
| asmttype_sys_domain_path           | String   | False    |            | No         |             |
| asmttype_sys_mod_count             | Int      | False    |            | No         |             |
| asmttype_sys_name                  | String   | False    |            | No         |             |
| asmttype_sys_package               | String   | False    |            | No         |             |
| asmttype_sys_package_link          | String   | False    |            | No         |             |
| asmttype_sys_policy                | String   | False    |            | No         |             |
| asmttype_sys_scope                 | String   | False    |            | No         |             |
| asmttype_sys_scope_link            | String   | False    |            | No         |             |
| asmttype_sys_tags                  | String   | False    |            | No         |             |
| asmttype_sys_update_name           | String   | False    |            | No         |             |
| asmttype_sys_updated_by            | String   | False    |            | No         |             |
| asmttype_sys_updated_on            | Datetime | False    |            | No         |             |
| asmttype_table                     | String   | False    |            | No         |             |
| asmttype_url                       | String   | False    |            | No         |             |
| asmttype_user_field                | String   | False    |            | No         |             |
| task_sys_id                        | String   | False    |            | No         |             |
| task_active                        | Bool     | False    |            | No         |             |
| task_activity_due                  | Datetime | False    |            | No         |             |
| task_additional_assignee_list      | String   | False    |            | No         |             |
| task_approval                      | String   | False    |            | No         |             |
| task_approval_history              | String   | False    |            | No         |             |
| task_approval_set                  | Datetime | False    |            | No         |             |
| task_assigned_to                   | String   | False    |            | No         |             |
| task_assigned_to_link              | String   | False    |            | No         |             |
| task_assignment_group              | String   | False    |            | No         |             |
| task_assignment_group_link         | String   | False    |            | No         |             |
| task_business_duration             | Long     | False    |            | No         |             |
| task_business_service              | String   | False    |            | No         |             |
| task_business_service_link         | String   | False    |            | No         |             |
| task_calendar_duration             | Long     | False    |            | No         |             |
| task_close_notes                   | String   | False    |            | No         |             |
| task_closed_at                     | Datetime | False    |            | No         |             |
| task_closed_by                     | String   | False    |            | No         |             |
| task_closed_by_link                | String   | False    |            | No         |             |
| task_cmdb_ci                       | String   | False    |            | No         |             |
| task_cmdb_ci_link                  | String   | False    |            | No         |             |
| task_comments                      | String   | False    |            | No         |             |
| task_comments_and_work_notes       | String   | False    |            | No         |             |
| task_company                       | String   | False    |            | No         |             |
| task_company_link                  | String   | False    |            | No         |             |
| task_contact_type                  | String   | False    |            | No         |             |
| task_correlation_display           | String   | False    |            | No         |             |
| task_correlation_id                | String   | False    |            | No         |             |
| task_delivery_plan                 | String   | False    |            | No         |             |
| task_delivery_plan_link            | String   | False    |            | No         |             |
| task_delivery_task                 | String   | False    |            | No         |             |
| task_delivery_task_link            | String   | False    |            | No         |             |
| task_description                   | String   | False    |            | No         |             |
| task_due_date                      | Datetime | False    |            | No         |             |
| task_escalation                    | Int      | False    |            | No         |             |
| task_expected_start                | Datetime | False    |            | No         |             |
| task_follow_up                     | Datetime | False    |            | No         |             |
| task_group_list                    | String   | False    |            | No         |             |
| task_impact                        | Int      | False    |            | No         |             |
| task_knowledge                     | Bool     | False    |            | No         |             |
| task_location                      | String   | False    |            | No         |             |
| task_location_link                 | String   | False    |            | No         |             |
| task_made_sla                      | Bool     | False    |            | No         |             |
| task_number                        | String   | False    |            | No         |             |
| task_opened_at                     | Datetime | False    |            | No         |             |
| task_opened_by                     | String   | False    |            | No         |             |
| task_opened_by_link                | String   | False    |            | No         |             |
| task_order                         | Int      | False    |            | No         |             |
| task_parent                        | String   | False    |            | No         |             |
| task_parent_link                   | String   | False    |            | No         |             |
| task_priority                      | Int      | False    |            | No         |             |
| task_reassignment_count            | Int      | False    |            | No         |             |
| task_rejection_goto                | String   | False    |            | No         |             |
| task_rejection_goto_link           | String   | False    |            | No         |             |
| task_route_reason                  | Int      | False    |            | No         |             |
| task_service_offering              | String   | False    |            | No         |             |
| task_service_offering_link         | String   | False    |            | No         |             |
| task_short_description             | String   | False    |            | No         |             |
| task_sla_due                       | Datetime | False    |            | No         |             |
| task_state                         | Int      | False    |            | No         |             |
| task_sys_class_name                | String   | False    |            | No         |             |
| task_sys_created_by                | String   | False    |            | No         |             |
| task_sys_created_on                | Datetime | False    |            | No         |             |
| task_sys_domain                    | String   | False    |            | No         |             |
| task_sys_domain_path               | String   | False    |            | No         |             |
| task_sys_mod_count                 | Int      | False    |            | No         |             |
| task_sys_tags                      | String   | False    |            | No         |             |
| task_sys_updated_by                | String   | False    |            | No         |             |
| task_sys_updated_on                | Datetime | False    |            | No         |             |
| task_task_effective_number         | String   | False    |            | No         |             |
| task_time_worked                   | String   | False    |            | No         |             |
| task_u_comments                    | String   | False    |            | No         |             |
| task_u_some_test_field             | String   | False    |            | No         |             |
| task_universal_request             | String   | False    |            | No         |             |
| task_universal_request_link        | String   | False    |            | No         |             |
| task_upon_approval                 | String   | False    |            | No         |             |
| task_upon_reject                   | String   | False    |            | No         |             |
| task_urgency                       | Int      | False    |            | No         |             |
| task_user_input                    | String   | False    |            | No         |             |
| task_variables                     | String   | False    |            | No         |             |
| task_watch_list                    | String   | False    |            | No         |             |
| task_wf_activity                   | String   | False    |            | No         |             |
| task_wf_activity_link              | String   | False    |            | No         |             |
| task_work_end                      | Datetime | False    |            | No         |             |
| task_work_notes                    | String   | False    |            | No         |             |
| task_work_notes_list               | String   | False    |            | No         |             |
| task_work_start                    | Datetime | False    |            | No         |             |
| metricres_sys_id                   | String   | False    |            | No         |             |
| metricres_actual_value             | Decimal  | False    |            | No         |             |
| metricres_add_info                 | String   | False    |            | No         |             |
| metricres_assessment_group         | String   | False    |            | No         |             |
| metricres_assessment_group_link    | String   | False    |            | No         |             |
| metricres_assign_to_order          | String   | False    |            | No         |             |
| metricres_duration_value           | Long     | False    |            | No         |             |
| metricres_instance                 | String   | False    |            | No         |             |
| metricres_instance_link            | String   | False    |            | No         |             |
| metricres_instance_question        | String   | False    |            | No         |             |
| metricres_instance_question_link   | String   | False    |            | No         |             |
| metricres_is_default               | Bool     | False    |            | No         |             |
| metricres_metric                   | String   | False    |            | No         |             |
| metricres_metric_definition        | String   | False    |            | No         |             |
| metricres_metric_definition_link   | String   | False    |            | No         |             |
| metricres_metric_link              | String   | False    |            | No         |             |
| metricres_normalized_value         | Decimal  | False    |            | No         |             |
| metricres_nps_value                | Int      | False    |            | No         |             |
| metricres_passed                   | String   | False    |            | No         |             |
| metricres_reference_table          | String   | False    |            | No         |             |
| metricres_reference_value          | String   | False    |            | No         |             |
| metricres_scaled_value             | Decimal  | False    |            | No         |             |
| metricres_source_id                | String   | False    |            | No         |             |
| metricres_source_table             | String   | False    |            | No         |             |
| metricres_string_value             | String   | False    |            | No         |             |
| metricres_sys_created_by           | String   | False    |            | No         |             |
| metricres_sys_created_on           | Datetime | False    |            | No         |             |
| metricres_sys_domain               | String   | False    |            | No         |             |
| metricres_sys_domain_path          | String   | False    |            | No         |             |
| metricres_sys_mod_count            | Int      | False    |            | No         |             |
| metricres_sys_tags                 | String   | False    |            | No         |             |
| metricres_sys_updated_by           | String   | False    |            | No         |             |
| metricres_sys_updated_on           | Datetime | False    |            | No         |             |
| metricres_template_definition      | String   | False    |            | No         |             |
| metricres_template_definition_link | String   | False    |            | No         |             |
| metricres_user                     | String   | False    |            | No         |             |
| metricres_user_link                | String   | False    |            | No         |             |
| metricres_weighted_value           | Decimal  | False    |            | No         |             |

[Return to Top](#objects-supported)

## upgradehistoryupdatexml

| Name                       | Type     | ReadOnly | References | FilterOnly | Description |
| -------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| upgr_sys_id                | String   | False    |            | No         |             |
| upgr_application_category  | String   | False    |            | No         |             |
| upgr_change_type           | String   | False    |            | No         |             |
| upgr_changed               | Bool     | False    |            | No         |             |
| upgr_claim_status          | String   | False    |            | No         |             |
| upgr_comments              | String   | False    |            | No         |             |
| upgr_disposition           | Int      | False    |            | No         |             |
| upgr_file_name             | String   | False    |            | No         |             |
| upgr_file_path             | String   | False    |            | No         |             |
| upgr_order                 | Int      | False    |            | No         |             |
| upgr_payload               | String   | False    |            | No         |             |
| upgr_payload_diff          | String   | False    |            | No         |             |
| upgr_plugin                | String   | False    |            | No         |             |
| upgr_replace_on_upgrade    | Bool     | False    |            | No         |             |
| upgr_resolution_status     | String   | False    |            | No         |             |
| upgr_sys_created_by        | String   | False    |            | No         |             |
| upgr_sys_created_on        | Datetime | False    |            | No         |             |
| upgr_sys_mod_count         | Int      | False    |            | No         |             |
| upgr_sys_recorded_at       | String   | False    |            | No         |             |
| upgr_sys_source_table      | String   | False    |            | No         |             |
| upgr_sys_source_table_link | String   | False    |            | No         |             |
| upgr_sys_tags              | String   | False    |            | No         |             |
| upgr_sys_updated_by        | String   | False    |            | No         |             |
| upgr_sys_updated_on        | Datetime | False    |            | No         |             |
| upgr_target_name           | String   | False    |            | No         |             |
| upgr_type                  | String   | False    |            | No         |             |
| upgr_type_priority         | Int      | False    |            | No         |             |
| upgr_update_set            | String   | False    |            | No         |             |
| upgr_update_set_link       | String   | False    |            | No         |             |
| upgr_upgrade_history       | String   | False    |            | No         |             |
| upgr_upgrade_history_link  | String   | False    |            | No         |             |
| upd_sys_id                 | String   | False    |            | No         |             |
| upd_action                 | String   | False    |            | No         |             |
| upd_application            | String   | False    |            | No         |             |
| upd_application_link       | String   | False    |            | No         |             |
| upd_category               | String   | False    |            | No         |             |
| upd_comments               | String   | False    |            | No         |             |
| upd_name                   | String   | False    |            | No         |             |
| upd_payload                | String   | False    |            | No         |             |
| upd_payload_hash           | String   | False    |            | No         |             |
| upd_remote_update_set      | String   | False    |            | No         |             |
| upd_remote_update_set_link | String   | False    |            | No         |             |
| upd_replace_on_upgrade     | Bool     | False    |            | No         |             |
| upd_sys_created_by         | String   | False    |            | No         |             |
| upd_sys_created_on         | Datetime | False    |            | No         |             |
| upd_sys_mod_count          | Int      | False    |            | No         |             |
| upd_sys_recorded_at        | String   | False    |            | No         |             |
| upd_sys_tags               | String   | False    |            | No         |             |
| upd_sys_updated_by         | String   | False    |            | No         |             |
| upd_sys_updated_on         | Datetime | False    |            | No         |             |
| upd_table                  | String   | False    |            | No         |             |
| upd_target_name            | String   | False    |            | No         |             |
| upd_type                   | String   | False    |            | No         |             |
| upd_update_domain          | String   | False    |            | No         |             |
| upd_update_guid            | String   | False    |            | No         |             |
| upd_update_guid_history    | String   | False    |            | No         |             |
| upd_update_set             | String   | False    |            | No         |             |
| upd_update_set_link        | String   | False    |            | No         |             |
| upd_view                   | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## userhaslicenserole

| Name                        | Type     | ReadOnly | References | FilterOnly | Description |
| --------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| u_sys_id                    | String   | False    |            | No         |             |
| u_accumulated_roles         | String   | False    |            | No         |             |
| u_active                    | Bool     | False    |            | No         |             |
| u_avatar                    | String   | False    |            | No         |             |
| u_building                  | String   | False    |            | No         |             |
| u_building_link             | String   | False    |            | No         |             |
| u_calendar_integration      | Int      | False    |            | No         |             |
| u_city                      | String   | False    |            | No         |             |
| u_company                   | String   | False    |            | No         |             |
| u_company_link              | String   | False    |            | No         |             |
| u_cost_center               | String   | False    |            | No         |             |
| u_cost_center_link          | String   | False    |            | No         |             |
| u_country                   | String   | False    |            | No         |             |
| u_date_format               | String   | False    |            | No         |             |
| u_default_perspective       | String   | False    |            | No         |             |
| u_default_perspective_link  | String   | False    |            | No         |             |
| u_department                | String   | False    |            | No         |             |
| u_department_link           | String   | False    |            | No         |             |
| u_edu_status                | String   | False    |            | No         |             |
| u_email                     | String   | False    |            | No         |             |
| u_employee_number           | String   | False    |            | No         |             |
| u_enable_multifactor_authn  | Bool     | False    |            | No         |             |
| u_failed_attempts           | Int      | False    |            | No         |             |
| u_first_name                | String   | False    |            | No         |             |
| u_gender                    | String   | False    |            | No         |             |
| u_home_phone                | String   | False    |            | No         |             |
| u_internal_integration_user | Bool     | False    |            | No         |             |
| u_introduction              | String   | False    |            | No         |             |
| u_last_login                | Date     | False    |            | No         |             |
| u_last_login_device         | String   | False    |            | No         |             |
| u_last_login_time           | Datetime | False    |            | No         |             |
| u_last_name                 | String   | False    |            | No         |             |
| u_last_password             | String   | False    |            | No         |             |
| u_ldap_server               | String   | False    |            | No         |             |
| u_ldap_server_link          | String   | False    |            | No         |             |
| u_location                  | String   | False    |            | No         |             |
| u_location_link             | String   | False    |            | No         |             |
| u_locked_out                | Bool     | False    |            | No         |             |
| u_manager                   | String   | False    |            | No         |             |
| u_manager_link              | String   | False    |            | No         |             |
| u_middle_name               | String   | False    |            | No         |             |
| u_mobile_phone              | String   | False    |            | No         |             |
| u_name                      | String   | False    |            | No         |             |
| u_notification              | Int      | False    |            | No         |             |
| u_password_needs_reset      | Bool     | False    |            | No         |             |
| u_phone                     | String   | False    |            | No         |             |
| u_photo                     | String   | False    |            | No         |             |
| u_preferred_language        | String   | False    |            | No         |             |
| u_roles                     | String   | False    |            | No         |             |
| u_schedule                  | String   | False    |            | No         |             |
| u_schedule_link             | String   | False    |            | No         |             |
| u_source                    | String   | False    |            | No         |             |
| u_sso_source                | String   | False    |            | No         |             |
| u_state                     | String   | False    |            | No         |             |
| u_street                    | String   | False    |            | No         |             |
| u_sys_class_name            | String   | False    |            | No         |             |
| u_sys_created_by            | String   | False    |            | No         |             |
| u_sys_created_on            | Datetime | False    |            | No         |             |
| u_sys_domain                | String   | False    |            | No         |             |
| u_sys_domain_path           | String   | False    |            | No         |             |
| u_sys_mod_count             | Int      | False    |            | No         |             |
| u_sys_tags                  | String   | False    |            | No         |             |
| u_sys_updated_by            | String   | False    |            | No         |             |
| u_sys_updated_on            | Datetime | False    |            | No         |             |
| u_time_format               | String   | False    |            | No         |             |
| u_time_zone                 | String   | False    |            | No         |             |
| u_title                     | String   | False    |            | No         |             |
| u_u_user_name               | String   | False    |            | No         |             |
| u_user_name                 | String   | False    |            | No         |             |
| u_user_password             | String   | False    |            | No         |             |
| u_vip                       | Bool     | False    |            | No         |             |
| u_web_service_access_only   | Bool     | False    |            | No         |             |
| u_zip                       | String   | False    |            | No         |             |
| ur_sys_id                   | String   | False    |            | No         |             |
| ur_assignable_by            | String   | False    |            | No         |             |
| ur_assignable_by_link       | String   | False    |            | No         |             |
| ur_can_delegate             | Bool     | False    |            | No         |             |
| ur_description              | String   | False    |            | No         |             |
| ur_elevated_privilege       | Bool     | False    |            | No         |             |
| ur_grantable                | Bool     | False    |            | No         |             |
| ur_includes_roles           | String   | False    |            | No         |             |
| ur_name                     | String   | False    |            | No         |             |
| ur_requires_subscription    | String   | False    |            | No         |             |
| ur_scoped_admin             | Bool     | False    |            | No         |             |
| ur_suffix                   | String   | False    |            | No         |             |
| ur_sys_class_name           | String   | False    |            | No         |             |
| ur_sys_created_by           | String   | False    |            | No         |             |
| ur_sys_created_on           | Datetime | False    |            | No         |             |
| ur_sys_mod_count            | Int      | False    |            | No         |             |
| ur_sys_name                 | String   | False    |            | No         |             |
| ur_sys_package              | String   | False    |            | No         |             |
| ur_sys_package_link         | String   | False    |            | No         |             |
| ur_sys_policy               | String   | False    |            | No         |             |
| ur_sys_scope                | String   | False    |            | No         |             |
| ur_sys_scope_link           | String   | False    |            | No         |             |
| ur_sys_tags                 | String   | False    |            | No         |             |
| ur_sys_update_name          | String   | False    |            | No         |             |
| ur_sys_updated_by           | String   | False    |            | No         |             |
| ur_sys_updated_on           | Datetime | False    |            | No         |             |
| lr_application              | String   | False    |            | No         |             |
| lr_application_link         | String   | False    |            | No         |             |
| lr_sys_user_role            | String   | False    |            | No         |             |
| lr_sys_user_role_link       | String   | False    |            | No         |             |
| uhr_role                    | String   | False    |            | No         |             |
| uhr_role_link               | String   | False    |            | No         |             |
| uhr_user                    | String   | False    |            | No         |             |
| uhr_user_link               | String   | False    |            | No         |             |

[Return to Top](#objects-supported)

## userrolelicenserole

| Name          | Type   | ReadOnly | References | FilterOnly | Description |
| ------------- | ------ | -------- | ---------- | ---------- | ----------- |
| lr_category   | Int    | False    |            | No         |             |
| lr_name       | String | False    |            | No         |             |
| lr_overridden | Bool   | False    |            | No         |             |
| ur_sys_id     | String | False    |            | No         |             |
| ur_name       | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## ujhbdatabaseview

| Name                               | Type   | ReadOnly | References | FilterOnly | Description |
| ---------------------------------- | ------ | -------- | ---------- | ---------- | ----------- |
| variableprefix_sys_id              | String | False    |            | No         |             |
| variableprefix_u_test_custom_field | String | False    |            | No         |             |

[Return to Top](#objects-supported)

## vfieldcreator

| Name           | Type     | ReadOnly | References | FilterOnly | Description                                              |
| -------------- | -------- | -------- | ---------- | ---------- | -------------------------------------------------------- |
| label          | String   | False    |            | No         | The label column for the table v_field_creator.          |
| sys_created_by | String   | False    |            | No         | The sys_created_by column for the table v_field_creator. |
| sys_class_name | String   | False    |            | No         | The sys_class_name column for the table v_field_creator. |
| sys_updated_by | String   | False    |            | No         | The sys_updated_by column for the table v_field_creator. |
| table_creator  | String   | False    |            | No         | The table_creator column for the table v_field_creator.  |
| length         | String   | False    |            | No         | The length column for the table v_field_creator.         |
| sys_mod_count  | String   | False    |            | No         | The sys_mod_count column for the table v_field_creator.  |
| name           | String   | False    |            | No         | The name column for the table v_field_creator.           |
| sys_updated_on | Datetime | False    |            | No         | The sys_updated_on column for the table v_field_creator. |
| sys_id [KEY]   | String   | False    |            | No         | The sys_id column for the table v_field_creator.         |
| type           | String   | False    |            | No         | The type column for the table v_field_creator.           |
| sys_created_on | Datetime | False    |            | No         | The sys_created_on column for the table v_field_creator. |

[Return to Top](#objects-supported)

## wfactivitycontext

| Name                            | Type     | ReadOnly | References | FilterOnly | Description |
| ------------------------------- | -------- | -------- | ---------- | ---------- | ----------- |
| wc_sys_id                       | String   | False    |            | No         |             |
| wc_active                       | Bool     | False    |            | No         |             |
| wc_activity_count               | Int      | False    |            | No         |             |
| wc_activity_index               | Int      | False    |            | No         |             |
| wc_after_business_rules         | Bool     | False    |            | No         |             |
| wc_auto_start                   | Bool     | False    |            | No         |             |
| wc_column_renderer              | String   | False    |            | No         |             |
| wc_column_renderer_link         | String   | False    |            | No         |             |
| wc_cumulated_avg_ert            | Bool     | False    |            | No         |             |
| wc_due                          | Datetime | False    |            | No         |             |
| wc_ended                        | Datetime | False    |            | No         |             |
| wc_ert_long_running_actions     | String   | False    |            | No         |             |
| wc_ert_outlier_workflow_actions | String   | False    |            | No         |             |
| wc_id                           | String   | False    |            | No         |             |
| wc_name                         | String   | False    |            | No         |             |
| wc_parent                       | String   | False    |            | No         |             |
| wc_parent_activity              | String   | False    |            | No         |             |
| wc_parent_activity_link         | String   | False    |            | No         |             |
| wc_parent_link                  | String   | False    |            | No         |             |
| wc_requires_ert                 | Bool     | False    |            | No         |             |
| wc_result                       | String   | False    |            | No         |             |
| wc_return_value                 | String   | False    |            | No         |             |
| wc_running_duration             | Long     | False    |            | No         |             |
| wc_schedule                     | String   | False    |            | No         |             |
| wc_schedule_link                | String   | False    |            | No         |             |
| wc_scratchpad                   | String   | False    |            | No         |             |
| wc_stage                        | String   | False    |            | No         |             |
| wc_stage_link                   | String   | False    |            | No         |             |
| wc_stage_state                  | String   | False    |            | No         |             |
| wc_started                      | Datetime | False    |            | No         |             |
| wc_started_by                   | String   | False    |            | No         |             |
| wc_started_by_link              | String   | False    |            | No         |             |
| wc_state                        | String   | False    |            | No         |             |
| wc_sys_created_by               | String   | False    |            | No         |             |
| wc_sys_created_on               | Datetime | False    |            | No         |             |
| wc_sys_domain                   | String   | False    |            | No         |             |
| wc_sys_domain_path              | String   | False    |            | No         |             |
| wc_sys_mod_count                | Int      | False    |            | No         |             |
| wc_sys_tags                     | String   | False    |            | No         |             |
| wc_sys_updated_by               | String   | False    |            | No         |             |
| wc_sys_updated_on               | Datetime | False    |            | No         |             |
| wc_table                        | String   | False    |            | No         |             |
| wc_timezone                     | String   | False    |            | No         |             |
| wc_without_current_wf_actions   | String   | False    |            | No         |             |
| wc_workflow                     | String   | False    |            | No         |             |
| wc_workflow_link                | String   | False    |            | No         |             |
| wc_workflow_version             | String   | False    |            | No         |             |
| wc_workflow_version_link        | String   | False    |            | No         |             |
| wa_sys_id                       | String   | False    |            | No         |             |
| wa_activity_definition          | String   | False    |            | No         |             |
| wa_activity_definition_link     | String   | False    |            | No         |             |
| wa_activity_definition_updated  | Bool     | False    |            | No         |             |
| wa_databus_lookup_id            | Int      | False    |            | No         |             |
| wa_height                       | Int      | False    |            | No         |             |
| wa_input                        | String   | False    |            | No         |             |
| wa_is_parent                    | Bool     | False    |            | No         |             |
| wa_name                         | String   | False    |            | No         |             |
| wa_new_activity_definition      | String   | False    |            | No         |             |
| wa_new_activity_definition_link | String   | False    |            | No         |             |
| wa_notes                        | String   | False    |            | No         |             |
| wa_out_of_date                  | Bool     | False    |            | No         |             |
| wa_parent                       | String   | False    |            | No         |             |
| wa_parent_link                  | String   | False    |            | No         |             |
| wa_pinned                       | Bool     | False    |            | No         |             |
| wa_pinned_version               | String   | False    |            | No         |             |
| wa_pinned_version_link          | String   | False    |            | No         |             |
| wa_stage                        | String   | False    |            | No         |             |
| wa_stage_link                   | String   | False    |            | No         |             |
| wa_sys_created_by               | String   | False    |            | No         |             |
| wa_sys_created_on               | Datetime | False    |            | No         |             |
| wa_sys_mod_count                | Int      | False    |            | No         |             |
| wa_sys_tags                     | String   | False    |            | No         |             |
| wa_sys_updated_by               | String   | False    |            | No         |             |
| wa_sys_updated_on               | Datetime | False    |            | No         |             |
| wa_timeout                      | Long     | False    |            | No         |             |
| wa_vars                         | String   | False    |            | No         |             |
| wa_width                        | Int      | False    |            | No         |             |
| wa_workflow_version             | String   | False    |            | No         |             |
| wa_workflow_version_link        | String   | False    |            | No         |             |
| wa_x                            | Int      | False    |            | No         |             |
| wa_y                            | Int      | False    |            | No         |             |

[Return to Top](#objects-supported)
