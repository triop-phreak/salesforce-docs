---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2d49acab87987aa2731c3d5c091b651c1c01a96481042775487058bde5f0222
title: Prepare Your Org and Mobile Workers for Guided Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_prepare_org_mobile_workers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b3d6c4f5b6c143d3167f7f335cfef82216c35fca889d885307892070a8b591
description: Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Prepare Your Org and Mobile Workers for Guided Experience

Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32632e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">To change settings, set field-level security, and create a briefcase in Setup:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">To view flow types in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">To create and assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">To access Performance Priming:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">Performance Priming for Field Service Mobile</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">To set up Workforce Scheduling:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32632e68 ">Workforce Scheduling Manager</td>
          </tr>
        </tbody>
      </table>

Before you start, make sure that your mobile workers can log in to the Field Service mobile app and are set up as service resources.

- **[Turn On Performance Priming for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5)**  
    To prepare for Guided Experience for Workforce Scheduling, turn on Performance Priming in Mobile Configuration. Then confirm that the Guided Experience flow types are available in your org.
- **[Give Mobile Workers Guided Experience Permissions](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5)**  
    Give mobile workers the permissions and field access to run guided experiences on their visits for Workforce Scheduling. A guided experience runs as the mobile worker, so the worker needs access to every record that the job's cards and flows use. The mobile worker's object and field access applies to every record that the cards show and that the flows read or update. Showing a field on a card doesn't give the mobile worker access to it.
- **[Make Visit Data Available Offline for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5)**  
    Make sure that the records a guided experience reads are on the mobile worker's device so that the job works offline for Workforce Scheduling. Guided Experience flows are primed automatically, but record data comes from your Performance Priming briefcases and Briefcase Builder rules.

## Turn On Performance Priming for Guided Experience

To prepare for Guided Experience for Workforce Scheduling, turn on Performance Priming in Mobile Configuration. Then confirm that the Guided Experience flow types are available in your org.

1. Set up Performance Priming by following [Set Up Performance Priming in the Field Service Mobile App for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5 "Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.").
2. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
3. Click **New Flow**.
4. In the New Automation window, search for GX.
    
    If the Guided Experience flow types don't appear, make sure that Performance Priming is turned on in Mobile Configuration and that you have the permissions listed for this task. For other causes, see The New Automation Window Doesn't List Guided Experience Flow Types in [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").

## Give Mobile Workers Guided Experience Permissions

Give mobile workers the permissions and field access to run guided experiences on their visits for Workforce Scheduling. A guided experience runs as the mobile worker, so the worker needs access to every record that the job's cards and flows use. The mobile worker's object and field access applies to every record that the cards show and that the flows read or update. Showing a field on a card doesn't give the mobile worker access to it.

Before you begin, give mobile workers the Workforce Scheduling and Field Service Mobile access described in [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in."), and create a service resource record for each mobile worker. If your org uses a private or read-only sharing model, set up appointment sharing so that assigned service resources can access their visits. See [Use Status Categories to Share Appointments with Assigned Resources](https://help.salesforce.com/s/articleView?id=service.wfs_use_status_categories_share_appointments.htm&release=264.0.0&type=5 "Use status categories to give service resources access to the appointments that they're assigned to — directly or using the Salesforce calendar."). If using Data Capture forms, these require Data Capture setup. See [Capture Data by Using Forms in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&release=264.0.0&type=5 "Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.").

Use two permission sets. The first has the Field Service Mobile license and holds the Guided Experience run permission, the Performance Priming permission, and field access. The second has no license and holds Access Orchestration Objects, Run Flows, and, for Data Capture Form cards, Manage Flow.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Create a permission set with the Field Service Mobile license, or open the one you assigned to your mobile workers. If you create one, for **License**, select **Field Service Mobile**. You can't edit the standard Field Service Mobile permission set, so add the Guided Experience permissions to a custom or cloned permission set.
2. In the permission set, click **System Permissions**, and then click **Edit**.
3. Select **Give users access to run Guided Experience orchestrations** and **Performance Priming for Field Service Mobile**.
    
    When you select Give users access to run Guided Experience orchestrations, Salesforce also gives Create and Read access on the Flow Orchestration Instance Link object. If Give users access to run Guided Experience orchestrations isn't listed, check that the permission set's license is Field Service Mobile.
4. Save your changes.
5. In the permission set overview, click **Object Settings**, select **Service Appointments**, and then click **Edit**. Under Field Permissions, select Read Access for **GX Flow Definition**, and then save your changes. GX Flow Definition is on the service appointment that Workforce Scheduling creates for each visit.
6. In the permission set overview, click **Object Settings**, select **Assigned Resources**, and then click **Edit**. Under Field Permissions, select Read Access for **GX Flow Definition**, and then save your changes.
    
    If you manage field access with profiles, set field-level security from Object Manager instead, and select Visible and Read-Only for your mobile workers' profiles. Admins who assign guided experiences need Edit access to this field.
7. Create a second permission set, such as Guided Experience Orchestration Access. For License, select **\--None--**.
8. In the second permission set, click **App Permissions**, and then click **Edit**.
9. In the Flow and Flow Orchestration section, select **Access Orchestration Objects** and **Run Flows**, and then save your changes.
    
    These permissions are required. With them, the Field Service mobile app reads and runs the guided experience orchestration that's assigned to a visit's service appointment.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_tip.png)
    
    Tip If you can't select these permissions, see Guided Experience Permissions Aren't Available to Select in [Troubleshoot Guided Experience for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5 "Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.").
10. If your jobs use Data Capture Form cards, in the second permission set, click **App Permissions**, and then click **Edit**. In the Flow and Flow Orchestration section, select **Manage Flow**, and then save your changes. Mobile workers need Manage Flow to complete a Data Capture Form card.
11. If your jobs use Data Capture Form cards, assign the Data Capture permission set to your mobile workers. If you haven't created it, see [Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5 "Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers."). For inspections that check regulatory codes, the Data Capture permission set also needs access to the regulatory code and violation objects. See [Set Up Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance_setup.htm&release=264.0.0&type=5 "Create the regulatory codes your inspections check against, define the compliance statuses that represent a failure, and associate codes with questions. Inspections then generate Regulatory Code Violation records automatically.").
12. Give mobile workers access to every object and field that the job's cards and flows use. For the fire safety inspection example, give mobile workers:
    - Read access to Visit
    - Read access to the records that the cards and forms use
    - Read access to Contact fields, as described in Give Mobile Workers Access to the Field Service Mobile App
    - Read access to files attached to the account
    - Read access to Regulatory Code and access to the objects that your Data Capture flow uses, through the Data Capture permission set
13. Assign both permission sets to your mobile workers.
14. Ask mobile workers to log out of the Field Service mobile app and log back in.

## Make Visit Data Available Offline for Guided Experience

Make sure that the records a guided experience reads are on the mobile worker's device so that the job works offline for Workforce Scheduling. Guided Experience flows are primed automatically, but record data comes from your Performance Priming briefcases and Briefcase Builder rules.

The Field Service mobile app primes Guided Experience flows for offline use automatically. Record data isn't primed automatically for Guided Experience. It comes from your Performance Priming briefcases and Briefcase Builder rules.

For which cards are primed and the limits on primed records, see [Offline Guided Experiences with Performance Priming](https://help.salesforce.com/s/articleView?id=service.wfs_gx_offline_performance_priming.htm&release=264.0.0&type=5 "Keep guided experiences for Workforce Scheduling working when mobile workers have low or no connectivity so work on the visit continues without interruption. Performance Priming downloads guided experience flows and record data to the device.").

1. List the records that the job's cards and flows read. Trace each card's data from the visit's service appointment. The service appointment's Related Object ID field points to the visit. From the visit, follow the Account field to the visit's account.
2. Check whether your Performance Priming briefcases include those records. If they do, you don't need another rule. For briefcase limitations, see [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.").
3. For records that aren't included, create Briefcase Builder rules. Related lists don't work offline when the records are primed with Briefcase Builder.
4. If your Data Capture forms check regulatory codes, prime the regulatory codes and reference data with Briefcase Builder. Test sync and search performance for your data volume before rollout. See [Set Up Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance_setup.htm&release=264.0.0&type=5 "Create the regulatory codes your inspections check against, define the compliance statuses that represent a failure, and associate codes with questions. Inspections then generate Regulatory Code Violation records automatically.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note Records that are created during the job and records that the mobile worker picks aren't brought to the device automatically. Files aren't available offline. Violations from Data Capture forms are created after the device syncs and the responses are processed, so a job can't show them offline.

![What the Fire Safety Inspection Job Needs Offline](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_example.png)

What the Fire Safety Inspection Job Needs Offline

 
| Data | How It Gets to the Device |
| --- | --- |
| Visit | Standard Performance Priming for Workforce Scheduling |
| Account and contact | Briefcase Builder rules on the visit's account. The Contact card isn't primed. See the Contact Card section in Guided Experience Card Reference. |
| Regulatory codes | Their own Briefcase Builder rules (step 4) |
| Data Capture flows and Guided Experience flows | Primed automatically when the guided experience flows reference them |
| Prior inspection reports (files) | Online only |
| Prior violations related list | On the mobile worker's page layout. Related lists primed with Briefcase Builder don't work offline, so this list is online only. |

Next, [Plan Your Guided Experience Job](https://help.salesforce.com/s/articleView?id=service.wfs_gx_plan_job.htm&release=264.0.0&type=5 "Plan your guided experience before you open Flow Builder. Map the job, stages, steps, and cards to decide which flows to build and which visit records each card needs.").

#### See Also

- [Set Up Guided Experience for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_set_up.htm&release=264.0.0&type=5 "Complete these tasks in order to give mobile workers, such as inspectors, a guided experience when they open a visit in the Field Service mobile app. Check requirements, prepare your org, build the flows and orchestration, and then assign and test.")
- [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in.")
- [Set Up Performance Priming for Workforce Scheduling in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5 "Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.")
- [Work with Performance Priming in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_work_with_performance_priming.htm&release=264.0.0&type=5 "Equip your workforce with the Field Service mobile app's offline capability so that they can complete tasks regardless of network availability.")
- [Offline Priming FAQ for Workforce Scheduling in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_offline_priming_faq.htm&release=264.0.0&type=5 "Find answers to common questions about offline priming for the Field Service mobile app.")
- [Set Up the Field Service Mobile App for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_basics.htm&release=264.0.0&type=5 "Assign the licenses and permissions that mobile workers and contractors need to log in and get scheduled.")
- [Editions and Licensing](https://help.salesforce.com/s/articleView?id=service.wfs_editions_and_licensing.htm&release=264.0.0&type=5 "Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Scheduling.")