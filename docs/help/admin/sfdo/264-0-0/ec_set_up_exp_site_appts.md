---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fc80c6560de6e3dc44eded7745f54a355e27ce8b0c10e50cf730fa257238fe6
title: Set Up an Experience Site for Appointments in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_exp_site_appts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_exp_site_appts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c285796170f382d6e4169e95cd89668300029eb34f7c0206951b04da4186fda1
description: Education Cloud comes with a preconfigured Education Applicant Portal template that enables learners to access the scheduling feature. These steps are only required if you want to create your own portal.
products:
  - Education
release: "264"
---
# Set Up an Experience Site for Appointments in Education Cloud

Education Cloud comes with a preconfigured Education Applicant Portal template that enables learners to access the scheduling feature. These steps are only required if you want to create your own portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82939e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82939e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82939e74 ">To set up an Experience site for Education Cloud:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d82939e77 ">
            <p>Education Cloud Full Access </p>
            <p>AND</p>
            <p>OmniStudio Admin</p>
            <p>AND</p>
            <p style="margin-bottom:0;">OmniStudio User</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**, and then choose a template such as **Build Your Own (Aura)**.
3. Click **Get Started**.
4. Enter a name, complete the URL, and then click **Create**.
5. Click **Builder**, and then ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/exp_builder_component_icon.png).
6. Search for and then drag the **My Appointment** component onto your canvas.
7. Open the Pages menu on the top toolbar, and then click **New Page**.
    
    ![Experience Site Builder New Page button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/edu_scheduler_exp_new_page.png)
8. Click **Standard Page**, and then **New Blank Page**.
9. Choose a layout, and then click **Next**.
10. Enter a name and a URL, for example Schedule Appointments and schedule-appointments.
11. Enter an API Name, for example ScheduleAppointment\_\_c, and then click **Create**.
12. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/exp_builder_component_icon.png).
13. Search for and then drag the **Omniscript** component onto your canvas.
14. Select the **EDUScheduler/StudentAppointment** type.
15. Open the Pages menu on the top toolbar, and then click **Home**.
16. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/exp_builder_component_icon.png).
17. Search for and then drag the **Flexcard** component onto your canvas.
18. Select the **EDUSchedulerScheduleAppointmentSite Flexcard** name.
19. In the **Exposed Attributes** field, enter the name of the page that you created for the Omniscript component in this format: {"ApiPageName" : "<Page API name>"}. In our example, this value is {"ApiPageName" : "ScheduleAppointment\_\_c"}.
20. Apply other customizations as necessary.
21. Click **Publish** twice, and then **Got It**.

For information about using the preconfigured template, see [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&release=264.0.0&type=5 "Provide a tailored self-service site for a variety of learners with Experience Builder. Brand your portal and add ready-to-use or custom Lightning components, layouts, and themes.").